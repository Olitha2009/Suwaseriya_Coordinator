import { Dashboard } from "@/components/Dashboard";

export default function ReportsPage() {
  return <Dashboard userRole="doctor" onBack={() => history.back()} initialActiveTab="reports" />;
}


