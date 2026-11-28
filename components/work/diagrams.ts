import { FleetDiagram } from "./FleetDiagram";
import { ForteDiagram } from "./ForteDiagram";
import { YardDiagram } from "./YardDiagram";

export const diagrams = { forte: ForteDiagram, fleet: FleetDiagram, yard: YardDiagram } as const;
export type DiagramKey = keyof typeof diagrams;
