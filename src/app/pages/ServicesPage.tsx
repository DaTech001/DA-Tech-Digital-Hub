import { Link } from "react-router";
import { 
  Printer, 
  FileText, 
  Palette, 
  PenTool,
  Globe, 
  FileCheck, 
  Users,
  BookOpen,
  Share2,
  ArrowRight,
  CheckCircle2,
  Building,
  Mail,
  TrendingUp,
  Briefcase
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "../components/ui/card";
import { useEffect } from "react";

export function ServicesPage() {
  useEffect(() => {
    document.title = "DA-Tech Digital Hub - Services";
  }, []);
  const services = [
    {
      icon: Printer,
      title: "Printing Services",
      description: "Professional printing for all your document needs. We offer high-quality color and black & white printing on various paper sizes.",
      features: [
        "Color & Black/White printing",
        "A4, A3, and custom sizes",
        "Single or double-sided",
        "Fast turnaround time",
        "Multiple copies available"
      ],
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: FileText,
      title: "Typing Services",
      description: "Fast and accurate document typing services. From handwritten notes to digital documents, we've got you covered.",
      features: [
        "Document typing & formatting",
        "Data entry services",
        "PDF to Word conversion",
        "Proofreading included",
        "Quick delivery"
      ],
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: Palette,
      title: "Graphic Design",
      description: "Creative and professional graphic design services for all your branding and marketing needs.",
      features: [
        "Logo design & branding",
        "Flyer & poster design",
        "Business card design",
        "Social media graphics",
        "Banner & signage design"
      ],
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Globe,
      title: "Website Development",
      description: "Modern, responsive websites that help your business stand out online. Professional web development services.",
      features: [
        "Responsive web design",
        "E-commerce websites",
        "Business websites",
        "Portfolio websites",
        "SEO optimization"
      ],
      color: "from-orange-500 to-red-500"
    },
    {
      icon: PenTool,
      title: "UI/UX Design",
      description: "User-friendly interface and experience design for websites and mobile apps, from first idea to clickable prototype.",
      features: [
        "Website & mobile app UI design",
        "Wireframes & user flows",
        "Interactive prototypes",
        "Website & app redesigns",
        "Design files ready for developers"
      ],
      color: "from-fuchsia-500 to-purple-500"
    },
    {
      icon: FileCheck,
      title: "Online Registrations",
      description: "Hassle-free assistance with online registrations and applications. We handle the process for you.",
      features: [
        "JAMB registration",
        "NIN enrollment",
        "Passport application",
        "NYSC registration",
        "Form filling assistance"
      ],
      color: "from-indigo-500 to-blue-500"
    },
    {
      icon: BookOpen,
      title: "Document Services",
      description: "Professional document creation and editing services for all your business and personal needs.",
      features: [
        "CV/Resume creation",
        "Business proposals",
        "Business plan writing",
        "Report formatting",
        "Document editing"
      ],
      color: "from-teal-500 to-green-500"
    },
    {
      icon: Share2,
      title: "Social Media Management",
      description: "Grow your online presence with professional social media management and content creation.",
      features: [
        "Content creation & posting",
        "Social media strategy",
        "Account management",
        "Engagement monitoring",
        "Analytics & reporting"
      ],
      color: "from-pink-500 to-rose-500"
    },
    {
      icon: Users,
      title: "ICT Training",
      description: "Learn essential digital skills and software tools from experienced instructors.",
      features: [
        "Microsoft Office training",
        "Graphic design courses",
        "Web development basics",
        "Digital marketing",
        "One-on-one sessions"
      ],
      color: "from-yellow-500 to-orange-500"
    },
    {
      icon: FileText,
      title: "Proposal Writing",
      description: "Professional proposal writing services for businesses, grants, and academic purposes.",
      features: [
        "Business proposals",
        "Grant proposals",
        "Project proposals",
        "Research proposals",
        "Professional formatting"
      ],
      color: "from-blue-500 to-indigo-500"
    },
    {
      icon: Building,
      title: "Company Profiles",
      description: "Compelling company profiles that showcase your business professionally and attract clients.",
      features: [
        "Professional profile design",
        "Business overview writing",
        "Service/product descriptions",
        "Team & credentials",
        "Print & digital formats"
      ],
      color: "from-gray-500 to-slate-500"
    },
    {
      icon: Palette,
      title: "Branding",
      description: "Complete branding solutions to establish and strengthen your business identity.",
      features: [
        "Brand identity design",
        "Logo & color schemes",
        "Brand guidelines",
        "Marketing materials",
        "Brand strategy"
      ],
      color: "from-violet-500 to-purple-500"
    },
    {
      icon: Mail,
      title: "Email Management",
      description: "Professional email management services to keep your inbox organized and efficient.",
      features: [
        "Email setup & configuration",
        "Inbox organization",
        "Email marketing campaigns",
        "Auto-responders",
        "Newsletter management"
      ],
      color: "from-cyan-500 to-blue-500"
    },
    {
      icon: TrendingUp,
      title: "Ads Campaign & Sales Marketing",
      description: "Strategic advertising campaigns and sales marketing to grow your business and reach more customers.",
      features: [
        "Digital ad campaigns",
        "Social media advertising",
        "Google Ads management",
        "Sales funnel creation",
        "Performance tracking"
      ],
      color: "from-red-500 to-orange-500"
    },
    {
      icon: Briefcase,
      title: "Consultant",
      description: "Expert consulting services for business strategy, digital transformation, and growth planning.",
      features: [
        "Business strategy",
        "Digital transformation",
        "Technology consulting",
        "Process optimization",
        "Growth planning"
      ],
      color: "from-emerald-500 to-teal-500"
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 bg-gradient-to-br from-primary/10 via-transparent to-accent/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Our Services
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Professional digital services tailored to meet the needs of students, small businesses, 
            and individuals. Quality work delivered on time, every time.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="group hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 border-border hover:border-primary/50 bg-card overflow-hidden">
                  <CardHeader>
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <CardTitle className="text-2xl">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{service.description}</p>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start">
                          <CheckCircle2 className="w-5 h-5 text-primary mr-2 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Link to="/order" state={{ selectedService: service.title }} className="w-full">
                      <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary/10">
                        Order Now
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </Link>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Why Choose DA-Tech Digital Hub?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We're committed to delivering excellence in every service
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8 text-background" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Quality Guaranteed</h3>
              <p className="text-muted-foreground">Professional results every time</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-4">
                <ArrowRight className="w-8 h-8 text-background" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
              <p className="text-muted-foreground">Quick turnaround times</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-background" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Expert Team</h3>
              <p className="text-muted-foreground">Skilled professionals at your service</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8 text-background" />
              </div>
              <h3 className="text-xl font-semibold mb-2">24/7 Available</h3>
              <p className="text-muted-foreground">Order anytime, anywhere</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Ready to Order?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Start your order now and experience professional digital services delivered with excellence
          </p>
          <Link to="/order">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Place Your Order
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
