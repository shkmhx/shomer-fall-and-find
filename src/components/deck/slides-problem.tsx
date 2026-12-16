import {
  Bath,
  BellOff,
  Check,
  CookingPot,
  Minus,
  Moon,
  Smartphone,
  Sun,
  UserX,
  X,
} from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { BrandMark, Kicker, SlideLayout, Source } from "./SlideLayout";
import watchHero from "@/assets/watch-hero.jpg";
import seniorWoman from "@/assets/senior-woman.jpg";
import sceneBathroom from "@/assets/scene-bathroom.jpg";

/* 01 — Cover */
export function CoverSlide() {
  return (
    <SlideLayout chrome={false} bg="none">
      <div className="absolute inset-y-0 end-0 w-[1180px] overflow-hidden">
        <img src={watchHero} alt="שעון המצוקה החכם שומר" className="reveal-zoom h-full w-full object-cover" />
        <div className="fade-start absolute inset-0" />
        <span className="pulse-ring left-[640px] top-[300px] h-[130px] w-[130px]" />
        <span className="pulse-ring delay-1 left-[640px] top-[300px] h-[130px] w-[130px]" />
        <span className="pulse-ring delay-2 left-[640px] top-[300px] h-[130px] w-[130px]" />
      </div>

      <div className="absolute inset-y-0 start-[120px] z-10 flex w-[880px] flex-col justify-center">
        <div className="rise" style={{ ["--d" as string]: 0 }}>
          <BrandMark />
        </div>
        <div className="rise mt-16" style={{ ["--d" as string]: 1 }}>
          <Kicker>מצגת למשקיעים · 2026</Kicker>
        </div>
        <h1 className="slide-hero rise mt-8" style={{ ["--d" as string]: 2 }}>
          שומר<span className="text-signal">.</span>
        </h1>
        <p className="slide-subtitle rise mt-8 text-foreground/90" style={{ ["--d" as string]: 3 }}>
          שעון מצוקה חכם לאנשים מבוגרים
          <br />
          שמזהה נפילה ומזעיק עזרה —
          <br />
          <span className="text-signal-gradient font-medium">גם כשאי אפשר לבקש אותה.</span>
        </p>
        <div className="rise mt-14 flex gap-4" style={{ ["--d" as string]: 4 }}>
          {["IP68 / 5ATM", "eSIM עצמאי", "סוללה לשבועות", "זיהוי נפילה אוטומטי"].map((t) => (
            <span key={t} className="slide-badge surface-card rounded-full px-6 py-3 font-medium">
              {t}
            </span>
          ))}
        </div>
      </div>
      <p className="slide-footer absolute bottom-[56px] start-[120px] z-10 text-muted-foreground">
        ענוד ושכח — קריאת מצוקה שאינה תלויה ביכולת ללחוץ.
      </p>
    </SlideLayout>
  );
}

/* 02 — The picture we all know */
export function PictureSlide() {
  const stats = [
    { value: "1.286", unit: "מיליון", label: "בני 65 ומעלה בישראל" },
    { value: "45%", unit: "", label: "מהם בני 75 ומעלה" },
    { value: "280", unit: "אלף", label: "גרים לבד בבית" },
  ];
  return (
    <SlideLayout section="פרק 01 · הבעיה" bg="none">
      <div className="absolute inset-y-0 end-0 w-[820px] overflow-hidden">
        <img src={seniorWoman} alt="אישה מבוגרת בביתה" className="reveal-zoom h-full w-full object-cover object-[60%_center]" />
        <div className="fade-start absolute inset-0" />
      </div>
      <div className="absolute start-[110px] top-[190px] z-10 w-[1000px]">
        <div className="rise" style={{ ["--d" as string]: 0 }}>
          <Kicker>תמונה שכולנו מכירים</Kicker>
        </div>
        <h2 className="slide-title rise mt-8" style={{ ["--d" as string]: 1 }}>
          הם רוצים להישאר בבית.
          <br />
          <span className="text-signal-gradient">בכבוד, בחופש ובביטחון.</span>
        </h2>
        <p className="slide-body-lg rise mt-10 max-w-[900px] text-foreground/80" style={{ ["--d" as string]: 2 }}>
          ההורים, השכנים, בני המשפחה — עצמאיים ואוהבים את הבית שלהם. אבל ברגעים הקטנים של היום-יום, הם
          נמצאים לבד.
        </p>
        <div className="mt-16 grid grid-cols-3 gap-6">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className="surface-card rise rounded-3xl px-8 py-8"
              style={{ ["--d" as string]: 3 + i }}
            >
              <div className="flex items-baseline gap-3">
                <span className="slide-stat-md">{s.value}</span>
                {s.unit && <span className="slide-body font-medium text-signal">{s.unit}</span>}
              </div>
              <p className="slide-caption mt-4 text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <Source>הלמ״ס, חודש האזרח הוותיק 2025 (נתוני סוף 2024)</Source>
        </div>
      </div>
    </SlideLayout>
  );
}

