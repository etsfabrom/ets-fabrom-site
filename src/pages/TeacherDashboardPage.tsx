
import React, { useState } from "react";
import TeacherLayout from "@/components/teacher/TeacherLayout";
import TeacherDashboard from "@/components/teacher/TeacherDashboard";
import MyCourses from "@/components/teacher/MyCourses";
import AddCourse from "@/components/teacher/AddCourse";
import Students from "@/components/teacher/Students";
import Messages from "@/components/teacher/Messages";
import TeacherCalendar from "@/components/teacher/Calendar";
import Exams from "@/components/teacher/Exams";
import Settings from "@/components/teacher/Settings";

const TeacherDashboardPage = () => {
  const [activeTab, setActiveTab] = useState("dashboard");

  const handleNavigateToAddCourse = () => {
    setActiveTab("add-course");
  };

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <TeacherDashboard />;
      case "courses":
        return <MyCourses onNavigateToAddCourse={handleNavigateToAddCourse} />;
      case "add-course":
        return <AddCourse />;
      case "students":
        return <Students />;
      case "messages":
        return <Messages />;
      case "calendar":
        return <TeacherCalendar />;
      case "exams":
        return <Exams />;
      case "settings":
        return <Settings />;
      default:
        return <TeacherDashboard />;
    }
  };

  return (
    <TeacherLayout activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </TeacherLayout>
  );
};

export default TeacherDashboardPage;
