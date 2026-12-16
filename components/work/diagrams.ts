import { ArcfieldPreview, BoujeePreview, FortePreview, PortfolioPreview } from "./LivePreviews";

export const diagrams = { forte: FortePreview, portfolio: PortfolioPreview, boujee: BoujeePreview, arcfield: ArcfieldPreview } as const;
export type DiagramKey = keyof typeof diagrams;
