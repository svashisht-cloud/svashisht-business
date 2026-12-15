import { FortePreview, PortfolioPreview } from "./LivePreviews";

export const diagrams = { forte: FortePreview, portfolio: PortfolioPreview } as const;
export type DiagramKey = keyof typeof diagrams;
