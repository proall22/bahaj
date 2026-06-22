import SectionHead from "@/components/SectionHead";

export default function SuccessStoriesPage() {
  return (
    <div className="py-24">
      <div className="wrap">
        <SectionHead
          eyebrow="Success Stories"
          title="Real Placements, Real Results"
          description="Read about the experiences of our deployed candidates."
        />
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <div className="bg-surface p-8 rounded-2xl border border-muted/10 shadow-soft">
             <p className="italic mb-6 text-text leading-relaxed">"BAHJA made my journey to Dubai seamless. The training was thorough, and their team supported me through every document verification."</p>
             <div className="font-bold text-white">Meron T.</div>
             <div className="text-gold text-sm">Placed in UAE</div>
          </div>
          <div className="bg-surface p-8 rounded-2xl border border-muted/10 shadow-soft">
             <p className="italic mb-6 text-text leading-relaxed">"I found a great employer in Saudi Arabia thanks to BAHJA. They handled all my visa processing quickly and without hidden fees."</p>
             <div className="font-bold text-white">Abebe C.</div>
             <div className="text-gold text-sm">Placed in Saudi Arabia</div>
          </div>
        </div>
      </div>
    </div>
  );
}
