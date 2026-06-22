import PageHero from "@/components/PageHero";
import SectionHead from "@/components/SectionHead";
import CtaBanner from "@/components/CtaBanner";
import { FileText, Stethoscope, Briefcase, GraduationCap, Award, CreditCard, ChevronDown } from "lucide-react";
import { getDictionary } from "@/lib/getDictionary";

const TIMELINE = ["requirements", "docs", "visa", "travel"];

const FAQS = [
  { q: "How long does the process take?", a: "The entire process usually takes between 3 to 6 weeks depending on visa processing times of the destination country." },
  { q: "Are there any hidden agency fees?", a: "No. We operate with 100% transparency. All required costs will be outlined before you sign any agreement." },
  { q: "Do I need to speak Arabic?", a: "While speaking Arabic is a plus, it is not mandatory. We provide basic orientation and language training before deployment." },
  { q: "What if I face an issue abroad?", a: "We have dedicated support teams and work closely with Ethiopian embassies to resolve any disputes or issues you might face." },
];

export default async function RequirementsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang as "en" | "am" | "ar");

  const REQUIREMENTS = [
    { title: dict.requirements.passport || "Valid Passport", icon: FileText, desc: "Must be valid for at least 2 years from the date of application." },
    { title: dict.requirements.medical || "Medical Certificate", icon: Stethoscope, desc: "Clear medical check-up from a GAMCA approved hospital." },
    { title: dict.requirements.experience || "Experience Documents", icon: Briefcase, desc: "Verified letters of experience from previous employers if applicable." },
    { title: dict.requirements.education || "Education Certificates", icon: GraduationCap, desc: "Original educational certificates authenticated by relevant ministries." },
    { title: dict.requirements.coc || "COC Certificate", icon: Award, desc: "Certificate of Competency from recognized vocational training centers." },
    { title: dict.requirements.id || "National ID", icon: CreditCard, desc: "Valid Ethiopian National ID or Kebele ID card." },
  ];

  return (
    <>
      <PageHero
        eyebrow={dict.nav.requirements || "Travel Requirements"}
        title={dict.requirements.title || "Your Guide to Deployment"}
        description="Our counseling team helps you prepare each document. Here is exactly what every applicant needs before traveling."
      />

      {/* Requirements Grid */}
      <section className="bg-bg py-32">
        <div className="wrap">
          <SectionHead
            eyebrow="Documentation"
            title={dict.requirements.title || "Application Requirements"}
            align="center"
          />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {REQUIREMENTS.map((req) => {
              const Icon = req.icon;
              return (
                <div key={req.title} className="p-8 rounded-[24px] bg-surface border border-muted/10 shadow-soft flex flex-col items-start hover:border-gold/30 transition-colors">
                  <div className="w-14 h-14 rounded-xl bg-bg border border-muted/20 flex items-center justify-center mb-6">
                    <Icon size={24} className="text-gold" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{req.title}</h3>
                  <p className="text-muted leading-relaxed text-[15px]">{req.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stepper Timeline */}
      <section className="bg-surface py-32 border-y border-muted/10">
        <div className="wrap overflow-hidden">
          <SectionHead
            eyebrow="The Flow"
            title={dict.timeline.title || "Processing Timeline"}
            align="center"
          />
          <div className="mt-20 flex flex-col md:flex-row items-center justify-between relative px-4">
            <div className="hidden md:block absolute top-1/2 left-[5%] right-[5%] h-[1px] bg-muted/20 -z-10" />
            {TIMELINE.map((step, i) => (
              <div key={step} className="flex flex-col items-center mb-8 md:mb-0 relative bg-surface px-4">
                <div className="w-6 h-6 bg-gold rounded-full mb-6 ring-8 ring-gold/10 flex items-center justify-center text-bg font-bold text-xs">
                  {i + 1}
                </div>
                <span className="font-bold text-white tracking-wide">{(dict.timeline as any)[step] || step}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="bg-bg py-32">
        <div className="wrap max-w-3xl">
          <SectionHead
            eyebrow="Have Questions?"
            title={dict.requirements.faq || "Frequently Asked Questions"}
            align="center"
          />
          <div className="mt-16 space-y-4">
            {FAQS.map((faq, i) => (
              <details key={i} className="group p-6 rounded-2xl bg-surface border border-muted/10 shadow-soft cursor-pointer">
                <summary className="flex items-center justify-between font-bold text-white text-lg list-none">
                  {faq.q}
                  <span className="transition group-open:rotate-180">
                    <ChevronDown size={20} className="text-gold" />
                  </span>
                </summary>
                <p className="mt-4 text-muted leading-relaxed">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
