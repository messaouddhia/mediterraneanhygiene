import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

import bedroom from "@/assets/bedroom.jpg.asset.json";
import living from "@/assets/living.jpg.asset.json";
import villa from "@/assets/villa.jpg.asset.json";
import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/i18n";

const IMAGES = [villa.url, bedroom.url, living.url];

export function PropertyGrid() {
  const { t } = useLang();
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {t.properties.items.map((p, i) => (
        <motion.article
          key={p.title}
          initial={{ opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: i * 0.14, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -8 }}
          className="group flex flex-col overflow-hidden rounded-xl border bg-card shadow-soft transition-shadow duration-500 hover:shadow-lift"
        >
          <div className="relative aspect-5/4 overflow-hidden">
            <img
              src={IMAGES[i] ?? villa.url}
              alt={p.title}
              loading="lazy"
              width={1440}
              height={1152}
              className="size-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-linear-to-t from-ink/55 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <span className="absolute start-3 top-3 rounded-full bg-gradient-gold px-3 py-1 text-xs font-semibold text-ink shadow-gold">
              {p.tag}
            </span>
          </div>
          <div className="flex flex-1 flex-col p-5">
            <h3 className="font-display text-xl font-semibold">{p.title}</h3>
            <p className="mt-1.5 text-sm text-muted-foreground">{p.desc}</p>
            <p className="mt-2 text-sm font-semibold text-gold-deep">{t.properties.price}</p>
            <Button asChild variant="outlineGold" className="mt-5 w-full">
              <Link to="/contact">
                {t.properties.view}
                <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
              </Link>
            </Button>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
