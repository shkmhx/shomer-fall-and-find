import type { ComponentType } from "react";
import { AftermathSlide, CompareSlide, CoverSlide, MomentsSlide, PictureSlide } from "./slides-problem";
import { FlowSlide, PillarsSlide, RevealSlide } from "./slides-product";
import {
  AskSlide,
  CustomersSlide,
  HealthFundsSlide,
  MarketSlide,
  RevenueSlide,
  RoadmapSlide,
} from "./slides-business";
import { ClosingSlide, VideoSlide } from "./slides-closing";
import { CompetitorsSlide, TechSlide } from "./slides-research";

export type SlideDef = { id: string; title: string; Component: ComponentType };

export const slides: SlideDef[] = [
  { id: "cover", title: "שומר — שעון מצוקה חכם", Component: CoverSlide },
  { id: "picture", title: "תמונה שכולנו מכירים", Component: PictureSlide },
  { id: "moments", title: "ארבעה רגעים יומיומיים", Component: MomentsSlide },
  { id: "aftermath", title: "הנפילה היא רק ההתחלה", Component: AftermathSlide },
  { id: "compare", title: "הפער בשוק", Component: CompareSlide },
  { id: "competitors", title: "מתחרים ישירים", Component: CompetitorsSlide },
  { id: "reveal", title: "הכירו את שומר", Component: RevealSlide },
  { id: "flow", title: "איך זה עובד", Component: FlowSlide },
  { id: "pillars", title: "שלושה עמודי תווך", Component: PillarsSlide },
  { id: "tech", title: "הטכנולוגיה", Component: TechSlide },
  { id: "customers", title: "שני לקוחות", Component: CustomersSlide },
  { id: "revenue", title: "המודל העסקי", Component: RevenueSlide },
  { id: "health-funds", title: "הערך לקופות החולים", Component: HealthFundsSlide },
  { id: "market", title: "גודל השוק", Component: MarketSlide },
  { id: "roadmap", title: "מפת דרכים", Component: RoadmapSlide },
  { id: "ask", title: "ההזדמנות", Component: AskSlide },
  { id: "closing", title: "סיכום", Component: ClosingSlide },
  { id: "video", title: "שומר בפעולה", Component: VideoSlide },
];
