import type { ComponentType } from "react";
import { AftermathSlide, CoverSlide } from "./slides-problem";
import { FlowSlide, RevealSlide } from "./slides-product";
import {
  AskSlide,
  HealthFundsSlide,
  RoadmapSlide,
} from "./slides-business";
import { VideoSlide } from "./slides-closing";
import { TeamSlide } from "./slides-team";
import { CompetitorsSlide, TechSlide } from "./slides-research";

export type SlideDef = { id: string; title: string; Component: ComponentType };

export const slides: SlideDef[] = [
  { id: "cover", title: "שומר — אפליקציית מצוקה חכמה", Component: CoverSlide },
  { id: "aftermath", title: "הנפילה היא רק ההתחלה", Component: AftermathSlide },
  { id: "reveal", title: "שומר — עזרה על היד", Component: RevealSlide },
  { id: "flow", title: "אין תגובה? האפליקציה קוראת לעזרה", Component: FlowSlide },
  { id: "tech", title: "שילוב חיישנים — לא רק זיהוי מכה", Component: TechSlide },
  { id: "competitors", title: "הבידול המתוכנן: חיבור לקופות החולים", Component: CompetitorsSlide },
  { id: "health-funds", title: "הערך לקופות החולים", Component: HealthFundsSlide },
  { id: "roadmap", title: "קודם מוכיחים בפיילוט, אחר כך מתרחבים", Component: RoadmapSlide },
  { id: "ask", title: "ההשקעה הבאה: מוצר ופיילוט", Component: AskSlide },
  { id: "video", title: "שומר — לא נשארים לבד ברגע האמת", Component: VideoSlide },
  { id: "team", title: "ארבעה אנשים, ארבעה תפקידים — רעיון אחד", Component: TeamSlide },
];
