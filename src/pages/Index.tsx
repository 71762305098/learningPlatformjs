import React from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FeaturesSection from "@/components/FeaturesSection";
import CoursesSection from "@/components/CoursesSection";
import Footer from "@/components/Footer";

const Index: React.FC = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="relative z-0">
        <Hero />
        <FeaturesSection />
        <CoursesSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
