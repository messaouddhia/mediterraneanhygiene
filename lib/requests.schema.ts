import { z } from "zod";

export const REQUEST_TYPES = ["rent", "buy", "sell", "manage"] as const;

// A request needs a name and a reachable phone number; the rest is optional detail.
export const requestSchema = z.object({
  name: z.string().trim().min(2).max(100),
  phone: z
    .string()
    .trim()
    .max(30)
    .regex(/^\+?[0-9][0-9 ().-]{5,}$/),
  requestType: z.enum(REQUEST_TYPES).or(z.literal("")).default(""),
  cityBudget: z.string().trim().max(200).default(""),
  language: z.enum(["fr", "en", "ar"]).default("fr"),
  trap: z.string().max(200).default(""),
});

export type RequestInput = z.input<typeof requestSchema>;
