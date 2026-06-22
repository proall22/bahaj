import { ReactNode } from "react";

type SectionHeadProps = {
  eyebrow: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
};

export default function SectionHead({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadProps) {
  const isCenter = align === "center";
  return (
    <div className={`max-w-2xl ${isCenter ? "mx-auto text-center" : ""}`}>
      <span className="eyebrow">
        {eyebrow}
      </span>
      <h2 className="mt-4 text-[34px] font-bold leading-[1.15] md:text-[44px] text-white">{title}</h2>
      {description && (
        <p className={`mt-4 text-[16px] leading-relaxed text-muted ${isCenter ? "mx-auto" : ""}`}>
          {description}
        </p>
      )}
    </div>
  );
}
