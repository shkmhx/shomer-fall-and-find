import { SlideLayout, Source } from "./SlideLayout";
import sceneNight from "@/assets/scene-night.jpg";

const SURVEY_STATS: { value: string; label: string }[] = [
  { value: "53.8%", label: "חוששים מאוד מנפילה בבית" },
  { value: "73.1%", label: "חוו נפילה במשפחה" },
  { value: "92.3%", label: "רוצים התראה למשפחה" },
  { value: "73.1%", label: "דירגו את השעון כשימושי מאוד" },
];

const BACKGROUND_STATS: { value: string; label: string; source: string }[] = [
  { value: "28%–35%", label: "מבני 65+ נופלים בכל שנה", source: "WHO" },
  { value: "שעה+", label: "שכיבה על הרצפה מגדילה את הסיכון לסיבוכים", source: "Nursing Older People, 2025" },
  { value: "8 ימים", label: "אשפוז ממוצע לבני 80+ לאחר נפילה ושכיבה ממושכת", source: "British Geriatrics Society" },
];

const WANTED_FEATURES = ["זיהוי נפילה", "התראה למשפחה", "מיקום GPS"];

/* Survey results: what the respondents said, next to the background numbers */
export function SurveySlide() {
  return (
    <SlideLayout section="פרק 02 · הסקר" bg="none">
      <img src={sceneNight} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />
      <div className="fade-start absolute inset-0" />

      <div className="absolute start-[110px] top-[150px] z-10 w-[1060px]">
        <h2 className="slide-title rise" style={{ ["--d" as string]: 0 }}>
          הנפילה היא רק <span className="text-signal">ההתחלה.</span>
        </h2>
        <p className="slide-body-lg rise mt-4 text-foreground/85" style={{ ["--d" as string]: 1 }}>
          תוצאות הסקר מחזקות את הצורך בשעון מצוקה חכם
        </p>

        <div className="rise mt-10 flex items-baseline justify-between" style={{ ["--d" as string]: 2 }}>
          <p className="slide-body font-bold">מה אומרים המשתתפים?</p>
          <span className="slide-footer text-muted-foreground">26 משיבים</span>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-5">
          {SURVEY_STATS.map((s, i) => (
            <div key={s.label} className="surface-card rise rounded-3xl px-8 py-7 text-center" style={{ ["--d" as string]: 3 + i }}>
              <p className="slide-stat-md text-signal">{s.value}</p>
              <p className="slide-body mt-2 text-foreground/90">{s.label}</p>
            </div>
          ))}
        </div>

        <p className="slide-caption rise mt-7 flex items-center justify-center gap-5 font-semibold" style={{ ["--d" as string]: 7 }}>
          {WANTED_FEATURES.map((f, i) => (
            <span key={f} className="flex items-center gap-5">
              {i > 0 && <span className="h-2.5 w-2.5 rounded-full bg-signal" />}
              {f}
            </span>
          ))}
        </p>
      </div>

      <div className="absolute end-[110px] top-[170px] z-10 w-[560px]">
        <p className="slide-body rise font-bold" style={{ ["--d" as string]: 2 }}>
          למה זה חשוב?
        </p>
        <div className="mt-5 space-y-5">
          {BACKGROUND_STATS.map((s, i) => (
            <div key={s.value} className="surface-card rise rounded-3xl px-8 py-6" style={{ ["--d" as string]: 3 + i }}>
              <p className="slide-stat-md text-[64px] text-signal">
                <bdi>{s.value}</bdi>
              </p>
              <p className="slide-caption mt-2 text-foreground/90">{s.label}</p>
              <div className="mt-2">
                <Source>{s.source}</Source>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideLayout>
  );
}
