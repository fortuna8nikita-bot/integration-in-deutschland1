export type NativeOfflineData = {
  checklist: {
    service: string | null;
    checked: Record<string, boolean>;
    moveIn: string;
    services: {
      id: string;
      title: string;
      sub: string;
      steps: string[];
      docs: { id: string; name: string; note: string; hint: string }[];
    }[];
  };
  glossary: { id: string; term: string; translation: string; explanation: string }[];
};

type NativeMessage =
  | { type: "warmup"; cityName: string; slug: string; offlineData: NativeOfflineData }
  | { type: "scheduleDeadline"; isoDate: string; cityName: string; taskId?: string; taskLabel?: string }
  | { type: "ready" };

export function postNative(message: NativeMessage) {
  const bridge = (window as Window & { ReactNativeWebView?: { postMessage: (value: string) => void } }).ReactNativeWebView;
  if (!bridge) return;
  bridge.postMessage(JSON.stringify(message));
}
