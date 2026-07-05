import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Calendar, Droplets, Layers, Sprout, Check, Bug, TrendingUp, CloudSun } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import { useI18n } from "@/lib/i18n";
import { categories, cropsByCategory, type Category } from "@/data/crops";
import { getProduct } from "@/data/products";

const CATS: Category[] = ["cereals", "pulses", "oilseeds", "cash", "fruits", "spices"];

export const Route = createFileRoute("/crops")({
  validateSearch: (s: Record<string, unknown>) => ({
    category: (CATS.includes(s.category as Category) ? (s.category as Category) : undefined),
    crop: typeof s.crop === "string" ? s.crop : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Crops Guide — Cereals, Pulses, Oilseeds, Fruits & Spices | Agroplus" },
      { name: "description", content: "Complete crop guide for cereals, pulses, oilseeds, cash crops, fruits and spices — turmeric, ginger, cotton, sugarcane, grapes and more — with Agroplus product recommendations." },
      { property: "og:title", content: "Crops Guide — Agroplus" },
      { property: "og:description", content: "Category-wise crop information with cultivation tips, pest control and recommended fertilizers and pesticides." },
    ],
  }),
  component: CropsPage,
});

function CropsPage() {
  const { t, lang } = useI18n();
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/crops" });
  const [active, setActive] = useState<Category | null>(search.category ?? null);
  const activeCropId = search.crop;
  const activeCrop = active ? cropsByCategory[active].find((c) => c.id === activeCropId) : undefined;
  const activeCatObj = active ? categories.find((c) => c.id === active) : undefined;

  function selectCategory(c: Category) {
    setActive(c);
    navigate({ search: { category: c, crop: undefined } });
  }
  function selectCrop(cropId: string) {
    if (!active) return;
    navigate({ search: { category: active, crop: cropId } });
  }

  return (
    <SiteShell>
      <section className="bg-secondary/40 py-12">
        <div className="mx-auto max-w-7xl px-4">
          <h1 className="font-display text-4xl font-bold text-primary md:text-5xl">{t("crops_title")}</h1>
          <p className="mt-2 text-lg text-muted-foreground">{t("crops_sub")}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => {
            const isActive = active === c.id;
            return (
              <button
                key={c.id}
                onClick={() => selectCategory(c.id)}
                className={`rounded-3xl border-2 p-6 text-left transition hover:-translate-y-1 hover:shadow-xl ${
                  isActive ? "border-primary bg-primary text-primary-foreground shadow-lg" : "border-primary/15 bg-card hover:border-primary"
                }`}
              >
                <div className="text-5xl">{c.emoji}</div>
                <h2 className={`mt-3 font-display text-2xl font-bold ${isActive ? "" : "text-primary"}`}>{c.name[lang]}</h2>
                <p className={`mt-2 text-base ${isActive ? "opacity-95" : "text-muted-foreground"}`}>{c.desc[lang]}</p>
                <div className={`mt-4 inline-flex items-center gap-1 font-bold ${isActive ? "" : "text-primary"}`}>
                  {t("view_crops")} <ArrowRight className="h-4 w-4" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {active && activeCatObj && (
        <section className="bg-secondary/30 py-10">
          <div className="mx-auto max-w-7xl px-4">
            <h2 className="font-display text-3xl font-bold text-primary">
              {activeCatObj.emoji} {activeCatObj.name[lang]}
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {cropsByCategory[active].map((c) => (
                <button
                  key={c.id}
                  onClick={() => selectCrop(c.id)}
                  className={`rounded-2xl border-2 bg-card p-5 text-left transition hover:-translate-y-1 hover:border-primary hover:shadow-lg ${
                    activeCropId === c.id ? "border-primary shadow-lg" : "border-border"
                  }`}
                >
                  <div className="text-4xl">{c.emoji}</div>
                  <h3 className="mt-2 font-display text-xl font-bold text-primary">{c.name[lang]}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{c.season[lang]}</p>
                  <div className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-primary">
                    {t("view_details")} →
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {activeCrop && activeCatObj && (
        <section className="mx-auto max-w-7xl px-4 py-12">
          <div className="rounded-3xl border-2 border-primary/15 bg-card p-6 shadow-md md:p-10">
            <div className="flex flex-wrap items-center gap-4">
              <div className="text-6xl">{activeCrop.emoji}</div>
              <div>
                <h2 className="font-display text-3xl font-black text-primary md:text-4xl">{activeCrop.name[lang]}</h2>
                <p className="text-base text-muted-foreground">{activeCatObj.name[lang]}</p>
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <InfoTile icon={CloudSun} label={t("season")} value={activeCrop.season[lang]} />
              <InfoTile icon={Calendar} label={t("sowing")} value={activeCrop.sowing[lang]} />
              <InfoTile icon={Sprout} label={t("harvest")} value={activeCrop.harvest[lang]} />
              <InfoTile icon={Droplets} label={t("water_need")} value={activeCrop.water[lang]} />
              <InfoTile icon={Layers} label={t("soil")} value={activeCrop.soil[lang]} />
              <InfoTile icon={TrendingUp} label={t("yield_label")} value={activeCrop.yield[lang]} />
            </div>

            <div className="mt-6 rounded-2xl border-2 border-destructive/30 bg-destructive/5 p-5">
              <div className="flex items-center gap-2 text-destructive">
                <Bug className="h-5 w-5" />
                <span className="text-sm font-bold uppercase tracking-wide">{t("pests_label")}</span>
              </div>
              <p className="mt-2 text-base font-semibold">{activeCrop.pests[lang]}</p>
            </div>

            <div className="mt-6 rounded-2xl border-2 border-primary/10 bg-secondary/40 p-5">
              <h3 className="font-display text-xl font-bold text-primary">{t("crop_tips")}</h3>
              <ul className="mt-3 space-y-2">
                {activeCrop.tips[lang].map((tip: string) => (
                  <li key={tip} className="flex items-start gap-3 text-base">
                    <Check className="mt-1 h-5 w-5 shrink-0 text-[var(--color-leaf)]" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h3 className="font-display text-xl font-bold text-primary">{t("recommended_products")}</h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {activeCrop.recommendedProducts.map((pid: string) => {
                  const p = getProduct(pid);
                  if (!p) return null;
                  return (
                    <Link
                      key={pid}
                      to="/products/$id"
                      params={{ id: pid }}
                      className="group overflow-hidden rounded-2xl border-2 border-border bg-card transition hover:-translate-y-1 hover:border-primary hover:shadow-lg"
                    >
                      <div className="aspect-square overflow-hidden bg-secondary">
                        <img src={p.image} alt={p.name[lang]} className="h-full w-full object-contain p-3 transition group-hover:scale-105" loading="lazy" />
                      </div>
                      <div className="p-3">
                        <div className="text-xs font-semibold text-[var(--color-leaf)]">{p.category[lang]}</div>
                        <h4 className="mt-1 font-display text-lg font-bold text-primary">{p.name[lang]}</h4>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}
    </SiteShell>
  );
}

function InfoTile({ icon: Icon, label, value }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string }) {
  return (
    <div className="rounded-2xl border-2 border-primary/10 bg-secondary/30 p-4">
      <div className="flex items-center gap-2 text-primary">
        <Icon className="h-5 w-5" />
        <span className="text-sm font-bold uppercase tracking-wide">{label}</span>
      </div>
      <p className="mt-2 text-base font-semibold">{value}</p>
    </div>
  );
}
