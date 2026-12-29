import { createFileRoute } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { motion } from "motion/react";

import { PageHero } from "@/components/site/PageHero";
import { RequestForm } from "@/components/site/RequestForm";
import { Button } from "@/components/ui/button";
import { PHONE_DISPLAY, PHONE_HREF, useLang } from "@/lib/i18n";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Immobilier Salma" },
      { name: "description", content: "Contactez Immobilier Salma au +216 26 607 037 ou envoyez votre demande de location, d'achat ou de gestion." },
      { property: "og:title", content: "Contact — Immobilier Salma" },
      { property: "og:description", content: "Appelez-nous au +216 26 607 037 ou envoyez votre demande." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { t } = useLang();
  return (
    <>
      <PageHero title={t.contact.title} sub={t.contact.sub} />
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <motion.div
          className="flex flex-col items-start gap-6 rounded-xl border bg-card p-8 shadow-soft sm:flex-row sm:items-center sm:justify-between"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="flex items-center gap-5">
            <span className="animate-pulse-ring flex size-14 shrink-0 items-center justify-center rounded-full bg-ink text-gold">
              <Phone className="size-6" />
            </span>
            <div>
              <p className="text-sm text-muted-foreground">{t.contact.phoneLabel}</p>
              <a href={PHONE_HREF} dir="ltr" className="font-display text-3xl font-semibold tracking-tight hover:text-gold-deep">
                {PHONE_DISPLAY}
              </a>
            </div>
          </div>
          <Button asChild variant="gold" size="xl">
            <a href={PHONE_HREF}>
              <Phone />
              {t.contact.callNow}
            </a>
          </Button>
        </motion.div>
      </section>
      <RequestForm />
    </>
  );
}
