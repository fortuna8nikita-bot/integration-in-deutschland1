export type OfflineCity = {
  cityName: string;
  slug: string;
  address: string;
  phone: string;
  hours: string;
  url: string;
  emergency: { phone: string; label: string }[];
};

export function registerOfflineWorker(): void {
  if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
  void navigator.serviceWorker.register("/sw.js").catch(() => undefined);
}

export function cacheSelectedCity(payload: OfflineCity): void {
  if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
  const send = () => {
    navigator.serviceWorker.controller?.postMessage({ type: "cache-city", payload });
  };
  void navigator.serviceWorker.ready.then(send).catch(() => undefined);
}
