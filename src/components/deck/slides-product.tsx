import {
  Activity,
  BatteryFull,
  BellRing,
  HeartHandshake,
  PhoneCall,
  Radio,
  Vibrate,
  Watch,
} from "lucide-react";
import type { ReactNode } from "react";
import { Kicker, SlideLayout } from "./SlideLayout";
import watchHero from "@/assets/watch-hero.jpg";
import wristWater from "@/assets/wrist-water.jpg";

/* 06 — Product reveal */
export function RevealSlide() {
  return (
    <SlideLayout section="פרק 02 · הפתרון" bg="none">
      <div className="absolute inset-x-[110px] top-[190px] text-center">
        <h2 className="slide-title rise tracking-normal" style={{ ["--d" as string]: 0 }}>
          <span className="text-signal">שומר</span> הוא שעון חכם שמזהה נפילה ומזעיק עזרה אוטומטית כשאין תגובה,
          <br />
          <span className="text-safe">כדי שאדם מבוגר לא יישאר לבד ללא יכולת לקרוא לעזרה.</span>
        </h2>
      </div>
      <div className="absolute left-1/2 top-[600px] h-[380px] w-[560px] -translate-x-1/2 overflow-hidden">
        <img src={watchHero} alt="שעון שומר" className="reveal-zoom h-full w-full object-cover" />
      </div>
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
    { icon: <HeartHandshake size={44} />, title: "עזרה בדרך", text: "המשפחה מקבלת התראה באפליקציה. זמן תגובה של דקות.", tone: "safe" },
  ];
  return (
    <SlideLayout section="פרק 02 · הפתרון">
      <div className="absolute inset-x-[110px] top-[170px]">
        <div className="rise" style={{ ["--d" as string]: 0 }}>
          <Kicker>איך זה עובד</Kicker>
        </div>
        <h2 className="slide-title rise mt-6" style={{ ["--d" as string]: 1 }}>
          מנפילה לעזרה — <span className="text-signal-gradient">אוטומטית.</span>
        </h2>
        <div className="relative mt-20">
          <div className="absolute inset-x-[150px] top-[58px] h-[3px] rounded-full bg-gradient-to-l from-signal via-signal to-safe opacity-60" />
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
                <p className="slide-caption mt-4 text-foreground/75">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="surface-card rise mt-16 flex items-center justify-center gap-5 rounded-full px-10 py-6" style={{ ["--d" as string]: 8 }}>
          <Watch size={34} className="text-signal" />
          <p className="slide-body">
            כל התהליך מתרחש <span className="font-bold text-signal">בלי שהאדם המבוגר צריך לעשות דבר.</span>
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
