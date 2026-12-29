import { Building2, Check, Handshake, KeyRound } from "lucide-react";
import { motion } from "motion/react";

import { useLang } from "@/lib/i18n";

const ICONS = [KeyRound, Handshake, Building2];

export function ServiceCards({ detailed = false }: { detailed?: boolean }) {
  const { t } = useLang();
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {t.services.items.map((s, i) => {
        const Icon = ICONS[i] ?? KeyRound;
        return (
          <motion.article
            key={s.title}
            initial={{ opacity: 0, y: 40, rotateX: -12 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay: i * 0.14, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -6 }}
            className="group relative overflow-hidden rounded-xl border bg-card p-6 shadow-soft transition-shadow duration-500 hover:shadow-lift"
          >
            <span className="absolute inset-x-0 top-0 h-[3px] bg-gradient-gold" />
            <span className="absolute inset-x-0 top-0 h-full origin-top scale-y-0 bg-accent/60 transition-transform duration-500 group-hover:scale-y-100" />
            <div className="relative">
              <span className="mb-5 inline-flex size-12 items-center justify-center rounded-full bg-ink text-gold transition-transform duration-500 group-hover:rotate-[10deg] group-hover:scale-110">
                <Icon className="size-5" />
              </span>
              <h3 className="font-display text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{detailed ? s.long : s.short}</p>
              {detailed ? (
                <ul className="mt-5 space-y-2.5">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-sm">
                      <Check className="mt-0.5 size-4 shrink-0 text-gold-deep" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}
