import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Heart, 
  Stethoscope, 
  Ambulance, 
  Building2, 
  Bell,
  Settings,
  User
} from "lucide-react";
import { Link } from "react-router-dom";
import HeartLogo from "@/components/HeartLogo";
import { Dashboard } from "@/components/Dashboard";
import { supabase } from "@/lib/supabase";

const Index = () => {
  const [showRoleSelection, setShowRoleSelection] = useState(true);
  const [selectedRole, setSelectedRole] = useState<"patient" | "doctor" | "ambulance" | "hospital" | null>(null);
  const [isAuthed, setIsAuthed] = useState(false);

  useEffect(() => {
    let mounted = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      setIsAuthed(!!data.session);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsAuthed(!!session);
    });
    return () => {
      mounted = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  const roleCards = [
    {
      title: "Patient",
      description: "Access your medical records, vitals monitoring, and emergency support",
      icon: Heart,
      color: "bg-primary text-primary-foreground",
      features: ["Vitals Monitoring", "Medication Reminders", "Emergency Button", "Educational Videos"]
    },
    {
      title: "Doctor",
      description: "Monitor patients, provide real-time guidance, and coordinate care",
      icon: Stethoscope,
      color: "bg-success text-success-foreground",
      features: ["Patient Dashboard", "Real-time Chat", "Vitals Analysis", "Emergency Response"]
    },
    {
      title: "Ambulance Assistant",
      description: "GPS tracking, patient communication, and emergency coordination",
      icon: Ambulance,
      color: "bg-emergency text-emergency-foreground",
      features: ["GPS Tracking", "Patient Data", "Doctor Communication", "Hospital Alerts"]
    },
    {
      title: "Hospital Staff",
      description: "Prepare for incoming patients and coordinate emergency response",
      icon: Building2,
      color: "bg-primary text-primary-foreground",
      features: ["Patient Preparation", "Emergency Alerts", "Resource Management", "Coordination"]
    }
  ];

  // If a role is selected, show the dashboard inline
  if (selectedRole && !showRoleSelection) {
    return <Dashboard userRole={selectedRole} onBack={() => {setSelectedRole(null); setShowRoleSelection(true);}} />;
  }

  // Show role selection page
  if (showRoleSelection) {
    return (
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b bg-white sticky top-0 z-50">
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 grid place-items-center rounded-xl bg-card/60 backdrop-blur-md shadow-card">
                  <HeartLogo size={24} />
                </div>
                <div>
                  <h1 className="text-lg font-semibold text-foreground">Suwaseriya</h1>
                  <p className="text-xs text-muted-foreground">Heart Care Support</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <nav className="hidden md:flex items-center space-x-6">
                  <Link to="/dashboard" className="text-sm font-medium text-muted-foreground hover:text-foreground">Dashboard</Link>
                  <Link to="/patients" className="text-sm font-medium text-muted-foreground hover:text-foreground">Patients</Link>
                  <Link to="/emergency" className="text-sm font-medium text-muted-foreground hover:text-foreground">Emergency</Link>
                  <Link to="/reports" className="text-sm font-medium text-muted-foreground hover:text-foreground">Reports</Link>
                </nav>
                {!isAuthed && (
                  <div className="hidden md:flex items-center gap-2">
                    <Link to="/login" className="text-sm font-medium text-muted-foreground hover:text-foreground">Log in</Link>
                    <Link to="/signup">
                      <Button size="sm" className="shadow-card">Sign up</Button>
                    </Link>
                  </div>
                )}
                <Button 
                  variant="emergency" 
                  size="sm" 
                  className="relative bg-emergency hover:bg-emergency/90 text-white font-semibold animate-pulse"
                  onClick={() => {
                    setSelectedRole("doctor");
                    setShowRoleSelection(false);
                  }}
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
                {isAuthed && (
                  <Button variant="ghost" size="icon">
                    <User className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-6 py-8">
          <div className="text-center mb-12">
            <h1 className="text-3xl font-bold text-foreground mb-4">Welcome to Suwaseriya</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Comprehensive heart-patient support system with real-time medical 
              communication and emergency coordination
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {roleCards.map((role, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-300 cursor-pointer group hover:scale-105">
                <CardHeader className="text-center pb-4">
                  <div className={`w-16 h-16 rounded-full ${role.color} mx-auto flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <role.icon className="w-8 h-8" />
                  </div>
                  <CardTitle className="text-xl">{role.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-muted-foreground mb-6">{role.description}</p>
                  
                  <div className="space-y-2 mb-6">
                    {role.features.map((feature, fIndex) => (
                      <div key={fIndex} className="flex items-center text-sm text-primary">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mr-2"></div>
                        {feature}
                      </div>
                    ))}
                  </div>
                  
                  <Button 
                    className="w-full hover:scale-105 transition-transform"
                    onClick={() => {
                      const roleMap = { 0: "patient", 1: "doctor", 2: "ambulance", 3: "hospital" } as const;
                      setSelectedRole(roleMap[index as 0 | 1 | 2 | 3] as any);
                      setShowRoleSelection(false);
                    }}
                  >
                    Access {role.title} Portal
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="mt-16 bg-gradient-to-r from-primary/10 to-emergency/10 rounded-2xl p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Quick Emergency Access</h2>
            <p className="text-muted-foreground mb-6">
              For immediate emergency response, click the button below or call our 24/7 hotline
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                variant="emergency" 
                size="lg" 
                className="bg-emergency hover:bg-emergency/90 text-white font-bold animate-pulse"
                onClick={() => {
                  setSelectedRole("doctor");
                  setShowRoleSelection(false);
                }}
              >
                🚨 ACTIVATE EMERGENCY PROTOCOL
              </Button>
              <div className="text-lg font-semibold text-emergency">
                Emergency Hotline: <span className="text-2xl">1990</span>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return null;
};

export default Index;