import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Ear, HeartHandshake, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";

import living from "@/assets/living.jpg.asset.json";
import villa from "@/assets/villa.jpg.asset.json";
import { PageHero } from "@/components/site/PageHero";
import { Reveal, SectionHeading } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "À propos — Immobilier Salma" },
      { name: "description", content: "Immobilier Salma, une agence à votre écoute pour la location, la vente et la gestion immobilière." },
      { property: "og:title", content: "À propos — Immobilier Salma" },
      { property: "og:description", content: "Une agence à taille humaine : votre confiance, notre engagement." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const ICONS = [ShieldCheck, HeartHandshake, Ear];

function AboutPage() {
  const { t } = useLang();
  return (
    <>
      <PageHero title={t.about.title} sub={t.about.sub} />
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2">
        <div>
          <SectionHeading title={t.about.storyTitle} />
          <Reveal delay={0.1}>
            <p className="text-lg leading-relaxed">{t.about.story1}</p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-4 leading-relaxed text-muted-foreground">{t.about.story2}</p>
          </Reveal>
          <Reveal delay={0.3} className="mt-8">
            <Button asChild variant="gold" size="xl" className="group">
              <Link to="/contact">
                {t.about.cta}
                <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180" />
              </Link>
            </Button>
          </Reveal>
        </div>
        <div className="relative mx-auto w-full max-w-md pb-10 pe-10">
          <motion.div
            className="overflow-hidden rounded-xl shadow-lift"
            initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <img src={villa.url} alt="" loading="lazy" width={1440} height={1152} className="aspect-5/4 w-full object-cover" />
          </motion.div>
          <motion.div
            className="absolute end-0 bottom-0 w-1/2 overflow-hidden rounded-xl border-4 border-background shadow-lift"
            initial={{ opacity: 0, x: 40, y: 40 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <img src={living.url} alt="" loading="lazy" width={1440} height={1152} className="animate-floaty aspect-5/4 w-full object-cover" />
          </motion.div>
          <motion.span
            aria-hidden
            className="absolute -start-4 -top-4 -z-10 size-28 rounded-xl border-2 border-gold"
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
          />
        </div>
      </section>
      <section className="bg-ink text-on-ink">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <SectionHeading title={t.about.valuesTitle} light />
          <div className="grid gap-6 md:grid-cols-3">
            {t.about.values.map((v, i) => {
              const Icon = ICONS[i] ?? ShieldCheck;
              return (
                <motion.div
                  key={v.title}
                  className="rounded-xl border border-gold/30 bg-ink-soft p-6 transition-colors duration-500 hover:border-gold"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.15 }}
                  whileHover={{ y: -6 }}
                >
                  <Icon className="size-8 text-gold" />
                  <h3 className="mt-4 font-display text-xl font-semibold">{v.title}</h3>
                  <p className="mt-2 text-sm text-on-ink-muted">{v.text}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
