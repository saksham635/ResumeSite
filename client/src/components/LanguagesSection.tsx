import { Badge } from "@/components/ui/badge";
import { Languages } from "lucide-react";

interface LanguagesSectionProps {
  languages: string[];
}

export default function LanguagesSection({ languages }: LanguagesSectionProps) {
  return (
    <section id="languages" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h2
          className="text-3xl md:text-4xl font-heading font-semibold text-center mb-8"
          data-testid="text-section-title-languages"
        >
          Languages
        </h2>
        <div className="flex justify-center items-center gap-3 flex-wrap">
          <Languages className="w-6 h-6 text-primary" />
          {languages.map((language, index) => (
            <Badge
              key={index}
              variant="secondary"
              className="text-base px-4 py-2"
              data-testid={`badge-language-${index}`}
            >
              {language}
            </Badge>
          ))}
        </div>
      </div>
    </section>
  );
}
