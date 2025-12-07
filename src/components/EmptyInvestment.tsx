import { ChartArea } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

export function EmptyInvestment() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <ChartArea />
        </EmptyMedia>
        <EmptyTitle>No hay datos de evolución del portafolio</EmptyTitle>
        <EmptyDescription>
          No hay datos de evolución del portafolio para mostrar. Intenta más
          tarde.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <div className="flex gap-2">
          <Button variant="outline">Comenzar a invertir</Button>
        </div>
      </EmptyContent>
    </Empty>
  );
}
