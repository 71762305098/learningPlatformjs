import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, Clock, Users, BookOpen } from "lucide-react";
import courseImage from "@/assets/course-thumbnail.jpg";
import teacherAvatar from "@/assets/teacher-avatar.jpg";

interface CourseCardProps {
  id: string;
  title: string;
  instructor: string;
  price: string;
  originalPrice?: string;
  rating: number;
  students: number;
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  category: string;
  onEnroll?: () => void; // optional handler for enroll button
}

const levelColors: Record<CourseCardProps["level"], string> = {
  Beginner: "bg-success-light text-success-foreground",
  Intermediate: "bg-warning/20 text-warning-foreground",
  Advanced: "bg-destructive/20 text-destructive",
};

const CourseCard: React.FC<CourseCardProps> = ({
  id,
  title,
  instructor,
  price,
  originalPrice,
  rating,
  students,
  duration,
  level,
  category,
  onEnroll,
}) => {
  return (
    <div className="course-card group rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden bg-card">
      {/* Course Image */}
      <div className="relative">
        <img
          src={courseImage}
          alt={`Thumbnail for ${title}`}
          className="w-full h-48 sm:h-56 md:h-64 object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {/* Level Badge */}
        <div className="absolute top-3 left-3">
          <Badge className={`${levelColors[level]} font-medium`}>{level}</Badge>
        </div>

        {/* Category Badge */}
        <div className="absolute top-3 right-3">
          <Badge variant="secondary" className="bg-white/90 text-foreground">
            {category}
          </Badge>
        </div>

        {/* Sale Badge */}
        {originalPrice && (
          <div className="absolute bottom-3 left-3">
            <Badge className="bg-destructive text-destructive-foreground font-bold">
              SALE
            </Badge>
          </div>
        )}
      </div>

      {/* Course Info */}
      <div className="p-4 space-y-3">
        <h3 className="font-heading font-semibold text-lg text-foreground group-hover:text-primary transition-colors line-clamp-2">
          {title}
        </h3>

        {/* Instructor */}
        <div className="flex items-center space-x-2">
          <img
            src={teacherAvatar}
            alt={`${instructor} avatar`}
            className="w-6 h-6 rounded-full object-cover"
          />
          <span className="text-sm text-muted-foreground font-medium">{instructor}</span>
        </div>

        {/* Rating & Stats */}
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Star className="h-4 w-4 fill-warning text-warning" />
              <span className="font-medium">{rating.toFixed(1)}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Users className="h-4 w-4" />
              <span>{students.toLocaleString()}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span>{duration}</span>
            </div>
          </div>
        </div>

        {/* Price & CTA */}
        <div className="flex items-center justify-between pt-2 border-t border-border">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-xl text-foreground">{price}</span>
            {originalPrice && (
              <span className="text-sm text-muted-foreground line-through">{originalPrice}</span>
            )}
          </div>
          <Button
            onClick={onEnroll}
            size="sm"
            className="bg-gradient-to-r from-primary to-secondary text-white hover:shadow-lg transition-all duration-300 hover:scale-105 flex items-center"
            aria-label={`Enroll in ${title}`}
          >
            <BookOpen className="h-4 w-4 mr-1" />
            Enroll
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
