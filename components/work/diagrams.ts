import { FleetDiagram } from "./FleetDiagram";
import { FortePreview, PortfolioPreview } from "./LivePreviews";
import { YardDiagram } from "./YardDiagram";

export const diagrams = { forte: FortePreview, fleet: FleetDiagram, yard: YardDiagram, portfolio: PortfolioPreview } as const;
export type DiagramKey = keyof typeof diagrams;
