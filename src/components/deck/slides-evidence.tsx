import { Kicker, SlideLayout } from "./SlideLayout";

// Restored from the original problem slide.
const RESTORED_STATS = [
  { value: "28%–35%", label: "מבני 65+ נופלים בכל שנה", source: "WHO" },
  { value: "שעה+", label: "שכיבה על הרצפה — סף זמן קריטי המשפיע על חומרת הפגיעה והצורך באשפוז", source: "Nursing Older People, 2025" },
  { value: "8 ימים", label: "משך אשפוז ממוצע לבני 80+ לאחר נפילה ושכיבה ממושכת", source: "British Geriatrics Society" },
];

const SURVEY_QUESTIONS = [
  { title: "בן משפחה מבוגר מדאיג", value: "69.2%", label: "השיבו כן" },
  { title: "חשש מנפילה בבית", value: "53.8%", label: "חוששים מאוד" },
  { title: "היכרות עם נפילה", value: "73.1%", label: "השיבו כן" },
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
            </div>
          ))}
        </div>
        <div className="mt-6">
          <p className="slide-body font-bold text-safe">מה אומרים המשתתפים?</p>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-6">
          {SURVEY_QUESTIONS.map((question) => (
            <div key={question.title} className="surface-card flex h-[280px] flex-col rounded-3xl px-8 py-6">
              <h3 className="slide-body font-bold">{question.title}</h3>
              <div className="mt-5">
                <p className="slide-stat-md text-safe"><bdi>{question.value}</bdi></p>
                <p className="slide-body mt-3 text-foreground/90">{question.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideLayout>
  );
}