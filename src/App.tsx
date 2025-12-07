import { EmptyInvestment } from "./components/EmptyInvestment";
import InvestmentData from "./components/InvestmentData";
import { InvestmentEvolutionChart } from "./components/InvestmentEvolutionChart";
import { ModeToggle } from "./components/ModeToggle";
import { ThemeProvider } from "./components/ThemeProvider";
import { Skeleton } from "./components/ui/skeleton";
import useInvestmentEvolution from "./hooks/useInvestmentEvolutions";

function App() {
  const { data, loading } = useInvestmentEvolution();

  if (loading) {
    return (
      <div className="w-full flex flex-col items-center justify-center mt-10">
        <Skeleton className="w-[800px] h-80" />
      </div>
    );
  }

  if (!data || data.length === 0) {
    return <EmptyInvestment />;
  }

  return (
    <ThemeProvider defaultTheme="dark" storageKey="racional-app-theme">
      <div className="w-full py-1 px-10 bg-background flex justify-end items-center border-b border-muted-foreground/40">
        <ModeToggle />
      </div>
      <div className="w-[800px] mx-auto flex flex-col items-center justify-center mt-10">
        <InvestmentData data={data} />
        <div className="w-full h-[400px] mt-16">
          <InvestmentEvolutionChart data={data} />
        </div>
      </div>
    </ThemeProvider>
  );
}

export default App;
