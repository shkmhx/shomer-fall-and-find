import type { ComponentType } from "react";
import { AftermathSlide, CoverSlide } from "./slides-problem";
import { FlowSlide, RevealSlide } from "./slides-product";
import { HealthFundsSlide } from "./slides-business";
import { VideoSlide } from "./slides-closing";
import { TeamSlide } from "./slides-team";
import { WatchMeSlide } from "./slides-research";
import { SurveySlide } from "./slides-survey";
import { EvidenceSlide } from "./slides-evidence";

export type SlideDef = { id: string; title: string; Component: ComponentType };

export const slides: SlideDef[] = [
  { id: "cover", title: "שומר — אפליקציית מצוקה חכמה", Component: CoverSlide },
  { id: "aftermath", title: "הנפילה היא רק ההתחלה", Component: AftermathSlide },
  { id: "evidence", title: "אחרי נפילה, כל דקה ללא עזרה חשובה", Component: EvidenceSlide },
  { id: "reveal", title: "שומר — עזרה על היד", Component: RevealSlide },
  { id: "flow", title: "אין תגובה? האפליקציה קוראת לעזרה", Component: FlowSlide },
  { id: "survey", title: "תוצאות הסקר מחזקות את הצורך", Component: SurveySlide },
  { id: "watch-me", title: "Watch-Me מחייג למשפחה — שומר מוסיפה מוקד", Component: WatchMeSlide },
  { id: "health-funds", title: "הערך לקופות החולים", Component: HealthFundsSlide },
  { id: "video", title: "שומר — לא נשארים לבד ברגע האמת", Component: VideoSlide },
  { id: "team", title: "ארבעה אנשים, ארבעה תפקידים — רעיון אחד", Component: TeamSlide },
];
