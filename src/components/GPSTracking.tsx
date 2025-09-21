import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  MapPin, 
  Navigation, 
  Clock, 
  Route,
  AlertTriangle,
  Phone,
  Radio
} from "lucide-react";

interface RouteInfo {
  destination: string;
  distance: string;
  eta: string;
  traffic: "light" | "moderate" | "heavy";
  status: "en-route" | "arrived" | "preparing";
}

export function GPSTracking() {
  const [currentRoute, setCurrentRoute] = useState<RouteInfo>({
    destination: "General Hospital Emergency",
    distance: "2.3 km",
    eta: "4 minutes",
    traffic: "light",
    status: "en-route"
  });

  const [progress, setProgress] = useState(75);

  const getTrafficColor = (traffic: string) => {
    switch (traffic) {
      case "light": return "text-success";
      case "moderate": return "text-warning";
      case "heavy": return "text-emergency";
      default: return "text-muted-foreground";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "en-route": return "bg-primary text-primary-foreground";
      case "arrived": return "bg-success text-success-foreground";
      case "preparing": return "bg-warning text-warning-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const alternateRoutes = [
    { name: "Main Route", time: "4 min", distance: "2.3 km", traffic: "light" },
    { name: "Highway Route", time: "6 min", distance: "3.1 km", traffic: "moderate" },
    { name: "Back Roads", time: "8 min", distance: "2.8 km", traffic: "light" }
  ];

  return (
    <div className="space-y-6">
      {/* Current Route Status */}
      <Card className="border-primary/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Navigation className="w-5 h-5 text-primary" />
            GPS Tracking & Navigation
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-lg">{currentRoute.destination}</h3>
              <p className="text-muted-foreground">Ambulance Unit 7</p>
            </div>
            <Badge className={getStatusColor(currentRoute.status)}>
              {currentRoute.status.toUpperCase()}
            </Badge>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{currentRoute.distance}</div>
              <div className="text-sm text-muted-foreground">Distance</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-success">{currentRoute.eta}</div>
              <div className="text-sm text-muted-foreground">ETA</div>
            </div>
            <div className="text-center">
              <div className={`text-2xl font-bold ${getTrafficColor(currentRoute.traffic)}`}>
                {currentRoute.traffic}
              </div>
              <div className="text-sm text-muted-foreground">Traffic</div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Route Progress</span>
              <span>{progress}%</span>
            </div>
            <Progress value={progress} className="h-3" />
          </div>

          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="flex-1">
              <Radio className="w-4 h-4 mr-2" />
              Update Dispatch
            </Button>
            <Button variant="outline" size="sm" className="flex-1">
              <Phone className="w-4 h-4 mr-2" />
              Call Hospital
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Live Map Simulation */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="w-5 h-5" />
            Live Location Map
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="w-full h-64 bg-muted rounded-lg flex items-center justify-center relative overflow-hidden">
            {/* Simulated Map */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-success/20"></div>
            <div className="relative z-10 text-center">
              <MapPin className="w-12 h-12 text-emergency mx-auto mb-2 animate-bounce" />
              <p className="font-semibold">Ambulance Location</p>
              <p className="text-sm text-muted-foreground">
                Moving towards {currentRoute.destination}
              </p>
            </div>
            
            {/* Route line simulation */}
            <div className="absolute bottom-4 left-4 right-4 h-1 bg-primary rounded-full">
              <div 
                className="h-full bg-primary-foreground rounded-full transition-all duration-1000"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Alternative Routes */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Route className="w-5 h-5" />
            Alternative Routes
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {alternateRoutes.map((route, index) => (
            <div 
              key={index} 
              className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                index === 0 ? "border-primary bg-primary/5" : "border-border hover:bg-muted/50"
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">{route.name}</h4>
                  <p className="text-sm text-muted-foreground">
                    {route.distance} • Traffic: {route.traffic}
                  </p>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-primary">{route.time}</div>
                  {index === 0 && <Badge variant="outline" className="text-xs">Current</Badge>}
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Hospital Preparation */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5" />
            Hospital Preparation Status
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm">Emergency Room</span>
                <Badge className="bg-success text-success-foreground">Ready</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Cardiac Team</span>
                <Badge className="bg-success text-success-foreground">Standby</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Operating Room</span>
                <Badge className="bg-warning text-warning-foreground">Preparing</Badge>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm">Bed Assignment</span>
                <Badge className="bg-primary text-primary-foreground">Bed 7A</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Equipment</span>
                <Badge className="bg-success text-success-foreground">Ready</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Blood Bank</span>
                <Badge className="bg-success text-success-foreground">Available</Badge>
              </div>
            </div>
          </div>
          
          <Button className="w-full" variant="outline">
            <AlertTriangle className="w-4 h-4 mr-2" />
            Send Arrival Notification
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}