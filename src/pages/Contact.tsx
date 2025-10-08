import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact: React.FC = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "We'll get back to you as soon as possible.",
    });
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary to-secondary py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center text-white">
              <h1 className="font-heading font-bold text-4xl lg:text-5xl mb-4">
                Get In Touch
              </h1>
              <p className="text-xl max-w-3xl mx-auto text-white/90">
                Have questions? We'd love to hear from you. Send us a message!
              </p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div>
                <h2 className="font-heading font-bold text-3xl mb-6">
                  Send Us a Message
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {["name", "email", "subject"].map((field) => (
                    <div key={field}>
                      <label
                        htmlFor={field}
                        className="block text-sm font-medium mb-2"
                      >
                        {field === "name"
                          ? "Your Name"
                          : field.charAt(0).toUpperCase() + field.slice(1)}
                      </label>
                      <Input
                        id={field}
                        name={field}
                        type={field === "email" ? "email" : "text"}
                        value={formData[field as keyof typeof formData]}
                        onChange={handleChange}
                        placeholder={
                          field === "name"
                            ? "John Doe"
                            : field === "email"
                            ? "john@example.com"
                            : "How can we help?"
                        }
                        required
                      />
                    </div>
                  ))}

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium mb-2"
                    >
                      Message
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Your message..."
                      rows={6}
                      required
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full">
                    Send Message
                  </Button>
                </form>
              </div>

              {/* Contact Info */}
              <div>
                <h2 className="font-heading font-bold text-3xl mb-6">
                  Contact Information
                </h2>

                <div className="space-y-6">
                  {[
                    {
                      icon: Mail,
                      title: "Email",
                      value: "support@eduflow.com",
                      bg: "bg-primary/10",
                      color: "text-primary",
                    },
                    {
                      icon: Phone,
                      title: "Phone",
                      value: "+1 (555) 123-4567",
                      bg: "bg-secondary/10",
                      color: "text-secondary",
                    },
                    {
                      icon: MapPin,
                      title: "Address",
                      value:
                        "123 Learning Street\nEducation City, ED 12345\nUnited States",
                      bg: "bg-success/10",
                      color: "text-success",
                    },
                  ].map(({ icon: Icon, title, value, bg, color }) => (
                    <div key={title} className="flex items-start gap-4">
                      <div className={`${bg} p-3 rounded-lg`}>
                        <Icon className={`h-6 w-6 ${color}`} />
                      </div>
                      <div>
                        <h3 className="font-bold mb-1">{title}</h3>
                        <p className="whitespace-pre-line text-muted-foreground">
                          {value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 p-6 bg-accent/50 rounded-lg">
                  <h3 className="font-bold text-xl mb-2">Office Hours</h3>
                  <p className="text-muted-foreground whitespace-pre-line">
                    Monday - Friday: 9:00 AM - 6:00 PM
                    {"\n"}Saturday: 10:00 AM - 4:00 PM
                    {"\n"}Sunday: Closed
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
