import { Kicker, SlideLayout } from "./SlideLayout";

const TEAM = [
  { name: "מיתר", role: "מצגת", initial: "מ" },
  { name: "ניב", role: "מקורות מידע", initial: "נ" },
  { name: "שהם", role: "סקר", initial: "ש" },
  { name: "טליה", role: "הרעיון", initial: "ט" },
];

/* 13 — Team */
export function TeamSlide() {
  return (
    <SlideLayout section="הצוות" bg="flip">
      <div className="absolute inset-x-[110px] top-[150px] text-center">
        <div className="rise flex justify-center" style={{ ["--d" as string]: 0 }}>
          <Kicker>מי עומד מאחורי שומר</Kicker>
        </div>
        <h2 className="slide-title rise mt-6" style={{ ["--d" as string]: 1 }}>
          ארבעה אנשים, ארבעה תפקידים — <span className="text-signal-gradient">רעיון אחד.</span>
        </h2>
      </div>

      <div className="absolute inset-x-[110px] top-[420px] flex items-start justify-between">
        {TEAM.map((person, i) => (
          <div
            key={person.name}
            className="rise flex w-[380px] flex-col items-center gap-9"
            style={{ ["--d" as string]: i + 2 }}
          >
            <div className="surface-card relative flex h-[280px] w-[280px] items-center justify-center rounded-full">
              <span className="absolute -inset-[14px] rounded-full border border-signal/25" />
              <span className="font-display text-[112px] font-bold leading-none text-signal-gradient">
                {person.initial}
              </span>
            </div>
            <div className="text-center">
              <p className="slide-card-title font-display font-bold">{person.name}</p>
              <p className="slide-caption mt-3 text-muted-foreground">{person.role}</p>
            </div>
          </div>
        ))}
      </div>

      <p
        className="slide-body rise absolute inset-x-[110px] top-[905px] text-center text-foreground/75"
        style={{ ["--d" as string]: 6 }}
      >
        שומר — ענוד ושכח.
      </p>
    </SlideLayout>
  );
}
