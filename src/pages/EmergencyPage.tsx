import { Dashboard } from "@/components/Dashboard";

export default function EmergencyPage() {
  return <Dashboard userRole="doctor" onBack={() => history.back()} initialActiveTab="emergency" />;
}


