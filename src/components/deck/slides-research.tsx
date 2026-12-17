import { Activity, Battery, Compass, Cpu, Gauge, HeartPulse, Mic, Radio } from "lucide-react";
import { Kicker, SlideLayout, Source } from "./SlideLayout";
import techDiagram from "@/assets/tech-diagram-cut.png.asset.json";

const COLS = ["Watch-Me Power", "Watch-Me Classic", "SafeMe (יוסי אמבולנס)", "שומר"];
const ROWS: { label: string; v: string[] }[] = [
  { label: "מחיר", v: ["1,500 ₪ + שנת תקשורת", "1,400 ₪ + שנת תקשורת", "150 ₪ מנוי חודשי", "119 ₪ + מנוי חודשי"] },
  { label: "זיהוי נפילה", v: ["כן, עם הסתייגות יצרן", "כן, עם הסתייגות יצרן", "כן", "כן + ביטול אוטומטי של התראות שווא"] },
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
          הבידול המתוכנן: <span className="text-signal-gradient">חיבור לקופות החולים.</span>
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
  { icon: <Activity size={34} />, t: "מד תאוצה 3 צירים", d: "מזהה את המכה והתאוצה החדה של הנפילה" },
  { icon: <Compass size={34} />, t: "ג׳ירוסקופ", d: "מודד סיבוב גוף — מבדיל נפילה מהנחת יד חזקה" },
  { icon: <Gauge size={34} />, t: "ברומטר", d: "מזהה ירידת גובה של כמטר — ראש מהעמידה לרצפה" },
  { icon: <HeartPulse size={34} />, t: "חיישן דופק (PPG)", d: "מאשר שהאפליקציה על היד ומזהה חריגות אחרי האירוע" },
  { icon: <Cpu size={34} />, t: "בינה מלאכותית באפליקציה", d: "מודל קטן שרץ באפליקציה ומוריד התראות שווא" },
  { icon: <Radio size={34} />, t: "eSIM + GPS", d: "שיחה ומיקום בלי טלפון ובלי Wi-Fi" },
  { icon: <Mic size={34} />, t: "רמקול ומיקרופון חזקים", d: "שיחה קולית עם המוקד מהיד" },
  { icon: <Battery size={34} />, t: "מעבד חסכוני", d: "החיישנים ערים, השאר ישן — לסוללה של שבועות" },
];

/* Technology */
export function TechSlide() {
  return (
    <SlideLayout section="פרק 03 · טכנולוגיה" bg="flip">
      <div className="absolute inset-x-[110px] top-[150px]">
        <div className="rise" style={{ ["--d" as string]: 0 }}>
          <Kicker tone="safe">מה יש בפנים</Kicker>
        </div>
        <h2 className="slide-title rise mt-5" style={{ ["--d" as string]: 1 }}>
          שילוב חיישנים — <span className="text-signal-gradient">לא רק זיהוי מכה.</span>
        </h2>
      </div>

      <div className="absolute start-[110px] top-[330px] w-[960px]">
        <img
          src={techDiagram.url}
          alt="שרטוט פירוק של השעון: מסך, מעטפת אטומה, eSIM, חיישני תנועה ודופק וסוללה — לצד אפליקציית הנלווי עם מפת מיקום וקריאת חירום"
          className="rise tech-diagram-integrated w-full"
          style={{ ["--d" as string]: 2 }}
        />
        <p className="slide-caption rise mt-6 text-foreground/80" style={{ ["--d" as string]: 3 }}>
          המטרה: להבדיל נפילה מתנועה רגילה. המחקרים תומכים בשילוב חיישנים; ביצועי שומר דורשים אימות בפיילוט.
        </p>
        <div className="rise mt-3" style={{ ["--d" as string]: 4 }}>
          <Source>CareFall (UAM, 2023); ICMLCA 2025; UNSW 2022; Sensors 25(17) 2025.</Source>
        </div>
      </div>

      <ul className="absolute end-[110px] top-[344px] w-[700px] space-y-[18px]">
        {SENSORS.map((s, i) => (
          <li key={s.t} className="rise flex items-start gap-5" style={{ ["--d" as string]: 3 + i }}>
            <span className="shrink-0 text-safe">{s.icon}</span>
            <span className="slide-caption text-foreground/85">
              <span className="font-bold text-foreground">{s.t}</span>
              <span className="text-muted-foreground"> — {s.d}</span>
            </span>
          </li>
        ))}
      </ul>
    </SlideLayout>
  );
}
