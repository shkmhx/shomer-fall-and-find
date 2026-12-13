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

type CapabilityCardDef = {
  badge: string;
  title: string;
  icon: ReactNode;
  tone: "signal" | "safe" | "warm";
  bullets: string[];
  position: string;
};

function CapabilityCard({ card, index }: { card: CapabilityCardDef; index: number }) {
  const tone = card.tone === "signal" ? "text-signal" : card.tone === "safe" ? "text-safe" : "text-chart-3";
  const surface = card.tone === "signal" ? "surface-signal glow-signal" : card.tone === "safe" ? "surface-safe glow-safe" : "border border-chart-3/50 bg-chart-3/10";
  return (
    <section aria-label={card.title} className={`surface-card rise absolute top-[355px] h-[540px] w-[416px] rounded-[26px] px-7 py-6 ${card.position}`} style={{ ["--d" as string]: index + 2 }}>
      <div className={`slide-badge mx-auto w-fit rounded-full border border-current/30 px-5 py-2 ${tone}`}>
        {card.badge}
      </div>
      <div className={`mx-auto mt-7 flex h-[94px] w-[94px] items-center justify-center rounded-full ${surface} ${tone}`}>
        {card.icon}
      </div>
      <h3 className="slide-card-title mt-6 text-center" style={{ lineHeight: 1.25 }}>{card.title}</h3>
      <ul className="slide-body mt-5 space-y-3" style={{ fontSize: "var(--slide-capability-body)", lineHeight: 1.4 }}>
        {card.bullets.map((bullet) => (
          <li key={bullet} className="flex items-start gap-3">
            <span aria-hidden="true" className={`mt-[14px] h-2 w-2 shrink-0 rounded-full bg-current ${tone}`} />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* 03 — Product capabilities */
export function RevealSlide() {
  const cards: CapabilityCardDef[] = [
    {
      badge: "01 | פעולה אוטומטית בחוסר הכרה",
      title: "זיהוי נפילה ואימות תגובה",
      icon: <Activity size={48} />,
      tone: "signal",
      position: "right-[80px]",
      bullets: [
        "חיישני תנועה ואלגוריתם מתקדם מזהים נפילות והחלקה.",
        "קריאה אוטומטית לעזרה גם כשהמשתמש מחוסר הכרה.",
        "לחצן SOS פיזי מובנה למצבי חירום יזומים.",
      ],
    },
    {
      badge: "02 | עצמאות מוחלטת בכל מקום",
      title: "קישוריות eSIM מובנית ועמידות למים",
      icon: <Radio size={48} />,
      tone: "safe",
      position: "left-[526px]",
      bullets: [
        "פועל ללא תלות בסמארטפון — עזרה מיידית מהרחוב ועד הבית.",
        "עמידות למים בתקן IP68 / 5ATM — נשאר על היד גם במקלחת.",
        "שיחה קולית דו-כיוונית ישירה מהשעון למוקד ולמשפחה.",
      ],
    },
    {
      badge: '03 | אפס חיכוך: "ענוד ושכח"',
      title: "סוללה ארוכה במיוחד ללא טעינה יומיומית",
      icon: <BatteryFull size={48} />,
      tone: "warm",
      position: "left-[80px]",
      bullets: [
        "סוללה מחזיקה שבועות — פותרת את כשל ההורדה לטעינה בלילה.",
        "הגנה רציפה 24/7 ללא כיבוי או שכחה.",
        "אפליקציה ייעודית למשפחה לעדכונים בזמן אמת ומעקב ביטחון.",
      ],
    },
  ];
  return (
    <SlideLayout section="פרק 02 · הפתרון" bg="none" className="slide-capabilities">
      <div className="absolute inset-x-[80px] top-[155px] text-center">
        <h2 className="slide-title rise" style={{ ["--d" as string]: 0 }}>
          שומר — <span className="text-signal">הגנה אוטומטית</span> שלא תלויה במשתמש.
        </h2>
        <p className="slide-body-lg rise mt-5 text-muted-foreground" style={{ ["--d" as string]: 1 }}>
          שעון עצמאי המזהה מצוקה ומזעיק עזרה — גם כשאין הכרה, אין טלפון ואין מי שיעזור.
        </p>
      </div>
      <div className="absolute left-[960px] top-[385px] h-[485px] w-[440px] overflow-hidden rounded-[40px]">
        <img src={watchHero} alt="שעון שומר" width={640} height={560} fetchPriority="high" className="reveal-zoom h-full w-full object-cover mix-blend-lighten" />
      </div>
      {cards.map((card, index) => <CapabilityCard key={card.badge} card={card} index={index} />)}
      <div className="surface-safe absolute inset-x-[80px] top-[930px] rounded-2xl border px-7 py-4 text-center">
        <p className="slide-body" style={{ fontSize: "var(--slide-capability-body)" }}>
          <span className="font-bold text-safe">התוצאה למשקיע:</span> פתרון קצה-לקצה שמעניק שקט נפשי רציף ומאפשר להזעיק עזרה גם ללא תגובת המשתמש.
        </p>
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
