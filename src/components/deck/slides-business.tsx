import {
  ArrowLeft,
  Building2,
  CircleCheck,
  Clock,
  Globe2,
  Handshake,
  Hospital,
  Rocket,
  ShieldCheck,
  Users,
} from "lucide-react";
import type { ReactNode } from "react";
import { Kicker, Placeholder, SlideLayout, Source } from "./SlideLayout";
import familyApp from "@/assets/family-app.jpg";
import callCenter from "@/assets/call-center.jpg";

/* 09 — Two customers */
export function CustomersSlide() {
  const cards = [
    {
      img: familyApp,
      alt: "בת בודקת את אפליקציית הניטור",
      tag: "B2C",
      icon: <Users size={30} />,
      title: "בני המשפחה — הילדים המטפלים",
      points: ["רכישת חומרה חד-פעמית + מנוי חודשי נמוך", "אפליקציית ניטור וחירום 24/7", "שקט נפשי מלא — גם מרחוק"],
    },
    {
      img: callCenter,
      alt: "מוקד חירום",
      tag: "B2B2C",
      icon: <Building2 size={30} />,
      title: "קופות החולים וגופי הבריאות",
      points: ["פחות ימי אשפוז וסיבוכי שכיבה ממושכת", "זמן תגובה של דקות ספורות", "מניעת אשפוזים חוזרים — והצלת חיים"],
    },
  ];
  return (
    <SlideLayout section="פרק 04 · שוק ומודל עסקי">
      <div className="absolute inset-x-[110px] top-[160px]">
        <div className="rise" style={{ ["--d" as string]: 0 }}>
          <Kicker>מי משלם — ולמה</Kicker>
        </div>
        <h2 className="slide-title rise mt-6" style={{ ["--d" as string]: 1 }}>
          שני לקוחות. ערך אחד: <span className="text-signal-gradient">זמן תגובה.</span>
        </h2>
        <div className="mt-14 grid grid-cols-2 gap-10">
          {cards.map((c, i) => (
            <div key={c.tag} className="surface-card rise overflow-hidden rounded-[32px]" style={{ ["--d" as string]: 2 + i }}>
              <div className="relative h-[310px] overflow-hidden">
                <img src={c.img} alt={c.alt} className="h-full w-full object-cover" />
                <div className="fade-up absolute inset-0" />
                <span className="slide-badge bg-signal-gradient absolute start-8 top-7 rounded-full px-5 py-2 font-bold text-primary-foreground">
                  {c.tag}
                </span>
              </div>
              <div className="px-10 pb-10 pt-4">
                <div className="flex items-center gap-4">
                  <span className="text-signal">{c.icon}</span>
                  <h3 className="slide-card-title">{c.title}</h3>
                </div>
                <ul className="mt-6 space-y-4">
                  {c.points.map((p) => (
                    <li key={p} className="slide-body flex items-start gap-4 text-foreground/85">
                      <CircleCheck size={30} className="mt-1 shrink-0 text-safe" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideLayout>
  );
}

/* 10 — Revenue model */
export function RevenueSlide() {
  const streams = [
    { n: "01", title: "מכירת חומרה", kind: "חד-פעמית", text: "השעון עצמו — נרכש על ידי המשפחה או הגוף המממן.", price: "מחיר ליחידה —₪490" },
    { n: "02", title: "מנוי חודשי", kind: "הכנסה חוזרת", text: "חיבור eSIM, אפליקציית ניטור ומוקד חירום 24/7.", price: "לחודש - ₪129" },
    { n: "03", title: "חוזים מוסדיים", kind: "B2B2C", text: "מסלול מוצע למימון דרך קופות חולים וגופי בריאות.", price: "מחיר למבוטח — ₪75" },
  ];
  const unit = ["עלות ייצור ליחידה", "מרווח גולמי", "LTV ללקוח", "עלות גיוס לקוח (CAC)"];
  return (
    <SlideLayout section="פרק 04 · שוק ומודל עסקי" bg="flip">
      <div className="absolute inset-x-[110px] top-[160px]">
        <div className="rise" style={{ ["--d" as string]: 0 }}>
          <Kicker>המודל העסקי</Kicker>
        </div>
        <h2 className="slide-title rise mt-6" style={{ ["--d" as string]: 1 }}>
          מכירת שעון + <span className="text-signal-gradient">הכנסה חודשית חוזרת.</span>
        </h2>
        <div className="mt-14 grid grid-cols-3 gap-8">
          {streams.map((s, i) => (
            <div key={s.n} className="surface-card rise flex min-h-[450px] flex-col rounded-[32px] p-10" style={{ ["--d" as string]: 2 + i }}>
              <div className="flex items-center justify-between">
                <span className="slide-stat-md text-signal/90">{s.n}</span>
                <span className="slide-badge surface-safe rounded-full px-5 py-2 font-semibold text-safe">{s.kind}</span>
              </div>
              <h3 className="slide-card-title mt-8">{s.title}</h3>
              <p className="slide-body mt-4 text-foreground/75">{s.text}</p>
              <div className="slide-caption mt-auto pt-6">
                <Placeholder>{s.price}</Placeholder>
              </div>
            </div>
          ))}
        </div>
        <div className="surface-card rise mt-10 flex items-center gap-8 rounded-full px-10 py-6" style={{ ["--d" as string]: 6 }}>
          <span className="slide-caption shrink-0 font-semibold text-muted-foreground">כלכלת יחידה:</span>
          <div className="slide-chrome flex flex-wrap gap-4">
            {unit.map((u) => (
              <Placeholder key={u}>{u}</Placeholder>
            ))}
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}

function Row({ label, items, good }: { label: string; items: string[]; good?: boolean }) {
  return (
    <div>
      <p className={good ? "slide-kicker text-safe" : "slide-kicker text-muted-foreground"}>{label}</p>
      <div className="mt-5 flex items-center gap-4">
        {items.map((it, i) => (
          <div key={it} className="flex items-center gap-4">
            <span
              className={
                good
                  ? "slide-caption surface-safe whitespace-nowrap rounded-2xl px-6 py-4 font-semibold"
                  : "slide-caption surface-signal whitespace-nowrap rounded-2xl px-6 py-4"
              }
            >
              {it}
            </span>
            {i < items.length - 1 && <ArrowLeft size={28} className={good ? "text-safe" : "text-signal/70"} />}
          </div>
        ))}
      </div>
    </div>
  );
}

/* 11 — Value for health funds */
export function HealthFundsSlide() {
  const today = ["נפילה", "שעות על הרצפה", "אשפוז ממושך וסיבוכים"];
  const withUs = ["נפילה", "זיהוי וקריאה אוטומטיים", "מענה תוך דקות"];
  const gains = [
    { icon: <Hospital size={30} />, t: "פחות ימי אשפוז", s: "עזרה מגיעה לפני סיבוכי שכיבה" },
    { icon: <Clock size={30} />, t: "מידע בזמן אמת", s: "הקופה יודעת על הנפילה מיד" },
    { icon: <ShieldCheck size={30} />, t: "מניעת נפילה חוזרת", s: "מעקב אחרי מי שכבר נפל" },
  ];
  return (
    <SlideLayout section="פרק 04 · שוק ומודל עסקי" bg="none">
      <div className="absolute inset-y-0 end-0 w-[640px] overflow-hidden">
        <img src={callCenter} alt="מוקד חירום 24/7" className="reveal-zoom h-full w-full object-cover object-[30%_center]" />
        <div className="fade-start absolute inset-0" />
      </div>
      <div className="absolute start-[110px] top-[150px] z-10 w-[1180px]">
        <div className="rise" style={{ ["--d" as string]: 0 }}>
          <Kicker>הערך לקופות החולים</Kicker>
        </div>
        <h2 className="slide-title rise mt-5" style={{ ["--d" as string]: 1 }}>
          כל שעה על הרצפה <span className="text-signal-gradient">עולה לקופה.</span>
        </h2>
        <p className="slide-body-lg rise mt-5 text-foreground/80" style={{ ["--d" as string]: 2 }}>
          40% מהמאושפזים אחרי נפילה לא חוזרים לעצמאות. מי שנפל — בסיכון פי 2–3.
        </p>
        <div className="rise mt-7 space-y-6" style={{ ["--d" as string]: 3 }}>
          <Row label="היום" items={today} />
          <Row label="עם שומר" items={withUs} good />
        </div>
        <div className="rise mt-7 grid grid-cols-3 gap-5" style={{ ["--d" as string]: 4 }}>
          {gains.map((x) => (
            <div key={x.t} className="surface-card rounded-2xl px-6 py-5">
              <div className="flex items-center gap-3">
                <span className="text-safe">{x.icon}</span>
                <span className="slide-caption font-semibold">{x.t}</span>
              </div>
              <p className="slide-footer mt-2 text-foreground/70">{x.s}</p>
            </div>
          ))}
        </div>
        <div className="surface-card rise mt-6 rounded-2xl px-7 py-4" style={{ ["--d" as string]: 5 }}>
          <p className="slide-caption">
            <span className="font-bold text-signal">מי משלם היום על לחצני מצוקה?</span> ביטוח לאומי ומשרד הרווחה, לא הקופות.
            ההזדמנות: פיילוט למבוטחים שכבר נפלו.
          </p>
        </div>
        <p className="slide-footer rise mt-4 text-muted-foreground/80" style={{ ["--d" as string]: 5 }}>
          מקורות: לאומית שירותי בריאות, "נפילות בגיל המבוגר"; אתר ביטוח לאומי — לחצן מצוקה לזכאי גמלת סיעוד
        </p>
      </div>
    </SlideLayout>
  );
}

/* 12 — Market */
export function MarketSlide() {
  const growth = [
    { y: "2022", v: 1.202 },
    { y: "2023", v: 1.252 },
    { y: "2024", v: 1.286 },
  ];
  const max = 1.3;
  return (
    <SlideLayout section="פרק 04 · שוק ומודל עסקי" bg="flip">
      <div className="absolute start-[110px] top-[170px] w-[860px]">
        <div className="rise" style={{ ["--d" as string]: 0 }}>
          <Kicker>גודל השוק</Kicker>
        </div>
        <h2 className="slide-title rise mt-6" style={{ ["--d" as string]: 1 }}>
          280 אלף גרים לבד — <span className="text-signal-gradient">כאן מתחילים.</span>
        </h2>
        <p className="slide-body-lg rise mt-6 text-foreground/80" style={{ ["--d" as string]: 2 }}>
          קהל היעד הראשוני בתוך אוכלוסיית בני 65+ הצומחת בישראל:
        </p>
        <div className="rise mt-10 flex h-[250px] items-end gap-10" style={{ ["--d" as string]: 3 }}>
          {growth.map((g, i) => (
            <div key={g.y} className="flex flex-1 flex-col items-center gap-4">
              <span className="slide-card-title tabular-nums">{g.v.toFixed(3)}</span>
              <div
                className={i === growth.length - 1 ? "bg-signal-gradient glow-signal w-full rounded-t-2xl" : "w-full rounded-t-2xl bg-secondary"}
                style={{ height: `${((g.v - 0.9) / (max - 0.9)) * 160}px` }}
              />
              <span className="slide-caption text-muted-foreground">{g.y}</span>
            </div>
          ))}
        </div>
        <div className="surface-card rise mt-10 flex items-center gap-5 rounded-3xl px-8 py-5" style={{ ["--d" as string]: 4 }}>
          <Globe2 size={34} className="shrink-0 text-safe" />
          <p className="slide-caption">
            <span className="font-bold text-safe">37.3 מיליון</span> נפילות בשנה בעולם מחייבות טיפול רפואי (WHO)
          </p>
        </div>
      </div>

      <div className="absolute end-[130px] top-[190px] h-[720px] w-[720px]">
        <div className="rise absolute inset-0 flex items-start justify-center rounded-full border border-border bg-secondary/40 pt-[44px]" style={{ ["--d" as string]: 2 }}>
          <div className="text-center">
            <p className="slide-stat-md">1.286M</p>
            <p className="slide-caption text-muted-foreground">בני 65+ בישראל</p>
          </div>
        </div>
        <div className="rise absolute inset-[130px] flex items-start justify-center rounded-full border border-signal/30 bg-signal-soft pt-[34px]" style={{ ["--d" as string]: 3 }}>
          <div className="text-center">
            <p className="slide-card-title text-[52px]">~580K</p>
            <p className="slide-caption text-muted-foreground">בני 75 ומעלה</p>
          </div>
        </div>
        <div className="bg-signal-gradient glow-signal rise absolute inset-[265px] flex items-center justify-center rounded-full text-primary-foreground" style={{ ["--d" as string]: 4 }}>
          <div className="text-center">
            <p className="slide-card-title text-[48px]">280K</p>
            <p className="slide-footer font-semibold">גרים לבד</p>
          </div>
        </div>
        <p className="slide-footer absolute -bottom-14 inset-x-0 text-center text-muted-foreground">
          עיגול פנימי: שוק היעד הראשוני
        </p>
      </div>
      <div className="absolute bottom-[100px] start-[110px]">
        <Source>הלמ״ס, חודש האזרח הוותיק 2023–2025; WHO Falls fact sheet. ~580K מחושב מ-45% בני 75+.</Source>
      </div>
    </SlideLayout>
  );
}

/* 13 — Go to market */
export function RoadmapSlide() {
  const phases: { icon: ReactNode; title: string; text: string; tag: string; when: string }[] = [
    {
      icon: <Hospital size={36} />,
      title: "פיילוט קליני",
      when: "רבעון 2–3 · חודשים 3–9",
      text: "גיוס שותף בקופה, הרצת הפיילוט ואיסוף נתוני דיוק, זמני תגובה והתראות שווא.",
      tag: "שלב 1",
    },
    {
      icon: <Users size={36} />,
      title: "השקה למשפחות",
      when: "רבעון 4 · חודשים 9–12",
      text: "כניסה למכירה ישירה אונליין ודרך שותפויות, על בסיס התוצאות מהפיילוט.",
      tag: "שלב 2",
    },
    {
      icon: <Handshake size={36} />,
      title: "חוזים מוסדיים",
      when: "חודשים 12–18",
      text: "מעבר מהוכחת היתכנות להסכמים מסחריים עם קופות חולים, דיור מוגן וגופי רווחה ובריאות.",
      tag: "שלב 3",
    },
    {
      icon: <Rocket size={36} />,
      title: "התרחבות בינלאומית",
      when: "שנה 2+ · חודש 18 ואילך",
      text: "כניסה לשווקים בחו״ל עם אוכלוסייה מזדקנת, לאחר שהמודל הוכח בשטח בישראל.",
      tag: "שלב 4",
    },
  ];
  return (
    <SlideLayout section="פרק 05 · אסטרטגיה">
      <div className="absolute inset-x-[110px] top-[170px]">
        <div className="rise" style={{ ["--d" as string]: 0 }}>
          <Kicker>מפת דרכים · יעדי זמן מומלצים</Kicker>
        </div>
        <h2 className="slide-title rise mt-6" style={{ ["--d" as string]: 1 }}>
          קודם מוכיחים בפיילוט. <span className="text-signal-gradient">אחר כך מתרחבים.</span>
        </h2>
        <div className="relative mt-24">
          <div className="absolute inset-x-0 top-[40px] h-[3px] rounded-full bg-gradient-to-l from-signal to-safe opacity-50" />
          <div className="grid grid-cols-4 gap-8">
            {phases.map((p, i) => (
              <div key={p.title} className="rise" style={{ ["--d" as string]: 2 + i }}>
                <span className="relative z-10 flex h-[82px] w-[82px] items-center justify-center rounded-full border-2 border-signal/60 bg-ink text-signal">
                  {p.icon}
                </span>
                <div className="surface-card mt-8 min-h-[420px] rounded-3xl p-8">
                  <p className="slide-kicker text-signal">{p.tag}</p>
                  <h3 className="slide-card-title mt-4">{p.title}</h3>
                  <div className="mt-5 inline-flex items-center gap-3 rounded-full border border-signal/45 bg-signal/10 px-5 py-3">
                    <Clock size={20} className="text-signal" />
                    <span className="slide-chrome font-semibold tabular-nums text-signal">{p.when}</span>
                  </div>
                  <p className="slide-caption mt-5 text-foreground/75">{p.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}

/* 14 — The ask */
export function AskSlide() {
  const funds = [
    { t: "פיתוח מוצר וייצור סדרה ראשונה", pct: 40 },
    { t: "תקינה ואישורים רגולטוריים", pct: 25 },
    { t: "פיילוטים עם קופות חולים", pct: 20 },
    { t: "שיווק, מכירות והקמת מוקד 24/7", pct: 15 },
  ];
  return (
    <SlideLayout section="פרק 05 · ההשקעה" bg="flip">
      <div className="absolute start-[110px] top-[220px] w-[820px]">
        <div className="rise" style={{ ["--d" as string]: 0 }}>
          <Kicker>ההזדמנות</Kicker>
        </div>
        <h2 className="slide-title-lg rise mt-8" style={{ ["--d" as string]: 1 }}>
          ההשקעה הבאה:
          <br />
          <span className="text-signal-gradient">מוצר ופיילוט.</span>
        </h2>
        <p className="slide-body-lg rise mt-10 text-foreground/80" style={{ ["--d" as string]: 2 }}>
          אנחנו מחפשים השקעה ושותף לפיילוט — כדי להשלים את המוצר ולהוכיח את ערכו בשטח.
        </p>
        <div className="surface-card glow-signal rise mt-12 inline-flex flex-col rounded-[32px] px-12 py-10" style={{ ["--d" as string]: 3 }}>
          <span className="slide-kicker text-muted-foreground">סבב גיוס</span>
          <span className="slide-subtitle mt-4 font-bold tabular-nums">$650,000</span>
          <span className="slide-caption mt-3 text-muted-foreground">או 2.4 מיליון ₪</span>
        </div>
      </div>
      <div className="absolute end-[110px] top-[230px] w-[760px]">
        <p className="slide-kicker rise text-safe" style={{ ["--d" as string]: 2 }}>שימוש בכספים</p>
        <div className="mt-8 space-y-7">
          {funds.map((f, i) => (
            <div key={f.t} className="surface-card rise rounded-3xl px-9 py-8" style={{ ["--d" as string]: 3 + i }}>
              <div className="flex items-center justify-between gap-6">
                <span className="slide-body font-medium">{f.t}</span>
                <span className="slide-chrome font-semibold tabular-nums text-signal">{f.pct}%</span>
              </div>
              <div className="mt-5 h-[8px] overflow-hidden rounded-full bg-muted">
                <div className="bg-signal-gradient h-full rounded-full" style={{ width: `${(f.pct / 40) * 100}%`, opacity: 0.85 }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideLayout>
  );
}
