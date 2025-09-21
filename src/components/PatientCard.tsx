import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Calendar, MapPin, Phone, User } from "lucide-react";

interface PatientCardProps {
  patientId: string;
  name: string;
  age: number;
  condition: string;
  status: "CRITICAL" | "MONITORING" | "STABLE";
  location: string;
  allergies: string[];
  medications: string[];
  lastUpdated: string;
  onViewProfile?: () => void;
  onCall?: () => void;
}

export function PatientCard({
  patientId,
  name,
  age,
  condition,
  status,
  location,
  allergies,
  medications,
  lastUpdated,
  onViewProfile,
  onCall
}: PatientCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "CRITICAL":
        return "bg-emergency text-emergency-foreground";
      case "MONITORING":
        return "bg-warning text-warning-foreground";
      case "STABLE":
        return "bg-success text-success-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <Card className="h-full">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
              <span className="text-primary font-semibold text-sm">{patientId}</span>
            </div>
            <div>
              <h3 className="font-semibold text-lg">{name}</h3>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <User className="w-3 h-3" />
                <span>{age} years old</span>
              </div>
            </div>
          </div>
          <Badge className={`text-xs font-medium ${getStatusColor(status)}`}>
            {status}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div>
          <h4 className="font-medium text-sm mb-1">Condition</h4>
          <p className="text-sm text-muted-foreground">{condition}</p>
        </div>

        <div className="flex items-center gap-1 text-sm">
          <MapPin className="w-3 h-3 text-muted-foreground" />
          <span className="text-muted-foreground">{location}</span>
        </div>

        <div>
          <h4 className="font-medium text-sm mb-2 text-emergency">⚠ Allergies</h4>
          <div className="flex flex-wrap gap-1">
            {allergies.map((allergy, index) => (
              <Badge key={index} variant="outline" className="text-xs border-emergency/30 text-emergency">
                {allergy}
              </Badge>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-medium text-sm mb-2">Current Medications</h4>
          <div className="flex flex-wrap gap-1">
            {medications.map((medication, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {medication}
              </Badge>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Calendar className="w-3 h-3" />
          <span>Last updated: {lastUpdated}</span>
        </div>

        <div className="flex gap-2 pt-2">
          <Button 
            className="flex-1" 
            onClick={onViewProfile}
          >
            <User className="w-4 h-4 mr-2" />
            View Profile
          </Button>
          <Button 
            variant="outline" 
            size="icon"
            onClick={onCall}
          >
            <Phone className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}