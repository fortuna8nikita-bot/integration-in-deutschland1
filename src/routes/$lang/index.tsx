import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/routes/index";

export const Route = createFileRoute("/$lang/")({
  component: LocaleHome,
});

function LocaleHome() {
  return <HomePage />;
}
