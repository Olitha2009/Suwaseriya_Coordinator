import { Dashboard } from "@/components/Dashboard";

export default function PatientsPage() {
  return <Dashboard userRole="doctor" onBack={() => history.back()} initialActiveTab="patients" />;
}


