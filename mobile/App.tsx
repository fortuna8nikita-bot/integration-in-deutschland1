import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ActivityIndicator,
  AppState,
  BackHandler,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import * as Localization from "expo-localization";
import * as Network from "expo-network";
import * as SplashScreen from "expo-splash-screen";
import * as Notifications from "expo-notifications";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Constants from "expo-constants";
import { WebView } from "react-native-webview";
import type { WebViewMessageEvent, WebViewNavigation } from "react-native-webview";
import { SafeAreaProvider, SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { isAllowed, isInternalUrl, isStartUrl } from "./policy";
import { packedOffice, PACKED_EMERGENCY, type PackedOffice } from "./offline-pack";
import { shellStrings, type ShellLang } from "./strings";

void SplashScreen.preventAutoHideAsync();

const CITY_CACHE_KEY = "bb-helfer-city-slug";
const WARMUP_KEY = "bb-helfer-warmup-done";

function configuredUrl() {
  const fromEnv = process.env.EXPO_PUBLIC_APP_URL;
  const fromExtra = Constants.expoConfig?.extra?.appUrl;
  const raw = (typeof fromEnv === "string" && fromEnv) || (typeof fromExtra === "string" && fromExtra) || "";
  return raw.trim();
}

function deviceLang(): ShellLang {
  const code = Localization.getLocales()[0]?.languageCode?.toLowerCase();
  return code === "de" ? "de" : "en";
}

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

function AppBody() {
  const startUrl = useMemo(() => configuredUrl(), []);
  const lang = useMemo(() => deviceLang(), []);
  const copy = shellStrings(lang);
  const insets = useSafeAreaInsets();
  const webRef = useRef<WebView>(null);
  const browserRef = useRef<WebView>(null);
  const [loading, setLoading] = useState(true);
  const [blocked, setBlocked] = useState("");
  const [online, setOnline] = useState(true);
  const [canGoBack, setCanGoBack] = useState(false);
  const [browserUrl, setBrowserUrl] = useState<string | null>(null);
  const [browserCanGoBack, setBrowserCanGoBack] = useState(false);
  const [office, setOffice] = useState<PackedOffice>(() => packedOffice("potsdam"));
  const ready = isStartUrl(startUrl);

  useEffect(() => {
    AsyncStorage.getItem(CITY_CACHE_KEY).then((value) => {
      if (value) setOffice(packedOffice(value));
    }).catch(() => undefined);
  }, []);

  const refreshNetwork = useCallback(async () => {
    try {
      const state = await Network.getNetworkStateAsync();
      setOnline(Boolean(state.isConnected && state.isInternetReachable !== false));
    } catch {
      setOnline(false);
    }
  }, []);

  useEffect(() => {
    void refreshNetwork();
    const sub = AppState.addEventListener("change", (state) => {
      if (state === "active") void refreshNetwork();
    });
    return () => sub.remove();
  }, [refreshNetwork]);

  useEffect(() => {
    if (!loading) {
      void SplashScreen.hideAsync();
    }
  }, [loading]);

  useEffect(() => {
    if (!online) {
      setLoading(false);
      void SplashScreen.hideAsync();
    }
  }, [online]);

  useEffect(() => {
    const sub = BackHandler.addEventListener("hardwareBackPress", () => {
      if (browserUrl) {
        if (browserCanGoBack) {
          browserRef.current?.goBack();
          return true;
        }
        setBrowserUrl(null);
        return true;
      }
      if (canGoBack) {
        webRef.current?.goBack();
        return true;
      }
      BackHandler.exitApp();
      return true;
    });
    return () => sub.remove();
  }, [browserUrl, browserCanGoBack, canGoBack]);

  useEffect(() => {
    async function openFromLink(url: string | null) {
      if (!url || !ready) return;
      try {
        const parsed = new URL(url);
        const slug = parsed.pathname.split("/").filter(Boolean).pop()
          || parsed.host.split(".").shift();
        if (slug && slug !== "city") {
          setOffice(packedOffice(slug));
          await AsyncStorage.setItem(CITY_CACHE_KEY, slug);
        }
        const target = slug && slug !== "city" ? `${startUrl.replace(/\/$/, "")}/city/${slug}` : startUrl;
        webRef.current?.injectJavaScript(`window.location.href = ${JSON.stringify(target)}; true;`);
      } catch {
        return;
      }
    }
    const sub = Linking.addEventListener("url", (event) => {
      void openFromLink(event.url);
    });
    void Linking.getInitialURL().then((url) => void openFromLink(url));
    return () => sub.remove();
  }, [ready, startUrl]);

  async function warmupCache(citySlug: string) {
    await AsyncStorage.setItem(CITY_CACHE_KEY, citySlug);
    await AsyncStorage.setItem(WARMUP_KEY, "1");
    setOffice(packedOffice(citySlug));
    if (!ready || !online) return;
    const origin = startUrl.replace(/\/$/, "");
    webRef.current?.injectJavaScript(`
      (function(){
        var urls = ${JSON.stringify([
          "/",
          `/city/${citySlug}`,
          "/impressum",
          "/datenschutz",
          "/barrierefreiheit",
        ].map((path) => `${startUrl.replace(/\/$/, "")}${path}`))};
        urls.forEach(function(u){ fetch(u, { credentials: "omit", cache: "reload" }).catch(function(){}); });
        true;
      })();
    `);
    void origin;
  }

  async function scheduleDeadline(isoDate: string, cityName: string) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
    if (!match) return;
    const when = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]), 9, 0, 0);
    if (when.getTime() <= Date.now()) return;
    const permission = await Notifications.requestPermissionsAsync();
    if (!permission.granted) return;
    await Notifications.cancelAllScheduledNotificationsAsync();
    await Notifications.scheduleNotificationAsync({
      content: {
        title: lang === "de" ? "Anmeldefrist" : "Registration deadline",
        body: lang === "de"
          ? `Frist in ${cityName}: ${isoDate}`
          : `Deadline in ${cityName}: ${isoDate}`,
      },
      trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: when },
    });
  }

  /** Drittseiten nur https, direkt im System-WebView, ohne Custom Tabs und ohne /api/embed. */
  async function openInAppBrowser(rawUrl: string) {
    if (rawUrl.startsWith("mailto:") || rawUrl.startsWith("tel:")) {
      await Linking.openURL(rawUrl);
      return;
    }
    if (!isAllowed(rawUrl)) {
      setBlocked(rawUrl);
      return;
    }
    setBrowserUrl(rawUrl);
  }

  function onWebMessage(event: WebViewMessageEvent) {
    try {
      const message = JSON.parse(event.nativeEvent.data) as {
        type?: string;
        url?: string;
        slug?: string;
        cityName?: string;
        isoDate?: string;
      };
      if ((message.type === "openInAppBrowser" || message.type === "openExternalUrl") && typeof message.url === "string") {
        void openInAppBrowser(message.url);
      }
      if (message.type === "warmup") {
        void warmupCache(message.slug || message.cityName || office.slug);
      }
      if (message.type === "scheduleDeadline" && message.isoDate) {
        void scheduleDeadline(message.isoDate, message.cityName || office.cityName);
      }
    } catch {
      setBlocked("invalid-message");
    }
  }

  const showOffline = !online;

  return (
    <SafeAreaView style={styles.root} edges={["top", "bottom"]}>
      <StatusBar style="auto" backgroundColor="#0c6b52" />
      {showOffline ? (
        <ScrollView contentContainerStyle={styles.message} accessibilityLabel={copy.offlineTitle}>
          <Text style={styles.title} accessibilityRole="header">{copy.offlineTitle}</Text>
          <Text style={styles.text}>{copy.offlineBody}</Text>
          <Text style={styles.section}>{office.cityName}</Text>
          <Text style={styles.bold}>{copy.office}</Text>
          <Text style={styles.text}>{office.buergeramt.name}</Text>
          <Text style={styles.text}>{copy.street}: {office.buergeramt.street}</Text>
          <Text style={styles.text}>{office.buergeramt.zip} {office.buergeramt.place}</Text>
          <Text style={styles.text}>{copy.hours}: {office.buergeramt.hours}</Text>
          <Pressable accessibilityRole="link" accessibilityLabel={`${copy.phone} ${office.buergeramt.phone}`} onPress={() => Linking.openURL(`tel:${office.buergeramt.phone.replace(/\s/g, "")}`)}>
            <Text style={styles.link}>{copy.phone}: {office.buergeramt.phone}</Text>
          </Pressable>
          <Text style={[styles.bold, styles.topGap]}>{copy.advice}</Text>
          <Text style={styles.text}>{office.mbe.name}</Text>
          <Pressable accessibilityRole="link" accessibilityLabel={`${copy.phone} ${office.mbe.phone}`} onPress={() => Linking.openURL(`tel:${office.mbe.phone.replace(/\s/g, "")}`)}>
            <Text style={styles.link}>{copy.phone}: {office.mbe.phone}</Text>
          </Pressable>
          <Text style={[styles.bold, styles.topGap]}>{copy.emergency}</Text>
          {PACKED_EMERGENCY.map((item) => (
            <Pressable key={item.phone} accessibilityRole="link" accessibilityLabel={`${item[lang]} ${item.phone}`} onPress={() => Linking.openURL(`tel:${item.phone}`)}>
              <Text style={styles.link}>{item.phone} · {item[lang]}</Text>
            </Pressable>
          ))}
          <Pressable accessibilityRole="button" accessibilityLabel={copy.retry} style={styles.retry} onPress={() => void refreshNetwork()}>
            <Text style={styles.retryText}>{copy.retry}</Text>
          </Pressable>
        </ScrollView>
      ) : !ready ? (
        <View style={styles.message} accessibilityLabel={copy.noUrlTitle}>
          <Text style={styles.title} accessibilityRole="header">{copy.noUrlTitle}</Text>
          <Text style={styles.text}>{copy.noUrlBody}</Text>
        </View>
      ) : (
        <WebView
          ref={webRef}
          source={{ uri: startUrl }}
          style={styles.web}
          originWhitelist={["https://*", "mailto:*", "tel:*"]}
          mixedContentMode="never"
          javaScriptEnabled
          domStorageEnabled
          setSupportMultipleWindows={false}
          allowsBackForwardNavigationGestures
          startInLoadingState
          cacheEnabled
          thirdPartyCookiesEnabled={false}
          sharedCookiesEnabled={false}
          androidLayerType="hardware"
          allowsInlineMediaPlayback
          mediaPlaybackRequiresUserAction={false}
          onMessage={onWebMessage}
          onLoadStart={() => setLoading(true)}
          onLoadEnd={() => {
            setLoading(false);
            void warmupCache(office.slug);
          }}
          onNavigationStateChange={(nav) => setCanGoBack(nav.canGoBack)}
          onShouldStartLoadWithRequest={(request: WebViewNavigation) => {
            if (isInternalUrl(request.url, startUrl)) {
              setBlocked("");
              return true;
            }
            if (isAllowed(request.url)) {
              void openInAppBrowser(request.url);
            } else {
              setBlocked(request.url);
            }
            return false;
          }}
          renderLoading={() => (
            <View style={styles.loader} accessibilityLabel={copy.loading}>
              <ActivityIndicator size="large" color="#0c6b52" />
              <Text style={styles.text}>{copy.loading}</Text>
            </View>
          )}
          />
      )}
      {browserUrl ? (
        <View style={styles.browser} accessibilityLabel={copy.browser}>
          <View style={styles.browserBar}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={copy.back}
              onPress={() => {
                if (browserCanGoBack) browserRef.current?.goBack();
                else setBrowserUrl(null);
              }}
            >
              <Text style={styles.link}>{copy.back}</Text>
            </Pressable>
            <Pressable accessibilityRole="button" accessibilityLabel={copy.close} onPress={() => setBrowserUrl(null)}>
              <Text style={styles.link}>{copy.close}</Text>
            </Pressable>
          </View>
          <WebView
            ref={browserRef}
            source={{ uri: browserUrl }}
            style={styles.web}
            originWhitelist={["https://*", "mailto:*", "tel:*"]}
            javaScriptEnabled
            domStorageEnabled
            setSupportMultipleWindows={false}
            allowsBackForwardNavigationGestures
            onNavigationStateChange={(nav) => setBrowserCanGoBack(nav.canGoBack)}
            onShouldStartLoadWithRequest={(request: WebViewNavigation) => {
              if (request.url.startsWith("mailto:") || request.url.startsWith("tel:")) {
                void Linking.openURL(request.url);
                return false;
              }
              return isAllowed(request.url);
            }}
          />
        </View>
      ) : null}
      {loading && ready && online && (
        <View style={[styles.bar, { top: insets.top + 8 }]} pointerEvents="none" accessibilityLabel={copy.loading}>
          <ActivityIndicator color="#0c6b52" />
        </View>
      )}
      {blocked !== "" && (
        <View style={styles.banner} accessibilityRole="alert">
          <Text style={styles.bannerText}>{copy.blocked}</Text>
          <Pressable accessibilityRole="button" accessibilityLabel={copy.close} onPress={() => setBlocked("")}>
            <Text style={styles.bannerBtn}>{copy.close}</Text>
          </Pressable>
        </View>
      )}
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AppBody />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0c6b52" },
  web: { flex: 1, backgroundColor: "#fffdf8" },
  loader: { ...StyleSheet.absoluteFillObject, alignItems: "center", justifyContent: "center", backgroundColor: "#0c6b52", gap: 12 },
  bar: { position: "absolute", alignSelf: "center" },
  message: { flexGrow: 1, justifyContent: "flex-start", padding: 24, backgroundColor: "#f3efe6" },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 12, color: "#1c1915" },
  text: { fontSize: 16, lineHeight: 24, color: "#1c1915" },
  bold: { fontSize: 16, fontWeight: "700", color: "#1c1915", marginTop: 4 },
  section: { fontSize: 20, fontWeight: "700", marginTop: 16, marginBottom: 8, color: "#0c6b52" },
  link: { fontSize: 16, lineHeight: 28, color: "#084c3b", fontWeight: "700" },
  topGap: { marginTop: 16 },
  retry: { marginTop: 24, minHeight: 48, alignItems: "center", justifyContent: "center", backgroundColor: "#0c6b52", borderRadius: 12 },
  retryText: { color: "#f4fff9", fontWeight: "700", fontSize: 16 },
  banner: { padding: 12, backgroundColor: "#fff4e5" },
  bannerText: { color: "#6b3700", fontWeight: "700" },
  bannerBtn: { marginTop: 8, color: "#084c3b", fontWeight: "700" },
  browser: { ...StyleSheet.absoluteFillObject, backgroundColor: "#f3efe6", zIndex: 20 },
  browserBar: { flexDirection: "row", justifyContent: "space-between", paddingHorizontal: 16, paddingVertical: 10, backgroundColor: "#fffdf8", borderBottomWidth: 1, borderBottomColor: "#e4dccf" },
});
