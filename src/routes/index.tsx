import { createFileRoute, Link } from "@tanstack/react-router";
import { Sprout, TrendingUp, ShieldCheck, MessageCircle, ArrowRight } from "lucide-react";
import SiteShell, { waLink, PHONE_DISPLAY, PHONE } from "@/components/SiteShell";
import { useI18n } from "@/lib/i18n";
import { products } from "@/data/products";
import heroImg from "@/assets/farm-hero.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Agroplus Crop Solutions LLP — Innovative Crop Solutions" },
      { name: "description", content: "Premium plant supplements, growth boosters, fungicides and insecticides. Trusted by 10,000+ farmers in Maharashtra. Order on WhatsApp." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const { t, lang } = useI18n();
  const waMsg = lang === "mr" ? "नमस्कार Agroplus! मला उत्पादनांची माहिती हवी आहे." : "Hello Agroplus! I want product information.";

  const features = [
    { icon: ShieldCheck, t: "feat1_t" as const, d: "feat1_d" as const },
    { icon: TrendingUp, t: "feat2_t" as const, d: "feat2_d" as const },
    { icon: Sprout, t: "feat3_t" as const, d: "feat3_d" as const },
    { icon: MessageCircle, t: "feat4_t" as const, d: "feat4_d" as const },
  ];

  return (
    <SiteShell>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <img src={heroImg} alt="" className="absolute inset-0 h-full w-full object-cover" width={1920} height={1024} />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/40" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 md:py-32">
          <div className="max-w-2xl text-primary-foreground">
            <span className="inline-block rounded-full bg-[var(--color-gold)] px-4 py-1 text-sm font-bold text-[var(--color-gold-foreground)]">
              ISO 9001:2015 Certified
            </span>
            <h1 className="mt-4 font-display text-4xl font-black leading-tight md:text-6xl">
              {t("hero_title")}
            </h1>
            <p className="mt-5 text-lg opacity-95 md:text-2xl">{t("hero_sub")}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/products" className="inline-flex items-center gap-2 rounded-full bg-[var(--color-gold)] px-7 py-4 text-lg font-bold text-[var(--color-gold-foreground)] shadow-lg hover:scale-105 transition">
                {t("cta_products")} <ArrowRight className="h-5 w-5" />
              </Link>
              <a href={waLink(waMsg)} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--color-whatsapp)] px-7 py-4 text-lg font-bold text-white shadow-lg hover:scale-105 transition">
                <MessageCircle className="h-5 w-5" /> {t("cta_whatsapp")}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-center font-display text-3xl font-bold text-primary md:text-4xl">{t("feat_title")}</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.t} className="rounded-2xl border-2 border-primary/10 bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <f.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-primary">{t(f.t)}</h3>
              <p className="mt-2 text-base text-muted-foreground">{t(f.d)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Products preview */}
      <section className="bg-secondary/40 py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl font-bold text-primary md:text-4xl">{t("products_title")}</h2>
              <p className="mt-2 text-lg text-muted-foreground">{t("products_sub")}</p>
            </div>
            <Link to="/products" className="text-lg font-bold text-primary underline">{t("cta_products")} →</Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.slice(0, 3).map((p) => (
              <Link key={p.id} to="/products/$id" params={{ id: p.id }} className="group overflow-hidden rounded-2xl border-2 border-transparent bg-card shadow-md transition hover:-translate-y-1 hover:border-primary hover:shadow-xl">
                <div className="aspect-square overflow-hidden bg-secondary">
                  <img src={p.image} alt={p.name[lang]} className="h-full w-full object-contain p-4 transition group-hover:scale-105" loading="lazy" />
                </div>
                <div className="p-5">
                  <div className="text-sm font-semibold text-[var(--color-leaf)]">{p.category[lang]}</div>
                  <h3 className="mt-1 font-display text-2xl font-bold text-primary">{p.name[lang]}</h3>
                  <p className="mt-1 text-base text-muted-foreground">{p.tagline[lang]}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA strip */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="rounded-3xl bg-gradient-to-br from-primary to-[var(--color-leaf)] p-8 text-primary-foreground shadow-xl md:p-12">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl font-bold md:text-3xl">{lang === "mr" ? "आजच आपल्या शेतीसाठी निवड करा!" : "Choose Agroplus for your farm today!"}</h3>
              <p className="mt-2 opacity-95">{lang === "mr" ? "ऑर्डर आणि माहितीसाठी संपर्क करा" : "Contact us for orders & information"}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={`tel:+91${PHONE}`} className="rounded-full bg-white px-6 py-3 font-bold text-primary shadow hover:scale-105 transition">📞 {PHONE_DISPLAY}</a>
              <a href={waLink(waMsg)} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[var(--color-whatsapp)] px-6 py-3 font-bold text-white shadow hover:scale-105 transition">{t("cta_whatsapp")}</a>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
