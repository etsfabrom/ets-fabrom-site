
import React, { useState } from "react";
import TeacherSidebar from "./TeacherSidebar";
import TeacherHeader from "./TeacherHeader";
import TeacherChat from "./TeacherChat";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

interface TeacherLayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const TeacherLayout = ({ children, activeTab, onTabChange }: TeacherLayoutProps) => {
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-900 text-white flex overflow-hidden">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block flex-shrink-0">
        <TeacherSidebar activeTab={activeTab} onTabChange={onTabChange} />
      </div>
      
      {/* Mobile Sidebar */}
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className="lg:hidden fixed top-3 left-3 z-50 bg-slate-800 text-white hover:bg-slate-700 h-8 w-8 rounded-md">
            <Menu size={16} />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="p-0 w-64 bg-slate-800 border-slate-700">
          <TeacherSidebar activeTab={activeTab} onTabChange={onTabChange} />
        </SheetContent>
      </Sheet>
      
      {/* Main content area */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Header */}
        <div className="flex-shrink-0">
          <TeacherHeader />
        </div>
        
        {/* Main content avec chat panel */}
        <div className="flex-1 flex overflow-hidden min-h-0">
          {/* Content - zone scrollable */}
          <main className="flex-1 overflow-y-auto">
            <div className="p-3 sm:p-4 lg:p-6 min-h-full">
              {children}
            </div>
          </main>
          
          {/* Desktop Chat panel */}
          <div className="hidden xl:block flex-shrink-0">
            <TeacherChat />
          </div>
        </div>
      </div>
          
      {/* Mobile Chat toggle - caché quand chat ouvert */}
      {!isChatOpen && (
        <Button
          onClick={() => setIsChatOpen(true)}
          className="xl:hidden fixed bottom-4 right-4 z-50 bg-fabrom-primary hover:bg-fabrom-primary/90 rounded-full w-12 h-12 shadow-lg"
        >
          💬
        </Button>
      )}
      
      {/* Mobile Chat panel */}
      {isChatOpen && (
        <div className="xl:hidden fixed inset-0 bg-slate-800 z-40 flex flex-col">
          <div className="flex items-center justify-between p-4 border-b border-slate-700">
            <h3 className="text-lg font-semibold text-white">Discussion</h3>
            <Button
              onClick={() => setIsChatOpen(false)}
              variant="ghost"
              className="text-white hover:bg-slate-700 h-8 w-8"
            >
              ✕
            </Button>
          </div>
          <div className="flex-1">
            <TeacherChat />
          </div>
        </div>
      )}
    </div>
  );
};

export default TeacherLayout;
