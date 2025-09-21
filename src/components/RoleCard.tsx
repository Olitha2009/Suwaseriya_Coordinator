import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LucideIcon } from "lucide-react";

interface RoleCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  variant: "emergency" | "medical" | "success" | "warning";
  onSelect: () => void;
}

export function RoleCard({ title, description, icon: Icon, variant, onSelect }: RoleCardProps) {
  const variantClasses = {
    emergency: "border-emergency/20 hover:border-emergency/40 hover:shadow-emergency",
    medical: "border-primary/20 hover:border-primary/40 hover:shadow-medical",
    success: "border-success/20 hover:border-success/40",
    warning: "border-warning/20 hover:border-warning/40"
  };

  return (
    <Card className={`transition-all duration-300 cursor-pointer ${variantClasses[variant]} hover:scale-105`}>
      <CardHeader className="text-center">
        <div className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center mb-4 ${
          variant === 'emergency' ? 'bg-emergency/10' :
          variant === 'medical' ? 'bg-primary/10' :
          variant === 'success' ? 'bg-success/10' :
          'bg-warning/10'
        }`}>
          <Icon className={`w-8 h-8 ${
            variant === 'emergency' ? 'text-emergency' :
            variant === 'medical' ? 'text-primary' :
            variant === 'success' ? 'text-success' :
            'text-warning'
          }`} />
        </div>
        <CardTitle className="text-xl">{title}</CardTitle>
      </CardHeader>
      <CardContent className="text-center">
        <p className="text-muted-foreground mb-6">{description}</p>
        <Button 
          variant={variant === 'emergency' ? 'emergency' : variant === 'medical' ? 'medical' : variant}
          className="w-full"
          onClick={onSelect}
        >
          Access {title} Portal
        </Button>
      </CardContent>
    </Card>
  );
}