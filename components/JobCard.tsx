import { JOB_ICONS } from "./icons";
import type { JobSector } from "@/lib/data";

export default function JobCard({ sector }: { sector: JobSector }) {
  const Icon = JOB_ICONS[sector.icon];
  return (
    <div className="group rounded-2xl border border-line bg-cream p-7 shadow-card transition-transform duration-200 hover:-translate-y-1">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal/10 text-teal transition-colors group-hover:bg-coral/10 group-hover:text-coral">
        <Icon size={22} strokeWidth={1.8} />
      </div>
      <h3 className="mt-5 text-lg font-semibold">{sector.title}</h3>
      <p className="mt-2 text-[14.5px] leading-relaxed text-ink/65">{sector.description}</p>
    </div>
  );
}
