import type { TeamMember } from "@/lib/data";

const PALETTES = [
  "from-teal to-ink",
  "from-coral to-[#9c3a22]",
  "from-gold to-[#a87420]",
  "from-ink to-teal",
];

export default function TeamCard({ member, index }: { member: TeamMember; index: number }) {
  const palette = PALETTES[index % PALETTES.length];
  return (
    <div className="text-center">
      <div
        className={`mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br ${palette} font-display text-2xl font-semibold text-cream shadow-soft`}
      >
        {member.initials}
      </div>
      <h3 className="mt-5 text-base font-semibold">{member.name}</h3>
      <p className="mt-1 text-sm font-medium text-coral">{member.role}</p>
      <p className="mx-auto mt-3 max-w-[240px] text-[14px] leading-relaxed text-ink/60">
        {member.bio}
      </p>
    </div>
  );
}
