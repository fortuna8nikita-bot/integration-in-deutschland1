import { BookOpen, FolderOpen, Home, LifeBuoy } from "lucide-react";
import { t, type Lang } from "@/lib/i18n";

export type AppTab = "home" | "letter" | "notes" | "help";

const items = [
  { id: "home", key: "ui.home", icon: Home },
  { id: "letter", key: "ui.letter", icon: BookOpen },
  { id: "notes", key: "ui.notes", icon: FolderOpen },
  { id: "help", key: "ui.help", icon: LifeBuoy },
] as const;

export function BottomNav({ active, lang, onSelect, placement = "bottom" }: {
  active: AppTab;
  lang: Lang;
  onSelect: (tab: AppTab) => void;
  placement?: "top" | "bottom";
}) {
  if (placement === "top") {
    return (
      <nav className="mb-6 flex gap-2 overflow-x-auto border-b border-line pb-3" aria-label={t("ui.home", lang)}>
        {items.map(({ id, key, icon: Icon }) => (
          <button
            key={id}
            type="button"
            className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-card px-4 text-sm font-bold ${
              active === id ? "bg-primary text-primary-fg" : "border border-line bg-surface text-fg"
            }`}
            onClick={() => onSelect(id)}
            aria-current={active === id ? "page" : undefined}
          >
            <Icon className="size-5" aria-hidden />
            {t(key, lang)}
          </button>
        ))}
      </nav>
    );
  }

  return (
    <nav className="fixed inset-x-0 bottom-0 z-10 border-t border-line bg-surface pb-safe" aria-label={t("ui.home", lang)}>
      <ul className="mx-auto grid max-w-xl grid-cols-4">
        {items.map(({ id, key, icon: Icon }) => (
          <li key={id}>
            <button
              className={`flex min-h-16 w-full flex-col items-center justify-center gap-1 text-xs font-bold ${active === id ? "text-primary" : "text-muted"}`}
              onClick={() => onSelect(id)}
              aria-current={active === id ? "page" : undefined}
              aria-label={t(key, lang)}
            >
              <Icon className="size-5" aria-hidden />
              {t(key, lang)}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}