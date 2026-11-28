import { LegalPageLayout } from "@/pages/LegalPageLayout";
import type { Lang } from "@/lib/i18n";

export function CookieRichtlinie({ lang, onClose }: { lang: Lang; onClose: () => void }) {
  return (
    <LegalPageLayout
      title="legal.cookies.title"
      lang={lang}
      onClose={onClose}
      sections={[
        { heading: "legal.cookie.storage.heading", body: "legal.cookies.noCookies" },
        { heading: "legal.cookie.purpose.heading", body: "legal.cookie.purpose" },
        { heading: "legal.cookie.duration.heading", body: "legal.cookies.duration" },
        { heading: "legal.cookie.basis.heading", body: "legal.cookie.basis" },
        { body: "legal.cookies.withdraw" },
      ]}
    />
  );
}