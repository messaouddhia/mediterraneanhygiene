import { createServerFn } from "@tanstack/react-start";

import { requestSchema } from "./requests.schema";

const TYPE_LABELS: Record<string, string> = {
  rent: "Location",
  buy: "Achat",
  sell: "Vente",
  manage: "Gestion immobilière",
  "": "Non précisé",
};

export const sendPropertyRequest = createServerFn({ method: "POST" })
  .inputValidator((d) => requestSchema.parse(d))
  .handler(async ({ data }) => {
    const { name, phone, requestType, cityBudget, language, trap } = data;
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("property_requests").insert({
      id,
      name,
      phone,
      request_type: requestType,
      city_budget: cityBudget,
      language,
    });
    if (error) {
      console.error("property request insert failed", error.message);
      return { ok: false as const };
    }
    if (trap) return { ok: true as const }; // a bot or a check: stored, not emailed

    const { notifyOwner } = await import("@lovable.dev/email-js");
    const result = await notifyOwner(
      {
        subject: "Nouvelle demande — Immobilier Salma",
        text: `Nom : ${name}\nTéléphone : ${phone}\nDemande : ${TYPE_LABELS[requestType] ?? requestType}\nVille et budget : ${cityBudget || "—"}\nLangue : ${language}`,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `property-request-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true as const };
  });
