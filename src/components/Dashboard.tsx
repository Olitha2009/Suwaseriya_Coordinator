import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { VitalsCard } from "@/components/VitalsCard";
import { EmergencyAlert } from "@/components/EmergencyAlert";
import { RealTimeChat } from "@/components/RealTimeChat";
import { LiveVitalsMonitor } from "@/components/LiveVitalsMonitor";
import { EmergencyProtocol } from "@/components/EmergencyProtocol";
import { GPSTracking } from "@/components/GPSTracking";
import { 
  Heart, 
  Activity, 
  Thermometer, 
  Stethoscope,
  Phone,
  Video,
  Bell,
  Settings,
  User,
  ArrowLeft,
  Clock,
  Users,
  MessageCircle,
  MapPin,
  Ambulance,
  Building2,
  BarChart3,
  FileText,
  Calendar,
  Pill
} from "lucide-react";
import HeartLogo from "@/components/HeartLogo";
 

type DashboardTab = "overview" | "patients" | "emergency" | "communication" | "gps" | "reports";

interface DashboardProps {
  userRole: "patient" | "doctor" | "ambulance" | "hospital";
  onBack: () => void;
  initialActiveTab?: DashboardTab;
}

export function Dashboard({ userRole, onBack, initialActiveTab = "overview" }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<DashboardTab>(initialActiveTab);
  const [isAuthed] = useState(false);

  // Mock data
  const vitalsData = [
    {
      title: "Heart Rate",
      value: "92",
      unit: "BPM",
      status: "WARNING" as const,
      icon: Heart
    },
    {
      title: "Blood Pressure",
      value: "140/90",
      unit: "mmHg",
      status: "WARNING" as const,
      icon: Activity
    },
    {
      title: "Body Temperature",
      value: "37.2",
      unit: "°C",
      status: "NORMAL" as const,
      icon: Thermometer
    },
    {
      title: "Blood Oxygen",
      value: "95",
      unit: "%",
      status: "NORMAL" as const,
      icon: Stethoscope
    }
  ];

  const emergencyAlerts = [
    {
      id: "1",
      type: "Cardiac Emergency" as const,
      status: "ACTIVE" as const,
      patient: "John Smith",
      condition: "Acute MI",
      location: "Ambulance Unit 7",
      time: "9:57:43 AM"
    },
    {
      id: "2",
      type: "High Priority" as const,
      status: "RESPONDING" as const,
      patient: "Maria Garcia",
      condition: "Chest Pain",
      location: "Emergency Room",
      time: "9:57:43 AM"
    }
  ];

  const communications = [
    {
      name: "Dr. Sarah Wilson",
      role: "Doctor" as const,
      message: "Patient vitals looking stable. Continue monitoring.",
      time: "9:57:43 AM"
    },
    {
      name: "Paramedic Jones",
      role: "Ambulance" as const,
      message: "ETA 5 minutes to hospital",
      time: "9:57:43 AM"
    },
    {
      name: "Nurse Patricia",
      role: "Nurse" as const,
      message: "IV access established, medications administered",
      time: "9:57:43 AM"
    }
  ];

  const getRoleTitle = (role: string) => {
    switch (role) {
      case "patient":
        return "Patient Dashboard";
      case "doctor":
        return "Doctor Dashboard";
      case "ambulance":
        return "Ambulance Assistant Dashboard";
      case "hospital":
        return "Hospital Staff Dashboard";
      default:
        return "Dashboard";
    }
  };

  const getRoleFeatures = (role: string) => {
    switch (role) {
      case "patient":
        return ["Vitals Monitoring", "Medication Reminders", "Emergency Button", "Educational Videos"];
      case "doctor":
        return ["Patient Monitoring", "Real-time Chat", "Emergency Response", "Medical Records"];
      case "ambulance":
        return ["GPS Tracking", "Patient Communication", "Hospital Alerts", "Route Optimization"];
      case "hospital":
        return ["Patient Preparation", "Resource Management", "Emergency Coordination", "Bed Management"];
      default:
        return [];
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button 
                variant="ghost" 
                size="icon"
                onClick={onBack}
                className="hover:bg-muted"
              >
                <ArrowLeft className="w-4 h-4" />
              </Button>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 grid place-items-center rounded-xl bg-card/60 backdrop-blur-md shadow-card">
                  <HeartLogo size={24} />
                </div>
                <div>
                  <h1 className="text-lg font-semibold text-foreground">Suwaseriya</h1>
                  <p className="text-xs text-muted-foreground">Heart Care Support</p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <nav className="hidden md:flex items-center space-x-6">
                <button 
                  onClick={() => setActiveTab("overview")}
                  className={`text-sm font-medium ${activeTab === "overview" ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
                >
                  Dashboard
                </button>
                <button 
                  onClick={() => setActiveTab("patients")}
                  className={`text-sm font-medium ${activeTab === "patients" ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
                >
                  Patients
                </button>
                <button 
                  onClick={() => setActiveTab("emergency")}
                  className={`text-sm font-medium ${activeTab === "emergency" ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
                >
                  Emergency
                </button>
                <button 
                  onClick={() => setActiveTab("communication")}
                  className={`text-sm font-medium ${activeTab === "communication" ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
                >
                  Communication
                </button>
                <button 
                  onClick={() => setActiveTab("gps")}
                  className={`text-sm font-medium ${activeTab === "gps" ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
                >
                  GPS Tracking
                </button>
              </nav>
              
              {/* Enhanced Emergency Button */}
              <Button 
                variant="emergency" 
                size="sm" 
                className="relative bg-emergency hover:bg-emergency/90 text-white font-semibold animate-pulse"
                onClick={() => setActiveTab("emergency")}
              >
                🚨 EMERGENCY ALERT
                <Badge className="absolute -top-2 -right-2 bg-white text-emergency w-5 h-5 p-0 flex items-center justify-center text-xs font-bold animate-bounce">
                  3
                </Badge>
              </Button>
              
              <Button variant="ghost" size="icon">
                <Bell className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon">
                <Settings className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon">
                <User className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Role-specific Navigation */}
      <div className="border-b bg-white">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between py-3">
            <h2 className="text-lg font-semibold text-foreground">{getRoleTitle(userRole)}</h2>
            <div className="flex items-center gap-2">
              {getRoleFeatures(userRole).map((feature, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {feature}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        {activeTab === "overview" && (
          <div className="space-y-8">
            {/* Live Patient Vitals */}
            {(userRole === "doctor" || userRole === "patient" || userRole === "ambulance") && (
              <section>
                <h2 className="text-xl font-semibold mb-6">Live Patient Vitals</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {vitalsData.map((vital, index) => (
                    <VitalsCard key={index} {...vital} />
                  ))}
                </div>
              </section>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Enhanced Live Vitals Monitor */}
              {(userRole === "doctor" || userRole === "patient" || userRole === "ambulance") && (
                <LiveVitalsMonitor />
              )}

              {/* Real-time Communication */}
              <RealTimeChat />
            </div>

            {/* Emergency Alerts or Role-specific Content */}
            <section>
              <h2 className="text-xl font-semibold mb-6 text-emergency flex items-center gap-2">
                ⚠ {userRole === "hospital" ? "Incoming Patients" : "Emergency Alerts"}
              </h2>
              <div className="space-y-4">
                {emergencyAlerts.map((alert) => (
                  <EmergencyAlert key={alert.id} {...alert} />
                ))}
              </div>
            </section>
          </div>
        )}

        {activeTab === "communication" && (
          <div className="space-y-8">
            <h2 className="text-xl font-semibold">Communication Center</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <RealTimeChat />
              {userRole === "ambulance" && <GPSTracking />}
            </div>
          </div>
        )}

        {activeTab === "gps" && userRole === "ambulance" && (
          <div className="space-y-8">
            <h2 className="text-xl font-semibold">GPS Tracking & Navigation</h2>
            <GPSTracking />
          </div>
        )}

        {activeTab === "patients" && (
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Patient Management</h2>
              <div className="flex gap-2">
                <Button variant="outline">Import Patients</Button>
                <Button>Add New Patient</Button>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Card key={i} className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>Patient {i}</span>
                      <Badge variant={i <= 2 ? "destructive" : i <= 4 ? "default" : "secondary"}>
                        {i <= 2 ? "Critical" : i <= 4 ? "Stable" : "Monitoring"}
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      View patient details, medical history, and current status.
                    </p>
                    <Button variant="outline" className="w-full">View Details</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {activeTab === "emergency" && (
          <div className="space-y-8">
            <h2 className="text-xl font-semibold text-emergency">Emergency Management</h2>
            <EmergencyProtocol />
          </div>
        )}

        {activeTab === "reports" && (
          <div className="space-y-8">
            <h2 className="text-xl font-semibold">Reports & Analytics</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: "Response Times", icon: Clock, value: "4.2 min avg", change: "-15%", positive: true },
                { title: "Patient Outcomes", icon: Heart, value: "94% success rate", change: "+2%", positive: true },
                { title: "Team Performance", icon: Users, value: "8.5/10 rating", change: "+0.3", positive: true },
                { title: "Equipment Status", icon: Activity, value: "98% operational", change: "+1%", positive: true },
                { title: "Communication Logs", icon: MessageCircle, value: "1,247 messages", change: "+156", positive: true },
                { title: "Location Coverage", icon: MapPin, value: "15 km radius", change: "Stable", positive: true }
              ].map((report, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <report.icon className="w-5 h-5 text-primary" />
                      {report.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-foreground mb-1">{report.value}</div>
                    <div className={`text-sm mb-3 ${report.positive ? 'text-success' : 'text-emergency'}`}>
                      {report.change} from last week
                    </div>
                    <Button variant="outline" size="sm" className="w-full">View Detailed Report</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { action: "Emergency response completed", time: "10 minutes ago", type: "success" },
                    { action: "New patient registered", time: "25 minutes ago", type: "info" },
                    { action: "Equipment maintenance scheduled", time: "1 hour ago", type: "warning" },
                    { action: "Training session completed", time: "2 hours ago", type: "success" }
                  ].map((activity, index) => (
                    <div key={index} className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50">
                      <span className="text-sm">{activity.action}</span>
                      <span className="text-xs text-muted-foreground">{activity.time}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  );
}