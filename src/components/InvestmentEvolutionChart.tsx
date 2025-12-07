import { formatCurrency, parseChartData } from "@/lib/helpers";
import { InvestmentEvolution } from "@/types/InvestmentTypes";
import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Button } from "./ui/button";

interface InvestmentEvolutionChartProps {
  data: InvestmentEvolution;
}

enum Range {
  WEEK = "week",
  MONTH = "month",
  MONTHS_6 = "months_6",
  YEAR = "year",
  ALL = "all",
}

export function InvestmentEvolutionChart({
  data,
}: InvestmentEvolutionChartProps) {
  const [range, setRange] = useState<Range>(Range.ALL);

  const chartData = useMemo(() => {
    if (!data || data.length === 0) return data;

    const sorted = [...data].sort((a, b) => a.date.seconds - b.date.seconds);
    const lastPoint = sorted[sorted.length - 1];
    const lastDate = new Date(lastPoint.date.seconds * 1000);
    const initialDate = new Date(sorted[0].date.seconds * 1000);

    let fromDate = initialDate;

    if (range === Range.WEEK) {
      fromDate = new Date(lastDate);
      fromDate.setDate(fromDate.getDate() - 7);
    } else if (range === Range.MONTH) {
      fromDate = new Date(lastDate);
      fromDate.setMonth(fromDate.getMonth() - 1);
    } else if (range === Range.YEAR) {
      fromDate = new Date(lastDate);
      fromDate.setFullYear(fromDate.getFullYear() - 1);
    } else if (range === Range.MONTHS_6) {
      fromDate = new Date(lastDate);
      fromDate.setMonth(fromDate.getMonth() - 6);
    }

    const filteredData = sorted.filter((point) => {
      const pointDate = new Date(point.date.seconds * 1000);
      return pointDate >= fromDate;
    });

    return parseChartData(filteredData);
  }, [data, range]);

  return (
    <div className="flex flex-col gap-3 h-full">
      <div className="flex-1 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{ top: 16, right: 24, bottom: 8, left: 60 }}
          >
            <defs>
              <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="magenta" stopOpacity={0.5} />
                <stop offset="95%" stopColor="magenta" stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <YAxis
              tickMargin={8}
              axisLine={false}
              tickLine={false}
              tick={{ fill: "var(--muted-foreground)" }}
              fontSize={12}
              domain={[(dataMin) => dataMin * 0.9, "dataMax"]}
              tickFormatter={(value) => formatCurrency(value)}
            />
            <XAxis
              dataKey="dateLabel"
              tick={false}
              axisLine={{ stroke: "var(--foreground)", strokeWidth: 0.5 }}
            />
            <Tooltip
              formatter={formatCurrency}
              labelClassName="text-xs text-gray-500"
              itemStyle={{ color: "#444", fontSize: 12 }}
            />
            <Area
              dataKey="portfolioValue"
              type="monotone"
              stroke="magenta"
              strokeOpacity={0.8}
              strokeWidth={1}
              name="Valor del portafolio"
              fill="url(#colorUv)"
            />
            <Area
              dataKey="contributions"
              type="monotone"
              stroke="#4287f5"
              strokeWidth={1}
              strokeOpacity={0.8}
              name="Contribuciones"
              fill="none"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="flex items-center justify-center gap-4 text-xs">
        <Button
          variant={range === "week" ? "secondary" : "ghost"}
          size="sm"
          onClick={() => setRange(Range.WEEK)}
        >
          1 W
        </Button>
        <Button
          variant={range === "month" ? "secondary" : "ghost"}
          size="sm"
          onClick={() => setRange(Range.MONTH)}
        >
          1 M
        </Button>
        <Button
          variant={range === "months_6" ? "secondary" : "ghost"}
          size="sm"
          onClick={() => setRange(Range.MONTHS_6)}
        >
          6 M
        </Button>
        <Button
          variant={range === "year" ? "secondary" : "ghost"}
          size="sm"
          onClick={() => setRange(Range.YEAR)}
        >
          1 Y
        </Button>
        <Button
          variant={range === "all" ? "secondary" : "ghost"}
          size="sm"
          onClick={() => setRange(Range.ALL)}
        >
          Inicio
        </Button>
      </div>
    </div>
  );
}
