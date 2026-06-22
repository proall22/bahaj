import Link from "next/link";
import { Mail, MapPin, Phone, Send, MessageCircle } from "lucide-react";
import Logo from "./Logo";
import { NAV_LINKS, SITE } from "@/lib/data";
import { getDictionary } from "@/lib/getDictionary";

export default async function Footer({ lang }: { lang: "en" | "am" | "ar" }) {
  const currentLang = lang || 'en';
  const dict = await getDictionary(currentLang);

  const localizedPath = (path: string) => {
    return `/${currentLang}${path === '/' ? '' : path}`;
  };

  return (
    <footer className="bg-surface text-text border-t border-muted/10">
      <div className="wrap grid gap-12 py-16 md:grid-cols-4">
        <div>
          <Logo dark />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            {SITE.fullName} connects skilled Ethiopian workers with legal, contracted
            employment across the Gulf every step verified, every traveler supported.
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href={SITE.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-muted/20 text-muted hover:border-gold hover:text-gold"
              aria-label="Message us on Telegram"
            >
              <Send size={16} />
            </a>
            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-muted/20 text-muted hover:border-gold hover:text-gold"
              aria-label="Message us on WhatsApp"
            >
              <MessageCircle size={16} />
            </a>
          </div>
        </div>

        <div>
          <p className="eyebrow text-gold">Company</p>
          <ul className="mt-4 space-y-3">
            <li><Link href={localizedPath('/about')} className="text-sm text-muted hover:text-white">{dict.nav.about || 'About Us'}</Link></li>
            <li><Link href={localizedPath('/requirements')} className="text-sm text-muted hover:text-white">{dict.nav.requirements || 'Requirements'}</Link></li>
            <li><Link href={localizedPath('/team')} className="text-sm text-muted hover:text-white">{dict.nav.team || 'Our Team'}</Link></li>
            <li><Link href={localizedPath('/faq')} className="text-sm text-muted hover:text-white">{dict.nav.faq || 'FAQ'}</Link></li>
            <li><Link href={localizedPath('/licenses')} className="text-sm text-muted hover:text-white">{dict.nav.licenses || 'Licenses'}</Link></li>
          </ul>
        </div>

        <div>
          <p className="eyebrow text-gold">Recruitment</p>
          <ul className="mt-4 space-y-3">
            <li><Link href={localizedPath('/jobs')} className="text-sm text-muted hover:text-white">{dict.nav.jobs || 'Browse Jobs'}</Link></li>
            <li><Link href={localizedPath('/categories')} className="text-sm text-muted hover:text-white">{dict.nav.categories || 'Job Categories'}</Link></li>
            <li><Link href={localizedPath('/success-stories')} className="text-sm text-muted hover:text-white">{dict.nav.successStories || 'Success Stories'}</Link></li>
          </ul>
        </div>

        <div>
          <p className="eyebrow text-gold">{dict.nav.contact || 'Contact'}</p>
          <ul className="mt-4 space-y-4 text-sm text-muted">
            <li className="flex gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-gold" />
              <span>
                {SITE.address}
                <br />
                {SITE.city}
              </span>
            </li>
            <li className="flex gap-3">
              <Phone size={18} className="mt-0.5 shrink-0 text-gold" />
              <span>{SITE.hotlines.join(" · ")}</span>
            </li>
            <li className="flex gap-3">
              <Mail size={18} className="mt-0.5 shrink-0 text-gold" />
              <span>{SITE.email}</span>
            </li>
            <li className="flex gap-3 mt-4 pt-4 border-t border-muted/10">
              <span className="font-semibold text-white">License: {SITE.license}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-muted/10 py-6">
        <p className="wrap text-center text-xs text-muted">
          © {new Date().getFullYear()} {SITE.fullName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
