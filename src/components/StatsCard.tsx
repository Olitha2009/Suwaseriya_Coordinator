import { Card, CardContent } from "@/components/ui/card";

interface StatsCardProps {
  title: string;
  value: string;
  change: string;
  positive: boolean;
}

export function StatsCard({ title, value, change, positive }: StatsCardProps) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="text-2xl font-bold">{value}</p>
          </div>
          <div className={`text-sm ${positive ? 'text-success' : 'text-emergency'}`}>
            {change}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}