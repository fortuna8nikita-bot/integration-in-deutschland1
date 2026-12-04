import assert from "node:assert/strict";
import test from "node:test";
import { runInNewContext } from "node:vm";
import { buildOfflineCacheScript, type OfflineCacheSnapshot } from "./offline-cache.ts";

const snapshot: OfflineCacheSnapshot = {
  version: 1,
  city: {
    cityName: "Cottbus",
    slug: "cottbus",
    buergeramt: { name: "Bürgerservice", street: "Straße 1", zip: "03044", place: "Cottbus", hours: "Mo 9–12", phone: "0355 000" },
    mbe: { name: "Beratung", street: "Straße 2", zip: "03044", place: "Cottbus", hours: "Di 9–12", phone: "0355 111" },
  },
  emergencyNumbers: [{ phone: "110", de: "Polizei", en: "Police" }],
  checklist: {
    service: "anmeldung",
    checked: { "anmeldung:passport": true },
    moveIn: "",
    services: [{
      id: "anmeldung",
      title: "Anmeldung",
      sub: "Eine Wohnung anmelden",
      steps: ["Termin vereinbaren"],
      docs: [{ id: "passport", name: "Reisepass", note: "Original", hint: "Im Bürgeramt" }],
    }],
  },
  glossary: [{ id: "frist", term: "Frist", translation: "Deadline", explanation: "</script>" }],
};

test("offline preload writes its payload to localStorage and IndexedDB", () => {
  const script = buildOfflineCacheScript(snapshot);

  assert.match(script, /localStorage\.setItem\("bb-helfer-offline-v1"/);
  assert.match(script, /indexedDB\.open\("bb-helfer-offline", 1\)/);
  assert.match(script, /createObjectStore\("snapshots"\)/);
  assert.match(script, /objectStore\("snapshots"\)\.put\(payload, "current"\)/);
  assert.match(script, /brandenburg_helfer_city/);
});

test("offline preload persists city and the snapshot to both browser stores", async () => {
  const values = new Map<string, string>();
  let indexedValue: unknown;
  const transaction = {
    objectStore: () => ({
      put: (value: unknown) => {
        indexedValue = value;
      },
    }),
    oncomplete: null as (() => void) | null,
    onerror: null as (() => void) | null,
    onabort: null as (() => void) | null,
  };
  const database = {
    objectStoreNames: { contains: () => true },
    transaction: () => transaction,
    close: () => undefined,
  };
  const indexedDB = {
    open: () => {
      const request: {
        result: typeof database;
        error: Error | null;
        onupgradeneeded: (() => void) | null;
        onsuccess: (() => void) | null;
        onerror: (() => void) | null;
      } = {
        result: database,
        error: null,
        onupgradeneeded: null,
        onsuccess: null,
        onerror: null,
      };
      queueMicrotask(() => {
        request.onsuccess?.();
        queueMicrotask(() => transaction.oncomplete?.());
      });
      return request;
    },
  };

  runInNewContext(buildOfflineCacheScript(snapshot), {
    window: {
      localStorage: {
        setItem: (key: string, value: string) => values.set(key, value),
      },
      indexedDB,
    },
    console: { error: () => undefined },
  });
  await new Promise((resolve) => setImmediate(resolve));

  assert.equal(values.get("bb-helfer-offline-v1"), JSON.stringify(snapshot));
  assert.equal(values.get("brandenburg_helfer_city"), "Cottbus");
  assert.equal(JSON.stringify(indexedValue), JSON.stringify(snapshot));
});

test("offline preload escapes script-breaking glossary text", () => {
  const script = buildOfflineCacheScript(snapshot);

  assert.ok(script.includes("\\u003c/script>"));
  assert.equal(script.includes("</script>"), false);
});
