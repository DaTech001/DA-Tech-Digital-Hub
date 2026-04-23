import { useState, useEffect } from "react";
import { useLocation } from "react-router";
import { MessageCircle, Upload, CheckCircle2, ShoppingCart, X, Plus, Minus } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { RadioGroup, RadioGroupItem } from "../components/ui/radio-group";

const servicesList = [
  { id: "printing", name: "Printing Services", price: 2000, description: "High-quality printing for all documents" },
  { id: "typing", name: "Typing Services", price: 1500, description: "Fast and accurate typing services" },
  { id: "graphic", name: "Graphic Design", price: 15000, description: "Professional logos, flyers & branding" },
  { id: "website", name: "Website Development", price: 80000, description: "Modern responsive websites" },
  { id: "registration", name: "Online Registrations", price: 3000, description: "JAMB, NIN, Passport & more" },
  { id: "document", name: "Document Services", price: 2500, description: "Editing, formatting & proofreading" },
  { id: "social", name: "Social Media Management", price: 25000, description: "Grow your online presence" },
  { id: "ict", name: "ICT Training", price: 10000, description: "Hands-on digital skills training" },
  { id: "proposal", name: "Proposal Writing", price: 8000, description: "Winning business proposals" },
  { id: "company", name: "Company Profiles", price: 12000, description: "Professional company branding docs" },
  { id: "branding", name: "Branding", price: 20000, description: "Full brand identity packages" },
  { id: "email", name: "Email Management", price: 5000, description: "Professional email setup & management" },
  { id: "ads", name: "Ads Campaign & Sales Marketing", price: 30000, description: "Targeted ad campaigns that convert" },
  { id: "consultant", name: "Consultant", price: 5000, description: "Expert digital strategy sessions" },
  { id: "other", name: "Other", price: 0, description: "Custom service — let's talk" },
];

