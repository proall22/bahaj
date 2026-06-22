import { STATS } from "@/lib/data";

export default function StatBand() {
  return (
    <div className="bg-ink">
      <div className="wrap grid grid-cols-3 divide-x divide-cream/15 py-10">
        {STATS.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="font-display text-[28px] font-semibold text-gold md:text-[36px]">
              {stat.value}
            </p>
            <p className="mt-1 text-[12px] uppercase tracking-[0.14em] text-cream/65 md:text-[13px]">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
