import { 
  BookOpen, 
  Users, 
  Award, 
  Play, 
  MessageCircle, 
  BarChart3,
  Smartphone,
  Clock,
  Trophy
} from "lucide-react";

const FeaturesSection = () => {
  const features = [
    {
      icon: BookOpen,
      title: "Interactive Courses",
      description: "Engaging video lessons, quizzes, and hands-on projects designed by industry experts.",
      color: "text-primary",
      bgColor: "bg-primary-light",
    },
    {
      icon: Users,
      title: "Expert Instructors",
      description: "Learn from certified professionals with years of real-world experience.",
      color: "text-secondary",
      bgColor: "bg-secondary-light",
    },
    {
      icon: Award,
      title: "Certificates",
      description: "Earn verified certificates upon course completion to showcase your achievements.",
      color: "text-success",
      bgColor: "bg-success-light",
    },
    {
      icon: Play,
      title: "Video Streaming",
      description: "High-quality video content with speed control, subtitles, and offline downloads.",
      color: "text-warning",
      bgColor: "bg-warning/20",
    },
    {
      icon: MessageCircle,
      title: "Community Forum",
      description: "Connect with fellow learners, ask questions, and participate in discussions.",
      color: "text-primary",
      bgColor: "bg-primary-light",
    },
    {
      icon: BarChart3,
      title: "Progress Tracking",
      description: "Monitor your learning journey with detailed analytics and progress reports.",
      color: "text-secondary",
      bgColor: "bg-secondary-light",
    },
    {
      icon: Smartphone,
      title: "Mobile Learning",
      description: "Access your courses anywhere, anytime with our responsive mobile platform.",
      color: "text-success",
      bgColor: "bg-success-light",
    },
    {
      icon: Clock,
      title: "Flexible Schedule",
      description: "Learn at your own pace with lifetime access to course materials.",
      color: "text-warning",
      bgColor: "bg-warning/20",
    },
    {
      icon: Trophy,
      title: "Gamification",
      description: "Earn XP points, badges, and compete on leaderboards to stay motivated.",
      color: "text-primary",
      bgColor: "bg-primary-light",
    },
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="font-heading font-bold text-4xl lg:text-5xl text-foreground mb-6">
            Why Choose EduFlow?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Our comprehensive learning platform combines cutting-edge technology with proven educational methods 
            to deliver an exceptional learning experience.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-8 border border-border hover:shadow-lg transition-all duration-300 hover:scale-[1.02] animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 ${feature.bgColor} rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className={`h-8 w-8 ${feature.color}`} />
              </div>
              
              <h3 className="font-heading font-semibold text-xl text-foreground mb-3 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 animate-fade-up" style={{ animationDelay: '0.9s' }}>
          <div className="bg-gradient-to-r from-primary to-secondary rounded-3xl p-12 text-white">
            <h3 className="font-heading font-bold text-3xl mb-4">
              Ready to Start Your Learning Journey?
            </h3>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Join over 50,000 students who are already advancing their careers with EduFlow.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-ghost">
                <Users className="h-5 w-5 mr-2" />
                Join as Student
              </button>
              <button className="bg-white text-primary font-semibold px-8 py-4 rounded-xl hover:bg-white/90 transition-all duration-300 hover:scale-105 flex items-center justify-center">
                <BookOpen className="h-5 w-5 mr-2" />
                Become an Instructor
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;