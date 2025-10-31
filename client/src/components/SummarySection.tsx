interface SummarySectionProps {
  summary: string;
}

export default function SummarySection({ summary }: SummarySectionProps) {
  return (
    <section id="summary" className="py-20 px-6 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <h2
          className="text-3xl md:text-4xl font-heading font-semibold text-center mb-8"
          data-testid="text-section-title-summary"
        >
          Professional Summary
        </h2>
        <p
          className="text-lg leading-relaxed text-foreground text-center"
          data-testid="text-summary"
        >
          {summary}
        </p>
      </div>
    </section>
  );
}
