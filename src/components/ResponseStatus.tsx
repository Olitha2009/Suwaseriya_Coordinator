import { Badge } from "@/components/ui/badge";

interface ResponseStatusProps {
  title: string;
  teams: {
    available: number;
    enRoute: number;
    busy: number;
  };
}

export function ResponseStatus({ title, teams }: ResponseStatusProps) {
  return (
    <div className="space-y-3">
      <h4 className="font-medium text-sm text-muted-foreground flex items-center gap-2">
        <div className="w-4 h-4 rounded-full bg-muted flex items-center justify-center">
          <span className="text-xs">👥</span>
        </div>
        {title}
      </h4>
      
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-success/10 rounded-lg p-3 text-center">
          <div className="text-xl font-bold text-success">{teams.available}</div>
          <div className="text-xs text-success font-medium">Available</div>
        </div>
        
        <div className="bg-warning/10 rounded-lg p-3 text-center">
          <div className="text-xl font-bold text-warning">{teams.enRoute}</div>
          <div className="text-xs text-warning font-medium">En Route</div>
        </div>
        
        <div className="bg-emergency/10 rounded-lg p-3 text-center">
          <div className="text-xl font-bold text-emergency">{teams.busy}</div>
          <div className="text-xs text-emergency font-medium">Busy</div>
        </div>
      </div>
    </div>
  );
}