import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap } from "lucide-react";

interface Education {
  degree: string;
  institution: string;
  location: string;
  startDate: string;
  endDate: string;
  grade: string;
}

interface EducationSectionProps {
  education: Education[];
}

export default function EducationSection({ education }: EducationSectionProps) {
  return (
    <section id="education" className="py-20 px-6 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <h2
          className="text-3xl md:text-4xl font-heading font-semibold text-center mb-12"
          data-testid="text-section-title-education"
        >
          Education
        </h2>
        <div className="space-y-6">
          {education.map((edu, index) => (
            <Card key={index} data-testid={`card-education-${index}`}>
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div className="flex-1">
                    <CardTitle className="text-xl font-heading flex items-center gap-2">
                      <GraduationCap className="w-5 h-5 text-primary" />
                      {edu.degree}
                    </CardTitle>
                    <div className="text-base font-semibold text-muted-foreground mt-1">
                      {edu.institution}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {edu.location}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <div className="text-sm font-semibold text-primary">
                      {edu.grade}
                    </div>
                    <div className="text-sm text-muted-foreground whitespace-nowrap">
                      {edu.startDate} - {edu.endDate}
                    </div>
                  </div>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
