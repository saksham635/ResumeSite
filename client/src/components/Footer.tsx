import { Mail, Phone, MapPin, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FooterProps {
  name: string;
  email: string;
  phone: string;
  location: string;
  linkedinUrl: string;
}

export default function Footer({
  name,
  email,
  phone,
  location,
  linkedinUrl,
}: FooterProps) {
  return (
    <footer id="footer" className="py-12 px-6 bg-muted/30 border-t">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-6">
          <h3 className="text-2xl font-heading font-semibold">Get In Touch</h3>

          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <div className="flex items-center gap-2" data-testid="div-footer-email">
              <Mail className="w-4 h-4 text-primary" />
              <span>{email}</span>
            </div>
            <div className="flex items-center gap-2" data-testid="div-footer-phone">
              <Phone className="w-4 h-4 text-primary" />
              <span>{phone}</span>
            </div>
            <div className="flex items-center gap-2" data-testid="div-footer-location">
              <MapPin className="w-4 h-4 text-primary" />
              <span>{location}</span>
            </div>
          </div>

          <div className="flex justify-center">
            <Button
              variant="outline"
              className="gap-2"
              onClick={() => window.open(linkedinUrl, "_blank")}
              data-testid="button-footer-linkedin"
            >
              <Linkedin className="w-4 h-4" />
              Connect on LinkedIn
            </Button>
          </div>

          <div className="pt-6 border-t text-sm text-muted-foreground">
            <p data-testid="text-copyright">
              © {new Date().getFullYear()} {name}. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
