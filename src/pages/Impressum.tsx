import { LegalPageLayout } from "@/pages/LegalPageLayout";
import type { LegalPageId } from "@/pages/types";
import type { Lang } from "@/lib/i18n";

export function Impressum({ lang, onClose }: { lang: Lang; onClose: () => void }) {
  return (
    <LegalPageLayout
      title="legal.impressum.title"
      lang={lang}
      onClose={onClose}
      sections={[
        { heading: "legal.operator.heading", body: "legal.operator" },
        { heading: "legal.contact", body: "legal.product" },
      ]}
    />
  );
}

export const impressumPageId: LegalPageId = "impressum";