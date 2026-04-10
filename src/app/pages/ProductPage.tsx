import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import smsImage from "../../assets/Images/sms.jpg";
import hotelBookingImage from "../../assets/Images/hotelbooking.jpg";
import hotelmanagement from "../../assets/Images/hotelmanagement.jpg";
import ecommerce from "../../assets/Images/ecommerce.png";
import { useEffect } from "react";


export function ProductPage() {
  useEffect(() => {
    document.title = "DA-Tech Digital Hub - Our Products";
  }, []);
  const projects = [
    {
      id: "1",
      title: "School Management System (SMS) Webapp",
      image: smsImage,
      description: "Comprehensive web application to manage students, classes, and administration.",
    },
    {
      id: "2",
      title: "Hotel Booking Website",
      image:hotelBookingImage,
       
      description: "Responsive hotel booking frontend with search, availability and payments.",
    },
    {
      id: "3",
      title: "Hotel Booking Management Webapp",
      image:hotelmanagement,
       
      description: "Admin dashboard for managing reservations, rooms, and guest services.",
    },
    {
      id: "4",
      title: "E-Commerce",
      image:
       ecommerce,
      description: "Full-featured online store with product catalog, cart, and checkout flows.",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 bg-gradient-to-br from-primary/10 via-transparent to-accent/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Our Product
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore our collection of successful projects. From web applications to complete
            e-commerce solutions, see how we've helped businesses and organizations achieve their goals.
          </p>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <Link key={project.id} to={`/product/${project.id}`}>
                <Card className="group overflow-hidden border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 bg-card">
                  <div className="relative overflow-hidden">
                    <ImageWithFallback
                      src={project.image}
                      alt={project.title}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Button variant="secondary" size="sm" className="w-full">
                        View Project
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground">{project.description}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 via-transparent to-accent/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Let's create something amazing together. Get started with your order today.
          </p>
          <Link to="/order">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Order a Service
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>  
      </section>
    </div>
  );
}