import { REQUIREMENT_ICONS } from "./icons";
import type { Requirement } from "@/lib/data";

export default function RequirementCard({ requirement }: { requirement: Requirement }) {
  const Icon = REQUIREMENT_ICONS[requirement.icon];
  return (
    <div className="rounded-2xl border-t-[3px] border-coral bg-cream p-7 shadow-card">
      <div className="flex items-center gap-3">
        <Icon size={20} strokeWidth={1.8} className="text-ink" />
        <h3 className="text-base font-semibold">{requirement.title}</h3>
      </div>
      <p className="mt-3 text-[14.5px] leading-relaxed text-ink/65">{requirement.description}</p>
    </div>
  );
}
