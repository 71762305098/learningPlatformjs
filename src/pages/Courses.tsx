import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CourseCard from "@/components/CourseCard";
import { Button } from "@/components/ui/button";
import { Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { v4 as uuidv4 } from "uuid";
import { useNavigate } from "react-router-dom";

const Courses = () => {
  const navigate = useNavigate();

  const courses = [
    {
      id: uuidv4(),
      title: "Web Development Masterclass",
      instructor: "John Doe",
      rating: 4.8,
      students: 12500,
      price: "$49.99",
      duration: "12 hrs",
      level: "Beginner" as const,
      category: "Development",
    },
    {
      id: uuidv4(),
      title: "Advanced React & TypeScript",
      instructor: "Jane Smith",
      rating: 4.9,
      students: 8300,
      price: "$59.99",
      duration: "18 hrs",
      level: "Advanced" as const,
      category: "Development",
    },
    {
      id: uuidv4(),
      title: "Python for Data Science",
      instructor: "Mike Johnson",
      rating: 4.7,
      students: 15200,
      price: "$54.99",
      duration: "20 hrs",
      level: "Intermediate" as const,
      category: "Data Science",
    },
    {
      id: uuidv4(),
      title: "UI/UX Design Fundamentals",
      instructor: "Sarah Williams",
      rating: 4.9,
      students: 9800,
      price: "$44.99",
      duration: "10 hrs",
      level: "Beginner" as const,
      category: "Design",
    },
    {
      id: uuidv4(),
      title: "Mobile App Development",
      instructor: "David Brown",
      rating: 4.6,
      students: 7500,
      price: "$64.99",
      duration: "25 hrs",
      level: "Advanced" as const,
      category: "Development",
    },
    {
      id: uuidv4(),
      title: "Digital Marketing 2024",
      instructor: "Emily Davis",
      rating: 4.8,
      students: 11000,
      price: "$39.99",
      duration: "15 hrs",
      level: "Beginner" as const,
      category: "Marketing",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary to-secondary py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center text-white">
              <h1 className="font-heading font-bold text-4xl lg:text-5xl mb-4">
                Explore Our Courses
              </h1>
              <p className="text-xl mb-8 text-white/90">
                Discover courses that fit your learning goals
              </p>

              {/* Search Bar */}
              <div className="max-w-2xl mx-auto flex gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    placeholder="Search courses..."
                    className="pl-10 bg-white"
                  />
                </div>
                <Button variant="secondary">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Courses Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {courses.map((course) => (
                <CourseCard
                  key={course.id}
                  {...course}
                  onEnroll={() => navigate(`/course/${course.id}`)}
                />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Courses;
