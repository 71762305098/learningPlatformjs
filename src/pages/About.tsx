import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Users, Award, BookOpen, Target } from "lucide-react";

const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary to-secondary py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center text-white">
              <h1 className="font-heading font-bold text-4xl lg:text-5xl mb-4">
                About EduFlow
              </h1>
              <p className="text-xl max-w-3xl mx-auto text-white/90">
                Empowering learners worldwide with quality education and innovative learning experiences.
              </p>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="font-heading font-bold text-3xl lg:text-4xl mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-muted-foreground mb-12">
                At EduFlow, we believe education should be accessible to everyone, everywhere. 
                Our mission is to provide high-quality, affordable learning experiences that 
                empower individuals to achieve their goals and transform their lives.
              </p>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 bg-accent/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading font-bold text-3xl lg:text-4xl mb-12 text-center">
              Our Values
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  icon: Target,
                  title: "Excellence",
                  description: "We strive for excellence in everything we do",
                  bg: "bg-primary/10",
                  color: "text-primary",
                },
                {
                  icon: Users,
                  title: "Community",
                  description: "Building a supportive learning community",
                  bg: "bg-secondary/10",
                  color: "text-secondary",
                },
                {
                  icon: BookOpen,
                  title: "Innovation",
                  description: "Embracing new technologies and methods",
                  bg: "bg-success/10",
                  color: "text-success",
                },
                {
                  icon: Award,
                  title: "Quality",
                  description: "Delivering top-quality educational content",
                  bg: "bg-warning/10",
                  color: "text-warning",
                },
              ].map(({ icon: Icon, title, description, bg, color }) => (
                <div key={title} className="text-center">
                  <div className={`inline-flex items-center justify-center w-16 h-16 ${bg} rounded-full mb-4`}>
                    <Icon className={`h-8 w-8 ${color}`} />
                  </div>
                  <h3 className="font-heading font-bold text-xl mb-2">{title}</h3>
                  <p className="text-muted-foreground">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { value: "50K+", label: "Active Students", color: "text-primary" },
                { value: "1000+", label: "Courses Available", color: "text-secondary" },
                { value: "500+", label: "Expert Instructors", color: "text-success" },
                { value: "95%", label: "Success Rate", color: "text-warning" },
              ].map(({ value, label, color }) => (
                <div key={label}>
                  <div className={`text-4xl font-bold ${color} mb-2`}>{value}</div>
                  <div className="text-muted-foreground">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
