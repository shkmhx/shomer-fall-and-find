import {
  Activity,
  BatteryFull,
  BellRing,
  Droplets,
  HeartHandshake,
  PhoneCall,
  Radio,
  Siren,
  Vibrate,
  Volume2,
  Watch,
} from "lucide-react";
import type { ReactNode } from "react";
import { Kicker, SlideLayout } from "./SlideLayout";
import watchHero from "@/assets/watch-hero.jpg";
import wristWater from "@/assets/wrist-water.jpg";

type CalloutDef = { icon: ReactNode; title: string; text: string; problem?: string };
function Callout({ c, i }: { c: CalloutDef; i: number }) {
  return (
    <div className="surface-card rise flex h-[154px] items-center gap-4 rounded-3xl px-6 py-5" style={{ ["--d" as string]: 3 + i }}>
      <span className="surface-signal flex h-[64px] w-[64px] shrink-0 items-center justify-center rounded-2xl text-signal">
        {c.icon}
      </span>
      <div className="min-w-0">
        {c.problem && <p className="slide-footer mb-1 text-signal">הבעיה: {c.problem}</p>}
        <h3 className="slide-card-title" style={{ fontSize: 30, lineHeight: 1.4 }}>{c.title}</h3>
        <p className="slide-caption mt-1 text-muted-foreground" style={{ lineHeight: 1.5 }}>{c.text}</p>
      </div>
    </div>
  );
}


/* 06 — Product reveal */
export function RevealSlide() {
  const left: CalloutDef[] = [
    { icon: <Radio size={32} />, title: "עצמאות מלאה עם eSIM", text: "קריאת מצוקה ללא תלות בטלפון" },
    { icon: <Droplets size={32} />, title: "נשאר על היד גם במקלחת", text: "עמידות למים בתקן IP68 / 5ATM" },
    { icon: <BatteryFull size={32} />, title: "שבועות בלי שגרת טעינה", text: "סוללה ארוכה, גם לשעות הלילה" },
  ];
  const right: CalloutDef[] = [
    { icon: <Activity size={32} />, title: "זיהוי נפילה אוטומטי", text: "קורא לעזרה גם כשאין תגובה או הכרה" },
    { icon: <Volume2 size={32} />, title: "שיחה קולית דו-כיוונית", text: "קשר ישיר עם המוקד או המשפחה" },
    { icon: <Siren size={32} />, title: "עזרה בלחיצת SOS", text: "לחצן פיזי לקריאת מצוקה ידנית" },
  ];
  return (
    <SlideLayout section="פרק 02 · הפתרון" bg="none">
      <div className="absolute inset-x-0 top-[150px] text-center">
        <div className="rise flex justify-center" style={{ ["--d" as string]: 0 }}>
          <Kicker>הפתרון שלנו · היכולות שעל היד</Kicker>
        </div>
        <h2 className="slide-title-lg rise mt-6" style={{ ["--d" as string]: 1 }}>
          שומר — <span className="text-signal-gradient">עזרה על היד.</span>
        </h2>
        <p className="slide-body-lg rise mx-auto mt-5 max-w-[1500px] text-foreground/75" style={{ ["--d" as string]: 2 }}>
          מזיהוי לקריאת עזרה — היכולות שמאפשרות את התהליך, בשעון אחד שנשאר על היד.
        </p>
      </div>
      <div className="absolute left-1/2 top-[440px] h-[560px] w-[640px] -translate-x-1/2 overflow-hidden rounded-[40px]">
        <img src={watchHero} alt="שעון שומר" className="reveal-zoom h-full w-full object-cover" />
      </div>
      <section aria-label="עזרה בזמן אמת" className="absolute start-[90px] top-[420px] w-[510px]">
        <h3 className="slide-card-title mb-5 text-center text-signal" style={{ lineHeight: 1.4 }}>עזרה בזמן אמת</h3>
        <div className="flex flex-col gap-4">
        {right.map((c, i) => (
          <Callout key={c.title} c={c} i={i} />
        ))}
        </div>
      </section>
      <section aria-label="חופש בשימוש היומיומי" className="absolute end-[90px] top-[420px] w-[510px]">
        <h3 className="slide-card-title mb-5 text-center text-safe" style={{ lineHeight: 1.4 }}>חופש בשימוש היומיומי</h3>
        <div className="flex flex-col gap-4">
        {left.map((c, i) => (
          <Callout key={c.title} c={c} i={i + 3} />
        ))}
        </div>
      </section>
    </SlideLayout>
  );
}

