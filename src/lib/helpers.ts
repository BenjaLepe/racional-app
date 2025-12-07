import {
  ChartData,
  InvestmentEvolution,
  InvestmentEvolutionPoint,
} from "@/types/InvestmentTypes";

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
  }).format(amount);
};

export const formatDate = (date: string): string => {
  return new Date(date).toLocaleDateString("es-CL", {
    year: "numeric",
    month: "long",
    day: "2-digit",
  });
};

const getDateFromSeconds = (seconds: number | null): string => {
  if (!seconds) return "";

  return new Date(seconds * 1000).toLocaleDateString();
};

export const parseChartData = (data: InvestmentEvolution) => {
  /* Reduce the data to allow only one point per day */
  const pointsByDate = data.reduce(
    (acc: Record<string, ChartData>, curr: InvestmentEvolutionPoint) => {
      const dateLabel = getDateFromSeconds(curr.date?.seconds ?? null);
      return {
        ...acc,
        [dateLabel]: {
          contributions: curr.contributions,
          portfolioValue: curr.portfolioValue,
          dateLabel,
        },
      };
    },
    {}
  );

  return Object.values(pointsByDate);
};

export const calculatePortfolioReturnPercentage = (
  data: InvestmentEvolution
) => {
  const totalInvestment = data[data.length - 1]?.portfolioValue;
  const totalContributions = data[data.length - 1]?.contributions;
  return totalContributions && totalInvestment
    ? (
        ((totalInvestment - totalContributions) / totalContributions) *
        100
      ).toFixed(2)
    : 0;
};

export const calculateGains = (data: InvestmentEvolution) => {
  const totalInvestment = data[data.length - 1]?.portfolioValue;
  const totalContributions = data[data.length - 1]?.contributions;
  return totalInvestment && totalContributions
    ? totalInvestment - totalContributions
    : 0;
};
