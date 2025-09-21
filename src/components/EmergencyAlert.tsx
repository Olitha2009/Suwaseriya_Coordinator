import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Clock, MapPin } from "lucide-react";

interface EmergencyAlertProps {
  id: string;
  type: "Cardiac Emergency" | "High Priority";
  status: "ACTIVE" | "RESPONDING";
  patient: string;
  condition: string;
  location: string;
  time: string;
  onRespond?: () => void;
  onViewDetails?: () => void;
}

export function EmergencyAlert({
  type,
  status,
  patient,
  condition,
  location,
  time,
  onRespond,
  onViewDetails
}: EmergencyAlertProps) {
  const getStatusColor = (type: string, status: string) => {
    if (type === "Cardiac Emergency") {
      return status === "ACTIVE" ? "bg-emergency text-emergency-foreground" : "bg-muted text-muted-foreground";
    }
    return status === "RESPONDING" ? "bg-warning text-warning-foreground" : "bg-muted text-muted-foreground";
  };

  const getActionButton = (type: string, status: string) => {
    if (type === "Cardiac Emergency" && status === "ACTIVE") {
      return (
        <Button 
          variant="emergency" 
          size="sm"
          onClick={onRespond}
        >
          Respond
        </Button>
      );
    }
    if (type === "High Priority" && status === "RESPONDING") {
      return (
        <Button 
          variant="success" 
          size="sm"
          onClick={onRespond}
        >
          Mark Resolved
        </Button>
      );
    }
    return null;
  };

  return (
    <Card className="border-l-4 border-l-emergency">
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <Badge className={`text-xs font-medium ${getStatusColor(type, status)}`}>
              {type}
            </Badge>
            <Badge variant="outline" className="text-xs">
              {status}
            </Badge>
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="w-3 h-3" />
            {time}
          </div>
        </div>

        <div className="space-y-2 mb-4">
          <div>
            <span className="font-medium">Patient: </span>
            <span className="text-foreground">{patient}</span>
          </div>
          <div>
            <span className="font-medium">Condition: </span>
            <span className="text-foreground">{condition}</span>
          </div>
          <div className="flex items-center gap-1">
            <MapPin className="w-3 h-3 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">{location}</span>
          </div>
        </div>

        <div className="flex gap-2">
          {getActionButton(type, status)}
          <Button 
            variant="outline" 
            size="sm"
            onClick={onViewDetails}
          >
            View Details
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}