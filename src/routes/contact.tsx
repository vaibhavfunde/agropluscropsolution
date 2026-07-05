import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Phone, MapPin, Clock, MessageCircle } from "lucide-react";
import SiteShell, { waLink, PHONE, PHONE_DISPLAY } from "@/components/SiteShell";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — Agroplus Crop Solutions" },
      { name: "description", content: "Contact Agroplus Crop Solutions LLP, Pune. Call or WhatsApp us to order or learn more." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { t, lang } = useI18n();
  const [form, setForm] = useState({ name: "", phone: "", message: "" });

  const buildMsg = () => {
    const lines = lang === "mr"
      ? [`नमस्कार Agroplus,`, `नाव: ${form.name}`, `फोन: ${form.phone}`, `संदेश: ${form.message}`]
      : [`Hello Agroplus,`, `Name: ${form.name}`, `Phone: ${form.phone}`, `Message: ${form.message}`];
    return lines.join("\n");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(waLink(buildMsg()), "_blank", "noopener,noreferrer");
  };

  return (
    <SiteShell>
      <section className="bg-secondary/40 py-12">
        <div className="mx-auto max-w-7xl px-4">
          <h1 className="font-display text-4xl font-bold text-primary md:text-5xl">{t("contact_title")}</h1>
          <p className="mt-2 text-lg text-muted-foreground">{t("footer_tag")}</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-2">
        <div className="space-y-4">
          {[
            { icon: MapPin, t: t("address_t"), v: t("address_v") },
            { icon: Phone, t: t("phone_t"), v: `+91 ${PHONE_DISPLAY}`, href: `tel:+91${PHONE}` },
            { icon: Clock, t: t("hours_t"), v: t("hours_v") },
          ].map((c) => (
            <div key={c.t} className="flex gap-4 rounded-2xl border-2 border-primary/10 bg-card p-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <c.icon className="h-6 w-6" />
              </div>
              <div>
                <div className="text-sm font-semibold text-muted-foreground">{c.t}</div>
                {c.href ? <a href={c.href} className="text-xl font-bold text-primary hover:underline">{c.v}</a> : <div className="text-xl font-bold text-primary">{c.v}</div>}
              </div>
            </div>
          ))}
          <a href={waLink(lang === "mr" ? "नमस्कार Agroplus!" : "Hello Agroplus!")} target="_blank" rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-full bg-[var(--color-whatsapp)] px-6 py-4 text-lg font-bold text-white shadow-lg">
            <MessageCircle className="h-6 w-6" /> {t("cta_whatsapp")}
          </a>
        </div>

        <form onSubmit={handleSubmit} className="rounded-2xl border-2 border-primary/10 bg-card p-6 shadow-sm">
          <h2 className="font-display text-2xl font-bold text-primary">
            {lang === "mr" ? "आम्हाला संदेश पाठवा" : "Send us a message"}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {lang === "mr" ? "हा फॉर्म WhatsApp वर पाठवला जाईल" : "This form sends your message via WhatsApp"}
          </p>
          <div className="mt-5 space-y-4">
            <div>
              <label className="text-base font-semibold">{lang === "mr" ? "नाव" : "Name"}</label>
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="mt-1 w-full rounded-lg border-2 border-input bg-background px-4 py-3 text-lg focus:border-primary focus:outline-none" />
            </div>
            <div>
              <label className="text-base font-semibold">{lang === "mr" ? "फोन नंबर" : "Phone"}</label>
              <input required type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="mt-1 w-full rounded-lg border-2 border-input bg-background px-4 py-3 text-lg focus:border-primary focus:outline-none" />
            </div>
            <div>
              <label className="text-base font-semibold">{lang === "mr" ? "संदेश" : "Message"}</label>
              <textarea required rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="mt-1 w-full rounded-lg border-2 border-input bg-background px-4 py-3 text-lg focus:border-primary focus:outline-none" />
            </div>
            <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--color-whatsapp)] px-6 py-4 text-lg font-bold text-white shadow-lg hover:scale-[1.02] transition">
              <MessageCircle className="h-5 w-5" /> {lang === "mr" ? "WhatsApp वर पाठवा" : "Send via WhatsApp"}
            </button>
          </div>
        </form>
      </section>
    </SiteShell>
  );
}
