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
import { CompetitorsSlide, TechSlide } from "./slides-research";

export type SlideDef = { id: string; title: string; Component: ComponentType };

export const slides: SlideDef[] = [
  { id: "cover", title: "שומר — שעון מצוקה חכם", Component: CoverSlide },
  { id: "aftermath", title: "הנפילה היא רק ההתחלה", Component: AftermathSlide },
  { id: "competitors", title: "מתחרים ישירים", Component: CompetitorsSlide },
  { id: "market", title: "גודל השוק", Component: MarketSlide },
  { id: "reveal", title: "הכירו את שומר", Component: RevealSlide },
  { id: "flow", title: "איך זה עובד", Component: FlowSlide },
  { id: "tech", title: "הטכנולוגיה", Component: TechSlide },
  { id: "health-funds", title: "הערך לקופות החולים", Component: HealthFundsSlide },
  { id: "revenue", title: "המודל העסקי", Component: RevenueSlide },
  { id: "roadmap", title: "מפת דרכים", Component: RoadmapSlide },
  { id: "ask", title: "ההזדמנות", Component: AskSlide },
  { id: "video", title: "סיכום ושומר בפעולה", Component: VideoSlide },
];
