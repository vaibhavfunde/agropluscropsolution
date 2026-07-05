import { createFileRoute, Link } from "@tanstack/react-router";
import SiteShell from "@/components/SiteShell";
import { useI18n } from "@/lib/i18n";
import { products } from "@/data/products";

export const Route = createFileRoute("/products/")({
  head: () => ({
    meta: [
      { title: "Products — Agroplus Crop Solutions" },
      { name: "description", content: "Browse Agroplus plant supplements, fungicides, insecticides and bio-stimulants for every crop." },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  const { t, lang } = useI18n();
  return (
    <SiteShell>
      <section className="bg-secondary/40 py-12">
        <div className="mx-auto max-w-7xl px-4">
          <h1 className="font-display text-4xl font-bold text-primary md:text-5xl">{t("products_title")}</h1>
          <p className="mt-2 text-lg text-muted-foreground">{t("products_sub")}</p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <Link key={p.id} to="/products/$id" params={{ id: p.id }}
              className="group overflow-hidden rounded-2xl border-2 border-border bg-card shadow-md transition hover:-translate-y-1 hover:border-primary hover:shadow-xl">
              <div className="aspect-square overflow-hidden bg-secondary">
                <img src={p.image} alt={p.name[lang]} className="h-full w-full object-contain p-4 transition group-hover:scale-105" loading="lazy" />
              </div>
              <div className="p-5">
                <div className="text-sm font-semibold text-[var(--color-leaf)]">{p.category[lang]}</div>
                <h2 className="mt-1 font-display text-2xl font-bold text-primary">{p.name[lang]}</h2>
                <p className="mt-1 text-base text-muted-foreground">{p.tagline[lang]}</p>
                <div className="mt-4 inline-flex items-center gap-1 font-bold text-primary">{t("view_details")} →</div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
