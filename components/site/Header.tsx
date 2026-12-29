import { Link } from "@tanstack/react-router";
import { Menu, Phone } from "lucide-react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";

import logo from "@/assets/logo.png.asset.json";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { LANGS, PHONE_DISPLAY, PHONE_HREF, useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const LINKS = [
  { to: "/", key: "home" },
  { to: "/properties", key: "properties" },
  { to: "/services", key: "services" },
  { to: "/about", key: "about" },
  { to: "/contact", key: "contact" },
] as const;

function LangSwitch({ className }: { className?: string }) {
  const { lang, setLang } = useLang();
  return (
    <div className={cn("flex items-center gap-1", className)} role="group" aria-label="Language">
      {LANGS.map((l) => (
        <button
          key={l.code}
          type="button"
          onClick={() => setLang(l.code)}
          aria-pressed={lang === l.code}
          className={cn(
            "relative cursor-pointer rounded-md px-2 py-1 text-sm font-medium transition-colors",
            lang === l.code ? "text-gold-deep" : "text-foreground/70 hover:text-foreground",
          )}
        >
          {lang === l.code ? (
            <motion.span
              layoutId="lang-pill"
              className="absolute inset-0 rounded-md bg-accent"
              transition={{ type: "spring", stiffness: 400, damping: 32 }}
            />
          ) : null}
          <span className="relative">{l.label}</span>
        </button>
      ))}
    </div>
  );
}

export function Header() {
  const { t } = useLang();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));

  return (
    <motion.header
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "sticky top-0 z-50 bg-header transition-shadow duration-500",
        scrolled ? "shadow-soft" : "shadow-none",
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link to="/" aria-label="Immobilier Salma" className="shrink-0">
          <img
            src={logo.url}
            alt="Immobilier Salma"
            width={903}
            height={815}
            fetchPriority="high"
            className={cn(
              "w-auto transition-all duration-500 hover:scale-105",
              scrolled ? "h-14 py-1" : "h-20 py-1.5 sm:h-24",
            )}
          />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: true }}
              className="group relative px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-foreground data-[status=active]:text-gold-deep"
            >
              {t.nav[l.key]}
              <span className="absolute inset-x-3 -bottom-0.5 h-0.5 origin-left scale-x-0 bg-gradient-gold transition-transform duration-300 group-hover:scale-x-100 group-data-[status=active]:scale-x-100 rtl:origin-right" />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LangSwitch className="hidden sm:flex" />
          <Button asChild variant="gold" size="sm" className="hidden xl:inline-flex">
            <a href={PHONE_HREF}>
              <Phone />
              <span dir="ltr">{PHONE_DISPLAY}</span>
            </a>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon-lg" className="lg:hidden" aria-label={t.nav.menu}>
                <Menu className="size-6!" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-header" aria-describedby={undefined}>
              <SheetTitle className="px-6 pt-6 font-display text-xl">Immobilier Salma</SheetTitle>
              <nav className="flex flex-col px-4">
                {LINKS.map((l, i) => (
                  <motion.div
                    key={l.to}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 * i + 0.1 }}
                  >
                    <Link
                      to={l.to}
                      activeOptions={{ exact: true }}
                      onClick={() => setOpen(false)}
                      className="block rounded-md px-3 py-3 text-lg font-medium data-[status=active]:text-gold-deep"
                    >
                      {t.nav[l.key]}
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div className="mt-4 flex flex-col gap-4 px-6">
                <LangSwitch />
                <Button asChild variant="gold" size="xl">
                  <a href={PHONE_HREF}>
                    <Phone />
                    <span dir="ltr">{PHONE_DISPLAY}</span>
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      <div className="gold-rule w-full" />
    </motion.header>
  );
}
