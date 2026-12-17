import {
  Activity,
  BatteryFull,
  BellRing,
  Headset,
  HeartHandshake,
  MapPin,
  PhoneCall,
  Radio,
  Siren,
  Vibrate,
  Watch,
} from "lucide-react";
import type { ReactNode } from "react";
import { Kicker, SlideLayout } from "./SlideLayout";
import wristWater from "@/assets/wrist-water.jpg";

type CalloutDef = { icon: ReactNode; title: string; text: string; problem?: string };
function Callout({ c, i }: { c: CalloutDef; i: number }) {
  return (
    <div className="surface-card rise flex items-center gap-5 rounded-3xl px-7 py-6" style={{ ["--d" as string]: 3 + i }}>
      <span className="surface-signal flex h-[64px] w-[64px] shrink-0 items-center justify-center rounded-2xl text-signal">
        {c.icon}
      </span>
      <div>
        {c.problem && <p className="slide-footer mb-1 text-signal">הבעיה: {c.problem}</p>}
        <p className="slide-card-title text-[32px]">{c.title}</p>
        <p className="slide-caption mt-1 text-muted-foreground">{c.text}</p>
      </div>
    </div>
  );
}


/* App screen mock-up shown in the middle of the reveal slide */
function AppPhone() {
  return (
    <div className="reveal-zoom flex h-[560px] w-[300px] shrink-0 flex-col rounded-[52px] border-[6px] border-border bg-ink-deep p-4 shadow-2xl">
      <div className="mx-auto h-[10px] w-[90px] rounded-full bg-border" />
      <div className="mt-5 flex items-center justify-between px-2">
        <span className="font-display text-[30px] font-bold leading-none">שומר</span>
        <span className="surface-safe flex items-center gap-2 rounded-full px-4 py-2 text-[18px] font-semibold text-safe">
          <span className="h-2.5 w-2.5 rounded-full bg-safe" />
          פעילה
        </span>
      </div>
      <div className="flex flex-1 flex-col items-center justify-center">
        <span className="glow-signal bg-signal-gradient flex h-[190px] w-[190px] items-center justify-center rounded-full text-[60px] font-bold text-primary-foreground">
          SOS
        </span>
        <p className="mt-5 text-[20px] text-muted-foreground">לחיצה אחת לקריאת עזרה</p>
      </div>
      <div className="flex flex-col gap-3">
        <div className="surface-card flex items-center gap-3 rounded-2xl px-4 py-3 text-[19px]">
          <Activity size={24} className="shrink-0 text-safe" />
          זיהוי נפילה פועל
        </div>
        <div className="surface-card flex items-center gap-3 rounded-2xl px-4 py-3 text-[19px]">
          <MapPin size={24} className="shrink-0 text-safe" />
          המיקום משותף עם המשפחה
        </div>
      </div>
    </div>
  );
}

/* The same app on the wrist */
function AppWatch() {
  return (
    <div className="reveal-zoom flex shrink-0 flex-col items-center">
      <div className="h-[70px] w-[120px] rounded-t-[26px] bg-border" />
      <div className="flex h-[230px] w-[200px] flex-col items-center justify-center rounded-[52px] border-[6px] border-border bg-ink-deep shadow-2xl">
        <span className="glow-signal bg-signal-gradient flex h-[110px] w-[110px] items-center justify-center rounded-full text-[36px] font-bold text-primary-foreground">
          SOS
        </span>
        <span className="mt-4 flex items-center gap-2 text-[18px] font-semibold text-safe">
          <span className="h-2.5 w-2.5 rounded-full bg-safe" />
          שומר פעילה
        </span>
      </div>
      <div className="h-[70px] w-[120px] rounded-b-[26px] bg-border" />
      <p className="slide-footer mt-4 text-muted-foreground">גם בשעון החכם</p>
    </div>
  );
}

/* 06 — Product reveal */
export function RevealSlide() {
  const left: CalloutDef[] = [
    { icon: <BellRing size={32} />, title: "התראה למשפחה", text: "הודעה מיידית לבני המשפחה" },
    { icon: <MapPin size={32} />, title: "מיקום חי", text: "רואים מיד איפה קרה האירוע" },
    { icon: <Headset size={32} />, title: "מוקד 24/7", text: "מענה אנושי בכל שעה" },
  ];
  const right: CalloutDef[] = [
    { icon: <Activity size={32} />, title: "זיהוי נפילה", text: "קוראת לעזרה אוטומטית", problem: "חוסר הכרה — אין מי שילחץ" },
    { icon: <Siren size={32} />, title: "לחצן SOS", text: "קריאה ידנית בלחיצה אחת" },
    { icon: <PhoneCall size={32} />, title: "שיחה קולית", text: "דו-כיוונית עם המוקד או המשפחה" },
  ];
  return (
    <SlideLayout section="פרק 02 · הפתרון" bg="none">
      <div className="absolute inset-x-0 top-[150px] text-center">
        <div className="rise flex justify-center" style={{ ["--d" as string]: 0 }}>
          <Kicker>האפליקציה שלנו</Kicker>
        </div>
        <h2 className="slide-title-lg rise mt-6" style={{ ["--d" as string]: 1 }}>
          שומר — <span className="text-signal-gradient">עזרה על היד.</span>
        </h2>
        <p className="slide-body-lg rise mx-auto mt-5 max-w-[1500px] text-foreground/75" style={{ ["--d" as string]: 2 }}>
          אפליקציה אחת, בטלפון ובשעון החכם — מזהה נפילה, קוראת לעזרה ומעדכנת את המשפחה.
        </p>
      </div>
      <div className="absolute left-1/2 top-[440px] flex w-[750px] -translate-x-1/2 items-end justify-center gap-10">
        <AppPhone />
        <AppWatch />
      </div>
      <div className="absolute start-[110px] top-[450px] flex w-[470px] flex-col gap-5">
        {right.map((c, i) => (
          <Callout key={c.title} c={c} i={i} />
        ))}
      </div>
      <div className="absolute end-[110px] top-[450px] flex w-[470px] flex-col gap-5">
        {left.map((c, i) => (
          <Callout key={c.title} c={c} i={i + 3} />
        ))}
      </div>
    </SlideLayout>
  );
}

/* 07 — How it works */
export function FlowSlide() {
  const steps: { icon: ReactNode; title: string; text: string; tone: "signal" | "safe" }[] = [
    { icon: <Activity size={44} />, title: "זיהוי", text: "החיישנים מזהים החלקה, נפילה או אובדן תנועה פתאומי.", tone: "signal" },
    { icon: <Vibrate size={44} />, title: "בדיקה", text: "האפליקציה מתריעה על פרק כף היד ומחכה לתגובה.", tone: "signal" },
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
          אין תגובה? <span className="text-signal">האפליקציה קוראת לעזרה.</span>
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
