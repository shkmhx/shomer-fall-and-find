import type { ComponentType } from "react";
import { AftermathSlide, CoverSlide } from "./slides-problem";
import { FlowSlide, RevealSlide } from "./slides-product";
import {
  AskSlide,
  HealthFundsSlide,
  MarketSlide,
  RevenueSlide,
  RoadmapSlide,
} from "./slides-business";
import { VideoSlide } from "./slides-closing";
import { TeamSlide } from "./slides-team";
import { CompetitorsSlide, TechSlide } from "./slides-research";

export type SlideDef = { id: string; title: string; Component: ComponentType };

export const slides: SlideDef[] = [
  { id: "cover", title: "שומר — שעון מצוקה חכם", Component: CoverSlide },
  { id: "aftermath", title: "הנפילה היא רק ההתחלה", Component: AftermathSlide },
  { id: "reveal", title: "שומר — עזרה על היד", Component: RevealSlide },
  { id: "flow", title: "אין תגובה? השעון קורא לעזרה", Component: FlowSlide },
  { id: "tech", title: "שילוב חיישנים — לא רק זיהוי מכה", Component: TechSlide },
  { id: "competitors", title: "הבידול המתוכנן: חיבור לקופות החולים", Component: CompetitorsSlide },
  { id: "revenue", title: "מכירת שעון והכנסה חודשית חוזרת", Component: RevenueSlide },
  { id: "market", title: "280 אלף גרים לבד — כאן מתחילים", Component: MarketSlide },
  { id: "health-funds", title: "הערך לקופות החולים", Component: HealthFundsSlide },
  { id: "roadmap", title: "קודם מוכיחים בפיילוט, אחר כך מתרחבים", Component: RoadmapSlide },
  { id: "ask", title: "ההשקעה הבאה: מוצר ופיילוט", Component: AskSlide },
  { id: "video", title: "שומר — לא נשארים לבד ברגע האמת", Component: VideoSlide },
  { id: "team", title: "ארבעה אנשים, ארבעה תפקידים — רעיון אחד", Component: TeamSlide },
];
