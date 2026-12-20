import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { CalendarDays, Check, ShieldCheck, ArrowRight } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { site, pageHead, CANADA_WHATSAPP } from "@/config/site";
import {
  reservationSchema,
  initialDestination,
  reservationLink,
  type ReservationData,
} from "@/config/reservation";
import { PageIntro } from "@/components/catalog";
import { WhatsAppIcon } from "@/components/site-layout";
export const Route = createFileRoute("/reservation")({
  validateSearch: (search: Record<string, unknown>): { service?: string } =>
    typeof search["service"] === "string" ? { service: search["service"] } : {},
  head: () =>
    pageHead(
      "Prendre rendez-vous",
      "Réservez votre coiffure afro ou maquillage chez Lina Hair à Dakar. Préparez votre demande et envoyez-la directement sur WhatsApp.",
      "/reservation",
    ),
  component: ReservationPage,
});
function ReservationPage() {
  const search = Route.useSearch();
  const options = [...site.services.map((s) => s.name), "Achat de produits", "Autre"];
  const [sent, setSent] = useState(false);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const defaultDestination = initialDestination(CANADA_WHATSAPP);
  const {
    register,
    control,
    watch,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm<ReservationData>({
    resolver: zodResolver(reservationSchema),
    defaultValues: {
      ...(defaultDestination ? { destination: defaultDestination } : {}),
      name: "",
      dial: "+221",
      phone: "",
      service: options.includes(search.service ?? "") ? (search.service ?? "") : "",
      slot: "",
      message: "",
      consent: false,
    },
  });
  const destination = watch("destination");
  const submit = (data: ReservationData) => {
    window.open(reservationLink(data), "_blank", "noopener,noreferrer");
    setSent(true);
  };
  return (
    <>
      <PageIntro
        eyebrow="VOTRE MOMENT BEAUTÉ"
        title="Prenons rendez-vous"
        text="Quelques détails suffisent. Votre demande sera envoyée directement dans WhatsApp."
      />
      <section className="container reservation-section">
        <form className="reservation-form" onSubmit={handleSubmit(submit)} noValidate>
          <div className="step-heading">
            <span>01</span>
            <div>
              <h2>Sur quel numéro WhatsApp veux-tu écrire ?</h2>
              <p>Choisis le salon auquel envoyer ta demande.</p>
            </div>
          </div>
          <div className="destinations" role="group" aria-label="Destination WhatsApp">
            <button
              type="button"
              className={`destination-card ${destination === "senegal" ? "chosen" : ""}`}
              aria-pressed={destination === "senegal"}
              onClick={() => setValue("destination", "senegal", { shouldValidate: true })}
            >
              <span className="destination-flag">🇸🇳</span>
              <span>
                <strong>Sénégal, Dakar</strong>
                <span>{site.phone}</span>
                <small>{site.shortAddress}</small>
              </span>
              <span className="radio-mark">{destination === "senegal" && <Check size={15} />}</span>
            </button>
            <button
              type="button"
              disabled={!CANADA_WHATSAPP}
              aria-pressed={destination === "canada"}
              className={`destination-card ${destination === "canada" ? "chosen" : ""}`}
              onClick={() => setValue("destination", "canada", { shouldValidate: true })}
            >
              <span className="destination-flag">🇨🇦</span>
              <span>
                <strong>Canada, Ottawa-Gatineau</strong>
                <span>{CANADA_WHATSAPP ? `+${CANADA_WHATSAPP}` : "Bientôt disponible"}</span>
                <small>{site.canadaAddress || "Une nouvelle adresse beauté, bientôt."}</small>
              </span>
              <span className="radio-mark">{destination === "canada" && <Check size={15} />}</span>
            </button>
          </div>
          {errors.destination && (
            <p className="field-error" role="alert">
              {errors.destination.message}
            </p>
          )}
          <div className="step-heading form-step">
            <span>02</span>
            <div>
              <h2>Parle-nous de tes envies</h2>
              <p>Les champs marqués d’un * sont obligatoires.</p>
            </div>
          </div>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="full-name">Nom complet *</label>
              <input
                id="full-name"
                autoComplete="name"
                placeholder="Votre nom et prénom"
                {...register("name")}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "name-error" : undefined}
              />
              {errors.name && (
                <p id="name-error" className="field-error">
                  {errors.name.message}
                </p>
              )}
            </div>
            <div className="field">
              <label htmlFor="phone">Numéro de téléphone *</label>
              <div className="phone-row">
                <Controller
                  name="dial"
                  control={control}
                  render={({ field }) => (
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger aria-label="Indicatif pays">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {[
                          { code: "+221", name: "🇸🇳 +221 Sénégal" },
                          { code: "+1", name: "🇨🇦 +1 Canada / États-Unis" },
                          { code: "+33", name: "🇫🇷 +33 France" },
                          { code: "+225", name: "🇨🇮 +225 Côte d’Ivoire" },
                          { code: "+223", name: "🇲🇱 +223 Mali" },
                          { code: "+224", name: "🇬🇳 +224 Guinée" },
                          { code: "+212", name: "🇲🇦 +212 Maroc" },
                          { code: "+32", name: "🇧🇪 +32 Belgique" },
                          { code: "+41", name: "🇨🇭 +41 Suisse" },
                        ].map((c) => (
                          <SelectItem value={c.code} key={c.code}>
                            {c.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
                <input
                  id="phone"
                  type="tel"
                  autoComplete="tel-national"
                  placeholder="78 123 45 67"
                  {...register("phone")}
                  aria-invalid={!!errors.phone}
                  aria-describedby={errors.phone ? "phone-error" : undefined}
                />
              </div>
              {errors.phone && (
                <p id="phone-error" className="field-error">
                  {errors.phone.message}
                </p>
              )}
            </div>
            <div className="field full-field">
              <label id="service-label" htmlFor="service-control">
                Service souhaité *
              </label>
              <Controller
                name="service"
                control={control}
                render={({ field }) => (
                  <Select value={field.value ?? ""} onValueChange={field.onChange}>
                    <SelectTrigger
                      id="service-control"
                      aria-labelledby="service-label"
                      aria-invalid={!!errors.service}
                    >
                      <SelectValue placeholder="Choisir une prestation" />
                    </SelectTrigger>
                    <SelectContent>
                      {options.map((s) => (
                        <SelectItem value={s} key={s}>
                          {s}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.service && <p className="field-error">{errors.service.message}</p>}
            </div>
            <div className="field">
              <label id="date-label" htmlFor="date-control">
                Date souhaitée *
              </label>
              <Controller
                name="date"
                control={control}
                render={({ field }) => (
                  <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
                    <PopoverTrigger asChild>
                      <button
                        type="button"
                        className="date-trigger"
                        id="date-control"
                        aria-labelledby="date-label"
                      >
                        <CalendarDays size={18} />
                        {field.value
                          ? format(field.value, "d MMMM yyyy", { locale: fr })
                          : "Choisir une date"}
                      </button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        locale={fr}
                        selected={field.value}
                        onSelect={(value) => {
                          field.onChange(value);
                          if (value) setCalendarOpen(false);
                        }}
                        className="pointer-events-auto"
                      />
                    </PopoverContent>
                  </Popover>
                )}
              />
              {errors.date && <p className="field-error">{errors.date.message}</p>}
            </div>
            <div className="field">
              <label id="slot-label" htmlFor="slot-control">
                Créneau souhaité *
              </label>
              <Controller
                name="slot"
                control={control}
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger id="slot-control" aria-labelledby="slot-label">
                      <SelectValue placeholder="Choisir un créneau" />
                    </SelectTrigger>
                    <SelectContent>
                      {["Matin", "Après-midi", "Soir"].map((s) => (
                        <SelectItem key={s} value={s}>
                          {s}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.slot && <p className="field-error">{errors.slot.message}</p>}
            </div>
            <div className="field full-field">
              <label htmlFor="message">
                Message <span>(facultatif)</span>
              </label>
              <textarea
                id="message"
                rows={4}
                placeholder="Précise tes envies, le style souhaité ou pose-nous une question…"
                {...register("message")}
              />
            </div>
          </div>
          <label className="consent">
            <input type="checkbox" {...register("consent")} />
            <span>
              J’accepte que mes informations soient utilisées uniquement pour traiter ma demande.
            </span>
          </label>
          {errors.consent && (
            <p className="field-error" role="alert">
              {errors.consent.message}
            </p>
          )}
          <button type="submit" className="pink-button send-button">
            <WhatsAppIcon />
            {destination
              ? `Envoyer sur WhatsApp ${destination === "senegal" ? "Sénégal" : "Canada"}`
              : "Choisir une destination WhatsApp"}
            <ArrowRight size={18} />
          </button>
          <p className="privacy-note">
            <ShieldCheck size={16} /> Aucun paiement en ligne. Aucune information enregistrée sur ce
            site.
          </p>
          {sent && (
            <div className="confirmation" role="status">
              <Check />
              Merci ! Terminez l’envoi en appuyant sur Envoyer dans WhatsApp.
            </div>
          )}
        </form>
        <aside className="reservation-aside">
          <span className="gold-text">✧</span>
          <h3>
            Votre beauté commence
            <br />
            par une conversation.
          </h3>
          <p>
            Nous confirmons ensemble la disponibilité, le style et le tarif avant votre rendez-vous.
          </p>
          <div className="gold-rule" />
          <p>
            <WhatsAppIcon /> Une réponse directement sur WhatsApp
          </p>
          <p>
            <ShieldCheck size={21} /> Vos informations restent dans votre message
          </p>
          <span className="aside-signature">Lina Hair</span>
        </aside>
      </section>
    </>
  );
}
