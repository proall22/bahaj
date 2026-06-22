import PageHero from "@/components/PageHero";
import SectionHead from "@/components/SectionHead";
import CtaBanner from "@/components/CtaBanner";
import { CheckCircle2 } from "lucide-react";

const FEATURED_CATEGORIES = [
  {
    title: "Construction & Engineering",
    roles: ["Masons", "Electricians", "Carpenters", "Steel Fixers", "Plumbers"],
    desc: "Skilled and semi-skilled workers for major infrastructure projects.",
    reversed: false,
  },
  {
    title: "Healthcare",
    roles: ["Registered Nurses", "Caregivers", "Medical Technicians", "Pharmacists"],
    desc: "Qualified healthcare professionals meeting international standards.",
    reversed: true,
  },
  {
    title: "Hospitality & Service",
    roles: ["Chefs", "Waitstaff", "Housekeeping", "Receptionists", "Drivers"],
    desc: "Trained hospitality staff for premium hotels and restaurants.",
    reversed: false,
  },
];

export default function CategoriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Employment Sectors"
        title="Find Your Next Opportunity"
        description="Explore verified vacancies across multiple sectors tailored for Ethiopian talent."
      />

      <section className="bg-bg py-32">
        <div className="wrap">
          <SectionHead
            eyebrow="Our Expertise"
            title="Featured Categories"
            align="center"
          />

          <div className="mt-20 space-y-32">
            {FEATURED_CATEGORIES.map((cat, i) => (
              <div key={cat.title} className={`grid gap-12 lg:grid-cols-2 items-center ${cat.reversed ? "" : ""}`}>
                <div className={`w-full h-[400px] rounded-[32px] bg-surface border border-muted/10 shadow-soft flex items-center justify-center ${cat.reversed ? "lg:order-2" : ""}`}>
                  <span className="text-muted/40 font-bold uppercase tracking-widest">Image Placeholder</span>
                </div>
                <div className={`${cat.reversed ? "lg:order-1" : ""}`}>
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">{cat.title}</h3>
                  <p className="text-lg text-muted mb-8 leading-relaxed">{cat.desc}</p>
                  <ul className="space-y-4">
                    {cat.roles.map((role) => (
                      <li key={role} className="flex items-center gap-3 text-white font-medium">
                        <CheckCircle2 size={20} className="text-gold" />
                        {role}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
