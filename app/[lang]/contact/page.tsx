import { Mail, MapPin, Phone, Clock } from "lucide-react";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { SITE } from "@/lib/data";
import { getDictionary } from "@/lib/getDictionary";

export default async function ContactPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang as "en" | "am" | "ar");

  return (
    <>
      <PageHero
        eyebrow={dict.nav.contact || "Get Started"}
        title={dict.contact.title || "Ready for Your Next Opportunity?"}
        description="Our team is available to assist you. Contact us or submit the application form to begin your journey."
      />

      <section className="bg-bg py-24">
        <div className="wrap">
          {/* Top Cards */}
          <div className="grid gap-6 md:grid-cols-4 mb-24">
            <div className="p-8 rounded-2xl bg-surface border border-muted/10 flex flex-col items-center text-center">
              <Phone size={32} className="text-gold mb-4" />
              <h3 className="font-bold text-white mb-2">{dict.contact.phone || "Phone"}</h3>
              <div className="text-muted text-sm space-y-1">
                {SITE.hotlines.map((h) => <div key={h}>{h}</div>)}
              </div>
            </div>
            <div className="p-8 rounded-2xl bg-surface border border-muted/10 flex flex-col items-center text-center">
              <Mail size={32} className="text-gold mb-4" />
              <h3 className="font-bold text-white mb-2">{dict.contact.email || "Email"}</h3>
              <div className="text-muted text-sm">{SITE.email}</div>
            </div>
            <div className="p-8 rounded-2xl bg-surface border border-muted/10 flex flex-col items-center text-center">
              <MapPin size={32} className="text-gold mb-4" />
              <h3 className="font-bold text-white mb-2">{dict.contact.address || "Address"}</h3>
              <div className="text-muted text-sm">{SITE.address}<br/>{SITE.city}</div>
            </div>
            <div className="p-8 rounded-2xl bg-surface border border-muted/10 flex flex-col items-center text-center">
              <Clock size={32} className="text-gold mb-4" />
              <h3 className="font-bold text-white mb-2">{dict.contact.hours || "Office Hours"}</h3>
              <div className="text-muted text-sm">Mon - Sat<br/>8:00 AM - 5:00 PM</div>
            </div>
          </div>

          {/* Middle Form */}
          <div className="max-w-3xl mx-auto rounded-3xl border border-muted/10 bg-surface p-10 md:p-14 shadow-soft">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-white mb-4">{dict.contact.submit || "Submit Application"}</h2>
              <p className="text-muted">Fill out the form below and our counseling staff will call you back within 24 hours.</p>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Bottom Map */}
      <section className="bg-surface h-[500px] border-t border-muted/10">
        <iframe 
          src="https://maps.google.com/maps?q=9.0318403,38.7733612&hl=en&z=17&output=embed" 
          width="100%" 
          height="100%" 
          style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(80%) contrast(90%) grayscale(50%)" }} 
          allowFullScreen 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </>
  );
}
