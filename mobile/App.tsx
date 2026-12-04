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
import { buildOfflineCacheScript, type OfflineCacheSnapshot, type OfflineWebContent } from "./offline-cache";
import { isAllowed, isInternalUrl, isStartUrl } from "./policy";
import { packedOffice, PACKED_EMERGENCY, PACKED_OFFICES, type PackedOffice } from "./offline-pack";
import { shellLanguageFor, shellStrings } from "./i18n";

void SplashScreen.preventAutoHideAsync();

const CITY_CACHE_KEY = "bb-helfer-city-slug";
const WARMUP_KEY = "bb-helfer-warmup-done";
const OFFLINE_CACHE_KEY = "bb-helfer-offline-snapshot";
const DEADLINE_NOTIFICATION_MAP_KEY = "bb-helfer-deadline-notification-map";

function configuredUrl() {
  const fromEnv = process.env.EXPO_PUBLIC_APP_URL;
  const fromExtra = Constants.expoConfig?.extra?.appUrl;
  const raw = (typeof fromEnv === "string" && fromEnv) || (typeof fromExtra === "string" && fromExtra) || "";
  return raw.trim();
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
  const lang = useMemo(() => {
    const locale = Localization.getLocales()[0];
    return shellLanguageFor(locale?.languageCode || locale?.languageTag);
  }, []);
  const copy = shellStrings(lang);
  const insets = useSafeAreaInsets();
  const webRef = useRef<WebView>(null);
  const browserRef = useRef<WebView>(null);
  const [loading, setLoading] = useState(true);
  const [blocked, setBlocked] = useState("");
  const [online, setOnline] = useState(true);
  const [hasLoadedOnce, setHasLoadedOnce] = useState(false);
  const [firstLoadFailed, setFirstLoadFailed] = useState(false);
  const [offlineCacheRetryAttempted, setOfflineCacheRetryAttempted] = useState(false);
  const [retryAfterProbe, setRetryAfterProbe] = useState(false);
  const [canGoBack, setCanGoBack] = useState(false);
  const [browserUrl, setBrowserUrl] = useState<string | null>(null);
  const [browserCanGoBack, setBrowserCanGoBack] = useState(false);
  const [office, setOffice] = useState<PackedOffice>(() => packedOffice("potsdam"));
  const [offlineSnapshot, setOfflineSnapshot] = useState<OfflineCacheSnapshot | null>(null);
  const ready = isStartUrl(startUrl);

  useEffect(() => {
    AsyncStorage.getItem(CITY_CACHE_KEY).then((value) => {
      if (value) setOffice(packedOffice(value));
    }).catch((error: unknown) => {
      console.error("Could not restore the cached city.", error);
    });
    AsyncStorage.getItem(OFFLINE_CACHE_KEY).then((value) => {
      if (!value) return;
      try {
        const snapshot = JSON.parse(value) as OfflineCacheSnapshot;
        if (snapshot.version !== 1 || !snapshot.city?.slug) {
          throw new Error("Offline snapshot has an unsupported shape.");
        }
        setOfflineSnapshot(snapshot);
        setOffice(packedOffice(snapshot.city.slug));
      } catch (error) {
        console.error("Could not restore the offline snapshot.", error);
      }
    }).catch((error: unknown) => {
      console.error("Could not read the offline snapshot.", error);
    });
  }, []);

  const refreshNetwork = useCallback(async () => {
    try {
      const state = await Network.getNetworkStateAsync();
      const connected = Boolean(state.isConnected && state.isInternetReachable !== false);
      setOnline(connected);
      return connected;
    } catch (error) {
      setOnline(false);
      console.error("Could not check network connectivity.", error);
      return false;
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
    const sub = Notifications.addNotificationResponseReceivedListener((response) => {
      const data = response.notification.request.content.data as {
        citySlug?: string;
        taskId?: string;
      };
      if (!ready) return;
      const citySlug = data.citySlug;
      const target = citySlug
        ? `${startUrl.replace(/\/$/, "")}/city/${citySlug}`
        : `${startUrl.replace(/\/$/, "")}/`;
      webRef.current?.injectJavaScript(`window.location.href = ${JSON.stringify(target)}; true;`);
    });
    return () => sub.remove();
  }, [ready, startUrl]);

  useEffect(() => {
    if (!ready) {
      void SplashScreen.hideAsync();
      return;
    }
    if (!loading) {
      void SplashScreen.hideAsync();
    }
  }, [loading, ready]);

  useEffect(() => {
    if (!online) {
      setLoading(false);
      void SplashScreen.hideAsync();
    }
  }, [online]);

  useEffect(() => {
    if (!retryAfterProbe) return;
    webRef.current?.reload();
    setRetryAfterProbe(false);
  }, [retryAfterProbe, online]);

  useEffect(() => {
    if (online || hasLoadedOnce || !firstLoadFailed || offlineCacheRetryAttempted) return;
    setOfflineCacheRetryAttempted(true);
    webRef.current?.reload();
  }, [online, hasLoadedOnce, firstLoadFailed, offlineCacheRetryAttempted]);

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
        const segments = parsed.pathname.split("/").filter(Boolean);
        const cityIndex = segments.indexOf("city");
        let target = `${startUrl.replace(/\/$/, "")}${parsed.pathname}`;
        if (cityIndex >= 0) {
          const slug = segments[cityIndex + 1];
          const officeMatch = PACKED_OFFICES.find((item) => item.slug === slug);
          if (officeMatch) {
            setOffice(officeMatch);
            await AsyncStorage.setItem(CITY_CACHE_KEY, officeMatch.slug);
          } else {
            target = startUrl;
          }
        }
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

  async function warmupCache(citySlug: string, webContent?: OfflineWebContent) {
    const selectedOffice = packedOffice(citySlug || office.slug);
    await AsyncStorage.setItem(CITY_CACHE_KEY, selectedOffice.slug);
    setOffice(selectedOffice);
    if (webContent) {
      const snapshot: OfflineCacheSnapshot = {
        version: 1,
        city: selectedOffice,
        emergencyNumbers: PACKED_EMERGENCY,
        ...webContent,
      };
      setOfflineSnapshot(snapshot);
      await AsyncStorage.setItem(OFFLINE_CACHE_KEY, JSON.stringify(snapshot));
      webRef.current?.injectJavaScript(buildOfflineCacheScript(snapshot));
    }
    if (!ready || !online) return;
    const previousWarmupSlug = await AsyncStorage.getItem(WARMUP_KEY);
    if (previousWarmupSlug === selectedOffice.slug) return;
    await AsyncStorage.setItem(WARMUP_KEY, selectedOffice.slug);
    webRef.current?.injectJavaScript(`
      (function(){
        var urls = ${JSON.stringify([
          "/",
          `/city/${selectedOffice.slug}`,
          "/impressum",
          "/datenschutz",
          "/barrierefreiheit",
        ].map((path) => `${startUrl.replace(/\/$/, "")}${path}`))};
        urls.forEach(function(u){
          fetch(u, { credentials: "omit", cache: "reload" }).catch(function(error){
            console.warn("Could not preload offline page:", u, error);
          });
        });
        true;
      })();
    `);
  }

  async function retryWebView() {
    setFirstLoadFailed(false);
    setLoading(true);
    setOfflineCacheRetryAttempted(true);
    await refreshNetwork();
    setRetryAfterProbe(true);
  }

  async function scheduleDeadline(
    isoDate: string,
    taskId: string,
    taskLabel: string,
    cityName: string,
  ) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
    if (!match) return;
    const when = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]), 9, 0, 0);
    if (when.getTime() <= Date.now()) return;
    const permission = await Notifications.requestPermissionsAsync();
    if (!permission.granted) return;
    const rawMap = await AsyncStorage.getItem(DEADLINE_NOTIFICATION_MAP_KEY);
    const map = rawMap ? JSON.parse(rawMap) as Record<string, string> : {};
    const previousId = map[taskId];
    if (previousId) {
      await Notifications.cancelScheduledNotificationAsync(previousId);
    }
    const notificationId = await Notifications.scheduleNotificationAsync({
      content: {
        title: taskLabel,
        body: lang === "de"
          ? `Frist in ${cityName}: ${isoDate}`
          : `Deadline in ${cityName}: ${isoDate}`,
        data: { taskId, citySlug: office.slug },
      },
      trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: when },
    });
    map[taskId] = notificationId;
    await AsyncStorage.setItem(DEADLINE_NOTIFICATION_MAP_KEY, JSON.stringify(map));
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
        taskId?: string;
        taskLabel?: string;
        offlineData?: OfflineWebContent;
      };
      if ((message.type === "openInAppBrowser" || message.type === "openExternalUrl") && typeof message.url === "string") {
        void openInAppBrowser(message.url);
      }
      if (message.type === "warmup") {
        void warmupCache(message.slug || message.cityName || office.slug, message.offlineData).catch((error: unknown) => {
          console.error("Could not save offline app data.", error);
        });
      }
      if (message.type === "scheduleDeadline" && message.isoDate) {
        void scheduleDeadline(
          message.isoDate,
          message.taskId || "anmeldung",
          message.taskLabel || (lang === "de" ? "Anmeldefrist" : "Registration deadline"),
          message.cityName || office.cityName,
        );
      }
    } catch {
      setBlocked("invalid-message");
    }
  }

  const showOffline = firstLoadFailed && !hasLoadedOnce;

  return (
    <SafeAreaView style={styles.root} edges={["top", "bottom"]}>
      <StatusBar style="auto" backgroundColor="#0c6b52" />
      {!ready ? (
        <View style={styles.message} accessibilityLabel={copy.noUrlTitle}>
          <Text style={styles.title} accessibilityRole="header">{copy.noUrlTitle}</Text>
          <Text style={styles.text}>{copy.noUrlBody}</Text>
        </View>
      ) : (
        <View style={styles.webContainer}>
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
            cacheMode={online ? "LOAD_DEFAULT" : "LOAD_CACHE_ELSE_NETWORK"}
            thirdPartyCookiesEnabled={false}
            sharedCookiesEnabled={false}
            androidLayerType="hardware"
            allowsInlineMediaPlayback
            mediaPlaybackRequiresUserAction
            onMessage={onWebMessage}
            onLoadStart={() => setLoading(true)}
            onLoad={() => {
              setHasLoadedOnce(true);
              setFirstLoadFailed(false);
            }}
            onError={(event) => {
              if (!hasLoadedOnce) {
                setFirstLoadFailed(true);
                setLoading(false);
              }
              console.error("WebView navigation failed.", event.nativeEvent);
            }}
            onHttpError={(event) => {
              setFirstLoadFailed(true);
              setLoading(false);
              console.error("WebView HTTP error.", event.nativeEvent);
            }}
            onOpenWindow={(event) => {
              void openInAppBrowser(event.nativeEvent.targetUrl);
            }}
            onLoadEnd={() => {
              setLoading(false);
              void warmupCache(office.slug).catch((error: unknown) => {
                console.error("Could not warm the WebView cache.", error);
              });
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
          {showOffline && (
            <ScrollView style={styles.offlineOverlay} contentContainerStyle={styles.message} accessibilityLabel={copy.offlineTitle}>
              <Text style={styles.title} accessibilityRole="header">{copy.offlineTitle}</Text>
              <Text style={styles.text}>{copy.offlineBody}</Text>
              <Text style={styles.section}>{office.cityName}</Text>
              {office.fallback ? <Text style={styles.bold}>Beispieldaten</Text> : null}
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
              {(offlineSnapshot?.emergencyNumbers ?? PACKED_EMERGENCY).map((item) => (
                <Pressable key={item.phone} accessibilityRole="link" accessibilityLabel={`${item[lang]} ${item.phone}`} onPress={() => Linking.openURL(`tel:${item.phone}`)}>
                  <Text style={styles.link}>{item.phone} · {item[lang]}</Text>
                </Pressable>
              ))}
              {offlineSnapshot?.checklist.services && (
                <>
                  <Text style={[styles.bold, styles.topGap]}>{copy.checklist}</Text>
                  {offlineSnapshot.checklist.services
                    .filter((service) => !offlineSnapshot.checklist.service || service.id === offlineSnapshot.checklist.service)
                    .map((service) => (
                      <View key={service.id} style={styles.offlineService}>
                        <Text style={styles.bold}>{service.title}</Text>
                        {service.docs.map((doc) => {
                          const checked = Boolean(offlineSnapshot.checklist.checked[`${service.id}:${doc.id}`]);
                          return (
                            <Text key={doc.id} style={styles.text}>
                              {checked ? "[x]" : "[ ]"} {doc.name}
                            </Text>
                          );
                        })}
                        {service.steps.map((step, index) => (
                          <Text key={`${service.id}-step-${index}`} style={styles.text}>
                            {index + 1}. {step}
                          </Text>
                        ))}
                      </View>
                    ))}
                </>
              )}
              <Pressable accessibilityRole="button" accessibilityLabel={copy.retry} style={styles.retry} onPress={() => void retryWebView()}>
                <Text style={styles.retryText}>{copy.retry}</Text>
              </Pressable>
            </ScrollView>
          )}
        </View>
      )}
      {browserUrl ? (
        <View style={styles.browser} accessibilityLabel={copy.browser}>
          <View style={[styles.browserBar, { paddingTop: insets.top }]}>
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
  webContainer: { flex: 1 },
  web: { flex: 1, backgroundColor: "#fffdf8" },
  offlineOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: "#f3efe6", zIndex: 10 },
  offlineService: { marginTop: 12, gap: 4 },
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
