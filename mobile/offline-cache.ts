import type { PackedOffice } from "./offline-pack";

export type OfflineChecklistDocument = {
  id: string;
  name: string;
  note: string;
  hint: string;
};

export type OfflineChecklistService = {
  id: string;
  title: string;
  sub: string;
  steps: string[];
  docs: OfflineChecklistDocument[];
};

export type OfflineWebContent = {
  checklist: {
    service: string | null;
    checked: Record<string, boolean>;
    moveIn: string;
    services: OfflineChecklistService[];
  };
  glossary: {
    id: string;
    term: string;
    translation: string;
    explanation: string;
  }[];
};

export type OfflineCacheSnapshot = OfflineWebContent & {
  version: 1;
  city: PackedOffice;
  emergencyNumbers: readonly { phone: string; de: string; en: string }[];
};

export function buildOfflineCacheScript(snapshot: OfflineCacheSnapshot) {
  const payload = JSON.stringify(snapshot)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");

  return `
    (function() {
      var payload = ${payload};
      try {
        window.localStorage.setItem("bb-helfer-offline-v1", JSON.stringify(payload));
        window.localStorage.setItem("brandenburg_helfer_city", payload.city.cityName);
      } catch (error) {
        console.error("Offline localStorage preload failed.", error);
      }

      if (!window.indexedDB) {
        console.error("Offline IndexedDB preload failed: IndexedDB is unavailable.");
        return true;
      }

      var request;
      try {
        request = window.indexedDB.open("bb-helfer-offline", 1);
      } catch (error) {
        console.error("Offline IndexedDB preload failed.", error);
        return true;
      }

      request.onupgradeneeded = function() {
        var db = request.result;
        if (!db.objectStoreNames.contains("snapshots")) {
          db.createObjectStore("snapshots");
        }
      };
      request.onerror = function() {
        console.error("Offline IndexedDB open failed.", request.error);
      };
      request.onsuccess = function() {
        var db = request.result;
        var transaction;
        try {
          transaction = db.transaction("snapshots", "readwrite");
          transaction.objectStore("snapshots").put(payload, "current");
        } catch (error) {
          db.close();
          console.error("Offline IndexedDB write failed.", error);
          return;
        }
        transaction.oncomplete = function() {
          db.close();
        };
        transaction.onerror = function() {
          db.close();
          console.error("Offline IndexedDB write failed.", transaction.error);
        };
        transaction.onabort = function() {
          db.close();
          console.error("Offline IndexedDB write aborted.", transaction.error);
        };
      };
    })();
    true;
  `;
}
