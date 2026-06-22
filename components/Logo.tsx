import Image from "next/image";

export default function Logo({ dark = false }: { dark?: boolean }) {
  const ring = dark ? "#F7F1E3" : "#0E2B2B";

  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        className="relative flex h-[34px] w-[34px] shrink-0 overflow-hidden rounded-full"
        style={{ border: `1.4px solid ${ring}` }}
      >
        <Image
          src="/logo.jpg"
          alt="BAHJA Manpower Company logo"
          fill
          sizes="34px"
          className="object-cover"
        />
      </span>
      <span
        className={`font-display text-[22px] font-semibold tracking-tight ${
          dark ? "text-cream" : "text-ink"
        }`}
      >
        BAHAJYT
      </span>
    </span>
  );
}

