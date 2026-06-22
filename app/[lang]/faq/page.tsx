import SectionHead from "@/components/SectionHead";

export default function FAQPage() {
  return (
    <div className="py-24">
      <div className="wrap max-w-3xl">
        <SectionHead
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          description="Find answers to common questions about our recruitment process."
        />
        <div className="mt-12 space-y-6">
          <div className="bg-surface p-6 rounded-xl border border-muted/10 shadow-soft">
            <h3 className="font-bold text-white mb-2">How long does the visa process take?</h3>
            <p className="text-text leading-relaxed">Typically, the visa process takes between 2 to 4 weeks depending on the destination country and document readiness.</p>
          </div>
          <div className="bg-surface p-6 rounded-xl border border-muted/10 shadow-soft">
            <h3 className="font-bold text-white mb-2">Do I need to pay hidden fees?</h3>
            <p className="text-text leading-relaxed">No. BAHJA operates with complete transparency. We do not charge hidden fees.</p>
          </div>
          <div className="bg-surface p-6 rounded-xl border border-muted/10 shadow-soft">
            <h3 className="font-bold text-white mb-2">What happens if I fail the medical checkup?</h3>
            <p className="text-text leading-relaxed">A clear medical report is mandatory for all Gulf countries. We advise completing a pre-medical check before starting the formal process.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
