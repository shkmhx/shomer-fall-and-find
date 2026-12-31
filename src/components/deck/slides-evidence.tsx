import { Kicker, SlideLayout, Source } from "./SlideLayout";

// Restored from the original problem slide.
const RESTORED_STATS = [
  { value: "28%–35%", label: "מבני 65+ נופלים בכל שנה", source: "WHO" },
  { value: "שעה+", label: "שכיבה על הרצפה — סף זמן קריטי המשפיע על חומרת הפגיעה והצורך באשפוז", source: "Nursing Older People, 2025" },
  { value: "8 ימים", label: "משך אשפוז ממוצע לבני 80+ לאחר נפילה ושכיבה ממושכת", source: "British Geriatrics Society" },
];

const SURVEY_QUESTIONS = [
  { title: "2 · בן משפחה מבוגר מדאיג", value: "69.2%", label: "השיבו כן", rows: ["כן: 69.2% (18)", "לא: 19.2% (5)", "לא בטוח/ה: 11.5% (3)"] },
  { title: "3 · חשש מנפילה בבית (1–5)", value: "53.8%", label: "חוששים מאוד — דירוג 5", rows: ["5: 53.8% (14) · 4: 15.4% (4)", "3: 19.2% (5)", "1 — כלל לא: 11.5% (3)"] },
  { title: "4 · היכרות עם נפילה", value: "73.1%", label: "השיבו כן", rows: ["כן: 73.1% (19)", "לא: 23.1% (6)", "לא בטוח/ה: 3.8% (1)"] },
];

export function EvidenceSlide() {
  return (
    <SlideLayout section="פרק 01 · הנתונים" bg="flip">
      <div className="absolute inset-x-[110px] top-[135px]">
        <div className="rise" style={{ ["--d" as string]: 0 }}><Kicker>הנתונים שמאחורי הצורך</Kicker></div>
        <h2 className="slide-title rise mt-5" style={{ ["--d" as string]: 1 }}>
          אחרי נפילה, <span className="text-signal">כל דקה ללא עזרה חשובה.</span>
        </h2>
        <div className="mt-4 grid grid-cols-3 gap-6">
          {RESTORED_STATS.map((stat, i) => (
            <div key={stat.value} className="surface-card rise flex h-[280px] flex-col rounded-3xl px-8 py-6" style={{ ["--d" as string]: 3 + i }}>
              <p className="slide-stat-md text-signal"><bdi>{stat.value}</bdi></p>
              <p className="slide-body mt-3 flex-1 text-foreground/90">{stat.label}</p>
              <div className="mt-3"><Source>{stat.source}</Source></div>
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between">
          <p className="slide-body font-bold text-safe">מה אומרים המשתתפים?</p>
          <p className="slide-caption text-muted-foreground">26 משיבים · שאלות 2, 3 ו־4</p>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-6">
          {SURVEY_QUESTIONS.map((question) => (
            <div key={question.title} className="surface-card flex h-[310px] flex-col rounded-3xl px-8 py-6">
              <h3 className="slide-body font-bold">{question.title}</h3>
              <div className="mt-3 flex items-baseline gap-4">
                <p className="slide-stat-md text-safe"><bdi>{question.value}</bdi></p>
                <p className="slide-caption text-foreground/90">{question.label}</p>
              </div>
              <div className="mt-3 space-y-2 border-t border-border pt-3">
                {question.rows.map((row) => <p key={row} className="slide-caption text-muted-foreground">{row}</p>)}
              </div>
            </div>
          ))}
        </div>
        <p className="slide-footer mt-2 text-muted-foreground">מקור הסקר: צילום תוצאות שסיפק הצוות · המספרים בסוגריים מציינים משיבים</p>
      </div>
    </SlideLayout>
  );
}