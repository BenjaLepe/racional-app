export type InvestmentEvolution = InvestmentEvolutionPoint[];

export interface InvestmentEvolutionPoint {
  contributions: number;
  dailyReturn: number;
  portfolioIndex: number;
  portfolioValue: number;
  date: Date;
}

export interface Date {
  type: string;
  seconds: number;
  nanoseconds: number;
}

export interface ChartData {
  contributions: number;
  portfolioValue: number;
  dateLabel: string;
}
