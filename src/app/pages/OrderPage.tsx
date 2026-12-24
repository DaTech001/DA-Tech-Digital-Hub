import { useState, useEffect } from "react";
import { useLocation } from "react-router";
import { MessageCircle, Upload, CheckCircle2 } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { RadioGroup, RadioGroupItem } from "../components/ui/radio-group";

export function OrderPage() {
  useEffect(() => {
    document.title = "DA-Tech Digital Hub - Place Order";
  }, []);
  const location = useLocation();
  const preSelectedService = (location.state as { selectedService?: string })?.selectedService || "";
  const [selectedService, setSelectedService] = useState(preSelectedService);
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

  const services = [
    "Printing Services",
    "Typing Services",
    "Graphic Design",
    "Website Development",
    "UI/UX Design",
    "Online Registrations",
    "Document Services",
    "Social Media Management",
    "ICT Training",
    "Proposal Writing",
    "Company Profiles",
    "Branding",
    "Email Management",
    "Ads Campaign & Sales Marketing",
    "Consultant",
    "Other",
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleWhatsAppOrder = () => {
    let message = `*New Order Request*\n\n`;
    message += `*Service:* ${selectedService}\n`;
    message += `*Name:* ${formData.name}\n`;
    message += `*Email:* ${formData.email}\n`;
    message += `*Phone:* ${formData.phone}\n\n`;
    
    if (selectedService === "Printing Services") {
      message += `*Document Name:* ${formData.documentName}\n`;
      message += `*Paper Size:* ${formData.paperSize}\n`;
      message += `*Color:* ${formData.color}\n`;
      message += `*Copies:* ${formData.copies}\n`;
      message += `*Sides:* ${formData.sides}\n`;
    } else if (selectedService === "Graphic Design") {
      message += `*Project Type:* ${formData.projectType}\n`;
    } else if (selectedService === "Website Development") {
      message += `*Website Type:* ${formData.websiteType}\n`;
    } else if (selectedService === "Online Registrations") {
      message += `*Registration Type:* ${formData.registrationType}\n`;
    }
    
    message += `*Deadline:* ${formData.deadline}\n`;
    if (formData.notes) {
      message += `*Additional Notes:* ${formData.notes}\n`;
    }

    const whatsappNumber = "2349137026585"; // Replace with actual number
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
  };

  const renderServiceSpecificFields = () => {
    switch (selectedService) {
      case "Printing Services":
        return (
          <>
            <div className="space-y-2">
              <Label htmlFor="documentName">Document Name</Label>
              <Input
                id="documentName"
                placeholder="e.g., Research Paper, Assignment, etc."
                value={formData.documentName}
                onChange={(e) => handleInputChange("documentName", e.target.value)}
              />
              <p className="text-xs text-muted-foreground">Enter the name or type of your document</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="paperSize">Select Paper Size</Label>
                <Select value={formData.paperSize} onValueChange={(value) => handleInputChange("paperSize", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose paper size" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="A4">A4</SelectItem>
                    <SelectItem value="A3">A3</SelectItem>
                    <SelectItem value="Letter">Letter</SelectItem>
                    <SelectItem value="Legal">Legal</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">Choose your preferred paper size</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="copies">Number of Copies</Label>
                <Input
                  id="copies"
                  type="number"
                  min="1"
                  placeholder="1"
                  value={formData.copies}
                  onChange={(e) => handleInputChange("copies", e.target.value)}
                />
                <p className="text-xs text-muted-foreground">How many copies do you need?</p>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Select Color Option</Label>
              <RadioGroup value={formData.color} onValueChange={(value) => handleInputChange("color", value)}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="Black & White" id="bw" />
                  <Label htmlFor="bw" className="font-normal cursor-pointer">Black & White</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="Color" id="color" />
                  <Label htmlFor="color" className="font-normal cursor-pointer">Color</Label>
                </div>
              </RadioGroup>
              <p className="text-xs text-muted-foreground">Choose between black & white or color printing</p>
            </div>

            <div className="space-y-2">
              <Label>Select Printing Sides</Label>
              <RadioGroup value={formData.sides} onValueChange={(value) => handleInputChange("sides", value)}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="Single-sided" id="single" />
                  <Label htmlFor="single" className="font-normal cursor-pointer">Single-sided</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="Double-sided" id="double" />
                  <Label htmlFor="double" className="font-normal cursor-pointer">Double-sided</Label>
                </div>
              </RadioGroup>
              <p className="text-xs text-muted-foreground">Do you want printing on one or both sides?</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="file">Upload Document</Label>
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                <Upload className="w-10 h-10 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground mb-2">Click to upload or drag and drop</p>
                <p className="text-xs text-muted-foreground">PDF, DOC, DOCX (MAX. 10MB)</p>
                <Input id="file" type="file" className="hidden" />
              </div>
            </div>
          </>
        );

      case "Graphic Design":
        return (
          <>
            <div className="space-y-2">
              <Label htmlFor="projectType">What type of design do you need?</Label>
              <Select value={formData.projectType} onValueChange={(value) => handleInputChange("projectType", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select your project type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Logo Design">Logo Design</SelectItem>
                  <SelectItem value="Flyer Design">Flyer Design</SelectItem>
                  <SelectItem value="Business Card">Business Card</SelectItem>
                  <SelectItem value="Social Media Graphics">Social Media Graphics</SelectItem>
                  <SelectItem value="Banner/Signage">Banner/Signage</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">Choose the type of graphic design you need</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="file">Upload Reference Files (Optional)</Label>
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                <Upload className="w-10 h-10 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground mb-2">Upload images, logos, or examples</p>
                <p className="text-xs text-muted-foreground">PNG, JPG, PDF (MAX. 10MB)</p>
                <Input id="file" type="file" className="hidden" multiple />
              </div>
              <p className="text-xs text-muted-foreground">Upload any reference images or inspiration you have</p>
            </div>
          </>
        );

      case "Website Development":
        return (
          <>
            <div className="space-y-2">
              <Label htmlFor="websiteType">What type of website do you need?</Label>
              <Select value={formData.websiteType} onValueChange={(value) => handleInputChange("websiteType", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select your website type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Business Website">Business Website</SelectItem>
                  <SelectItem value="E-commerce Store">E-commerce Store</SelectItem>
                  <SelectItem value="Portfolio Website">Portfolio Website</SelectItem>
                  <SelectItem value="Blog">Blog</SelectItem>
                  <SelectItem value="Landing Page">Landing Page</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">Select the type of website you want us to build</p>
            </div>
          </>
        );

      case "Online Registrations":
        return (
          <>
            <div className="space-y-2">
              <Label htmlFor="registrationType">What type of registration do you need help with?</Label>
              <Select value={formData.registrationType} onValueChange={(value) => handleInputChange("registrationType", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select your registration type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="JAMB Registration">JAMB Registration</SelectItem>
                  <SelectItem value="NIN Enrollment">NIN Enrollment</SelectItem>
                  <SelectItem value="Passport Application">Passport Application</SelectItem>
                  <SelectItem value="NYSC Registration">NYSC Registration</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">Choose the type of registration assistance you need</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="file">Upload Required Documents</Label>
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                <Upload className="w-10 h-10 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground mb-2">Upload necessary documents</p>
                <p className="text-xs text-muted-foreground">PDF, JPG, PNG (MAX. 10MB)</p>
                <Input id="file" type="file" className="hidden" multiple />
              </div>
              <p className="text-xs text-muted-foreground">Upload your documents like passport photo, ID, certificates, etc.</p>
            </div>
          </>
        );

      default:
        return (
          <div className="space-y-2">
            <Label htmlFor="file">Upload Files (Optional)</Label>
            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
              <Upload className="w-10 h-10 mx-auto mb-2 text-muted-foreground" />
              <p className="text-sm text-muted-foreground mb-2">Click to upload or drag and drop</p>
              <p className="text-xs text-muted-foreground">Any file type (MAX. 10MB)</p>
              <Input id="file" type="file" className="hidden" multiple />
            </div>
          </div>
        );
    }
  };

  return (
    <div className="py-20 bg-gradient-to-br from-primary/5 via-transparent to-accent/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            Place Your Order
          </h1>
          <p className="text-xl text-muted-foreground">
            Fill out the form below and send your request via WhatsApp
          </p>
        </div>

        <Card className="border-border shadow-xl">
          <CardHeader>
            <CardTitle className="text-2xl">Service Request Form</CardTitle>
            <CardDescription>
              Complete the form with your service requirements. We'll get back to you shortly.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Contact Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center">
                <CheckCircle2 className="w-5 h-5 mr-2 text-primary" />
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

            {/* Service Selection */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center">
                <CheckCircle2 className="w-5 h-5 mr-2 text-primary" />
                Service Details
              </h3>

              <div className="space-y-2">
                <Label htmlFor="service">Select Service</Label>
                <Select value={selectedService} onValueChange={setSelectedService}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a service" />
                  </SelectTrigger>
                  <SelectContent>
                    {services.map((service) => (
                      <SelectItem key={service} value={service}>
                        {service}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {selectedService && renderServiceSpecificFields()}
            </div>

            {/* Timeline and Notes */}
            {selectedService && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold flex items-center">
                  <CheckCircle2 className="w-5 h-5 mr-2 text-primary" />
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
            {selectedService && formData.name && formData.phone && (
              <Button
                size="lg"
                className="w-full bg-green-600 hover:bg-green-700 text-white"
                onClick={handleWhatsAppOrder}
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Order on WhatsApp
              </Button>
            )}

            {(!selectedService || !formData.name || !formData.phone) && (
              <p className="text-sm text-muted-foreground text-center">
                Please fill in all required fields to proceed with your order
              </p>
            )}
          </CardContent>
        </Card>

        {/* Info Section */}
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
