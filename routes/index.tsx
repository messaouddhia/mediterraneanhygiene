import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Phone } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

import villa from "@/assets/villa.jpg.asset.json";
import { PropertyGrid } from "@/components/site/PropertyGrid";
import { RequestForm } from "@/components/site/RequestForm";
import { Reveal, SectionHeading, WordsReveal } from "@/components/site/Reveal";
import { ServiceCards } from "@/components/site/ServiceCards";
import { Button } from "@/components/ui/button";
import { PHONE_DISPLAY, PHONE_HREF, useLang } from "@/lib/i18n";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Immobilier Salma — Location, vente et gestion immobilière" },
      {
        name: "description",
        content: "Votre confiance, notre engagement. Location, vente et gestion immobilière. Appelez-nous au +216 26 607 037.",
      },
      { property: "og:title", content: "Immobilier Salma — Location, vente et gestion immobilière" },
      { property: "og:description", content: "Votre confiance, notre engagement. Location, vente et gestion immobilière." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const EASE = [0.22, 1, 0.36, 1] as const;

function Hero() {
  const { t } = useLang();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-22%"]);

  return (
    <section ref={ref} className="relative grid overflow-hidden bg-ink text-on-ink lg:min-h-[640px] lg:grid-cols-2">
      <motion.div
        aria-hidden
        className="absolute -top-40 start-[-10%] size-[30rem] rounded-full bg-gold/20 blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.75, 0.4] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div style={{ y: textY }} className="relative z-10 flex flex-col justify-center px-5 py-16 sm:px-8 lg:py-24 lg:ps-[max(2rem,calc((100vw-72rem)/2+2rem))]">
        <motion.p
          className="mb-6 flex items-center gap-3 text-xs font-semibold tracking-[0.25em] text-gold uppercase rtl:tracking-normal"
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <span className="h-px w-10 bg-gold" />
          {t.hero.eyebrow}
        </motion.p>
        <h1 className="font-display text-4xl leading-[1.12] font-semibold tracking-tight sm:text-5xl xl:text-[3.4rem]">
          <WordsReveal text={t.hero.title1} delay={0.35} />
          <br />
          <WordsReveal text={t.hero.title2} delay={0.6} className="text-gradient-gold" />
        </h1>
        <motion.p
          className="mt-6 max-w-md text-lg text-on-ink-muted"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          {t.hero.sub}
        </motion.p>
        <motion.div
          className="mt-9 flex flex-wrap items-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <Button asChild variant="gold" size="xl" className="animate-pulse-ring">
            <a href={PHONE_HREF}>
              <Phone />
              {t.hero.call} · <span dir="ltr">{PHONE_DISPLAY}</span>
            </a>
          </Button>
          <Link to="/properties" className="group inline-flex items-center gap-2 text-sm font-medium text-on-ink underline-offset-8 hover:underline">
            {t.hero.browse}
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
          </Link>
        </motion.div>
      </motion.div>

      <motion.div
        className="relative min-h-[320px] overflow-hidden sm:min-h-[420px]"
        initial={{ clipPath: "inset(0 0 0 100%)" }}
        animate={{ clipPath: "inset(0 0 0 0%)" }}
        transition={{ duration: 1.4, delay: 0.2, ease: EASE }}
      >
        <motion.div style={{ y: imgY }} className="absolute inset-0 -bottom-[18%]">
          <img
            src={villa.url}
            alt={t.properties.items[0]?.title ?? "Villa"}
            width={1440}
            height={1152}
            fetchPriority="high"
            className="animate-kenburns size-full object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-linear-to-r from-ink/50 via-transparent to-transparent rtl:bg-linear-to-l" />
        <motion.div
          className="absolute bottom-6 end-6 hidden sm:block"
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 1.5, ease: EASE }}
        >
          <div className="animate-floaty rounded-xl border border-gold/50 bg-ink/70 px-5 py-3 text-sm font-medium text-on-ink shadow-lift backdrop-blur-md">
            <span className="me-2 inline-block size-2 rounded-full bg-gold" />
            {t.hero.badge}
          </div>
        </motion.div>
      </motion.div>

    </section>
  );
}

function Index() {
  const { t } = useLang();
  return (
    <>
      <Hero />
      <section id="properties" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-16 sm:px-8 sm:py-20">
        <SectionHeading title={t.properties.title} sub={t.properties.sub} />
        <PropertyGrid />
        <Reveal delay={0.2} className="mt-10">
          <Button asChild variant="outlineGold" size="xl" className="group">
            <Link to="/properties">
              {t.properties.all}
              <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180" />
            </Link>
          </Button>
        </Reveal>
      </section>
      <section className="bg-secondary/60">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <SectionHeading title={t.services.title} sub={t.services.sub} />
          <ServiceCards />
          <Reveal delay={0.2} className="mt-10">
            <Link to="/services" className="group inline-flex items-center gap-2 text-sm font-semibold text-gold-deep underline-offset-8 hover:underline">
              {t.services.more}
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180" />
            </Link>
          </Reveal>
        </div>
      </section>
      <RequestForm />
    </>
  );
}
