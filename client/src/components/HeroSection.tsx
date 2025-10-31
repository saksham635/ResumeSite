import { Mail, Phone, MapPin, Linkedin, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface HeroSectionProps {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  linkedinUrl: string;
  photoUrl: string;
  onDownloadResume: () => void;
}

export default function HeroSection({
  name,
  title,
  email,
  phone,
  location,
  linkedinUrl,
  photoUrl,
  onDownloadResume,
}: HeroSectionProps) {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-6xl w-full">
        <div className="grid lg:grid-cols-[400px_1fr] gap-12 items-center">
          <div className="flex justify-center lg:justify-start">
            <div className="relative">
              <img
                src={photoUrl}
                alt={`${name} - ${title}`}
                className="w-80 h-80 rounded-2xl object-cover shadow-lg"
                data-testid="img-profile-photo"
              />
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div>
              <h1
                className="text-5xl md:text-6xl font-heading font-bold text-foreground mb-2"
                data-testid="text-name"
              >
                {name}
              </h1>
              <h2
                className="text-2xl md:text-3xl font-heading font-semibold text-primary"
                data-testid="text-title"
              >
                {title}
              </h2>
            </div>

            <div className="flex flex-wrap gap-3">
              <Badge
                variant="secondary"
                className="flex items-center gap-2 px-4 py-2 text-sm"
                data-testid="badge-email"
              >
                <Mail className="w-4 h-4" />
                <span>{email}</span>
              </Badge>
              <Badge
                variant="secondary"
                className="flex items-center gap-2 px-4 py-2 text-sm"
                data-testid="badge-phone"
              >
                <Phone className="w-4 h-4" />
                <span>{phone}</span>
              </Badge>
              <Badge
                variant="secondary"
                className="flex items-center gap-2 px-4 py-2 text-sm"
                data-testid="badge-location"
              >
                <MapPin className="w-4 h-4" />
                <span>{location}</span>
              </Badge>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button
                variant="default"
                className="gap-2"
                onClick={() => window.open(linkedinUrl, "_blank")}
                data-testid="button-linkedin"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn Profile
              </Button>
              <Button
                variant="outline"
                className="gap-2"
                onClick={onDownloadResume}
                data-testid="button-download-resume"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
