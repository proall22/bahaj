import { Send, MessageCircle } from "lucide-react";
import Button from "./Button";
import { SITE } from "@/lib/data";

export default function CtaBanner() {
  return (
    <section className="bg-bg py-20">
      <div className="wrap">
        <div className="relative overflow-hidden rounded-[28px] bg-surface border border-muted/10 px-8 py-16 text-center md:px-16 shadow-soft">
          <p className="eyebrow justify-center text-gold relative z-10">
            Begin Today
          </p>
          <h2 className="mx-auto mt-4 max-w-xl text-[30px] text-white font-bold md:text-[40px] relative z-10">
            Your journey to the Gulf starts with one form.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-[15px] text-muted relative z-10">
            Submit your details and our team will call you back within 24 hours no agency
            fees, no surprises.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button href="/contact" variant="primary">
              Apply Now
            </Button>
            <Button href={SITE.telegram} variant="dark" icon={<Send size={16} />}>
              Telegram
            </Button>
            <Button
              href={SITE.whatsapp}
              variant="teal"
              icon={<MessageCircle size={16} />}
            >
              WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
