import { z } from "zod";
import { SENEGAL_WHATSAPP, CANADA_WHATSAPP, whatsappUrl } from "./site";
export const reservationSchema = z
  .object({
    destination: z.enum(["senegal", "canada"], { error: "Choisissez un numéro WhatsApp." }),
    name: z.string().trim().min(2, "Indiquez votre nom complet."),
    dial: z.string().regex(/^\+\d{1,4}$/, "Choisissez un indicatif."),
    phone: z
      .string()
      .trim()
      .regex(/^[\d\s().-]{6,20}$/, "Indiquez un numéro de téléphone valide.")
      .refine(
        (value) => value.replace(/\D/g, "").length >= 6,
        "Indiquez un numéro de téléphone valide.",
      ),
    service: z.string().min(1, "Choisissez un service."),
    date: z.date({ error: "Choisissez une date souhaitée." }),
    slot: z.string().min(1, "Choisissez un créneau."),
    message: z.string(),
    consent: z
      .boolean()
      .refine((value) => value, "Votre consentement est nécessaire pour traiter votre demande."),
  })
  .superRefine((data, ctx) => {
    if (data.destination === "canada" && !CANADA_WHATSAPP)
      ctx.addIssue({
        code: "custom",
        path: ["destination"],
        message: "Le numéro Canada est bientôt disponible.",
      });
  });
export type ReservationData = z.infer<typeof reservationSchema>;
export function initialDestination(canadaNumber: string): "senegal" | undefined {
  return canadaNumber ? undefined : "senegal";
}
export function reservationMessage(data: ReservationData) {
  return `Bonjour Lina Hair ${data.destination === "senegal" ? "Dakar" : "Ottawa-Gatineau"} 👋\nJe suis ${data.name}, mon numéro est ${data.dial} ${data.phone}.\nJe souhaite : ${data.service}.\nDate souhaitée : ${data.date.toLocaleDateString("fr-FR")} (${data.slot}).\nMessage : ${data.message.trim() || "Non renseigné"}`;
}
export function reservationLink(data: ReservationData) {
  const number = data.destination === "senegal" ? SENEGAL_WHATSAPP : CANADA_WHATSAPP;
  if (!number) throw new Error("Ce numéro WhatsApp est indisponible.");
  return whatsappUrl(reservationMessage(data), number);
}
