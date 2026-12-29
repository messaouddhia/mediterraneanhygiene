import { Link } from "@tanstack/react-router";

import { Reveal } from "@/components/site/Reveal";
import { PHONE_DISPLAY, PHONE_HREF, useLang } from "@/lib/i18n";

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="bg-header">
      <div className="gold-rule w-full" />
      <Reveal y={16}>
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-xl font-semibold">Immobilier Salma</p>
            <p className="mt-1 text-sm text-muted-foreground">{t.footer.tagline}</p>
          </div>
          <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-foreground/80">
            <Link to="/" className="hover:text-gold-deep">{t.nav.home}</Link>
            <Link to="/properties" className="hover:text-gold-deep">{t.nav.properties}</Link>
            <Link to="/services" className="hover:text-gold-deep">{t.nav.services}</Link>
            <Link to="/about" className="hover:text-gold-deep">{t.nav.about}</Link>
            <Link to="/contact" className="hover:text-gold-deep">{t.nav.contact}</Link>
          </nav>
          <a
            href={PHONE_HREF}
            dir="ltr"
            className="font-display text-2xl font-semibold tracking-tight transition-colors hover:text-gold-deep"
          >
            {PHONE_DISPLAY}
          </a>
        </div>
      </Reveal>
      <p className="border-t px-5 py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Immobilier Salma. {t.footer.rights}
      </p>
    </footer>
  );
}
