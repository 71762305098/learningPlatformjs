import { Link } from "react-router-dom";
import {
  BookOpen,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Footer = () => {
  return (
    <footer className="bg-foreground text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-primary to-secondary p-2 rounded-xl">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <span className="font-heading font-bold text-xl">EduFlow</span>
            </Link>

            <p className="text-white/80 leading-relaxed">
              Empowering learners worldwide with cutting-edge educational technology.
              Join us in shaping the future of online learning.
            </p>

            <div className="flex space-x-3">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, idx) => (
                <Button
                  key={idx}
                  size="sm"
                  variant="ghost"
                  className="text-white hover:bg-white/10 p-2"
                  aria-label={`Follow on ${Icon.name}`}
                >
                  <Icon className="h-5 w-5" />
                </Button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-6">Quick Links</h3>
            <nav className="space-y-3">
              {[
                { name: "Browse Courses", path: "/courses" },
                { name: "Become Instructor", path: "/instructors" },
                { name: "Pricing Plans", path: "/pricing" },
                { name: "About Us", path: "/about" },
                { name: "Blog", path: "/blog" },
                { name: "Careers", path: "/careers" },
              ].map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="block text-white/80 hover:text-white transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-6">Support</h3>
            <nav className="space-y-3">
              {[
                { name: "Help Center", path: "/help" },
                { name: "Contact Support", path: "/contact" },
                { name: "FAQ", path: "/faq" },
                { name: "Privacy Policy", path: "/privacy" },
                { name: "Terms of Service", path: "/terms" },
                { name: "Refund Policy", path: "/refund" },
              ].map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="block text-white/80 hover:text-white transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Newsletter & Contact */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-6">Stay Updated</h3>
            <p className="text-white/80 mb-4">
              Subscribe to our newsletter for the latest courses and updates.
            </p>

            <div className="space-y-3 mb-6">
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
              />
              <Button className="w-full bg-gradient-to-r from-primary to-secondary text-white hover:shadow-lg flex items-center justify-center">
                <Mail className="h-4 w-4 mr-2" />
                Subscribe
              </Button>
            </div>

            {/* Contact Info */}
            <div className="space-y-2 text-sm text-white/80">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>support@eduflow.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>San Francisco, CA</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row justify-between items-center">
          <div className="text-white/60 text-sm mb-4 md:mb-0">
            © 2024 EduFlow. All rights reserved.
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm text-white/60">
            {[
              { name: "Privacy", path: "/privacy" },
              { name: "Terms", path: "/terms" },
              { name: "Cookies", path: "/cookies" },
              { name: "Accessibility", path: "/accessibility" },
            ].map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="hover:text-white transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
