import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Send } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { FormEvent } from "react";
import { toast } from "sonner";

import { SectionHeading } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useLang } from "@/lib/i18n";
import { sendPropertyRequest } from "@/lib/requests.functions";
import { REQUEST_TYPES, requestSchema } from "@/lib/requests.schema";

const FIELD = "h-12 border-transparent bg-card text-foreground text-base shadow-soft focus-visible:ring-2 focus-visible:ring-gold";

export function RequestForm() {
  const { t, lang, dir } = useLang();
  const send = useServerFn(sendPropertyRequest);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [type, setType] = useState("");
  const [city, setCity] = useState("");
  const [trap, setTrap] = useState("");
  const [done, setDone] = useState(false);

  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (res) => {
      if (res.ok) {
        setDone(true);
        setName("");
        setPhone("");
        setType("");
        setCity("");
      } else {
        toast.error(t.form.error);
      }
    },
    onError: () => toast.error(t.form.error),
  });

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (mutation.isPending) return;
    const parsed = requestSchema.safeParse({ name, phone, requestType: type, cityBudget: city, language: lang, trap });
    if (!parsed.success) {
      toast.error(t.form.invalid);
      return;
    }
    mutation.mutate({ data: { name, phone, requestType: parsed.data.requestType, cityBudget: city, language: lang, trap } });
  }

  return (
    <section className="relative overflow-hidden bg-ink text-on-ink">
      <motion.div
        aria-hidden
        className="absolute -bottom-40 start-[-8%] size-[30rem] rounded-full bg-gold/15 blur-3xl"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <SectionHeading title={t.form.title} sub={t.form.sub} light />
        <AnimatePresence mode="wait">
          {done ? (
            <motion.div
              key="done"
              role="status"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ type: "spring", stiffness: 220, damping: 20 }}
              className="flex flex-col items-start gap-4 rounded-xl border border-gold/40 bg-ink-soft p-8"
            >
              <motion.span
                initial={{ scale: 0, rotate: -40 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.15 }}
              >
                <CheckCircle2 className="size-12 text-gold" />
              </motion.span>
              <p className="font-display text-2xl font-semibold">{t.form.okTitle}</p>
              <p className="text-on-ink-muted">{t.form.okText}</p>
              <Button variant="gold" onClick={() => setDone(false)}>
                {t.form.again}
              </Button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              onSubmit={onSubmit}
              noValidate
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="grid gap-4 sm:grid-cols-2"
            >
              <Input className={FIELD} aria-label={t.form.name} placeholder={t.form.name} value={name} onChange={(e) => setName(e.target.value)} maxLength={100} autoComplete="name" />
              <Input className={FIELD} aria-label={t.form.phone} placeholder={t.form.phone} value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={30} type="tel" dir={dir} autoComplete="tel" />
              <Select value={type} onValueChange={setType} dir={dir}>
                <SelectTrigger className={FIELD} aria-label={t.form.type}>
                  <SelectValue placeholder={t.form.type} />
                </SelectTrigger>
                <SelectContent>
                  {REQUEST_TYPES.map((k) => (
                    <SelectItem key={k} value={k}>
                      {t.form.types[k]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Input className={FIELD} aria-label={t.form.city} placeholder={t.form.city} value={city} onChange={(e) => setCity(e.target.value)} maxLength={200} />
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden
                value={trap}
                onChange={(e) => setTrap(e.target.value)}
                className="absolute -start-[9999px] size-px opacity-0"
              />
              <div className="sm:col-span-2">
                <Button type="submit" variant="gold" size="xl" disabled={mutation.isPending}>
                  <Send className="rtl:-scale-x-100" />
                  {mutation.isPending ? t.form.sending : t.form.send}
                </Button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
