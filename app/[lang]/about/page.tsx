import Link from "next/link";
import { ArrowRight, ShieldCheck, Heart, Eye, Target } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionHead from "@/components/SectionHead";
import CtaBanner from "@/components/CtaBanner";
import { SITE } from "@/lib/data";
import { getDictionary } from "@/lib/getDictionary";

export default async function AboutPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang as "en" | "am" | "ar");

  return (
    <>
      <PageHero
        eyebrow={dict.nav.about || "About BAHJA"}
        title={dict.about.title || "Your Trusted Partner for Gulf Employment"}
        description={`${SITE.fullName} was founded to make foreign employment safer, simpler, and more transparent for Ethiopian professionals.`}
      />

      <section className="bg-bg py-32">
        <div className="wrap max-w-4xl text-center">
          <SectionHead
            eyebrow={dict.about.story || "Our Story"}
            title="Built by people who understand the journey"
            align="center"
          />
          <div className="mt-10 space-y-6 text-[16px] leading-relaxed text-muted text-left md:text-center">
            <p>
              Foreign employment opens real opportunities, but it has also exposed too many Ethiopian workers to brokers who cut corners on contracts, training, and documentation. BAHJA was started to do it differently.
            </p>
            <p>
              We work only with licensed partners abroad, verify every contract before it is signed, and prepare each applicant with the training, paperwork, and orientation they need to travel with confidence.
            </p>
            <p>
              Today, BAHJA has placed over 5,000 workers across the Gulf in domestic care, hospitality, healthcare, and engineering roles—with a support line that stays open long after departure.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface py-32 border-y border-muted/10">
        <div className="wrap grid gap-16 md:grid-cols-2 max-w-5xl">
          <div className="p-10 rounded-[24px] bg-bg border border-muted/10 shadow-soft">
            <Target size={48} className="text-gold mb-8" />
            <h3 className="text-[28px] font-bold text-white mb-6">{dict.about.mission || "Our Mission"}</h3>
            <p className="text-[16px] leading-relaxed text-muted">
              To provide transparent, ethical, and highly efficient manpower recruitment services that empower Ethiopian professionals while fulfilling the workforce needs of our Gulf partners.
            </p>
          </div>
          <div className="p-10 rounded-[24px] bg-bg border border-muted/10 shadow-soft">
            <Eye size={48} className="text-gold mb-8" />
            <h3 className="text-[28px] font-bold text-white mb-6">{dict.about.vision || "Our Vision"}</h3>
            <p className="text-[16px] leading-relaxed text-muted">
              To be the most trusted and preferred overseas recruitment agency in Ethiopia, recognized internationally for our commitment to quality, legality, and human dignity.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-bg py-32">
        <div className="wrap">
          <SectionHead
            eyebrow={dict.about.values || "Our Core Values"}
            title={dict.about.values || "Our Core Values"}
            align="center"
          />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="p-8 rounded-[20px] bg-surface border border-muted/10">
              <ShieldCheck size={32} className="text-gold mb-5" />
              <h4 className="text-xl font-bold text-white mb-3">{dict.about.integrity || "Integrity"}</h4>
              <p className="text-sm leading-relaxed text-muted">We uphold the highest ethical standards in every placement.</p>
            </div>
            <div className="p-8 rounded-[20px] bg-surface border border-muted/10">
              <Eye size={32} className="text-gold mb-5" />
              <h4 className="text-xl font-bold text-white mb-3">{dict.about.transparency || "Transparency"}</h4>
              <p className="text-sm leading-relaxed text-muted">Clear contracts, zero hidden fees, and open communication.</p>
            </div>
            <div className="p-8 rounded-[20px] bg-surface border border-muted/10">
              <Heart size={32} className="text-gold mb-5" />
              <h4 className="text-xl font-bold text-white mb-3">{dict.about.respect || "Respect"}</h4>
              <p className="text-sm leading-relaxed text-muted">Treating every applicant and employer with utmost dignity.</p>
            </div>
            <div className="p-8 rounded-[20px] bg-surface border border-muted/10">
              <Target size={32} className="text-gold mb-5" />
              <h4 className="text-xl font-bold text-white mb-3">{dict.about.commitment || "Commitment"}</h4>
              <p className="text-sm leading-relaxed text-muted">Dedicated support from application to the end of the contract.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-32 border-t border-muted/10">
        <div className="wrap flex flex-col items-center text-center">
          <h2 className="text-[32px] md:text-[44px] font-bold text-white">{dict.nav.team || "Our Team"}</h2>
          <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-muted">
            Our experienced leadership and counseling staff manage every file personally, ensuring that your journey is secure from intake to deployment.
          </p>
          <Link
            href={`/${lang}/team`}
            className="mt-8 inline-flex items-center gap-2 text-[15px] font-bold text-gold hover:text-gold-light transition-colors"
          >
            Meet our staff <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
