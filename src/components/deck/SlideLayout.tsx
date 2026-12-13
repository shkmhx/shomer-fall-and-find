import { createContext, useContext, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type SlideMeta = { index: number; total: number };
export const SlideMetaContext = createContext<SlideMeta>({ index: 0, total: 1 });

export function BrandMark({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-4", className)}>
      <span className="relative flex h-5 w-5 items-center justify-center">
        <span className="absolute inset-0 rounded-full bg-signal opacity-30" />
        <span className="h-2.5 w-2.5 rounded-full bg-signal" />
      </span>
      <span className="font-display text-[30px] font-bold leading-none tracking-tight">שומר</span>
      <span className="slide-chrome tracking-[0.3em] text-muted-foreground">SHOMER</span>
    </div>
  );
}

export function SlideLayout({
  children,
  section,
  className,
  chrome = true,
  bg = "ink",
  footerText = "ענוד ושכח · מצגת למשקיעים",
}: {
  children: ReactNode;
  section?: string;
  className?: string;
  chrome?: boolean;
  bg?: "ink" | "flip" | "none";
  footerText?: string;
}) {
  const { index, total } = useContext(SlideMetaContext);
  return (
    <div
      dir="rtl"
      className={cn(
        "slide-content grain",
        bg === "flip" && "bg-ink-flip",
        bg === "none" && "slide-bg-solid",
        className,
      )}
    >
      {children}
      {chrome && (
        <>
          <div className="pointer-events-none absolute inset-x-[110px] top-[56px] z-20 flex items-center justify-between">
            <BrandMark />
            {section && (
              <span className="slide-kicker text-muted-foreground">{section}</span>
            )}
          </div>
          <div className="pointer-events-none absolute inset-x-[110px] bottom-[48px] z-20 flex items-center justify-between text-muted-foreground">
            <span className="slide-footer">{footerText}</span>
            <span className="slide-page font-medium tabular-nums">
              {String(index + 1).padStart(2, "0")}
              <span className="mx-2 opacity-40">/</span>
              {String(total).padStart(2, "0")}
            </span>
          </div>
        </>
      )}
    </div>
  );
}

export function Kicker({ children, tone = "signal" }: { children: ReactNode; tone?: "signal" | "safe" }) {
  return (
    <div className={cn("slide-kicker flex items-center gap-4", tone === "signal" ? "text-signal" : "text-safe")}>
      <span className={cn("h-[3px] w-14 rounded-full", tone === "signal" ? "bg-signal" : "bg-safe")} />
      {children}
    </div>
  );
}

export function Source({ children }: { children: ReactNode }) {
  return <p className="slide-footer text-muted-foreground/80">מקור: {children}</p>;
}

export function Placeholder({ children }: { children: ReactNode }) {
  return <span className="placeholder-chip">{children}</span>;
}