/* 03 — Four moments */
export function MomentsSlide() {
  const moments: { icon: ReactNode; title: string; text: string }[] = [
    { icon: <Bath size={40} />, title: "בחדר הרחצה", text: "הדלת סגורה, הרצפה חלקלקה והמים זורמים." },
    {
      icon: <CookingPot size={40} />,
      title: "בסלון ובמטבח",
      text: "הושטת יד למדף העליון, איבוד שיווי משקל קל — ונפילה על רצפה קשה.",
    },
    { icon: <Moon size={40} />, title: "במהלך הלילה", text: "קימה בחושך לשירותים ומעידה על שטיח או מכשול בדרך." },
    {
      icon: <Sun size={40} />,
      title: "בחצר ובמרפסת",
      text: "סחרחורת, חולשה חריפה, שינוי בלחץ הדם או אירוע לבבי פתאומי.",
    },
  ];
  return (
    <SlideLayout section="פרק 01 · הבעיה" bg="none">
      <div className="absolute bottom-0 end-0 top-0 w-[600px] overflow-hidden">
        <img src={sceneBathroom} alt="חדר רחצה חשוך עם רצפה רטובה" className="reveal-zoom h-full w-full object-cover" />
        <div className="fade-up absolute inset-0" />
        <div className="absolute inset-x-12 bottom-[130px]">
          <p className="slide-kicker text-signal">המשותף לכולם</p>
          <p className="slide-subtitle mt-4 font-display font-bold">סכנה. פתאומיות. חוסר אונים.</p>
        </div>
      </div>
      <div className="absolute start-[110px] top-[170px] w-[1110px]">
        <div className="rise" style={{ ["--d" as string]: 0 }}>
          <Kicker>זה קורה בשבריר שנייה</Kicker>
        </div>
        <h2 className="slide-title rise mt-6" style={{ ["--d" as string]: 1 }}>
          ארבעה רגעים יומיומיים.
        </h2>
        <div className="mt-12 grid grid-cols-2 gap-7">
          {moments.map((m, i) => (
            <div
              key={m.title}
              className="surface-card rise min-h-[250px] rounded-3xl p-9"
              style={{ ["--d" as string]: 2 + i }}
            >
              <div className="flex items-center gap-5">
                <span className="surface-signal flex h-[76px] w-[76px] items-center justify-center rounded-2xl text-signal">
                  {m.icon}
                </span>
                <h3 className="slide-card-title">{m.title}</h3>
              </div>
              <p className="slide-body mt-6 text-foreground/80">{m.text}</p>
            </div>
          ))}
        </div>
      </div>
    </SlideLayout>
  );
}

