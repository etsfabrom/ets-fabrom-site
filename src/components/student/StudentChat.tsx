
import React, { useState } from "react";
import { Send, MessageCircle, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";

const StudentChat = () => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    { id: 1, sender: "Professeur Oredy", message: "Bonjour ! N'hésitez pas si vous avez des questions.", time: "14:30", isTeacher: true },
    { id: 2, sender: "Vous", message: "Bonjour professeur, j'ai une question sur le dernier cours.", time: "14:32", isTeacher: false },
    { id: 3, sender: "Professeur Oredy", message: "Bien sûr, je vous écoute !", time: "14:33", isTeacher: true },
  ]);

  const handleSendMessage = () => {
    if (message.trim()) {
      setMessages([...messages, {
        id: messages.length + 1,
        sender: "Vous",
        message: message,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isTeacher: false
      }]);
      setMessage("");
    }
  };

  return (
    <div className="w-full xl:w-80 bg-white border-l border-gray-200 flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 bg-fabrom-primary">
        <div className="flex items-center space-x-3">
          <MessageCircle className="text-white" size={20} />
          <div>
            <h3 className="font-semibold text-white">Chat avec l'enseignant</h3>
            <p className="text-xs text-white/80">
              Professeur Oredy - En ligne
            </p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex space-x-3 ${!msg.isTeacher ? 'justify-end' : ''}`}>
              {msg.isTeacher && (
                <div className="w-8 h-8 bg-fabrom-primary rounded-full flex items-center justify-center text-white text-sm font-medium">
                  P
                </div>
              )}
              <div className={`flex-1 min-w-0 max-w-xs ${!msg.isTeacher ? 'text-right' : ''}`}>
                <div className="flex items-center space-x-2">
                  <span className={`text-sm font-medium truncate ${msg.isTeacher ? 'text-fabrom-dark' : 'text-fabrom-primary'}`}>
                    {msg.sender}
                  </span>
                  <span className="text-xs text-gray-500">{msg.time}</span>
                </div>
                <div className={`mt-1 p-3 rounded-lg break-words text-sm ${
                  msg.isTeacher 
                    ? 'bg-gray-100 text-fabrom-dark' 
                    : 'bg-fabrom-primary text-white ml-auto'
                }`}>
                  {msg.message}
                </div>
              </div>
              {!msg.isTeacher && (
                <div className="w-8 h-8 bg-fabrom-secondary rounded-full flex items-center justify-center text-white text-sm font-medium">
                  V
                </div>
              )}
            </div>
          ))}
        </div>
      </ScrollArea>

      {/* Message input */}
      <div className="p-4 border-t border-gray-200 bg-gray-50">
        <div className="flex space-x-2">
          <Input
            placeholder="Tapez votre message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            className="bg-white border-gray-300 text-fabrom-dark placeholder-gray-500 text-sm focus:border-fabrom-primary focus:ring-fabrom-primary"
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

export default StudentChat;
