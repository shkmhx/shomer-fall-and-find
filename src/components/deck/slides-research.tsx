import { Activity, Battery, Compass, Cpu, Gauge, HeartPulse, Mic, Radio } from "lucide-react";
import { Kicker, SlideLayout, Source } from "./SlideLayout";

const COLS = ["Watch-Me Power", "Watch-Me Classic", "SafeMe (יוסי אמבולנס)", "שומר"];
const ROWS: { label: string; v: string[] }[] = [
  { label: "מחיר", v: ["1,500 ₪ + שנת תקשורת", "1,400 ₪ + שנת תקשורת", "150 ₪ מנוי חודשי", "להשלים"] },
  { label: "זיהוי נפילה", v: ["כן, עם הסתייגות יצרן", "כן, עם הסתייגות יצרן", "כן", "כן + סינון התראות שווא"] },
  { label: "למי מתקשר", v: ["3 אנשי קשר ברצף", "3 אנשי קשר ברצף", "מוקד רפואי 24/7", "מוקד 24/7 + משפחה"] },
  { label: "סוללה", v: ["עד 4 ימים", "לא צוין", "לא צוין", "שבועות (יעד)"] },
  { label: "חיבור לקופה", v: ["אין", "אין", "אין", "דיווח אירועים לקופה"] },
];

/* Competitors */
export function CompetitorsSlide() {
  return (
    <SlideLayout section="פרק 02 · מתחרים">
      <div className="absolute inset-x-[110px] top-[160px]">
        <div className="rise" style={{ ["--d" as string]: 0 }}>
          <Kicker>מתחרים ישירים בישראל</Kicker>
        </div>
        <h2 className="slide-title rise mt-6" style={{ ["--d" as string]: 1 }}>
          המוצרים קיימים. <span className="text-signal-gradient">החיבור לקופות — לא.</span>
        </h2>
        <div className="surface-card rise mt-12 overflow-hidden rounded-[32px]" style={{ ["--d" as string]: 2 }}>
          <div className="grid grid-cols-[260px_repeat(4,1fr)] border-b border-border">
            <span />
            {COLS.map((c, i) => (
              <span key={c} className={i === 3 ? "slide-caption bg-signal-soft px-6 py-6 font-bold text-signal" : "slide-caption px-6 py-6 font-semibold"}>
                {c}
              </span>
            ))}
          </div>
          {ROWS.map((r) => (
            <div key={r.label} className="grid grid-cols-[260px_repeat(4,1fr)] border-b border-border/60 last:border-0">
              <span className="slide-caption px-6 py-5 text-muted-foreground">{r.label}</span>
              {r.v.map((v, i) => (
                <span key={i} className={i === 3 ? "slide-caption bg-signal-soft px-6 py-5 font-semibold text-safe" : "slide-caption px-6 py-5 text-foreground/85"}>
                  {v}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="mt-8">
          <Source>אתרי watch-me.co.il ו-ambulance.co.il (נבדק נוב׳ 2026). Watch-Me מציינת שחיישן הנפילה עלול לא לפעול בכל מצב.</Source>
        </div>
      </div>
    </SlideLayout>
  );
}

const SENSORS = [
  { icon: <Activity size={34} />, t: "מד תאוצה בן 3 צירים", d: "מזהה את המכה והתאוצה החדה של הנפילה" },
  { icon: <Compass size={34} />, t: "ג׳ירוסקופ", d: "מודד סיבוב גוף — מבדיל נפילה מהנחת יד חזקה" },
  { icon: <Gauge size={34} />, t: "ברומטר", d: "מזהה ירידת גובה של כמטר — מעמידה לרצפה" },
  { icon: <HeartPulse size={34} />, t: "חיישן דופק (PPG)", d: "מאשר שהשעון על היד ומזהה חריגות אחרי האירוע" },
  { icon: <Cpu size={34} />, t: "בינה מלאכותית בשעון", d: "מודל קטן שרץ בשעון ומפחית התראות שווא" },
  { icon: <Radio size={34} />, t: "eSIM + GPS", d: "שיחה ומיקום בלי טלפון ובלי Wi‑Fi" },
  { icon: <Mic size={34} />, t: "רמקול ומיקרופון חזקים", d: "שיחה קולית עם המוקד מהיד" },
  { icon: <Battery size={34} />, t: "מעבד חסכוני באנרגיה", d: "החיישנים פועלים ברקע ושאר הרכיבים במצב שינה — לחיסכון באנרגיה" },
];

/* Technology */
export function TechSlide() {
  return (
    <SlideLayout section="פרק 04 · הפתרון והטכנולוגיה" bg="flip">
      <div className="absolute inset-x-[110px] top-[160px]">
        <div className="rise" style={{ ["--d" as string]: 0 }}>
          <Kicker tone="safe">מה יש בפנים</Kicker>
        </div>
        <h2 className="slide-title rise mt-6" style={{ ["--d" as string]: 1 }}>
          כמה חיישנים יחד — <span className="text-signal-gradient">פחות התראות שווא.</span>
        </h2>
        <div className="mt-12 grid grid-cols-4 gap-6">
          {SENSORS.map((s, i) => (
            <div key={s.t} className="surface-card rise rounded-3xl p-8" style={{ ["--d" as string]: 2 + (i % 4) }}>
              <span className="text-safe">{s.icon}</span>
              <h3 className="slide-card-title mt-5 text-[34px]">{s.t}</h3>
              <p className="slide-caption mt-3 text-foreground/75">{s.d}</p>
            </div>
          ))}
        </div>
        <div className="rise mt-6 flex items-center justify-between gap-10" style={{ ["--d" as string]: 6 }}>
          <p className="slide-caption max-w-[1080px] text-foreground/80">
            שילוב מד תאוצה וג׳ירוסקופ משפר את זיהוי הנפילות; ברומטר מסייע בזיהוי ירידת גובה.
          </p>
          <div className="shrink-0">
            <Source>CareFall (UAM, 2023); ICMLCA 2025; UNSW 2022; Sensors 25(17) 2025.</Source>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}