/* 04 — The fall is only the beginning */
export function AftermathSlide() {
  const reasons = [
    { icon: <Smartphone size={36} />, title: "הטלפון לא בהישג יד", text: "הטלפון הנייד נשאר על הטעינה בסלון." },
    { icon: <BellOff size={36} />, title: "הלחצן לא על הגוף", text: "לחצן המצוקה הוסר לפני המקלחת, בשינה — או פשוט כי הוא לא נוח." },
    { icon: <UserX size={36} />, title: "אין יכולת ללחוץ", text: "חוסר הכרה או הלם — ואין יכולת להפעיל קריאה ידנית." },
  ];
  const stats = [
    { value: "28–35%", label: "מבני 65+ נופלים בכל שנה", src: "WHO · דו״ח עולמי, 2007", url: "https://www.who.int/publications/i/item/9789241563536" },
    { value: "שעה+", label: "על הרצפה — סף שבו מומלץ פינוי לבית חולים; לא סף נזק אחיד", src: "Nursing Older People · סקירת ספרות, 2025", url: "https://doi.org/10.7748/nop.2025.e1505" },
    { value: "8 ימים", label: "משך אשפוז ממוצע במחקר יחיד בבני 80+ לאחר נפילה ושכיבה ממושכת, ללא טראומה", src: "BGS · סאות׳המפטון, נתוני 2021–2022", url: "https://www.bgs.org.uk/older-patients-presenting-with-a-fall-and-long-lie-is-there-an-opportunity-to-reduce-unnecessary" },
  ];
  return (
    <SlideLayout section="פרק 01 · הבעיה" bg="none">
      <div className="absolute inset-x-[110px] top-[160px] z-10">
        <div className="rise" style={{ ["--d" as string]: 0 }}>
          <Kicker>הבעיה האמיתית</Kicker>
        </div>
        <h2 className="slide-title rise mt-6" style={{ ["--d" as string]: 1 }}>
          הנפילה היא רק <span className="text-signal">ההתחלה.</span>
        </h2>
        <p className="slide-body rise mt-5 text-foreground/90" style={{ ["--d" as string]: 2 }}>
          אחרי נפילה, לא תמיד אפשר לבקש עזרה — והזמן על הרצפה מתארך.
        </p>
      </div>
      <div className="absolute start-[110px] top-[350px] z-10 w-[1040px]">
        <p className="slide-kicker mb-6 text-foreground/90">למה הפתרונות הידניים עלולים להיכשל</p>
        <ul className="space-y-4">
          {reasons.map((r, i) => (
            <li key={r.text} className="rise flex min-h-[126px] items-center gap-6 rounded-3xl border border-border bg-card px-7 py-5" style={{ ["--d" as string]: 3 + i }}>
              <span className="surface-signal flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-full text-signal">
                {r.icon}
              </span>
              <div>
                <h3 className="slide-card-title">{r.title}</h3>
                <p className="slide-body mt-3 text-foreground">{r.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="rise mt-6" style={{ ["--d" as string]: 6 }}>
          <p className="slide-kicker mb-4 text-signal">המחיר של חוסר מעש</p>
          <div className="grid grid-cols-3 gap-5">
            {[
              { title: "המשפחה", text: "דאגה מתמשכת וחוסר ודאות" },
              { title: "האדם המבוגר", text: "סיכון לפגיעה בתפקוד ובעצמאות" },
              { title: "מערכת הבריאות", text: "עומס אשפוז, טיפול ושיקום" },
            ].map((impact) => (
              <div key={impact.title} className="border-s-2 border-signal/60 ps-4">
                <h3 className="slide-body font-bold">{impact.title}</h3>
                <p className="slide-body mt-2 text-foreground/90">{impact.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="absolute end-[110px] top-[350px] z-10 w-[560px]">
        <p className="slide-kicker mb-6 text-foreground/90">היקף הבעיה והשלכותיה</p>
        <div className="flex flex-col gap-4">
        {stats.map((s, i) => (
          <div key={s.value} className="rise rounded-3xl border border-border bg-card px-7 py-4" style={{ ["--d" as string]: 3 + i, ["--slide-stat-md" as string]: "60px", ["--slide-caption" as string]: "28px" }}>
            <p className="slide-stat-md text-signal"><bdi>{s.value}</bdi></p>
            <p className="slide-caption mt-3">{s.label}</p>
            <p className="slide-footer mt-3 text-foreground/90">מקור: <a href={s.url} target="_blank" rel="noreferrer" className="underline decoration-safe/60 underline-offset-4">{s.src}</a></p>
          </div>
        ))}
        </div>
        <p className="slide-footer mt-4 text-foreground/90">מקורות ואוכלוסיות שונים — לא נתונים מאותו מחקר.</p>
      </div>
      <div className="rise absolute inset-x-[110px] top-[935px] rounded-3xl border-2 border-signal/60 bg-ink-deep px-8 py-5 text-center" style={{ ["--d" as string]: 7 }}>
        <p className="slide-body-lg font-medium">הפתרון לא יכול להישען על <span className="font-bold text-signal">יוזמה ידנית של המשתמש.</span></p>
      </div>
    </SlideLayout>
  );
}

/* 05 — Why existing solutions fail */
type Mark = "yes" | "part" | "no";
function MarkCell({ m, highlight }: { m: Mark; highlight?: boolean }) {
  const map = {
    yes: { icon: <Check size={34} strokeWidth={3} />, cls: highlight ? "bg-signal-gradient text-primary-foreground" : "surface-safe text-safe" },
    part: { icon: <Minus size={34} strokeWidth={3} />, cls: "bg-muted text-muted-foreground" },
    no: { icon: <X size={34} strokeWidth={3} />, cls: "surface-signal text-signal/80" },
  }[m];
  return (
    <div className="flex items-center justify-center">
      <span className={cn("flex h-[58px] w-[58px] items-center justify-center rounded-full", map.cls)}>{map.icon}</span>
    </div>
  );
}

export function CompareSlide() {
  const cols = ["טלפון נייד", "לחצן מצוקה מסורתי", "שעון חכם רגיל", "שומר"];
  const rows: { label: string; marks: Mark[] }[] = [
    { label: "זמין על הגוף 24/7", marks: ["no", "part", "part", "yes"] },
    { label: "זיהוי נפילה אוטומטי", marks: ["no", "no", "part", "yes"] },
    { label: "מזעיק עזרה גם בחוסר הכרה", marks: ["no", "no", "part", "yes"] },
    { label: "שיחה קולית ישירה למוקד ולמשפחה", marks: ["part", "part", "part", "yes"] },
    { label: "עמיד למים ואדים — גם במקלחת", marks: ["no", "part", "part", "yes"] },
    { label: "סוללה לשבועות — בלי טעינה יומית", marks: ["no", "part", "no", "yes"] },
  ];
  return (
    <SlideLayout section="פרק 02 · הפער בשוק">
      <div className="absolute inset-x-[110px] top-[160px]">
        <div className="rise" style={{ ["--d" as string]: 0 }}>
          <Kicker>למה זה עדיין קורה</Kicker>
        </div>
        <h2 className="slide-title rise mt-6" style={{ ["--d" as string]: 1 }}>
          הפתרונות הקיימים לא נמצאים שם ברגע האמת.
        </h2>
        <div className="rise relative mt-12" style={{ ["--d" as string]: 2 }}>
          <div className="glow-signal absolute bottom-0 end-0 top-0 w-[260px] rounded-3xl border-2 border-signal/70" />
          <div className="grid grid-cols-[1fr_260px_260px_260px_260px] items-center">
            <div />
            {cols.map((c, i) => (
              <div
                key={c}
                className={cn(
                  "slide-caption flex h-[90px] items-center justify-center text-center font-semibold",
                  i === 3 ? "font-display text-[34px] text-signal" : "text-muted-foreground",
                )}
              >
                {c}
              </div>
            ))}
            {rows.map((r) => (
              <div key={r.label} className="contents">
                <div className="slide-body flex h-[86px] items-center border-t border-border">{r.label}</div>
                {r.marks.map((m, i) => (
                  <div key={i} className="flex h-[86px] items-center justify-center border-t border-border">
                    <MarkCell m={m} highlight={i === 3} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="mt-6 flex items-center gap-10 text-muted-foreground">
          <span className="slide-footer flex items-center gap-2"><Check size={20} /> קיים</span>
          <span className="slide-footer flex items-center gap-2"><Minus size={20} /> חלקי / תלוי בדגם או בהרגלי המשתמש</span>
          <span className="slide-footer flex items-center gap-2"><X size={20} /> לא קיים</span>
        </div>
      </div>
    </SlideLayout>
  );
}
