import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Menu, X, Phone, MapPin } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import logoAsset from "@/assets/logo.jpeg";

export const PHONE = "8080400158";
export const PHONE_DISPLAY = "80804 00158";
export const WA_NUMBER = "918080400158";

export function waLink(message: string) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

function LangToggle() {
  const { lang, setLang, t } = useI18n();
  return (
    <button
      onClick={() => setLang(lang === "en" ? "mr" : "en")}
      className="rounded-full border-2 border-primary/30 bg-card px-4 py-2 text-base font-bold text-primary transition hover:bg-primary hover:text-primary-foreground"
      aria-label="Switch language"
    >
      🌐 {t("lang_label")}
    </button>
  );
}

function Header() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const links: Array<{ to: string; key: "nav_home" | "nav_products" | "nav_crops" | "nav_about" | "nav_contact" }> = [
    { to: "/", key: "nav_home" },
    { to: "/products", key: "nav_products" },
    { to: "/crops", key: "nav_crops" },
    { to: "/about", key: "nav_about" },
    { to: "/contact", key: "nav_contact" },
  ];
  return (
    <header className="sticky top-0 z-40 border-b-2 border-primary/15 bg-card/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <img src={logoAsset} alt="Agroplus logo" className="h-14 w-14 rounded-full object-contain" width={56} height={56} />
          <div className="leading-tight">
            <div className="font-display text-xl font-bold text-primary md:text-2xl">Agroplus</div>
            <div className="text-xs text-muted-foreground md:text-sm">Crop Solutions LLP</div>
          </div>
        </Link>
        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="rounded-md px-4 py-2 text-lg font-semibold text-foreground transition hover:bg-secondary hover:text-primary"
              activeOptions={{ exact: l.to === "/" }}
              activeProps={{ className: "rounded-md px-4 py-2 text-lg font-semibold bg-primary text-primary-foreground" }}
            >
              {t(l.key)}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <LangToggle />
          <a href={`tel:+91${PHONE}`} className="flex items-center gap-2 rounded-full bg-primary px-4 py-2 font-bold text-primary-foreground shadow hover:bg-primary/90">
            <Phone className="h-4 w-4" /> {PHONE_DISPLAY}
          </a>
        </div>
        <button className="rounded-md p-2 lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>
      </div>
      {open && (
        <div className="border-t bg-card lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3">
            {links.map((l) => (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)}
                className="rounded-md px-4 py-3 text-lg font-semibold hover:bg-secondary"
                activeOptions={{ exact: l.to === "/" }}
                activeProps={{ className: "rounded-md px-4 py-3 text-lg font-semibold bg-primary text-primary-foreground" }}>
                {t(l.key)}
              </Link>
            ))}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <LangToggle />
              <a href={`tel:+91${PHONE}`} className="flex items-center gap-2 rounded-full bg-primary px-4 py-3 font-bold text-primary-foreground">
                <Phone className="h-4 w-4" /> {PHONE_DISPLAY}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

function Footer() {
  const { t } = useI18n();
  return (
    <footer className="mt-20 border-t-4 border-primary bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <img src={logoAsset} alt="Agroplus" className="h-14 w-14 rounded-full bg-white object-contain p-1" width={56} height={56} />
            <div>
              <div className="font-display text-2xl font-bold">Agroplus</div>
              <div className="text-sm opacity-90">{t("footer_tag")}</div>
            </div>
          </div>
        </div>
        <div>
          <h4 className="mb-3 text-lg font-bold">{t("nav_contact")}</h4>
          <p className="flex items-start gap-2"><MapPin className="mt-1 h-5 w-5 shrink-0" />{t("address_v")}</p>
          <p className="mt-2 flex items-center gap-2"><Phone className="h-5 w-5" /><a href={`tel:+91${PHONE}`} className="hover:underline">+91 {PHONE_DISPLAY}</a></p>
        </div>
        <div>
          <h4 className="mb-3 text-lg font-bold">{t("nav_products")}</h4>
          <ul className="space-y-1 text-sm opacity-90">
            <li>Grow Plus • Black Gold • Agri Sefron</li>
            <li>A-Rich Humic • Aliator</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15 py-4 text-center text-sm opacity-80">
        © {new Date().getFullYear()} Agroplus Crop Solutions LLP. {t("rights")}
      </div>
    </footer>
  );
}

function WhatsAppFab() {
  const { t, lang } = useI18n();
  const msg = lang === "mr"
    ? "नमस्कार Agroplus! मला तुमच्या उत्पादनांविषयी अधिक माहिती हवी आहे."
    : "Hello Agroplus! I'd like more information about your products.";
  return (
    <a
      href={waLink(msg)}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-[var(--color-whatsapp)] px-5 py-4 font-bold text-white shadow-2xl ring-4 ring-white/60 transition hover:scale-105"
      aria-label={t("cta_whatsapp")}
    >
      <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden>
        <path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.62-6.003C.122 5.281 5.403 0 11.892 0a11.82 11.82 0 018.413 3.488 11.82 11.82 0 013.48 8.413c-.003 6.49-5.284 11.77-11.773 11.77a11.86 11.86 0 01-5.661-1.44L.057 24zm6.598-3.807a9.86 9.86 0 005.034 1.377h.004c5.392 0 9.785-4.39 9.788-9.785a9.726 9.726 0 00-2.866-6.926 9.722 9.722 0 00-6.92-2.872c-5.396 0-9.788 4.39-9.79 9.785a9.766 9.766 0 001.498 5.196l-.999 3.648 3.251-.853zm5.945-5.158c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.03-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.297-.496.099-.198.05-.371-.025-.52-.074-.149-.669-1.611-.916-2.206-.242-.58-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.371-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.71.306 1.263.489 1.695.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z"/>
      </svg>
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}

export default function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}
