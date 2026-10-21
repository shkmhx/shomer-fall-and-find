import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { SlideMetaContext } from "@/components/deck/SlideLayout";
import { slides } from "@/components/deck/registry";

export const Route = createFileRoute("/print")({
  head: () => ({
    meta: [
      { title: "שומר — גרסת הדפסה של המצגת" },
      { name: "description", content: "כל שקפי מצגת שומר בעמוד אחד, מוכנים להדפסה או לשמירה כ-PDF." },
      { property: "og:title", content: "שומר — גרסת הדפסה" },
      { property: "og:description", content: "כל שקפי מצגת שומר, מוכנים לשמירה כ-PDF." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PrintPage,
});

function PrintPage() {
  useEffect(() => {
    const t = setTimeout(() => window.print(), 1200);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="static-slides flex flex-col items-center gap-8 bg-stage py-8 print:gap-0 print:py-0">
      <p className="no-print text-sm text-muted-foreground">בחלון ההדפסה בחרו "שמירה כ-PDF".</p>
      {slides.map((s, i) => (
        <div key={s.id} className="print-slide">
          <SlideMetaContext.Provider value={{ index: i, total: slides.length }}>
            <s.Component />
          </SlideMetaContext.Provider>
        </div>
      ))}
    </div>
  );
}
