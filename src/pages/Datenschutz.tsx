import { LegalPageLayout } from "@/pages/LegalPageLayout";
import type { Lang } from "@/lib/i18n";

export function Datenschutz({ lang, onClose }: { lang: Lang; onClose?: () => void }) {
  return (
    <LegalPageLayout
      title="legal.privacy.title"
      lang={lang}
      onClose={onClose}
      sections={[
        { body: "legal.privacy.art" },
        { heading: "legal.operator.heading", body: "legal.operator" },
        { heading: "legal.data.heading", body: "legal.privacy.data" },
        { heading: "legal.basis.heading", body: "legal.privacy.basis" },
        { heading: "legal.retention.heading", body: "legal.privacy.retention" },
        { heading: "legal.rights.heading", body: "legal.privacy.rights" },
        { heading: "legal.complaint.heading", body: "legal.privacy.complaint" },
        { heading: "legal.thirdparty.heading", body: "legal.privacy.thirdparty" },
        { heading: "legal.privacy.webview.heading", body: "legal.privacy.webview" },
      ]}
    />
  );
}