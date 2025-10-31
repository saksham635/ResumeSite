import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Mail, Phone, MapPin, Briefcase, Rocket, Check } from "lucide-react";
import profilePhoto from "@assets/photo_1761936488801.jpg";

interface ColorScheme {
  id: string;
  name: string;
  description: string;
  cssVars: {
    primary: string;
    primaryFg: string;
    card: string;
    cardFg: string;
    secondary: string;
    secondaryFg: string;
    muted: string;
    mutedFg: string;
    foreground: string;
  };
}

const colorSchemes: ColorScheme[] = [
  {
    id: "emerald",
    name: "Deep Slate & Emerald",
    description: "Modern tech-forward with vibrant emerald accents",
    cssVars: {
      primary: "160 84% 39%",
      primaryFg: "0 0% 100%",
      card: "210 40% 98%",
      cardFg: "215 25% 27%",
      secondary: "210 40% 96%",
      secondaryFg: "215 25% 27%",
      muted: "210 40% 96%",
      mutedFg: "215 16% 47%",
      foreground: "215 25% 27%",
    },
  },
  {
    id: "amber",
    name: "Warm Professional",
    description: "Approachable amber tones",
    cssVars: {
      primary: "25 95% 53%",
      primaryFg: "0 0% 100%",
      card: "24 40% 98%",
      cardFg: "20 14% 20%",
      secondary: "24 10% 94%",
      secondaryFg: "20 14% 20%",
      muted: "24 10% 94%",
      mutedFg: "20 14% 47%",
      foreground: "20 14% 20%",
    },
  },
  {
    id: "navy",
    name: "Classic Navy & Gold",
    description: "Timeless and authoritative",
    cssVars: {
      primary: "213 94% 38%",
      primaryFg: "0 0% 100%",
      card: "210 40% 98%",
      cardFg: "213 94% 15%",
      secondary: "210 40% 96%",
      secondaryFg: "213 94% 15%",
      muted: "210 40% 96%",
      mutedFg: "213 50% 35%",
      foreground: "213 94% 15%",
    },
  },
  {
    id: "purple",
    name: "Modern Minimal",
    description: "Clean with creative purple accents",
    cssVars: {
      primary: "262 83% 58%",
      primaryFg: "0 0% 100%",
      card: "240 40% 98%",
      cardFg: "240 10% 15%",
      secondary: "240 5% 96%",
      secondaryFg: "240 10% 15%",
      muted: "240 5% 96%",
      mutedFg: "240 10% 47%",
      foreground: "240 10% 15%",
    },
  },
  {
    id: "teal",
    name: "Tech Teal",
    description: "Fresh cyan for tech roles",
    cssVars: {
      primary: "189 94% 43%",
      primaryFg: "0 0% 100%",
      card: "200 40% 98%",
      cardFg: "200 25% 15%",
      secondary: "200 18% 96%",
      secondaryFg: "200 25% 15%",
      muted: "200 18% 96%",
      mutedFg: "200 18% 47%",
      foreground: "200 25% 15%",
    },
  },
  {
    id: "mono",
    name: "Monochrome",
    description: "Ultra-clean black and white",
    cssVars: {
      primary: "0 0% 9%",
      primaryFg: "0 0% 100%",
      card: "0 0% 98%",
      cardFg: "0 0% 9%",
      secondary: "0 0% 96%",
      secondaryFg: "0 0% 9%",
      muted: "0 0% 96%",
      mutedFg: "0 0% 45%",
      foreground: "0 0% 9%",
    },
  },
];

