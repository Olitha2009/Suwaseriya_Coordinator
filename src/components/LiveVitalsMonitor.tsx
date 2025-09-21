import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Activity, 
  Heart, 
  Thermometer, 
  Stethoscope,
  TrendingUp,
  TrendingDown,
  AlertTriangle
} from "lucide-react";

interface VitalSign {
  name: string;
  value: number;
  unit: string;
  normal: [number, number];
  trend: "up" | "down" | "stable";
  icon: React.ComponentType<any>;
}

export function LiveVitalsMonitor() {
  const [vitals, setVitals] = useState<VitalSign[]>([
    {
      name: "Heart Rate",
      value: 92,
      unit: "BPM",
      normal: [60, 100],
      trend: "up",
      icon: Heart
    },
    {
      name: "Blood Pressure",
      value: 140,
      unit: "mmHg",
      normal: [90, 120],
      trend: "up", 
      icon: Activity
    },
    {
      name: "Temperature",
      value: 37.2,
      unit: "°C",
      normal: [36, 37.5],
      trend: "stable",
      icon: Thermometer
    },
    {
      name: "Oxygen Saturation",
      value: 95,
      unit: "%",
      normal: [95, 100],
      trend: "down",
      icon: Stethoscope
    }
  ]);

  const getVitalStatus = (value: number, normal: [number, number]) => {
    if (value < normal[0] || value > normal[1]) return "critical";
    if (value < normal[0] + 5 || value > normal[1] - 5) return "warning";
    return "normal";
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "critical": return "text-emergency";
      case "warning": return "text-warning";
      case "normal": return "text-success";
      default: return "text-muted-foreground";
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up": return <TrendingUp className="w-4 h-4 text-emergency" />;
      case "down": return <TrendingDown className="w-4 h-4 text-warning" />;
      default: return <div className="w-4 h-4 rounded-full bg-success"></div>;
    }
  };

  // Simulate real-time updates
  const simulateUpdate = () => {
    setVitals(prev => prev.map(vital => ({
      ...vital,
      value: vital.value + (Math.random() - 0.5) * 5,
      trend: Math.random() > 0.7 ? 
        (Math.random() > 0.5 ? "up" : "down") : 
        vital.trend
    })));
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <div className="w-3 h-3 bg-success rounded-full animate-pulse"></div>
            Live Vitals Monitor
          </CardTitle>
          <Button variant="outline" size="sm" onClick={simulateUpdate}>
            <Activity className="w-4 h-4 mr-2" />
            Refresh
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {vitals.map((vital, index) => {
          const status = getVitalStatus(vital.value, vital.normal);
          const VitalIcon = vital.icon;
          
          return (
            <div key={index} className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <VitalIcon className={`w-5 h-5 ${getStatusColor(status)}`} />
                  <div>
                    <h4 className="font-medium">{vital.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      Normal: {vital.normal[0]}-{vital.normal[1]} {vital.unit}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-2">
                    <span className={`text-2xl font-bold ${getStatusColor(status)}`}>
                      {vital.value.toFixed(1)}
                    </span>
                    <span className="text-sm text-muted-foreground">{vital.unit}</span>
                    {getTrendIcon(vital.trend)}
                  </div>
                  <Badge 
                    className={
                      status === "critical" ? "bg-emergency text-emergency-foreground" :
                      status === "warning" ? "bg-warning text-warning-foreground" :
                      "bg-success text-success-foreground"
                    }
                  >
                    {status.toUpperCase()}
                  </Badge>
                </div>
              </div>
              
              {/* Progress bar showing vital in normal range */}
              <div className="space-y-1">
                <Progress 
                  value={((vital.value - vital.normal[0]) / (vital.normal[1] - vital.normal[0])) * 100} 
                  className="h-2"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{vital.normal[0]}</span>
                  <span>Current: {vital.value.toFixed(1)}</span>
                  <span>{vital.normal[1]}</span>
                </div>
              </div>
              
              {status === "critical" && (
                <div className="flex items-center gap-2 p-2 bg-emergency/10 rounded-lg">
                  <AlertTriangle className="w-4 h-4 text-emergency" />
                  <span className="text-sm text-emergency font-medium">
                    Critical: Immediate attention required
                  </span>
                </div>
              )}
            </div>
          );
        })}
        
        <div className="pt-4 border-t">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>Last Updated: {new Date().toLocaleTimeString()}</span>
            <span className="flex items-center gap-1">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
              Live Data
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}