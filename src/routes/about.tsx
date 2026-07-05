import { createFileRoute } from "@tanstack/react-router";
import { Award, Users, Sprout, Heart } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Agroplus Crop Solutions LLP" },
      { name: "description", content: "Agroplus Crop Solutions LLP, Pune — providing ISO-certified crop care products to Indian farmers." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { t, lang } = useI18n();
  const stats = [
    { icon: Users, n: "10,000+", l: lang === "mr" ? "समाधानी शेतकरी" : "Happy Farmers" },
    { icon: Sprout, n: "15+", l: lang === "mr" ? "उत्पादने" : "Products" },
    { icon: Award, n: "ISO", l: lang === "mr" ? "प्रमाणित" : "Certified" },
    { icon: Heart, n: "100%", l: lang === "mr" ? "विश्वास" : "Trust" },
  ];
  return (
    <SiteShell>
      <section className="bg-gradient-to-br from-primary to-[var(--color-leaf)] py-16 text-primary-foreground">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h1 className="font-display text-4xl font-black md:text-5xl">{t("about_title")}</h1>
          <p className="mt-4 text-lg opacity-95">{t("footer_tag")}</p>
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-4 py-12">
        <p className="text-lg leading-relaxed">{t("about_p1")}</p>
        <p className="mt-4 text-lg leading-relaxed">{t("about_p2")}</p>
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.l} className="rounded-2xl border-2 border-primary/10 bg-card p-6 text-center shadow-sm">
              <s.icon className="mx-auto h-10 w-10 text-[var(--color-leaf)]" />
              <div className="mt-3 font-display text-3xl font-black text-primary">{s.n}</div>
              <div className="mt-1 text-base text-muted-foreground">{s.l}</div>
            </div>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
