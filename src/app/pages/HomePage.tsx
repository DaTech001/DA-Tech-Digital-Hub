import { Link } from "react-router";
import { 
  Printer, 
  FileText, 
  Palette, 
  Globe, 
  FileCheck, 
  Users,
  ArrowRight,
  CheckCircle2
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useEffect } from "react";

export function HomePage() {
  useEffect(() => {
    document.title = "DA-Tech Digital Hub - Home";
  }, []);
  const features = [
    {
      icon: Printer,
      title: "Printing Services",
      description: "High-quality color and black & white printing for all document types.",
    },
    {
      icon: FileText,
      title: "Document Typing",
      description: "Professional typing services for documents, reports, and proposals.",
    },
    {
      icon: Palette,
      title: "Graphic Design",
      description: "Creative designs for logos, flyers, banners, and social media content.",
    },
    {
      icon: Globe,
      title: "Web Development",
      description: "Modern, responsive websites for businesses and personal brands.",
    },
    {
      icon: FileCheck,
      title: "Online Registrations",
      description: "Assistance with JAMB, NIN, Passport, NYSC, and other registrations.",
    },
    {
      icon: Users,
      title: "ICT Training",
      description: "Learn essential digital skills and software tools from experts.",
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Choose a Service",
      description: "Browse our services and select what you need",
    },
    {
      number: "02",
      title: "Fill the Order Form",
      description: "Provide details and upload any required files",
    },
    {
      number: "03",
      title: "Send via WhatsApp",
      description: "Submit your order through WhatsApp instantly",
    },
    {
      number: "04",
      title: "Receive Service",
      description: "Get your completed service delivered to you",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Your Online Cyber Café & 
                <span className="text-primary">
                  {" "}Digital Service Hub
                </span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Professional digital services at your fingertips. From printing and typing to web development 
                and graphic design - we deliver quality work, online.
              </p>

              {/* Quality Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">No Need to Transit</p>
                    <p className="text-sm text-muted-foreground">Stay where you are, order online</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Skip the Queue</p>
                    <p className="text-sm text-muted-foreground">No waiting, instant service</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Work Uninterrupted</p>
                    <p className="text-sm text-muted-foreground">No need for office excuses</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Delivered to You</p>
                    <p className="text-sm text-muted-foreground">Convenience at your doorstep</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/order">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                    Order Now
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link to="/services">
                  <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/10">
                    View Services
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative hidden lg:block">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl transform rotate-3" />
              <img 
                src="https://images.unsplash.com/photo-1768796371784-3ad0bf2723a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBkaWdpdGFsJTIwd29ya3NwYWNlJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NzMwODU2NDV8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Digital Services" 
                className="relative rounded-3xl shadow-2xl object-cover w-full h-[500px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Complete Digital Solutions
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need for your digital and documentation needs in one place
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="group hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 border-border hover:border-primary/50 bg-card">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link to="/services">
              <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/10">
                View All Services
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Quality Assurance Banner */}
      <section className="py-20 bg-gradient-to-br from-primary to-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-background">
              We Bridge the Gap Between You & Convenience
            </h2>
            <p className="text-xl text-background/90 max-w-3xl mx-auto">
              We aim to eliminate stress and offer you ultimate comfort in accessing digital services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-background/95 backdrop-blur border-0">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">No Travel Stress</h3>
                <p className="text-muted-foreground">
                  No need to travel to a cybercafe. Order from the comfort of your home.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-background/95 backdrop-blur border-0">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Skip the Queue</h3>
                <p className="text-muted-foreground">
                  No need to join long queues. Instant access to our services online.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-background/95 backdrop-blur border-0">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">No Office Excuses</h3>
                <p className="text-muted-foreground">
                  Work uninterrupted. No need to leave the office for document services.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-background/95 backdrop-blur border-0">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Delivery to You</h3>
                <p className="text-muted-foreground">
                  Just order and it will be delivered right to your doorstep.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Link to="/order">
              <Button size="lg" className="bg-background text-primary hover:bg-background/90">
                Experience the Convenience
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              How It Works
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Get your service delivered in 4 simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4 relative">
                    <span className="text-2xl font-bold text-background">{step.number}</span>
                    {index < steps.length - 1 && (
                      <div className="hidden lg:block absolute left-full top-1/2 -translate-y-1/2 w-full h-0.5 bg-gradient-to-r from-primary to-accent" />
                    )}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/order">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Get Started Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 via-transparent to-accent/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join hundreds of satisfied customers who trust DA-Tech Digital Hub for their digital service needs
          </p>
          <Link to="/order">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Order Your First Service
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}