import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Heart, 
  Phone, 
  Video, 
  Send, 
  Clock, 
  User, 
  MapPin,
  AlertTriangle,
  Check
} from "lucide-react";

interface ChatMessage {
  id: string;
  sender: string;
  message: string;
  timestamp: string;
  role: "Doctor" | "Ambulance" | "Nurse" | "Patient";
  urgent?: boolean;
}

export function RealTimeChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      sender: "Dr. Sarah Wilson",
      message: "Patient vitals are stabilizing. Continue current medication protocol.",
      timestamp: "9:57:43 AM",
      role: "Doctor"
    },
    {
      id: "2", 
      sender: "Paramedic Jones",
      message: "ETA to hospital: 5 minutes. Patient conscious and responsive.",
      timestamp: "9:58:15 AM",
      role: "Ambulance"
    },
    {
      id: "3",
      sender: "Nurse Patricia", 
      message: "IV established, medications administered as ordered.",
      timestamp: "9:58:45 AM",
      role: "Nurse"
    }
  ]);

  const [newMessage, setNewMessage] = useState("");
  const [isVideoCall, setIsVideoCall] = useState(false);

  const sendMessage = () => {
    if (newMessage.trim()) {
      const message: ChatMessage = {
        id: Date.now().toString(),
        sender: "Current User",
        message: newMessage,
        timestamp: new Date().toLocaleTimeString(),
        role: "Doctor"
      };
      setMessages([...messages, message]);
      setNewMessage("");
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case "Doctor": return "bg-primary text-primary-foreground";
      case "Ambulance": return "bg-emergency text-emergency-foreground";
      case "Nurse": return "bg-success text-success-foreground";
      case "Patient": return "bg-secondary text-secondary-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <div className="w-3 h-3 bg-success rounded-full animate-pulse"></div>
            Real-time Communication
          </CardTitle>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Phone className="w-4 h-4 mr-2" />
              Call
            </Button>
            <Button 
              variant={isVideoCall ? "default" : "outline"} 
              size="sm"
              onClick={() => setIsVideoCall(!isVideoCall)}
            >
              <Video className="w-4 h-4 mr-2" />
              Video
            </Button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Video Call Interface */}
        {isVideoCall && (
          <div className="bg-muted rounded-lg p-4 text-center">
            <div className="w-full h-32 bg-primary/10 rounded-lg flex items-center justify-center mb-3">
              <Video className="w-8 h-8 text-primary" />
            </div>
            <p className="text-sm text-muted-foreground">Video call active with medical team</p>
            <Button variant="outline" size="sm" className="mt-2" onClick={() => setIsVideoCall(false)}>
              End Call
            </Button>
          </div>
        )}

        {/* Messages */}
        <div className="space-y-3 max-h-64 overflow-y-auto">
          {messages.map((msg) => (
            <div key={msg.id} className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                <User className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-medium text-sm">{msg.sender}</span>
                  <Badge className={`text-xs ${getRoleColor(msg.role)}`}>
                    {msg.role}
                  </Badge>
                  <span className="text-xs text-muted-foreground">{msg.timestamp}</span>
                </div>
                <p className="text-sm text-foreground bg-muted/50 rounded-lg p-2">
                  {msg.message}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="flex gap-2 flex-wrap">
          <Button variant="outline" size="sm" onClick={() => {
            setMessages([...messages, {
              id: Date.now().toString(),
              sender: "Current User", 
              message: "Patient status update required",
              timestamp: new Date().toLocaleTimeString(),
              role: "Doctor"
            }]);
          }}>
            Request Status
          </Button>
          <Button variant="outline" size="sm" onClick={() => {
            setMessages([...messages, {
              id: Date.now().toString(),
              sender: "Current User",
              message: "Share patient location",
              timestamp: new Date().toLocaleTimeString(), 
              role: "Doctor"
            }]);
          }}>
            <MapPin className="w-3 h-3 mr-1" />
            Share Location
          </Button>
          <Button variant="outline" size="sm" onClick={() => {
            setMessages([...messages, {
              id: Date.now().toString(),
              sender: "Current User",
              message: "Emergency protocol activated",
              timestamp: new Date().toLocaleTimeString(),
              role: "Doctor",
              urgent: true
            }]);
          }}>
            <AlertTriangle className="w-3 h-3 mr-1" />
            Emergency
          </Button>
        </div>

        {/* Message Input */}
        <div className="flex gap-2">
          <Input
            placeholder="Type your message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            className="flex-1"
          />
          <Button onClick={sendMessage} size="icon">
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}