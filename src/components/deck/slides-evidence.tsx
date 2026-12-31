import { Kicker, SlideLayout, Source } from "./SlideLayout";

// Restored from the original problem slide; linked question data is pending.
const RESTORED_STATS = [
  { value: "28%–35%", label: "מבני 65+ נופלים בכל שנה", source: "WHO" },
  { value: "שעה+", label: "שכיבה על הרצפה — סף זמן קריטי המשפיע על חומרת הפגיעה והצורך באשפוז", source: "Nursing Older People, 2025" },
  { value: "8 ימים", label: "משך אשפוז ממוצע לבני 80+ לאחר נפילה ושכיבה ממושכת", source: "British Geriatrics Society" },
];

export function EvidenceSlide() {
  return (
    <SlideLayout section="פרק 01 · הנתונים" bg="flip">
      <div className="absolute inset-x-[110px] top-[175px]">
        <div className="rise" style={{ ["--d" as string]: 0 }}><Kicker>הנתונים שמאחורי הצורך</Kicker></div>
        <h2 className="slide-title rise mt-8" style={{ ["--d" as string]: 1 }}>
          אחרי נפילה, <span className="text-signal">כל דקה ללא עזרה חשובה.</span>
        </h2>
        <p className="slide-body-lg rise mt-7 text-foreground/80" style={{ ["--d" as string]: 2 }}>
          תדירות הנפילות, זמן ההמתנה והשלכות האשפוז מדגישים את הצורך בעזרה מיידית.
        </p>
        <div className="mt-14 grid grid-cols-3 gap-7">
          {RESTORED_STATS.map((stat, i) => (
            <div key={stat.value} className="surface-card rise flex min-h-[365px] flex-col rounded-3xl px-9 py-9" style={{ ["--d" as string]: 3 + i }}>
              <p className="slide-stat-md text-signal"><bdi>{stat.value}</bdi></p>
              <p className="slide-body mt-6 flex-1 text-foreground/90">{stat.label}</p>
              <div className="mt-7"><Source>{stat.source}</Source></div>
            </div>
          ))}
        </div>
      </div>
    </SlideLayout>
  );
}