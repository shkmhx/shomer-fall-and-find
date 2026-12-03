import { Play } from "lucide-react";
import { BrandMark, Kicker, SlideLayout } from "./SlideLayout";
import watchHero from "@/assets/watch-hero.jpg";
import { promoVideoUrl } from "./promo-video";

/* 15 — Closing */
export function ClosingSlide() {
  return (
    <SlideLayout section="סיכום" bg="none">
      <div className="absolute inset-y-0 end-0 w-[900px] overflow-hidden">
        <img src={watchHero} alt="שעון שומר" className="reveal-zoom h-full w-full object-cover object-[45%_center] opacity-80" />
        <div className="fade-start absolute inset-0" />
      </div>
      <div className="absolute start-[110px] top-1/2 z-10 w-[1060px] -translate-y-1/2">
        <div className="rise" style={{ ["--d" as string]: 0 }}>
          <Kicker>השורה התחתונה</Kicker>
        </div>
        <blockquote className="slide-title rise mt-10 leading-[1.15]" style={{ ["--d" as string]: 1 }}>
          סכנה יכולה לתפוס אנשים מבוגרים בכל פינה. אבל טכנולוגיה נכונה צריכה להיות שם ברגעים הכי פגיעים
          שלהם —{" "}
          <span className="text-signal-gradient">שקטה, אוטומטית ואמינה.</span>
        </blockquote>
        <p className="slide-body-lg rise mt-12 max-w-[960px] text-foreground/80" style={{ ["--d" as string]: 2 }}>
          שומר מעניק לאנשים מבוגרים את החופש להמשיך לחיות בבית שלהם — ולמשפחות שלהם, שקט נפשי.
        </p>
        <div className="rise mt-14 flex items-center gap-10" style={{ ["--d" as string]: 3 }}>
          <BrandMark />
          <span className="slide-subtitle font-display font-bold">ענוד ושכח.</span>
        </div>
      </div>
    </SlideLayout>
  );
}

/* 16 — Promo video */
export function VideoSlide() {
  return (
    <SlideLayout section="סיכום · סרטון המוצר" bg="none">
      <div className="absolute inset-x-0 top-[140px] text-center">
        <div className="rise flex justify-center" style={{ ["--d" as string]: 0 }}>
          <Kicker>ענוד ושכח · שקט נפשי למשפחות</Kicker>
        </div>
        <h2 className="slide-title rise mt-5" style={{ ["--d" as string]: 1 }}>
          שומר — <span className="text-signal-gradient">לא נשארים לבד ברגע האמת.</span>
        </h2>
      </div>
      <div
        className="surface-card glow-signal rise absolute left-1/2 top-[320px] h-[585px] w-[1040px] -translate-x-1/2 overflow-hidden rounded-[36px]"
        style={{ ["--d" as string]: 2 }}
      >
        {promoVideoUrl ? (
          <video
            src={promoVideoUrl}
            poster={watchHero}
            controls
            playsInline
            preload="metadata"
            className="h-full w-full bg-stage object-cover"
          />
        ) : (
          <div className="relative h-full w-full">
            <img src={watchHero} alt="" className="h-full w-full object-cover opacity-60" />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-6">
              <span className="bg-signal-gradient flex h-[120px] w-[120px] items-center justify-center rounded-full text-primary-foreground">
                <Play size={52} />
              </span>
              <p className="slide-body">הסרטון בהכנה</p>
            </div>
          </div>
        )}
      </div>
      <p className="slide-caption rise absolute inset-x-[110px] top-[940px] text-center text-foreground/80" style={{ ["--d" as string]: 3 }}>
        הצטרפו לפיילוט: בואו נבחן את שומר ברגעים שבהם אי אפשר לבקש עזרה.
      </p>
    </SlideLayout>
  );
}
