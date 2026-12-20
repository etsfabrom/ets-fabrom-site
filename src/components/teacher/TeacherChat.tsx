
import React, { useState } from "react";
import { Send, Users, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";

const TeacherChat = () => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    { id: 1, student: "Marie Dubois", message: "Bonjour professeur, j'ai une question sur le cours de mathématiques.", time: "14:30", avatar: "M" },
    { id: 2, student: "Jean Martin", message: "Pouvez-vous expliquer le théorème de Pythagore ?", time: "14:32", avatar: "J" },
    { id: 3, student: "Sophie Laurent", message: "Merci pour le cours d'aujourd'hui !", time: "14:35", avatar: "S" },
  ]);

  const handleSendMessage = () => {
    if (message.trim()) {
      setMessages([...messages, {
        id: messages.length + 1,
        student: "Vous",
        message: message,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        avatar: "V"
      }]);
      setMessage("");
    }
  };

  return (
    <div className="w-full xl:w-80 bg-slate-800 border-l border-slate-700 flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-slate-700">
        <div className="flex items-center space-x-3">
          <MessageCircle className="text-fabrom-secondary" size={20} />
          <div>
            <h3 className="font-semibold text-white">Discussion</h3>
            <p className="text-xs text-slate-400 flex items-center">
              <Users size={12} className="mr-1" />
              156 étudiants en ligne
            </p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className="flex space-x-3">
              <div className="w-8 h-8 bg-fabrom-primary rounded-full flex items-center justify-center text-white text-sm font-medium">
                {msg.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-white truncate">{msg.student}</span>
                  <span className="text-xs text-slate-400">{msg.time}</span>
                </div>
                <p className="text-sm text-slate-300 mt-1 break-words">{msg.message}</p>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>

      {/* Message input */}
      <div className="p-4 border-t border-slate-700">
        <div className="flex space-x-2">
          <Input
            placeholder="Tapez votre message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            className="bg-slate-700 border-slate-600 text-white placeholder-slate-400 text-sm"
          />
          <Button 
            onClick={handleSendMessage}
            size="icon" 
            className="bg-fabrom-primary hover:bg-fabrom-primary/90 h-10 w-10"
          >
            <Send size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TeacherChat;
