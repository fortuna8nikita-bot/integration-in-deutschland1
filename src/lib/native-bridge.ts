type NativeMessage =
  | { type: "warmup"; cityName: string; slug: string }
  | { type: "scheduleDeadline"; isoDate: string; cityName: string }
  | { type: "ready" };

export function postNative(message: NativeMessage) {
  const bridge = (window as Window & { ReactNativeWebView?: { postMessage: (value: string) => void } }).ReactNativeWebView;
  if (!bridge) return;
  bridge.postMessage(JSON.stringify(message));
}
