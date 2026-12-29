import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";

import { PageHero } from "@/components/site/PageHero";
import { RequestForm } from "@/components/site/RequestForm";
import { SectionHeading } from "@/components/site/Reveal";
import { ServiceCards } from "@/components/site/ServiceCards";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Immobilier Salma" },
      { name: "description", content: "Location, vente et gestion immobilière : un seul interlocuteur pour votre projet immobilier." },
      { property: "og:title", content: "Services — Immobilier Salma" },
      { property: "og:description", content: "Location, vente et gestion immobilière avec Immobilier Salma." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  const { t } = useLang();
  return (
    <>
      <PageHero title={t.services.title} sub={t.services.sub} />
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <ServiceCards detailed />
      </section>
      <section className="bg-secondary/60">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <SectionHeading title={t.services.stepsTitle} />
          <ol className="relative grid gap-10 md:grid-cols-3">
            <motion.span
              aria-hidden
              className="gold-rule absolute inset-x-0 top-7 hidden origin-left md:block rtl:origin-right"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            />
            {t.services.steps.map((s, i) => (
              <motion.li
                key={s.title}
                className="relative"
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.25 + i * 0.25 }}
              >
                <motion.span
                  className="relative flex size-14 items-center justify-center rounded-full bg-ink font-display text-xl font-semibold text-gold shadow-gold"
                  whileHover={{ scale: 1.12, rotate: 6 }}
                >
                  {i + 1}
                </motion.span>
                <h3 className="mt-5 font-display text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>
      <RequestForm />
    </>
  );
}
