import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useCallback } from "react";
import { DeckViewer } from "@/components/deck/DeckViewer";
import { slides } from "@/components/deck/registry";

type Search = { slide?: number };

export const Route = createFileRoute("/")({
  validateSearch: (s: Record<string, unknown>): Search => {
    const n = Number(s["slide"]);
    return Number.isFinite(n) && n >= 1 ? { slide: Math.min(Math.floor(n), slides.length) } : {};
  },
  head: () => ({
    meta: [
      { title: "שומר — אפליקציית מצוקה חכמה לאנשים מבוגרים | מצגת למשקיעים" },
      {
        name: "description",
        content: "שומר: אפליקציית מצוקה חכמה שמזהה נפילה ומזעיקה עזרה אוטומטית, עם eSIM, עמידות IP68 וסוללה לשבועות.",
      },
      { property: "og:title", content: "שומר — אפליקציית מצוקה חכמה | מצגת למשקיעים" },
      {
        property: "og:description",
        content: "הגנה אקטיבית 24/7 לאנשים מבוגרים: זיהוי נפילה אוטומטי, שיחה קולית ללא טלפון, ענוד ושכח.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { slide } = Route.useSearch();
  const navigate = useNavigate({ from: "/" });
  const index = (slide ?? 1) - 1;
  const onChange = useCallback(
    (i: number) => navigate({ search: { slide: i + 1 }, replace: true }),
    [navigate],
  );
  return <DeckViewer index={index} onChange={onChange} />;
}
