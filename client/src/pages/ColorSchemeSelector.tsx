import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";

interface ColorScheme {
  name: string;
  description: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    foreground: string;
  };
  preview: {
    lightBg: string;
    darkBg: string;
    cardBg: string;
    primaryColor: string;
    textColor: string;
  };
}

const colorSchemes: ColorScheme[] = [
  {
    name: "Deep Slate & Emerald",
    description: "Sophisticated dark slate with vibrant emerald accents - modern and tech-forward",
    colors: {
      primary: "160 84% 39%",
      secondary: "215 28% 17%",
      accent: "215 28% 21%",
      background: "0 0% 100%",
      foreground: "215 25% 27%",
    },
    preview: {
      lightBg: "hsl(0, 0%, 100%)",
      darkBg: "hsl(215, 25%, 27%)",
      cardBg: "hsl(210, 40%, 98%)",
      primaryColor: "hsl(160, 84%, 39%)",
      textColor: "hsl(215, 25%, 27%)",
    },
  },
  {
    name: "Warm Professional",
    description: "Warm neutrals with amber accents - approachable and confident",
    colors: {
      primary: "25 95% 53%",
      secondary: "24 10% 94%",
      accent: "24 10% 90%",
      background: "0 0% 100%",
      foreground: "20 14% 20%",
    },
    preview: {
      lightBg: "hsl(0, 0%, 100%)",
      darkBg: "hsl(20, 14%, 20%)",
      cardBg: "hsl(24, 40%, 98%)",
      primaryColor: "hsl(25, 95%, 53%)",
      textColor: "hsl(20, 14%, 20%)",
    },
  },
  {
    name: "Classic Navy & Gold",
    description: "Traditional navy with gold accents - timeless and authoritative",
    colors: {
      primary: "213 94% 38%",
      secondary: "210 40% 96%",
      accent: "43 74% 66%",
      background: "0 0% 100%",
      foreground: "213 94% 15%",
    },
    preview: {
      lightBg: "hsl(0, 0%, 100%)",
      darkBg: "hsl(213, 94%, 15%)",
      cardBg: "hsl(210, 40%, 98%)",
      primaryColor: "hsl(213, 94%, 38%)",
      textColor: "hsl(213, 94%, 15%)",
    },
  },
  {
    name: "Modern Minimal",
    description: "Clean grays with purple accents - modern and creative",
    colors: {
      primary: "262 83% 58%",
      secondary: "240 5% 96%",
      accent: "240 5% 92%",
      background: "0 0% 100%",
      foreground: "240 10% 15%",
    },
    preview: {
      lightBg: "hsl(0, 0%, 100%)",
      darkBg: "hsl(240, 10%, 15%)",
      cardBg: "hsl(240, 40%, 98%)",
      primaryColor: "hsl(262, 83%, 58%)",
      textColor: "hsl(240, 10%, 15%)",
    },
  },
  {
    name: "Tech Teal",
    description: "Cool grays with teal/cyan accents - fresh and tech-oriented",
    colors: {
      primary: "189 94% 43%",
      secondary: "200 18% 96%",
      accent: "200 18% 92%",
      background: "0 0% 100%",
      foreground: "200 25% 15%",
    },
    preview: {
      lightBg: "hsl(0, 0%, 100%)",
      darkBg: "hsl(200, 25%, 15%)",
      cardBg: "hsl(200, 40%, 98%)",
      primaryColor: "hsl(189, 94%, 43%)",
      textColor: "hsl(200, 25%, 15%)",
    },
  },
  {
    name: "Monochrome Professional",
    description: "Pure black and white with gray accents - ultra-clean and minimal",
    colors: {
      primary: "0 0% 9%",
      secondary: "0 0% 96%",
      accent: "0 0% 92%",
      background: "0 0% 100%",
      foreground: "0 0% 9%",
    },
    preview: {
      lightBg: "hsl(0, 0%, 100%)",
      darkBg: "hsl(0, 0%, 9%)",
      cardBg: "hsl(0, 0%, 98%)",
      primaryColor: "hsl(0, 0%, 20%)",
      textColor: "hsl(0, 0%, 9%)",
    },
  },
];

export default function ColorSchemeSelector() {
  const applyColorScheme = (scheme: ColorScheme) => {
    console.log(`Applying color scheme: ${scheme.name}`);
    alert(`To apply "${scheme.name}", let me know and I'll update the colors!`);
  };

  return (
    <div className="min-h-screen py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-heading font-bold mb-4">
            Choose Your Color Scheme
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Select a professional color palette for your resume website. Each scheme
            has been carefully designed to maintain readability and ATS compatibility.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {colorSchemes.map((scheme, index) => (
            <Card key={index} className="overflow-hidden">
              <div
                className="h-32 relative"
                style={{
                  background: `linear-gradient(135deg, ${scheme.preview.cardBg} 0%, ${scheme.preview.lightBg} 100%)`,
                }}
              >
                <div className="absolute inset-0 flex items-center justify-center gap-3 p-6">
                  <div
                    className="w-16 h-16 rounded-lg shadow-lg flex items-center justify-center"
                    style={{ backgroundColor: scheme.preview.primaryColor }}
                  >
                    <Check className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1 space-y-2">
                    <div
                      className="h-2 rounded-full"
                      style={{
                        backgroundColor: scheme.preview.primaryColor,
                        opacity: 0.8,
                      }}
                    />
                    <div
                      className="h-2 rounded-full w-3/4"
                      style={{
                        backgroundColor: scheme.preview.textColor,
                        opacity: 0.3,
                      }}
                    />
                    <div
                      className="h-2 rounded-full w-1/2"
                      style={{
                        backgroundColor: scheme.preview.textColor,
                        opacity: 0.2,
                      }}
                    />
                  </div>
                </div>
              </div>

              <CardHeader>
                <CardTitle className="text-xl">{scheme.name}</CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  {scheme.description}
                </p>

                <div className="flex gap-2 flex-wrap">
                  <div
                    className="w-10 h-10 rounded-md border shadow-sm"
                    style={{ backgroundColor: scheme.preview.primaryColor }}
                    title="Primary"
                  />
                  <div
                    className="w-10 h-10 rounded-md border shadow-sm"
                    style={{ backgroundColor: scheme.preview.cardBg }}
                    title="Card Background"
                  />
                  <div
                    className="w-10 h-10 rounded-md border shadow-sm"
                    style={{ backgroundColor: scheme.preview.textColor }}
                    title="Text"
                  />
                </div>

                <Button
                  className="w-full"
                  onClick={() => applyColorScheme(scheme)}
                  data-testid={`button-select-scheme-${index}`}
                >
                  Select This Scheme
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle>How to Choose</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-2">
              <p>
                <strong>Deep Slate & Emerald:</strong> Best for tech roles,
                startups, modern companies
              </p>
              <p>
                <strong>Warm Professional:</strong> Great for consulting,
                business roles, approachable positions
              </p>
              <p>
                <strong>Classic Navy & Gold:</strong> Perfect for finance, law,
                traditional corporate roles
              </p>
              <p>
                <strong>Modern Minimal:</strong> Ideal for creative tech,
                design-focused roles
              </p>
              <p>
                <strong>Tech Teal:</strong> Excellent for data science, AI/ML,
                software engineering
              </p>
              <p>
                <strong>Monochrome Professional:</strong> Universal appeal,
                maximum readability
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
