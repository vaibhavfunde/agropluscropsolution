import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Check, MessageCircle, Phone } from "lucide-react";
import SiteShell, { waLink, PHONE, PHONE_DISPLAY } from "@/components/SiteShell";
import { useI18n } from "@/lib/i18n";
import { getProduct, products } from "@/data/products";

export const Route = createFileRoute("/products/$id")({
  loader: ({ params }) => {
    const product = getProduct(params.id);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.product.name.en} — Agroplus` },
          { name: "description", content: loaderData.product.tagline.en },
          { property: "og:title", content: `${loaderData.product.name.en} — Agroplus` },
          { property: "og:description", content: loaderData.product.tagline.en },
          { property: "og:image", content: loaderData.product.image },
        ]
      : [],
  }),
  notFoundComponent: () => (
    <SiteShell>
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-3xl font-bold">Product not found</h1>
        <Link to="/products" className="mt-4 inline-block text-primary underline">Back to Products</Link>
      </div>
    </SiteShell>
  ),
  component: ProductDetail,
});

function ProductDetail() {
  const { product } = Route.useLoaderData();
  const { t, lang } = useI18n();
  const msg = lang === "mr"
    ? `नमस्कार Agroplus! मला "${product.name.mr}" विषयी अधिक माहिती आणि ऑर्डर हवी आहे.`
    : `Hello Agroplus! I'd like more information and to order "${product.name.en}".`;

  return (
    <SiteShell>
      <div className="mx-auto max-w-7xl px-4 py-8">
        <Link to="/products" className="inline-flex items-center gap-2 text-base font-semibold text-primary hover:underline">
          <ArrowLeft className="h-4 w-4" /> {t("back")}
        </Link>
      </div>
      <section className="mx-auto grid max-w-7xl gap-10 px-4 pb-12 md:grid-cols-2">
        <div className="overflow-hidden rounded-3xl border-2 border-border bg-secondary/40 p-6">
          <img src={product.image} alt={product.name[lang]} className="mx-auto h-auto max-h-[520px] w-full object-contain" width={800} height={800} />
        </div>
        <div>
          <span className="inline-block rounded-full bg-[var(--color-gold)] px-3 py-1 text-sm font-bold text-[var(--color-gold-foreground)]">
            {product.category[lang]}
          </span>
          <h1 className="mt-3 font-display text-4xl font-black text-primary md:text-5xl">{product.name[lang]}</h1>
          <p className="mt-3 text-xl text-muted-foreground">{product.tagline[lang]}</p>

          <div className="mt-6 rounded-2xl border-2 border-primary/10 bg-card p-5">
            <h3 className="font-display text-xl font-bold text-primary">{t("composition")}</h3>
            <p className="mt-2 text-base">{product.composition[lang]}</p>
          </div>

          <div className="mt-4 rounded-2xl border-2 border-primary/10 bg-card p-5">
            <h3 className="font-display text-xl font-bold text-primary">{t("benefits")}</h3>
            <ul className="mt-3 space-y-2">
              {product.benefits[lang].map((b: string) => (
                <li key={b} className="flex items-start gap-3 text-base">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-[var(--color-leaf)]" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-4 rounded-2xl border-2 border-primary/10 bg-card p-5">
            <h3 className="font-display text-xl font-bold text-primary">{t("usage")}</h3>
            <p className="mt-2 text-base">{product.usage[lang]}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.sizes.map((s: string) => (
                <span key={s} className="rounded-full bg-secondary px-3 py-1 text-sm font-semibold">{s}</span>
              ))}
            </div>
          </div>

          {product.targetCrops && (
            <div className="mt-4 rounded-2xl border-2 border-primary/10 bg-card p-5">
              <h3 className="font-display text-xl font-bold text-primary">🌾 {t("target_crops")}</h3>
              <p className="mt-2 text-base">{product.targetCrops[lang]}</p>
            </div>
          )}

          {product.precautions && (
            <div className="mt-4 rounded-2xl border-2 border-[var(--color-gold)]/40 bg-[var(--color-gold)]/10 p-5">
              <h3 className="font-display text-xl font-bold text-primary">⚠️ {t("precautions")}</h3>
              <ul className="mt-3 space-y-2">
                {product.precautions[lang].map((p: string) => (
                  <li key={p} className="flex items-start gap-3 text-base">
                    <Check className="mt-1 h-5 w-5 shrink-0 text-[var(--color-leaf)]" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-6 flex flex-wrap gap-3">
            <a href={waLink(msg)} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--color-whatsapp)] px-6 py-4 text-lg font-bold text-white shadow-lg hover:scale-105 transition">
              <MessageCircle className="h-5 w-5" /> {t("order_wa")}
            </a>
            <a href={`tel:+91${PHONE}`} className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-4 text-lg font-bold text-primary-foreground shadow-lg hover:scale-105 transition">
              <Phone className="h-5 w-5" /> {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </section>

      {/* related */}
      <section className="mx-auto max-w-7xl px-4 pb-16">
        <h2 className="font-display text-2xl font-bold text-primary">{t("products_title")}</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.filter((p) => p.id !== product.id).slice(0, 4).map((p) => (
            <Link key={p.id} to="/products/$id" params={{ id: p.id }}
              className="group overflow-hidden rounded-2xl border-2 border-border bg-card transition hover:-translate-y-1 hover:border-primary hover:shadow-lg">
              <div className="aspect-square overflow-hidden bg-secondary">
                <img src={p.image} alt={p.name[lang]} className="h-full w-full object-contain p-3 transition group-hover:scale-105" loading="lazy" />
              </div>
              <div className="p-3">
                <h3 className="font-display text-lg font-bold text-primary">{p.name[lang]}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
