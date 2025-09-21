import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface VitalsCardProps {
  title: string;
  value: string;
  unit: string;
  status: "NORMAL" | "WARNING" | "CRITICAL";
  icon: LucideIcon;
  liveData?: boolean;
}

export function VitalsCard({ title, value, unit, status, icon: Icon, liveData = true }: VitalsCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "NORMAL":
        return "bg-success text-success-foreground";
      case "WARNING":
        return "bg-warning text-warning-foreground";
      case "CRITICAL":
        return "bg-emergency text-emergency-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getIconColor = (status: string) => {
    switch (status) {
      case "NORMAL":
        return "text-success";
      case "WARNING":
        return "text-warning";
      case "CRITICAL":
        return "text-emergency";
      default:
        return "text-muted-foreground";
    }
  };

  return (
    <Card className="relative overflow-hidden">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-2">
            <Icon className={`w-5 h-5 ${getIconColor(status)}`} />
            <h3 className="font-medium text-sm text-muted-foreground">{title}</h3>
          </div>
          <Icon className={`w-4 h-4 ${getIconColor(status)}`} />
        </div>
        
        <div className="space-y-3">
          <div>
            <span className="text-3xl font-bold text-foreground">{value}</span>
            <span className="text-sm text-muted-foreground ml-1">{unit}</span>
          </div>
          
          <div className="flex items-center justify-between">
            <Badge className={`text-xs font-medium ${getStatusColor(status)}`}>
              {status}
            </Badge>
            {liveData && (
              <span className="text-xs text-muted-foreground">Live data</span>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}