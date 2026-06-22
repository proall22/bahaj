import { ReactNode } from "react";

type PageHeroProps = {
  eyebrow: ReactNode;
  title: ReactNode;
  description?: ReactNode;
};

export default function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section 
      className="border-b border-muted/10 bg-surface py-16 text-white relative overflow-hidden"
      style={{
        background: "radial-gradient(circle at top right, rgba(244,185,66,.12), transparent 50%), #0B1220"
      }}
    >
      <div className="wrap text-center relative z-10">
        <span className="eyebrow justify-center text-gold">
          {eyebrow}
        </span>
        <h1 className="relative mt-4 block text-[32px] font-extrabold leading-tight md:text-[40px] text-white">
          {title}
          <span className="absolute -bottom-3 left-1/2 h-[3px] w-16 -translate-x-1/2 bg-gold rounded-full" />
        </h1>
        {description && (
          <p className="mx-auto mt-8 block max-w-2xl text-[18px] leading-relaxed text-muted">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
