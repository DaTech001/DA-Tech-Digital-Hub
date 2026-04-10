import { Link } from "react-router";
import { Home, ArrowLeft } from "lucide-react";
import { Button } from "../components/ui/button";
import { useEffect } from "react";

export function NotFound() {
  useEffect(() => {
    document.title = "DA-Tech Digital Hub - Page Not Found";
  }, []);
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="text-center max-w-2xl">
        <div className="mb-8">
          <h1 className="text-9xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-4">
            404
          </h1>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Page Not Found
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Oops! The page you're looking for doesn't exist. It might have been moved or deleted.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/">
            <Button size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground">
              <Home className="mr-2 w-5 h-5" />
              Go to Homepage
            </Button>
          </Link>
          <Button 
            size="lg" 
            variant="outline" 
            className="w-full sm:w-auto border-primary text-primary hover:bg-primary/10"
            onClick={() => window.history.back()}
          >
            <ArrowLeft className="mr-2 w-5 h-5" />
            Go Back
          </Button>
        </div>

        <div className="mt-12 pt-8 border-t border-border">
          <p className="text-muted-foreground mb-4">Looking for something specific?</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/services" className="text-primary hover:underline">
              Services
            </Link>
            <span className="text-muted-foreground">•</span>
            <Link to="/product" className="text-primary hover:underline">
              Product
            </Link>
            <span className="text-muted-foreground">•</span>
            <Link to="/order" className="text-primary hover:underline">
              Order Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
