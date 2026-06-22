import Link from "next/link";
import { ArrowRight, ShieldCheck, Award, Briefcase, Clock, MapPin, CheckCircle2 } from "lucide-react";
import Button from "@/components/Button";
import RouteMap from "@/components/RouteMap";
import SectionHead from "@/components/SectionHead";
import CtaBanner from "@/components/CtaBanner";
import TeamCard from "@/components/TeamCard";
import { getDictionary } from "@/lib/getDictionary";
import { TEAM } from "@/lib/data";

const CATEGORY_KEYS = [
  "construction", "hospitality", "healthcare", "drivers",
  "domestic", "caregivers", "security", "engineering"
];

const DESTINATION_KEYS = ["saudi", "uae", "qatar", "kuwait", "oman", "bahrain"];

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang as "en" | "am" | "ar");

  return (
    <>
      {/* 1. HERO */}
      <section 
        className="relative overflow-hidden min-h-[100vh] flex items-center pt-20"
        style={{
          background: "radial-gradient(circle at top right, rgba(244,185,66,.18), transparent 40%), #050816"
        }}
      >
        <div className="wrap grid items-center gap-16 lg:grid-cols-2 relative z-10 w-full pb-32">
          <div className="animate-rise-in">
            <h1 className="text-[48px] leading-[1.1] md:text-[64px] font-extrabold text-white">
              {dict.hero.title1}<br />
              <span className="text-gold">{dict.hero.title2}</span><br />
              {dict.hero.title3}
            </h1>
            <p className="mt-8 max-w-lg text-[18px] leading-relaxed text-text">
              {dict.hero.desc}
            </p>
            
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button href={`/${lang}/contact`} variant="primary" className="px-8 py-4 text-[16px]">
                {dict.hero.applyNow}
              </Button>
              <Button href={`/${lang}/categories`} variant="outline" className="px-8 py-4 text-[16px]">
                {dict.hero.explore}
              </Button>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end animate-rise-in opacity-80">
            <RouteMap className="w-full max-w-[500px]" destinations={[
              { name: "Riyadh", x: 550, y: 150 }, 
              { name: "Dubai", x: 650, y: 280 },
              { name: "Doha", x: 600, y: 200 },
              { name: "Kuwait", x: 500, y: 100 },
              { name: "Muscat", x: 700, y: 340 }
            ]} />
          </div>
        </div>

        {/* TRUST BAR */}
        <div className="absolute bottom-0 left-0 right-0 border-t border-muted/10 bg-surface/50 backdrop-blur-md">
          <div className="wrap grid grid-cols-2 md:grid-cols-4 gap-6 py-6">
            <div className="flex items-center gap-3 text-sm font-bold text-white">
              <ShieldCheck size={20} className="text-gold" /> {dict.trust.licensed}
            </div>
            <div className="flex items-center gap-3 text-sm font-bold text-white">
              <CheckCircle2 size={20} className="text-gold" /> {dict.trust.verified}
            </div>
            <div className="flex items-center gap-3 text-sm font-bold text-white">
              <Award size={20} className="text-gold" /> {dict.trust.transparent}
            </div>
            <div className="flex items-center gap-3 text-sm font-bold text-white">
              <Clock size={20} className="text-gold" /> {dict.trust.support}
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS */}
      <section className="bg-surface py-20 border-b border-muted/10">
        <div className="wrap grid grid-cols-2 gap-8 md:grid-cols-4 text-center">
          <div>
            <div className="text-4xl md:text-5xl font-extrabold text-white">5000+</div>
            <div className="mt-3 text-[13px] font-bold uppercase tracking-[0.15em] text-muted">{dict.stats.placements}</div>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-extrabold text-white">10+</div>
            <div className="mt-3 text-[13px] font-bold uppercase tracking-[0.15em] text-muted">{dict.stats.experience}</div>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-extrabold text-white">6</div>
            <div className="mt-3 text-[13px] font-bold uppercase tracking-[0.15em] text-muted">{dict.stats.countries}</div>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-extrabold text-white">95%</div>
            <div className="mt-3 text-[13px] font-bold uppercase tracking-[0.15em] text-muted">{dict.stats.success}</div>
          </div>
        </div>
      </section>

      {/* 3. CATEGORIES PREVIEW */}
      <section className="bg-bg py-32">
        <div className="wrap">
          <SectionHead
            eyebrow={dict.categories.title}
            title={dict.categories.title}
            align="center"
          />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORY_KEYS.map((key) => (
              <div key={key} className="flex flex-col items-center justify-center p-8 rounded-2xl border border-muted/10 bg-surface hover:border-gold/50 transition-colors shadow-soft">
                <Briefcase size={32} className="text-gold mb-5" />
                <span className="font-bold text-white text-lg text-center">{(dict.categories as any)[key]}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. JOURNEY TIMELINE */}
      <section className="bg-surface py-32 border-y border-muted/10">
        <div className="wrap overflow-hidden">
          <SectionHead
            eyebrow={dict.timeline.title}
            title={dict.timeline.title}
            align="center"
          />
          <div className="mt-20 flex flex-col md:flex-row items-center justify-between relative px-4">
            <div className="hidden md:block absolute top-1/2 left-[5%] right-[5%] h-[1px] bg-muted/20 -z-10" />
            {["apply", "screening", "docs", "visa", "travel", "employment"].map((step) => (
              <div key={step} className="flex flex-col items-center mb-8 md:mb-0 relative bg-surface px-4">
                <div className="w-4 h-4 bg-gold rounded-full mb-6 ring-4 ring-gold/20" />
                <span className="font-bold text-white tracking-wide">{(dict.timeline as any)[step]}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE BAHJA */}
      <section className="bg-bg py-32">
        <div className="wrap">
          <SectionHead
            eyebrow={dict.features.title}
            title={dict.features.title}
            align="center"
          />
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            <div className="p-10 rounded-[24px] bg-surface border border-muted/10 shadow-soft">
              <ShieldCheck size={40} className="text-gold mb-6" />
              <h3 className="text-2xl font-bold text-white mb-4">{dict.features.legal}</h3>
              <p className="text-text leading-relaxed">Every contract is verified, and every applicant is processed strictly through government-approved channels with zero hidden fees.</p>
            </div>
            <div className="p-10 rounded-[24px] bg-surface border border-muted/10 shadow-soft">
              <Award size={40} className="text-gold mb-6" />
              <h3 className="text-2xl font-bold text-white mb-4">{dict.features.guidance}</h3>
              <p className="text-text leading-relaxed">Our counseling team provides personalized orientation and document preparation to ensure you travel with absolute confidence.</p>
            </div>
            <div className="p-10 rounded-[24px] bg-surface border border-muted/10 shadow-soft">
              <Clock size={40} className="text-gold mb-6" />
              <h3 className="text-2xl font-bold text-white mb-4">{dict.features.support}</h3>
              <p className="text-text leading-relaxed">From the first interview to your safe arrival and throughout your employment contract, our support lines stay open.</p>
            </div>
          </div>
        </div>
      </section>

      {/* TEAM SECTION (NEW) */}
      <section className="bg-surface py-32 border-t border-muted/10">
        <div className="wrap">
          <SectionHead
            eyebrow={dict.nav.team || "Team"}
            title="Our Leadership & Staff"
            align="center"
          />
          <div className="mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((member, i) => (
              <TeamCard key={member.name} member={member} index={i} />
            ))}
          </div>
          <div className="mt-16 text-center">
            <Button href={`/${lang}/team`} variant="outline">
              View All Members
            </Button>
          </div>
        </div>
      </section>

      {/* 6. COUNTRIES */}
      <section className="bg-bg py-32 border-t border-muted/10">
        <div className="wrap text-center">
          <SectionHead
            eyebrow="Global Reach"
            title={dict.stats.countries}
            align="center"
          />
          <div className="mt-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-5xl mx-auto">
            {DESTINATION_KEYS.map((dest) => (
              <div key={dest} className="flex items-center justify-center py-5 px-4 rounded-xl bg-surface border border-muted/10 text-white font-bold tracking-wide hover:border-gold/30 transition-colors shadow-soft">
                {(dict.destinations as any)[dest]}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CTA */}
      <CtaBanner />
    </>
  );
}
