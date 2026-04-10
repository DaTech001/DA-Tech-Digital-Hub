import { useParams, Link } from "react-router";
import { useEffect } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import sms2Image from "../../assets/Images/sms2.jpg";
import hotelBooking2Image from "../../assets/Images/hotelbooking2.jpg";
import hotelmanagement2 from "../../assets/Images/hotelmanagement2.jpg";
import ecommerce2 from "../../assets/Images/ecommerce2.png";

export function ProductDetailPage() {
  useEffect(() => {
    document.title = "DA-Tech Digital Hub - Product Details";
  }, []);
  const { projectId } = useParams();

  const projectsData: Record<string, any> = {
    "1": {
      id: "1",
      title: "School Management System (SMS) Webapp",
      image: sms2Image,
      description:
        "A revolutionary, all-in-one School Management System that transforms traditional education institutions into efficient, data-driven powerhouses. Built for administrators, teachers, students, and parents alike.",
      challenge:
        "Schools were drowning in spreadsheets, paper records, and manual processes leading to endless administrative chaos, communication breakdowns, costly errors, and frustrated parents.",
      solution:
        "We engineered a modern, role-based platform that automates every workflow, delivers real-time insights, and creates seamless collaboration turning chaos into clarity and driving measurable academic excellence.",
      features: [
        { title: "Smart Dashboard", details: "Real-time role-based analytics, quick actions, and performance insights at a glance." },
        { title: "Student Management", details: "Complete student lifecycle: profiles, enrollment, attendance, and progress tracking." },
        { title: "Automated Attendance", details: "Biometric & QR-powered tracking with instant parent notifications and reports." },
        { title: "Gradebook & Exams", details: "Digital grading, report card generation, and performance analytics." },
        { title: "Teacher & Staff Portal", details: "Manage assignments, schedules, payroll, and professional development." },
        { title: "Parent Portal", details: "Live updates on grades, attendance, fees, and direct teacher communication." },
        { title: "Timetable & Scheduling", details: "AI-powered automated class scheduling and room allocation." },
        { title: "Fee Management", details: "Online payments, automated reminders, and financial reporting." },
        { title: "Library System", details: "Digital catalog, borrowing, and inventory management." },
        { title: "Instant Notifications", details: "SMS, email, and push alerts for every critical update." },
      ],
      results: [
        "70% reduction in administrative workload",
        "95% faster parent-teacher communication",
        "40% improvement in student performance tracking accuracy",
        "Zero paperwork errors after launch",
      ],
    },

    "2": {
      id: "2",
      title: "Hotel Booking Website",
      image: hotelBooking2Image,
      description:
        "A high-conversion, lightning-fast hotel booking platform designed to maximize direct reservations, delight guests, and skyrocket revenue for boutique and luxury hotels.",
      challenge:
        "Hotels were losing thousands in commissions to OTAs, suffering from low conversion rates, abandoned carts, and a clunky mobile experience that frustrated modern travelers.",
      solution:
        "We created a stunning, mobile-first booking engine with instant availability, frictionless checkout, and trust-building features that convert browsers into booked guests at record speed.",
      features: [
        { title: "Smart Search", details: "Lightning-fast availability checks, smart filters, and instant results across all room types." },
        { title: "Seamless Booking Flow", details: "One-page checkout with guest favorites and maximum conversion optimization." },
        { title: "Secure Payments", details: "Multiple gateways with PCI-compliant, encrypted processing." },
        { title: "Stunning Room Listings", details: "High-resolution galleries, 360° views, dynamic pricing, and detailed amenities." },
        { title: "Mobile Optimization", details: "Pixel-perfect experience on every device, built for travelers on the go." },
        { title: "Guest Accounts", details: "Easy login, booking history, wishlists, and loyalty rewards." },
        { title: "Reviews & Ratings", details: "Verified guest feedback that builds instant trust and social proof." },
      ],
      results: [
        "300% increase in direct booking conversions",
        "35% lower bounce rate",
        "42% reduction in OTA commissions",
        "Average 4.9/5 guest satisfaction score",
      ],
    },

    "3": {
      id: "3",
      title: "Hotel Booking Management Webapp",
      image: hotelmanagement2,
      description:
        "The ultimate command center for hotel owners and managers. A powerful, real-time management system that puts complete control of operations, revenue, and guest experience in your hands.",
      challenge:
        "Hotel managers were juggling multiple tools, manual spreadsheets, constant overbooking risks, delayed reporting, and no visibility into live performance, costing time, money, and reputation.",
      solution:
        "We built an enterprise-grade management dashboard that automates operations, delivers live insights, prevents revenue leaks, and scales effortlessly as your property grows.",
      features: [
        { title: "Live Executive Dashboard", details: "Real-time occupancy, revenue, ADR, RevPAR, and forecasting at your fingertips." },
        { title: "Booking Management", details: "Instant approve, modify, cancel, and bulk operations with guest history." },
        { title: "Dynamic Room Inventory", details: "Live calendar, rate management, channel manager sync, and overbooking protection." },
        { title: "Guest CRM", details: "Complete profiles, preferences, loyalty tiers, and personalized communication." },
        { title: "Staff & Housekeeping", details: "Task assignment, real-time cleaning status, and performance tracking." },
        { title: "Advanced Analytics", details: "Revenue reports, occupancy trends, peak forecasting, and exportable data." },
        { title: "Payment & Reconciliation", details: "Automated payouts, refunds, commission tracking, and ledger balance." },
        { title: "Automated Notifications", details: "Instant alerts for bookings, low inventory, maintenance, and reviews." },
      ],
      results: [
        "50% faster daily operations",
        "28% increase in average daily rate (ADR)",
        "Zero overbooking incidents",
        "95% staff efficiency improvement",
      ],
    },

    "4": {
      id: "4",
      title: "E-commerce Marketplace with Secure Escrow",
      image: ecommerce2,
      description:
        "A trust-first e-commerce powerhouse featuring built-in escrow protection, the safest way for buyers and sellers to transact online while eliminating fraud and chargeback nightmares.",
      challenge:
        "Buyers feared scams and lost money, sellers dreaded chargebacks, and marketplaces lost sales because customers didn't trust the platform enough to complete purchases.",
      solution:
        "We engineered a complete escrow-powered marketplace where funds are securely held until delivery is confirmed. Admin mediation ensures fairness, building unbreakable buyer confidence and skyrocketing conversions.",
      features: [
        { title: "Smart Product Catalog", details: "Advanced search, AI recommendations, filters, and lightning-fast loading." },
        { title: "Seamless Cart & Checkout", details: "One-click buying with multiple payment options and guest checkout." },
        { title: "Escrow Payment System", details: "Funds held safely until buyer confirms receipt. 100% buyer & seller protection." },
        { title: "Admin Dispute Resolution", details: "Full mediation portal with evidence upload, timelines, and fair resolution." },
        { title: "Seller Dashboard", details: "Manage listings, orders, analytics, payouts, and performance metrics." },
        { title: "Buyer Protection Center", details: "Live order tracking, refund guarantees, and verified seller badges." },
        { title: "Verified Reviews", details: "Reviews unlocked only after escrow release. Authentic social proof." },
        { title: "Order Automation", details: "Real-time status updates, automated emails, and shipping integrations." },
      ],
      results: [
        "340% increase in conversion rate",
        "Zero fraud or chargeback losses",
        "98% customer trust rating",
        "4.8x higher average order value",
      ],
    },
  };

  const project = projectsData[projectId || "1"] || projectsData["1"];

  return (
    <div>
      {/* FLOATING CTA */}
      <div className="fixed bottom-6 right-6 z-50">
        <Link to="/order">
          <Button className="shadow-xl rounded-full px-6 py-6 text-lg">
            Start Project 🚀
          </Button>
        </Link>
      </div>

      {/* HERO */}
      <section className="relative py-16 bg-gradient-to-br from-primary/10 via-transparent to-accent/10">
        <div className="max-w-7xl mx-auto px-4">
          <Link to="/product">
            <Button variant="ghost" className="mb-6 hover:bg-primary/10">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Product
            </Button>
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* TEXT */}
            <div>
              <span className="inline-block px-3 py-1 mb-4 text-sm rounded-full bg-primary/10 text-primary">
                Case Study
              </span>

              <h1 className="text-5xl sm:text-6xl font-bold mb-6 leading-tight">
                {project.title}
              </h1>

              <p className="text-lg text-muted-foreground mb-8 max-w-xl">
                {project.description}
              </p>

              <Link to="/order">
                <Button size="lg">
                  Start Similar Project
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>

            {/* IMAGE */}
            <div className="relative group">
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition rounded-2xl" />

              <ImageWithFallback
                src={project.image}
                alt={project.title}
                className="w-full h-[500px] object-cover rounded-2xl transform group-hover:scale-105 transition duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* DETAILS SECTION - FIXED FEATURES LAYOUT */}
      <section className="py-24 bg-muted/30 border-y border-border">
        <div className="max-w-7xl mx-auto px-4">

          {/* Challenge + Solution + Results */}
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            {/* LEFT: Challenge + Solution */}
            <div className="space-y-8">
              <div className="p-6 rounded-xl border bg-card shadow-sm hover:shadow-md transition">
                <h3 className="text-xl font-semibold mb-3">The Challenge</h3>
                <p className="text-muted-foreground">{project.challenge}</p>
              </div>

              <div className="p-6 rounded-xl border bg-card shadow-sm hover:shadow-md transition">
                <h3 className="text-xl font-semibold mb-3">Our Solution</h3>
                <p className="text-muted-foreground">{project.solution}</p>
              </div>
            </div>

            {/* RIGHT: Results Achieved */}
            <div>
              <h3 className="text-2xl font-bold mb-6">Results Achieved</h3>
              <Card>
                <CardContent className="p-6">
                  <ul className="space-y-4">
                    {project.results.map((result: string, index: number) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition"
                      >
                        <CheckCircle2 className="w-5 h-5 text-primary mt-1" />
                        <span className="text-muted-foreground">{result}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* FEATURES - FULL WIDTH with 4 cards per row on large screens */}
          <div>
            <h3 className="text-2xl font-bold mb-8 text-center lg:text-left">
              Features
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {project.features.map((f: any, idx: number) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl border bg-card hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full"
                >
                  <div className="font-semibold text-lg mb-3">{f.title}</div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {f.details}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="py-24 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Ready to Build Something Powerful?
          </h2>

          <p className="text-lg text-muted-foreground mb-10">
            Let's turn your idea into a high-performing product that drives real results.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/order">
              <Button size="lg">
                Order a Service
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>

            <Link to="/product">
              <Button size="lg" variant="outline">
                View More Projects
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}