export function OrderPage() {
  useEffect(() => {
    document.title = "DA-Tech Digital Hub - Place Order";
  }, []);

  const location = useLocation();
  const preSelectedService = (location.state as { selectedService?: string })?.selectedService || "";
  
  const [selectedServices, setSelectedServices] = useState<string[]>(
    preSelectedService ? [preSelectedService] : []
  );
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    documentName: "",
    paperSize: "",
    color: "",
    copies: "1",
    sides: "",
    deadline: "",
    notes: "",
    projectType: "",
    websiteType: "",
    registrationType: "",
  });

  const toggleService = (serviceId: string) => {
    setSelectedServices(prev =>
      prev.includes(serviceId)
        ? prev.filter(id => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const totalAmount = selectedServices.reduce((sum, id) => {
    const service = servicesList.find(s => s.id === id);
    return sum + (service?.price || 0);
  }, 0);

  const selectedServiceNames = selectedServices.map(id =>
    servicesList.find(s => s.id === id)?.name
  ).filter(Boolean).join(", ");

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleWhatsAppOrder = () => {
    let message = `*New Order Request — DA-Tech Digital Hub*\n\n`;
    message += `*Services Requested:*\n`;
    selectedServices.forEach(id => {
      const service = servicesList.find(s => s.id === id);
      if (service) {
        message += `  • ${service.name}${service.price > 0 ? ` (₦${service.price.toLocaleString()})` : " (Custom)"}\n`;
      }
    });
    message += `\n*Estimated Total:* ₦${totalAmount.toLocaleString()}\n\n`;
    message += `*Name:* ${formData.name}\n`;
    message += `*Email:* ${formData.email}\n`;
    message += `*Phone:* ${formData.phone}\n\n`;

    if (selectedServices.includes("printing")) {
      message += `*Document Name:* ${formData.documentName}\n`;
      message += `*Paper Size:* ${formData.paperSize}\n`;
      message += `*Color:* ${formData.color}\n`;
      message += `*Copies:* ${formData.copies}\n`;
      message += `*Sides:* ${formData.sides}\n\n`;
    }
    if (selectedServices.includes("graphic")) {
      message += `*Design Type:* ${formData.projectType}\n\n`;
    }
    if (selectedServices.includes("website")) {
      message += `*Website Type:* ${formData.websiteType}\n\n`;
    }
    if (selectedServices.includes("registration")) {
      message += `*Registration Type:* ${formData.registrationType}\n\n`;
    }

    message += `*Deadline:* ${formData.deadline}\n`;
    if (formData.notes) {
      message += `*Additional Notes:* ${formData.notes}\n`;
    }

    const whatsappNumber = "2349137026585";
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
  };

  const hasSelectedServices = selectedServices.length > 0;

  return (
    <div className="py-20 bg-gradient-to-br from-primary/5 via-transparent to-accent/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Place Your Order</h1>
          <p className="text-xl text-muted-foreground">
            Pick your services, fill in your details, and send via WhatsApp
          </p>
        </div>

        <Card className="border-border shadow-xl">
          <CardHeader>
            <CardTitle className="text-2xl">Service Request Form</CardTitle>
            <CardDescription>
              Select one or more services below. Prices will add up as you pick.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">

            {/* STEP 1: Pick Services */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-primary" />
                Pick Your Services
              </h3>
              <p className="text-sm text-muted-foreground">Click to select — pick as many as you need</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {servicesList.map((service) => {
                  const isSelected = selectedServices.includes(service.id);
                  return (
                    <div
                      key={service.id}
                      onClick={() => toggleService(service.id)}
                      className={`relative cursor-pointer rounded-xl border-2 p-4 transition-all duration-200 ${
                        isSelected
                          ? "border-primary bg-primary/10 shadow-md"
                          : "border-border hover:border-primary/50 hover:bg-muted/50"
                      }`}
                    >
                      {/* Checkmark */}
                      <div className={`absolute top-3 right-3 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                        isSelected ? "bg-primary border-primary" : "border-muted-foreground"
                      }`}>
                        {isSelected && <CheckCircle2 className="w-4 h-4 text-white" />}
                      </div>

                      <p className="font-semibold text-sm pr-6">{service.name}</p>
                      <p className="text-xs text-muted-foreground mt-1">{service.description}</p>
                      <p className="text-sm font-bold text-primary mt-2">
                        {service.price > 0 ? `₦${service.price.toLocaleString()}` : "Custom Quote"}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Running Total */}
            {hasSelectedServices && (
              <div className="rounded-xl bg-primary/5 border border-primary/20 p-5">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-semibold text-base">Order Summary</h4>
                  <span className="text-2xl font-bold text-primary">
                    ₦{totalAmount.toLocaleString()}
                  </span>
                </div>
                <div className="space-y-1">
                  {selectedServices.map(id => {
                    const service = servicesList.find(s => s.id === id);
                    if (!service) return null;
                    return (
                      <div key={id} className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => toggleService(id)}
                            className="text-muted-foreground hover:text-destructive transition-colors"
                          >
                            <X className="w-3 h-3" />
                          </button>
                          <span className="text-muted-foreground">{service.name}</span>
                        </div>
                        <span className="font-medium">
                          {service.price > 0 ? `₦${service.price.toLocaleString()}` : "Custom"}
                        </span>
                      </div>
                    );
                  })}
                </div>
                {selectedServices.includes("other") && (
                  <p className="text-xs text-muted-foreground mt-3 italic">* Custom service pricing will be confirmed on WhatsApp</p>
                )}
              </div>
            )}

            {/* Service-Specific Fields */}
            {hasSelectedServices && (
              <div className="space-y-6">
                {selectedServices.includes("printing") && (
                  <div className="space-y-4 p-4 rounded-xl border border-border bg-muted/20">
                    <h4 className="font-semibold text-sm text-primary">Printing Details</h4>
                    <div className="space-y-2">
                      <Label htmlFor="documentName">Document Name</Label>
                      <Input
                        id="documentName"
                        placeholder="e.g., Research Paper, Assignment, etc."
                        value={formData.documentName}
                        onChange={(e) => handleInputChange("documentName", e.target.value)}
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Paper Size</Label>
                        <Select value={formData.paperSize} onValueChange={(value) => handleInputChange("paperSize", value)}>
                          <SelectTrigger><SelectValue placeholder="Choose paper size" /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="A4">A4</SelectItem>
                            <SelectItem value="A3">A3</SelectItem>
                            <SelectItem value="Letter">Letter</SelectItem>
                            <SelectItem value="Legal">Legal</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Number of Copies</Label>
                        <Input
                          type="number" min="1" placeholder="1"
                          value={formData.copies}
                          onChange={(e) => handleInputChange("copies", e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Color Option</Label>
                      <RadioGroup value={formData.color} onValueChange={(value) => handleInputChange("color", value)} className="flex gap-4">
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="Black & White" id="bw" />
                          <Label htmlFor="bw" className="font-normal cursor-pointer">Black & White</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="Color" id="color" />
                          <Label htmlFor="color" className="font-normal cursor-pointer">Color</Label>
                        </div>
                      </RadioGroup>
                    </div>
                    <div className="space-y-2">
                      <Label>Printing Sides</Label>
                      <RadioGroup value={formData.sides} onValueChange={(value) => handleInputChange("sides", value)} className="flex gap-4">
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="Single-sided" id="single" />
                          <Label htmlFor="single" className="font-normal cursor-pointer">Single-sided</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="Double-sided" id="double" />
                          <Label htmlFor="double" className="font-normal cursor-pointer">Double-sided</Label>
                        </div>
                      </RadioGroup>
                    </div>
                    <div className="space-y-2">
                      <Label>Upload Document</Label>
                      <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                        <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground">PDF, DOC, DOCX (MAX. 10MB)</p>
                        <Input id="file" type="file" className="hidden" />
                      </div>
                    </div>
                  </div>
                )}

                {selectedServices.includes("graphic") && (
                  <div className="space-y-4 p-4 rounded-xl border border-border bg-muted/20">
                    <h4 className="font-semibold text-sm text-primary">Graphic Design Details</h4>
                    <div className="space-y-2">
                      <Label>Design Type</Label>
                      <Select value={formData.projectType} onValueChange={(value) => handleInputChange("projectType", value)}>
                        <SelectTrigger><SelectValue placeholder="Select your project type" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Logo Design">Logo Design</SelectItem>
                          <SelectItem value="Flyer Design">Flyer Design</SelectItem>
                          <SelectItem value="Business Card">Business Card</SelectItem>
                          <SelectItem value="Social Media Graphics">Social Media Graphics</SelectItem>
                          <SelectItem value="Banner/Signage">Banner/Signage</SelectItem>
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Upload Reference Files (Optional)</Label>
                      <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                        <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground">PNG, JPG, PDF (MAX. 10MB)</p>
                        <Input type="file" className="hidden" multiple />
                      </div>
                    </div>
                  </div>
                )}

                {selectedServices.includes("website") && (
                  <div className="space-y-4 p-4 rounded-xl border border-border bg-muted/20">
                    <h4 className="font-semibold text-sm text-primary">Website Development Details</h4>
                    <div className="space-y-2">
                      <Label>Website Type</Label>
                      <Select value={formData.websiteType} onValueChange={(value) => handleInputChange("websiteType", value)}>
                        <SelectTrigger><SelectValue placeholder="Select your website type" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Business Website">Business Website</SelectItem>
                          <SelectItem value="E-commerce Store">E-commerce Store</SelectItem>
                          <SelectItem value="Portfolio Website">Portfolio Website</SelectItem>
                          <SelectItem value="Blog">Blog</SelectItem>
                          <SelectItem value="Landing Page">Landing Page</SelectItem>
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                )}

                {selectedServices.includes("registration") && (
                  <div className="space-y-4 p-4 rounded-xl border border-border bg-muted/20">
                    <h4 className="font-semibold text-sm text-primary">Registration Details</h4>
                    <div className="space-y-2">
                      <Label>Registration Type</Label>
                      <Select value={formData.registrationType} onValueChange={(value) => handleInputChange("registrationType", value)}>
                        <SelectTrigger><SelectValue placeholder="Select your registration type" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="JAMB Registration">JAMB Registration</SelectItem>
                          <SelectItem value="NIN Enrollment">NIN Enrollment</SelectItem>
                          <SelectItem value="Passport Application">Passport Application</SelectItem>
                          <SelectItem value="NYSC Registration">NYSC Registration</SelectItem>
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Upload Required Documents</Label>
                      <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                        <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground">PDF, JPG, PNG (MAX. 10MB)</p>
                        <Input type="file" className="hidden" multiple />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* STEP 2: Contact Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                Contact Information
              </h3>

              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+234XXXXXXXXX"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* STEP 3: Additional Info */}
            {hasSelectedServices && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  Additional Information
                </h3>
                <div className="space-y-2">
                  <Label htmlFor="deadline">Deadline</Label>
                  <Input
                    id="deadline"
                    type="date"
                    value={formData.deadline}
                    onChange={(e) => handleInputChange("deadline", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="notes">Additional Notes (Optional)</Label>
                  <Textarea
                    id="notes"
                    placeholder="Any special requirements or additional information..."
                    rows={4}
                    value={formData.notes}
                    onChange={(e) => handleInputChange("notes", e.target.value)}
                  />
                </div>
              </div>
            )}

            {/* Submit Button */}
            {hasSelectedServices && formData.name && formData.phone ? (
              <Button
                size="lg"
                className="w-full bg-green-600 hover:bg-green-700 text-white"
                onClick={handleWhatsAppOrder}
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Order on WhatsApp — ₦{totalAmount.toLocaleString()}
              </Button>
            ) : (
              <p className="text-sm text-muted-foreground text-center">
                Select at least one service and fill in your name & phone to proceed
              </p>
            )}

          </CardContent>
        </Card>

        {/* Info Cards */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="border-border">
            <CardContent className="pt-6">
              <CheckCircle2 className="w-8 h-8 text-primary mb-2" />
              <h4 className="font-semibold mb-1">Quick Response</h4>
              <p className="text-sm text-muted-foreground">We respond within minutes</p>
            </CardContent>
          </Card>
          <Card className="border-border">
            <CardContent className="pt-6">
              <CheckCircle2 className="w-8 h-8 text-primary mb-2" />
              <h4 className="font-semibold mb-1">Secure Process</h4>
              <p className="text-sm text-muted-foreground">Your data is safe with us</p>
            </CardContent>
          </Card>
          <Card className="border-border">
            <CardContent className="pt-6">
              <CheckCircle2 className="w-8 h-8 text-primary mb-2" />
              <h4 className="font-semibold mb-1">Quality Assured</h4>
              <p className="text-sm text-muted-foreground">Professional results guaranteed</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}