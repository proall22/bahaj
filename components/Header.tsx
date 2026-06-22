"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { Menu, X, Globe } from "lucide-react";
import Logo from "./Logo";
import Button from "./Button";
import { NAV_LINKS } from "@/lib/data";

export default function Header({ lang, navDict }: { lang?: string, navDict: any }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  
  const currentLang = pathname.split('/')[1] || 'en';

  const switchLanguage = (newLang: string) => {
    const segments = pathname.split('/');
    if (segments.length > 1) {
      segments[1] = newLang;
    } else {
      segments.push(newLang);
    }
    router.push(segments.join('/') || '/');
  };

  const getLabel = (href: string) => {
    const key = href === '/' ? 'home' : href.replace('/', '');
    return navDict[key] || "Link";
  };

  return (
    <header className="sticky top-0 z-50 border-b border-muted/10 bg-surface/90 backdrop-blur">
      <div className="wrap flex h-[76px] items-center justify-between">
        <Link href={`/${currentLang}`} onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => {
            const localizedHref = `/${currentLang}${link.href === '/' ? '' : link.href}`;
            const active = pathname === localizedHref;
            return (
              <Link
                key={link.href}
                href={localizedHref}
                className={`text-sm font-medium transition-colors ${
                  active ? "text-gold" : "text-muted hover:text-white"
                }`}
              >
                {getLabel(link.href)}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <div className="relative group">
            <button className="flex items-center gap-2 text-sm font-bold text-white hover:text-gold transition-colors">
              <Globe size={16} />
              {currentLang.toUpperCase()}
            </button>
            <div className="absolute right-0 top-full mt-2 w-32 rounded-xl border border-muted/20 bg-surface shadow-soft opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
              <div className="p-2 flex flex-col gap-1">
                <button onClick={() => switchLanguage('en')} className={`text-left px-3 py-2 text-sm rounded-lg hover:bg-muted/10 transition-colors ${currentLang === 'en' ? 'text-gold font-bold' : 'text-white'}`}>English</button>
                <button onClick={() => switchLanguage('am')} className={`text-left px-3 py-2 text-sm rounded-lg hover:bg-muted/10 transition-colors ${currentLang === 'am' ? 'text-gold font-bold' : 'text-white'}`}>አማርኛ</button>
                <button onClick={() => switchLanguage('ar')} className={`text-left px-3 py-2 text-sm rounded-lg hover:bg-muted/10 transition-colors ${currentLang === 'ar' ? 'text-gold font-bold' : 'text-white'}`}>العربية</button>
              </div>
            </div>
          </div>
          <Button href={`/${currentLang}/contact`} variant="primary">
            {navDict.contact || "Apply Now"}
          </Button>
        </div>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-muted/15 text-white lg:hidden"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-muted/10 bg-surface lg:hidden pb-6">
          <nav className="wrap flex flex-col gap-1 py-4">
            {NAV_LINKS.map((link) => {
              const localizedHref = `/${currentLang}${link.href === '/' ? '' : link.href}`;
              return (
                <Link
                  key={link.href}
                  href={localizedHref}
                  onClick={() => setOpen(false)}
                  className={`rounded-lg px-3 py-3 text-[15px] font-medium ${
                    pathname === localizedHref ? "bg-muted/10 text-gold" : "text-muted"
                  }`}
                >
                  {getLabel(link.href)}
                </Link>
              );
            })}
          </nav>
          <div className="wrap border-t border-muted/10 pt-4 px-6 flex flex-col gap-4">
            <div className="grid grid-cols-3 gap-2">
              <button onClick={() => { switchLanguage('en'); setOpen(false); }} className={`py-2 text-sm rounded-lg border border-muted/10 transition-colors ${currentLang === 'en' ? 'bg-gold/10 text-gold' : 'text-white bg-bg'}`}>EN</button>
              <button onClick={() => { switchLanguage('am'); setOpen(false); }} className={`py-2 text-sm rounded-lg border border-muted/10 transition-colors ${currentLang === 'am' ? 'bg-gold/10 text-gold' : 'text-white bg-bg'}`}>AM</button>
              <button onClick={() => { switchLanguage('ar'); setOpen(false); }} className={`py-2 text-sm rounded-lg border border-muted/10 transition-colors ${currentLang === 'ar' ? 'bg-gold/10 text-gold' : 'text-white bg-bg'}`}>AR</button>
            </div>
            <Button href={`/${currentLang}/contact`} variant="primary" className="w-full justify-center">
              {navDict.contact || "Apply Now"}
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
