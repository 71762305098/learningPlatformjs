import { Button } from "@/components/ui/button";
import { ArrowRight, Filter } from "lucide-react";
import CourseCard from "./CourseCard";
import { v4 as uuidv4 } from "uuid";
import { useNavigate } from "react-router-dom";

const CoursesSection = () => {
  const navigate = useNavigate();

  const courses = [
    {
      id: uuidv4(),
      title: "Complete Web Development Bootcamp",
      instructor: "Sarah Johnson",
      price: "$89",
      originalPrice: "$129",
      rating: 4.8,
      students: 12500,
      duration: "42h",
      level: "Beginner" as const,
      category: "Web Development",
    },
    {
      id: uuidv4(),
      title: "Advanced React & Next.js Masterclass",
      instructor: "Mike Chen",
      price: "$129",
      rating: 4.9,
      students: 8700,
      duration: "28h",
      level: "Advanced" as const,
      category: "React",
    },
    {
      id: uuidv4(),
      title: "UI/UX Design Fundamentals",
      instructor: "Emily Rodriguez",
      price: "$79",
      originalPrice: "$99",
      rating: 4.7,
      students: 15200,
      duration: "35h",
      level: "Intermediate" as const,
      category: "Design",
    },
    {
      id: uuidv4(),
      title: "Machine Learning with Python",
      instructor: "Dr. Alex Kumar",
      price: "$149",
      rating: 4.9,
      students: 6800,
      duration: "55h",
      level: "Advanced" as const,
      category: "AI/ML",
    },
    {
      id: uuidv4(),
      title: "Digital Marketing Strategy",
      instructor: "Lisa Thompson",
      price: "$69",
      originalPrice: "$89",
      rating: 4.6,
      students: 9400,
      duration: "25h",
      level: "Beginner" as const,
      category: "Marketing",
    },
    {
      id: uuidv4(),
      title: "iOS App Development with Swift",
      instructor: "James Wilson",
      price: "$119",
      rating: 4.8,
      students: 5600,
      duration: "48h",
      level: "Intermediate" as const,
      category: "Mobile",
    },
  ];

  const categories = [
    "All Courses",
    "Web Development",
    "Mobile Development",
    "Data Science",
    "Design",
    "Marketing",
    "Business",
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="font-heading font-bold text-4xl lg:text-5xl text-foreground mb-6">
            Popular Courses
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-8">
            Discover our most-loved courses, handpicked by thousands of successful learners.
            Start your journey to expertise today.
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {categories.map((category, index) => (
              <Button
                key={category}
                variant={index === 0 ? "default" : "outline"}
                size="sm"
                className={index === 0
                  ? "bg-gradient-to-r from-primary to-secondary text-white hover:shadow-lg transition-all duration-300"
                  : "hover:bg-accent transition-all duration-300"
                }
                aria-label={`Filter courses by ${category}`}
              >
                {category}
              </Button>
            ))}
            <Button
              variant="outline"
              size="sm"
              className="ml-2 flex items-center"
              aria-label="Open filters"
            >
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>
        </div>

        {/* Courses Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {courses.map((course, index) => (
            <div
              key={course.id}
              className="animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CourseCard
                {...course}
                onEnroll={() => navigate(`/course/${course.id}`)}
              />
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center animate-fade-up" style={{ animationDelay: '0.6s' }}>
          <Button
            size="lg"
            className="bg-gradient-to-r from-primary to-secondary text-white hover:shadow-lg transition-all duration-300 hover:scale-105 flex items-center justify-center"
            aria-label="View all courses"
            onClick={() => navigate("/courses")}
          >
            View All Courses
            <ArrowRight className="h-5 w-5 ml-2" />
          </Button>
        </div>

        {/* Stats Row */}
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 p-8 bg-muted/50 rounded-3xl animate-fade-up"
          style={{ animationDelay: '0.8s' }}
        >
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">1000+</div>
            <div className="text-muted-foreground">Courses Available</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-secondary mb-2">50K+</div>
            <div className="text-muted-foreground">Active Students</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-success mb-2">500+</div>
            <div className="text-muted-foreground">Expert Instructors</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-warning mb-2">95%</div>
            <div className="text-muted-foreground">Completion Rate</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoursesSection;
