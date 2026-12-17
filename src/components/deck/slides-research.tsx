import { Activity, Battery, Compass, Cpu, Gauge, Headset, HeartPulse, Hospital, Mic, Radio, ShieldCheck, Smartphone } from "lucide-react";
import type { ReactNode } from "react";
import { Kicker, SlideLayout, Source } from "./SlideLayout";
import techDiagram from "@/assets/tech-diagram-cut.png.asset.json";

const WATCH_ME_FACTS: { label: string; value: string }[] = [
  { label: "מה זה", value: "טלפון בצורת שעון, עם סים ומספר משלו. עובד בלי טלפון בקרבת מקום." },
  { label: "מחיר", value: "1,500 ₪ לשעון, כולל שנת תקשורת. אחר כך 35 ₪ לחודש — 2,340 ₪ לשלוש שנים." },
  { label: "לחצן מצוקה", value: "מחייג ל-3 אנשי קשר, אחד אחרי השני. לא למוקד ולא למד״א." },
  { label: "זיהוי נפילה", value: "ממתין כחצי דקה ומחייג לבד. היצרן: אף חיישן לא מזהה כל נפילה." },
  { label: "מיקום ואפליקציה", value: "GPS, היסטוריית מסלולים ואזור ביטחון, לעד 30 בני משפחה." },
  { label: "עוד בשעון", value: "שיחה מתפרצת, וידאו, תזכורות לתרופות, דופק, לחץ דם וסטורציה." },
  { label: "סוללה ומים", value: "עד 48 שעות, עד 4 ימים בדגם Power. עמיד למקלחת (IP67)." },
  { label: "אחריות ושירות", value: "אחריות לכל החיים, 14 יום התנסות, בלי דמי מנוי למוקד." },
];

const SHOMER_ADDS: { icon: ReactNode; title: string; text: string }[] = [
  { icon: <Headset size={34} />, title: "מוקד אנושי 24/7", text: "גם כשאף אחד מהמשפחה לא עונה — יש מי שמזעיק עזרה." },
  { icon: <Smartphone size={34} />, title: "בלי מכשיר ייעודי", text: "פועלת בטלפון ובשעון חכם. 119 ₪ + מנוי חודשי, מול 1,500 ₪." },
  { icon: <ShieldCheck size={34} />, title: "פחות התראות שווא", text: "האפליקציה בודקת מול המשתמש ומסננת תנועות שאינן נפילה." },
  { icon: <Hospital size={34} />, title: "חיבור לקופת החולים", text: "כל אירוע נפילה מדווח לקופה, למעקב ולמניעת הנפילה הבאה." },
];

/* Watch-Me deep dive: what it contains, and what Shomer adds */
export function WatchMeSlide() {
  return (
    <SlideLayout section="פרק 03 · מתחרים">
      <div className="absolute inset-x-[110px] top-[150px]">
        <div className="rise" style={{ ["--d" as string]: 0 }}>
          <Kicker>המתחרה הישיר · Watch-Me</Kicker>
        </div>
        <h2 className="slide-title rise mt-5" style={{ ["--d" as string]: 1 }}>
          Watch-Me מחייג למשפחה. <span className="text-signal-gradient">שומר מוסיפה מוקד.</span>
        </h2>
      </div>

      <div className="absolute start-[110px] top-[330px] w-[1060px]">
        <p className="slide-kicker rise text-muted-foreground" style={{ ["--d" as string]: 2 }}>
          מה יש ב-Watch-Me
        </p>
        <div className="mt-5 grid grid-cols-2 gap-3">
          {WATCH_ME_FACTS.map((f, i) => (
            <div key={f.label} className="surface-card rise rounded-2xl px-6 py-4" style={{ ["--d" as string]: 3 + i }}>
              <p className="slide-footer font-semibold text-safe">{f.label}</p>
              <p className="slide-caption mt-1 text-foreground/90">{f.value}</p>
            </div>
          ))}
        </div>
        <div className="mt-5">
          <Source>אתר watch-me.co.il (נבדק דצמ׳ 2026). יכולות שומר מתוכננות וטעונות אימות בפיילוט.</Source>
        </div>
      </div>

      <div className="absolute end-[110px] top-[330px] w-[600px]">
        <p className="slide-kicker rise text-signal" style={{ ["--d" as string]: 2 }}>
          מה שומר מוסיפה
        </p>
        <ul className="rise mt-5 space-y-6 rounded-[32px] border-2 border-signal/50 bg-signal-soft px-8 py-8" style={{ ["--d" as string]: 4 }}>
          {SHOMER_ADDS.map((a) => (
            <li key={a.title} className="flex items-start gap-5">
              <span className="mt-1 shrink-0 text-signal">{a.icon}</span>
              <div>
                <p className="text-[30px] font-bold leading-tight">{a.title}</p>
                <p className="slide-caption mt-1 text-foreground/85">{a.text}</p>
              </div>
            </li>
          ))}
        </ul>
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
