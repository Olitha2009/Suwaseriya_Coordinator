import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface CommunicationContactProps {
  name: string;
  role: "Doctor" | "Ambulance" | "Nurse";
  message: string;
  time: string;
  isOnline?: boolean;
}

export function CommunicationContact({ 
  name, 
  role, 
  message, 
  time, 
  isOnline = true 
}: CommunicationContactProps) {
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('');
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case "Doctor":
        return "bg-primary text-primary-foreground";
      case "Ambulance":
        return "bg-emergency text-emergency-foreground";
      case "Nurse":
        return "bg-success text-success-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
      <div className="relative">
        <Avatar className="w-8 h-8">
          <AvatarFallback className="text-xs font-medium">
            {getInitials(name)}
          </AvatarFallback>
        </Avatar>
        {isOnline && (
          <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-success rounded-full border-2 border-background"></div>
        )}
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="font-medium text-sm truncate">{name}</span>
          <Badge className={`text-xs ${getRoleColor(role)}`}>
            {role}
          </Badge>
        </div>
        <p className="text-xs text-muted-foreground line-clamp-2 mb-1">
          {message}
        </p>
        <span className="text-xs text-muted-foreground">{time}</span>
      </div>
    </div>
  );
}