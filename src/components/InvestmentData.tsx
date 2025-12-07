import {
  calculateGains,
  calculatePortfolioReturnPercentage,
  formatCurrency,
} from "@/lib/helpers";
import { InvestmentEvolution } from "@/types/InvestmentTypes";
import { ArrowUp, PlusIcon } from "lucide-react";
import { Button } from "./ui/button";

interface InvestmentDataProps {
  data: InvestmentEvolution;
}

function InvestmentData({ data }: InvestmentDataProps) {
  const totalInvestment = data[data.length - 1]?.portfolioValue;
  const totalContributions = data[data.length - 1]?.contributions;
  const portfolioReturnPercentage = calculatePortfolioReturnPercentage(data);
  const gains = calculateGains(data);
  const isGainPositive = gains >= 0;

  return (
    <div className="w-full flex flex-col items-center justify-center mt-10 px-10">
      <Button variant="outline" className="self-end cursor-pointer">
        Invertir <PlusIcon className="w-4 h-4" />
      </Button>
      <h2 className="text-foreground">Tu portafolio</h2>
      <h1 className="text-2xl font-semibold text-[magenta] flex items-center gap-1">
        {formatCurrency(totalInvestment)}{" "}
        <span className="text-foreground/80 text-base font-normal flex items-center">
          {"("}
          <ArrowUp className="w-4 h-4 mr-1 text-green-600" />{" "}
          {portfolioReturnPercentage}%{")"}
        </span>
      </h1>
      <div className="mt-4 w-full flex justify-between text-sm text-muted-foreground">
        <div className="flex flex-col">
          <span className="text-xs tracking-wide">Total contribuido</span>
          <span className="font-medium">
            {formatCurrency(totalContributions || 0)}
          </span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-xs tracking-wide">Ganancias</span>
          <span
            className={`font-medium ${
              isGainPositive ? "text-green-600" : "text-red-600"
            }`}
          >
            {formatCurrency(gains)}
          </span>
        </div>
      </div>
    </div>
  );
}

export default InvestmentData;