function ResumePreview({ scheme }: { scheme: ColorScheme }) {
  const style = {
    "--primary": scheme.cssVars.primary,
    "--primary-foreground": scheme.cssVars.primaryFg,
    "--card": scheme.cssVars.card,
    "--card-foreground": scheme.cssVars.cardFg,
    "--secondary": scheme.cssVars.secondary,
    "--secondary-foreground": scheme.cssVars.secondaryFg,
    "--muted": scheme.cssVars.muted,
    "--muted-foreground": scheme.cssVars.mutedFg,
    "--foreground": scheme.cssVars.foreground,
  } as React.CSSProperties;

  return (
    <div style={style} className="border-2 rounded-lg overflow-hidden">
      <div className="bg-background p-6 space-y-6">
        <div className="flex items-start gap-4">
          <img
            src={profilePhoto}
            alt="Profile"
            className="w-20 h-20 rounded-lg object-cover"
          />
          <div className="flex-1 min-w-0">
            <h2 className="text-2xl font-heading font-bold text-foreground mb-1">
              Saksham
            </h2>
            <p
              className="font-heading font-semibold mb-2"
              style={{ color: `hsl(var(--primary))` }}
            >
              Data Scientist
            </p>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" className="text-xs flex items-center gap-1">
                <Mail className="w-3 h-3" />
                <span>Email</span>
              </Badge>
              <Badge variant="secondary" className="text-xs flex items-center gap-1">
                <Phone className="w-3 h-3" />
                <span>Phone</span>
              </Badge>
            </div>
          </div>
        </div>

        <div className="bg-muted/30 p-4 rounded-lg">
          <p className="text-sm text-foreground leading-relaxed">
            Final-year B.Tech student specializing in AI and ML, with strong skills
            in web development and data analysis...
          </p>
        </div>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-heading flex items-center gap-2">
              <Briefcase className="w-4 h-4" style={{ color: `hsl(var(--primary))` }} />
              Project Manager
            </CardTitle>
            <div className="text-sm font-semibold text-muted-foreground">
              NOVA INFO TECHNOLOGIES
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="default" className="text-xs">
                Current
              </Badge>
              <span className="text-xs text-muted-foreground">Present</span>
            </div>
            <p className="text-xs leading-relaxed">
              Leading cross-functional teams to deliver data-driven solutions...
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-heading flex items-center gap-2">
              <Rocket className="w-4 h-4" style={{ color: `hsl(var(--primary))` }} />
              Car Price Prediction Model
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs leading-relaxed mb-2">
              Developed a machine learning model to predict used car prices...
            </p>
            <div className="flex flex-wrap gap-1">
              <Badge variant="secondary" className="text-xs">
                Python
              </Badge>
              <Badge variant="secondary" className="text-xs">
                Scikit-Learn
              </Badge>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-center">
          <Button size="sm">
            <Check className="w-3 h-3 mr-1" />
            Select This Color
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function ColorPreview() {
  const [selectedScheme, setSelectedScheme] = useState<string | null>(null);

  const handleSelect = (schemeId: string) => {
    setSelectedScheme(schemeId);
    console.log(`Selected color scheme: ${schemeId}`);
  };

  return (
    <div className="min-h-screen py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-heading font-bold mb-3">
            Choose Your Color Scheme
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Preview your resume with different color schemes. Click on any preview to
            select it.
          </p>
          {selectedScheme && (
            <div className="mt-4">
              <Badge variant="default" className="text-sm">
                Selected: {colorSchemes.find((s) => s.id === selectedScheme)?.name}
              </Badge>
              <p className="text-sm text-muted-foreground mt-2">
                Tell me which one you've selected and I'll apply it!
              </p>
            </div>
          )}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {colorSchemes.map((scheme) => (
            <div key={scheme.id} className="space-y-3">
              <div className="text-center">
                <h3 className="font-heading font-semibold text-lg">{scheme.name}</h3>
                <p className="text-sm text-muted-foreground">{scheme.description}</p>
              </div>
              <button
                onClick={() => handleSelect(scheme.id)}
                className={`block w-full transition-all ${
                  selectedScheme === scheme.id
                    ? "ring-4 ring-primary ring-offset-2"
                    : "hover:scale-[1.02]"
                }`}
                data-testid={`button-preview-${scheme.id}`}
              >
                <ResumePreview scheme={scheme} />
              </button>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle>How to Choose</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-left space-y-2">
              <p>
                <strong>Deep Slate & Emerald:</strong> Best for tech roles, startups,
                modern companies
              </p>
              <p>
                <strong>Warm Professional:</strong> Great for consulting, business
                roles, approachable positions
              </p>
              <p>
                <strong>Classic Navy & Gold:</strong> Perfect for finance, law,
                traditional corporate
              </p>
              <p>
                <strong>Modern Minimal:</strong> Ideal for creative tech,
                design-focused roles
              </p>
              <p>
                <strong>Tech Teal:</strong> Excellent for data science, AI/ML, software
                engineering
              </p>
              <p>
                <strong>Monochrome:</strong> Universal appeal, maximum readability
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
