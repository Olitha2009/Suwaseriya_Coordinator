import { Dashboard } from "@/components/Dashboard";

export default function DashboardPage() {
  return <Dashboard userRole="doctor" onBack={() => history.back()} initialActiveTab="overview" />;
}