/* 07 — How it works */
export function FlowSlide() {
  const steps: { icon: ReactNode; title: string; text: string; tone: "signal" | "safe" }[] = [
    { icon: <Activity size={44} />, title: "זיהוי", text: "החיישנים מזהים החלקה, נפילה או אובדן תנועה פתאומי.", tone: "signal" },
    { icon: <Vibrate size={44} />, title: "בדיקה", text: "השעון מתריע על פרק כף היד ומחכה לתגובה.", tone: "signal" },
    { icon: <BellRing size={44} />, title: "קריאה אוטומטית", text: "אין תגובה? קריאת המצוקה יוצאת לבד — גם בחוסר הכרה.", tone: "signal" },
    { icon: <PhoneCall size={44} />, title: "שיחה קולית", text: "שיחה דו-כיוונית מהרמקול המובנה, ישירות למוקד או למשפחה.", tone: "safe" },
    { icon: <HeartHandshake size={44} />, title: "עדכון המשפחה", text: "התראה באפליקציה מאפשרת למשפחה לפעול ולהזעיק עזרה.", tone: "safe" },
  ];
  return (
    <SlideLayout section="פרק 02 - הפתרון" bg="none" footerText="ענוד ושכח - מצגת למשקיעים">
      <div className="absolute inset-x-[110px] top-[170px]">
        <div className="rise" style={{ ["--d" as string]: 0 }}>
          <Kicker>איך זה עובד</Kicker>
        </div>
        <h2 className="slide-title rise mt-6" style={{ ["--d" as string]: 1 }}>
          אין תגובה? <span className="text-signal">השעון קורא לעזרה.</span>
        </h2>
        <div className="relative mt-20">
          <div className="absolute inset-x-[150px] top-[58px] h-[3px] rounded-full bg-linear-to-l from-signal via-signal to-safe opacity-70" />
          <div className="grid grid-cols-5 gap-8">
            {steps.map((s, i) => (
              <div key={s.title} className="rise flex flex-col items-center text-center" style={{ ["--d" as string]: 2 + i }}>
                <span
                  className={
                    s.tone === "signal"
                      ? "glow-signal relative flex h-[118px] w-[118px] items-center justify-center rounded-full border-2 border-signal/60 bg-ink text-signal"
                      : "glow-safe relative flex h-[118px] w-[118px] items-center justify-center rounded-full border-2 border-safe/60 bg-ink text-safe"
                  }
                >
                  {s.icon}
                </span>
                <span className="slide-chrome mt-6 font-semibold tabular-nums text-muted-foreground">0{i + 1}</span>
                <h3 className="slide-card-title mt-2">{s.title}</h3>
                <p className="slide-body mt-4 text-foreground/90">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="rise mt-16 flex items-center justify-center gap-6 rounded-3xl border-2 border-signal/60 bg-ink-deep px-10 py-8" style={{ ["--d" as string]: 8 }}>
          <Watch size={44} className="shrink-0 text-signal" />
          <p className="slide-body-lg font-medium">
            קריאת המצוקה יוצאת <span className="font-bold text-signal">גם כשאין יכולת ללחוץ על SOS.</span>
          </p>
        </div>
      </div>
    </SlideLayout>
  );
}

/* 08 — Three pillars */
export function PillarsSlide() {
  const pillars: { icon: ReactNode; title: string; text: string }[] = [
    {
      icon: <Activity size={40} />,
      title: "זיהוי אירוע פתאומי ואוטומטי",
      text: "דפוס תנועה של החלקה, נפילה או אובדן תנועה — בכל חלקי הבית ובחוץ. אין תגובה? הקריאה יוצאת לבד.",
    },
    {
      icon: <Radio size={40} />,
      title: "תקשורת עצמאית (eSIM)",
      text: "שיחה קולית דו-כיוונית מהרמקול המובנה, ישירות מול מוקד חירום או בני המשפחה. בלי טלפון.",
    },
    {
      icon: <BatteryFull size={40} />,
      title: "ענוד ושכח",
      text: "שבועות ללא טעינה ועמידות IP68/5ATM — במקלחת, בשינה, בגינה ובטיולים. לא מורידים מהיד.",
    },
  ];
  return (
    <SlideLayout section="פרק 02 · הפתרון" bg="none">
      <div className="absolute inset-y-0 end-0 w-[760px] overflow-hidden">
        <img src={wristWater} alt="שעון שומר על יד תחת מים" className="reveal-zoom h-full w-full object-cover object-[40%_center]" />
        <div className="fade-start absolute inset-0" />
        <div className="surface-card absolute bottom-[130px] left-[80px] rounded-3xl px-8 py-6">
          <p className="slide-stat-md text-safe">24/7</p>
          <p className="slide-caption mt-2 text-muted-foreground">על פרק כף היד</p>
        </div>
      </div>
      <div className="absolute start-[110px] top-[170px] w-[1020px]">
        <div className="rise" style={{ ["--d" as string]: 0 }}>
          <Kicker>שלושה עמודי תווך</Kicker>
        </div>
        <h2 className="slide-title rise mt-6" style={{ ["--d" as string]: 1 }}>
          הגנה אקטיבית. <span className="text-signal-gradient">אפס פשרות.</span>
        </h2>
        <div className="mt-10 flex flex-col gap-5">
          {pillars.map((p, i) => (
            <div key={p.title} className="surface-card rise flex items-center gap-7 rounded-3xl px-8 py-7" style={{ ["--d" as string]: 2 + i }}>
              <span className="bg-signal-gradient flex h-[84px] w-[84px] shrink-0 items-center justify-center rounded-2xl text-primary-foreground">
                {p.icon}
              </span>
              <div>
                <h3 className="slide-card-title">{p.title}</h3>
                <p className="slide-body mt-3 text-foreground/75">{p.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideLayout>
  );
}
