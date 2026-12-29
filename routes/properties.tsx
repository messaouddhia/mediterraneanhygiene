import { createFileRoute } from "@tanstack/react-router";

import { PageHero } from "@/components/site/PageHero";
import { PropertyGrid } from "@/components/site/PropertyGrid";
import { RequestForm } from "@/components/site/RequestForm";
import { Reveal } from "@/components/site/Reveal";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/properties")({
  head: () => ({
    meta: [
      { title: "Nos biens — Immobilier Salma" },
      { name: "description", content: "Villas, logements meublés et appartements à louer ou à vendre avec Immobilier Salma." },
      { property: "og:title", content: "Nos biens — Immobilier Salma" },
      { property: "og:description", content: "Villas, logements meublés et appartements à louer ou à vendre." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PropertiesPage,
});

function PropertiesPage() {
  const { t } = useLang();
  return (
    <>
      <PageHero title={t.properties.title} sub={t.properties.sub} />
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <PropertyGrid />
        <Reveal className="mt-14 rounded-xl border border-gold/40 bg-accent/50 p-8">
          <h2 className="font-display text-2xl font-semibold">{t.properties.notFoundTitle}</h2>
          <p className="mt-2 text-muted-foreground">{t.properties.notFoundText}</p>
        </Reveal>
      </section>
      <RequestForm />
    </>
  );
}
