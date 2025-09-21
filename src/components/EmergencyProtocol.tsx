import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  AlertTriangle, 
  Phone, 
  MapPin, 
  Clock, 
  User,
  Heart,
  Ambulance
} from "lucide-react";

export function EmergencyProtocol() {
  const [isEmergencyActive, setIsEmergencyActive] = useState(false);
  const [emergencyType, setEmergencyType] = useState("");
  const [patientInfo, setPatientInfo] = useState({
    name: "",
    age: "",
    condition: "",
    allergies: "",
    location: ""
  });

  const activateEmergency = () => {
    setIsEmergencyActive(true);
    // Simulate emergency activation
    setTimeout(() => {
      setIsEmergencyActive(false);
    }, 5000);
  };

  const emergencyTypes = [
    { id: "cardiac", label: "Cardiac Emergency", color: "bg-emergency" },
    { id: "respiratory", label: "Respiratory Distress", color: "bg-warning" },
    { id: "trauma", label: "Trauma/Injury", color: "bg-destructive" },
    { id: "stroke", label: "Stroke Symptoms", color: "bg-emergency" },
    { id: "allergic", label: "Allergic Reaction", color: "bg-warning" }
  ];

  return (
    <div className="space-y-6">
      {/* Emergency Activation */}
      <Card className="border-emergency/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-emergency">
            <AlertTriangle className="w-5 h-5" />
            Emergency Protocol System
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {!isEmergencyActive ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {emergencyTypes.map((type) => (
                  <Button
                    key={type.id}
                    variant="outline"
                    className={`h-16 ${emergencyType === type.id ? type.color + " text-white" : ""}`}
                    onClick={() => setEmergencyType(type.id)}
                  >
                    {type.label}
                  </Button>
                ))}
              </div>
              
              <Button 
                variant="destructive" 
                size="lg" 
                className="w-full h-16 text-xl font-bold"
                onClick={activateEmergency}
                disabled={!emergencyType}
              >
                🚨 ACTIVATE EMERGENCY PROTOCOL
              </Button>
            </>
          ) : (
            <div className="text-center p-8 bg-emergency/10 rounded-lg">
              <div className="text-6xl mb-4 animate-pulse">🚨</div>
              <h3 className="text-2xl font-bold text-emergency mb-2">EMERGENCY ACTIVATED</h3>
              <p className="text-muted-foreground mb-4">
                Emergency teams have been notified. Help is on the way.
              </p>
              <div className="flex items-center justify-center gap-4">
                <Badge className="bg-success text-success-foreground">
                  Ambulance Dispatched
                </Badge>
                <Badge className="bg-primary text-primary-foreground">
                  Hospital Notified
                </Badge>
                <Badge className="bg-warning text-warning-foreground">
                  Doctor Contacted
                </Badge>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Patient Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="w-5 h-5" />
            Patient Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="name">Patient Name</Label>
              <Input 
                id="name"
                value={patientInfo.name}
                onChange={(e) => setPatientInfo({...patientInfo, name: e.target.value})}
                placeholder="Enter patient name"
              />
            </div>
            <div>
              <Label htmlFor="age">Age</Label>
              <Input 
                id="age"
                value={patientInfo.age}
                onChange={(e) => setPatientInfo({...patientInfo, age: e.target.value})}
                placeholder="Enter age"
              />
            </div>
          </div>
          
          <div>
            <Label htmlFor="condition">Current Condition</Label>
            <Textarea 
              id="condition"
              value={patientInfo.condition}
              onChange={(e) => setPatientInfo({...patientInfo, condition: e.target.value})}
              placeholder="Describe current symptoms and condition"
              rows={3}
            />
          </div>
          
          <div>
            <Label htmlFor="allergies">Known Allergies</Label>
            <Input 
              id="allergies"
              value={patientInfo.allergies}
              onChange={(e) => setPatientInfo({...patientInfo, allergies: e.target.value})}
              placeholder="List any known allergies"
            />
          </div>
          
          <div>
            <Label htmlFor="location">Current Location</Label>
            <Input 
              id="location"
              value={patientInfo.location}
              onChange={(e) => setPatientInfo({...patientInfo, location: e.target.value})}
              placeholder="Enter current address or GPS coordinates"
            />
          </div>
          
          <Button className="w-full">
            <User className="w-4 h-4 mr-2" />
            Save Patient Information
          </Button>
        </CardContent>
      </Card>

      {/* Emergency Contacts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Phone className="w-5 h-5" />
            Emergency Contacts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button variant="emergency" size="lg" className="h-16">
              <Phone className="w-5 h-5 mr-2" />
              <div className="text-left">
                <div className="font-bold">Emergency Hotline</div>
                <div className="text-lg">1990</div>
              </div>
            </Button>
            
            <Button variant="outline" size="lg" className="h-16">
              <Ambulance className="w-5 h-5 mr-2" />
              <div className="text-left">
                <div className="font-bold">Ambulance Service</div>
                <div>Quick Response</div>
              </div>
            </Button>
            
            <Button variant="outline" size="lg" className="h-16">
              <Heart className="w-5 h-5 mr-2" />
              <div className="text-left">
                <div className="font-bold">Cardiac Unit</div>
                <div>Specialized Care</div>
              </div>
            </Button>
            
            <Button variant="outline" size="lg" className="h-16">
              <MapPin className="w-5 h-5 mr-2" />
              <div className="text-left">
                <div className="font-bold">Nearest Hospital</div>
                <div>0.8 km away</div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}