import PageHero from "@/components/PageHero";
import TeamCard from "@/components/TeamCard";
import CtaBanner from "@/components/CtaBanner";
import { TEAM } from "@/lib/data";
import { getDictionary } from "@/lib/getDictionary";

export default async function TeamPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang as "en" | "am" | "ar");

  return (
    <>
      <PageHero
        eyebrow={dict.nav?.team || "Our People"}
        title="Our leadership & staff"
        description="A small, hands-on team that manages every application personally from intake through deployment."
      />

      <section className="bg-bg py-24 border-t border-muted/10">
        <div className="wrap grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((member, i) => (
            <TeamCard key={member.name} member={member} index={i} />
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
