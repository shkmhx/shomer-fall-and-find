import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, LayoutGrid, Printer, Shrink, X } from "lucide-react";
import { AccountControl } from "@/components/auth/AccountControl";
import { cn } from "@/lib/utils";
import { ScaledSlide } from "./ScaledSlide";
import { SlideMetaContext } from "./SlideLayout";
import { slides } from "./registry";

export function DeckViewer({ index: rawIndex, onChange }: { index: number; onChange: (i: number) => void }) {
  const total = slides.length;
  const index = Math.max(0, Math.min(total - 1, rawIndex));
  const current = slides[index]!;
  const [grid, setGrid] = useState(false);
  const [isFs, setIsFs] = useState(false);
  const [idle, setIdle] = useState(false);
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const touchX = useRef<number | null>(null);

  const go = useCallback(
    (i: number) => onChange(Math.max(0, Math.min(total - 1, i))),
    [onChange, total],
  );
  const next = useCallback(() => go(index + 1), [go, index]);
  const prev = useCallback(() => go(index - 1), [go, index]);

  const toggleFs = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen?.();
  }, []);

  useEffect(() => {
    const onFs = () => setIsFs(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  useEffect(() => {
    document.title = `${index + 1}/${total} — ${current.title}`;
  }, [index, total, current.title]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "VIDEO" && (e.key === " " || e.key.startsWith("Arrow"))) return;
      if (e.key === "Escape" && grid) return setGrid(false);
      if (e.key === "g" || e.key === "G" || e.key === "ע") return setGrid((g) => !g);
      if (e.key === "f" || e.key === "F" || e.key === "כ" || e.key === "F5") {
        e.preventDefault();
        return toggleFs();
      }
      if (grid) return;
      // RTL deck: left arrow moves forward.
      if (["ArrowLeft", "ArrowDown", "PageDown", " ", "Enter"].includes(e.key)) {
        e.preventDefault();
        next();
      } else if (["ArrowRight", "ArrowUp", "PageUp", "Backspace"].includes(e.key)) {
        e.preventDefault();
        prev();
      } else if (e.key === "Home") go(0);
      else if (e.key === "End") go(total - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [grid, next, prev, go, total, toggleFs]);

  const poke = useCallback(() => {
    setIdle(false);
    if (idleTimer.current) clearTimeout(idleTimer.current);
    idleTimer.current = setTimeout(() => setIdle(true), 2600);
  }, []);
  useEffect(() => {
    poke();
    return () => {
      if (idleTimer.current) clearTimeout(idleTimer.current);
    };
  }, [poke]);

  const { Component } = current;
  // Memoized so control-bar state changes never re-render (and re-animate) the slide.
  const slideNode = useMemo(
    () => (
      <SlideMetaContext.Provider value={{ index, total }}>
        <div key={index}>
          <Component />
        </div>
      </SlideMetaContext.Provider>
    ),
    [Component, index, total],
  );

  return (
    <div
      dir="rtl"
      className={cn("fixed inset-0 bg-stage", isFs && idle && "cursor-none")}
      onMouseMove={poke}
      onTouchStart={(e) => {
        touchX.current = e.touches[0]?.clientX ?? null;
        poke();
      }}
      onTouchEnd={(e) => {
        if (touchX.current == null) return;
        const dx = (e.changedTouches[0]?.clientX ?? touchX.current) - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) < 50) return;
        if (dx < 0) next();
        else prev();
      }}
    >
      <div className={cn("absolute inset-0", !isFs && "p-4 pb-24 md:p-8 md:pb-28")}>
        <ScaledSlide>{slideNode}</ScaledSlide>
      </div>

      {!isFs && <AccountControl />}

      {/* progress */}
      <div className="absolute inset-x-0 top-0 h-[3px] bg-muted">
        <div
          className="bg-signal-gradient h-full transition-all duration-500"
          style={{ width: `${((index + 1) / total) * 100}%`, marginInlineStart: 0 }}
        />
      </div>

      {/* controls */}
      <div
        className={cn(
          "no-print absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full border border-border bg-card/85 p-1.5 shadow-2xl backdrop-blur-md transition-opacity duration-300",
          isFs && idle ? "pointer-events-none opacity-0" : "opacity-100",
        )}
      >
        <CtrlButton label="הקודם" onClick={prev} disabled={index === 0}>
          <ChevronRight size={20} />
        </CtrlButton>
        <span dir="ltr" className="min-w-[78px] text-center text-sm font-medium tabular-nums text-muted-foreground">
          {index + 1} / {total}
        </span>
        <CtrlButton label="הבא" onClick={next} disabled={index === total - 1}>
          <ChevronLeft size={20} />
        </CtrlButton>
        <span className="mx-1 h-6 w-px bg-border" />
        <CtrlButton label="כל השקפים (G)" onClick={() => setGrid(true)}>
          <LayoutGrid size={18} />
        </CtrlButton>
        <CtrlButton label={isFs ? "יציאה ממסך מלא" : "מסך מלא (F)"} onClick={toggleFs}>
          {isFs ? <Shrink size={18} /> : <Expand size={18} />}
        </CtrlButton>
        <a
          href="/print"
          target="_blank"
          rel="noreferrer"
          aria-label="הדפסה / PDF"
          title="הדפסה / PDF"
          className="flex h-10 w-10 items-center justify-center rounded-full text-foreground/80 transition-colors hover:bg-secondary hover:text-foreground"
        >
          <Printer size={18} />
        </a>
      </div>

      {grid && (
        <div className="absolute inset-0 z-50 overflow-y-auto bg-stage/95 backdrop-blur-sm">
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-stage/90 px-8 py-5 backdrop-blur">
            <h2 className="font-display text-2xl font-bold">כל השקפים</h2>
            <CtrlButton label="סגירה" onClick={() => setGrid(false)}>
              <X size={20} />
            </CtrlButton>
          </div>
          <div className="static-slides grid grid-cols-1 gap-6 p-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {slides.map((s, i) => (
              <button
                key={s.id}
                onClick={() => {
                  go(i);
                  setGrid(false);
                }}
                className={cn(
                  "group text-start",
                )}
              >
                <div
                  className={cn(
                    "aspect-video overflow-hidden rounded-xl border-2 transition-all",
                    i === index ? "border-signal glow-signal" : "border-border group-hover:border-safe",
                  )}
                >
                  <ScaledSlide>
                    <SlideMetaContext.Provider value={{ index: i, total }}>
                      <s.Component />
                    </SlideMetaContext.Provider>
                  </ScaledSlide>
                </div>
                <div className="mt-2 flex items-center gap-2 text-sm">
                  <span className="tabular-nums text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-medium">{s.title}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function CtrlButton({
  children,
  label,
  onClick,
  disabled,
}: {
  children: React.ReactNode;
  label: string;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      disabled={disabled}
      className="flex h-10 w-10 items-center justify-center rounded-full text-foreground/80 transition-colors hover:bg-secondary hover:text-foreground disabled:pointer-events-none disabled:opacity-30"
    >
      {children}
    </button>
  );
}
