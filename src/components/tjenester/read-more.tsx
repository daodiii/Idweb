import Link from "next/link";
import { Marker } from "@/components/home/marker";
import { getBlogPost } from "@/lib/content/blog";
import { SecHead } from "@/components/tjenester/service-parts";

type Side = "nettside" | "seo" | "annonsering" | "timebestilling" | "nettbutikk" | "ai-chatbot" | "vedlikehold" | "kundeportal";

/** Related services (descriptive anchor text) and articles per service page, so every page links into the rest of the site. */
const LINKS: Record<Side, { services: { href: string; label: string }[]; posts: string[] }> = {
  nettside: {
    services: [
      { href: "/tjenester/seo", label: "SEO og synlighet på Google" },
      { href: "/tjenester/vedlikehold", label: "Drift og vedlikehold av nettsiden" },
      { href: "/webbyra-oslo", label: "Webbyrå i Oslo" },
    ],
    posts: ["hva-koster-en-nettside", "wordpress-vs-skreddersydd", "tegn-paa-ny-nettside"],
  },
  seo: {
    services: [
      { href: "/tjenester/nettside", label: "Skreddersydd nettside for bedrift" },
      { href: "/tjenester/annonsering", label: "Annonsering på Google og Facebook" },
      { href: "/webbyra-oslo", label: "Webbyrå i Oslo" },
    ],
    posts: ["seo-for-nybegynnere", "google-bedriftsprofil-guide", "mobiloptimalisering"],
  },
  annonsering: {
    services: [
      { href: "/tjenester/seo", label: "SEO og synlighet på Google" },
      { href: "/tjenester/nettside", label: "Skreddersydd nettside for bedrift" },
      { href: "/tjenester/kundeportal", label: "Kundeportal for henvendelser" },
    ],
    posts: ["nettside-som-genererer-leads", "konverteringsoptimalisering", "google-bedriftsprofil-guide"],
  },
  timebestilling: {
    services: [
      { href: "/tjenester/ai-chatbot", label: "AI-chatbot som booker timer" },
      { href: "/tjenester/kundeportal", label: "Kundeportal for henvendelser" },
      { href: "/tjenester/nettside", label: "Skreddersydd nettside for bedrift" },
    ],
    posts: ["nettside-som-genererer-leads", "konverteringsoptimalisering"],
  },
  nettbutikk: {
    services: [
      { href: "/tjenester/nettside", label: "Skreddersydd nettside for bedrift" },
      { href: "/tjenester/seo", label: "SEO og synlighet på Google" },
      { href: "/tjenester/vedlikehold", label: "Drift og vedlikehold" },
    ],
    posts: ["nettbutikk-guide", "konverteringsoptimalisering"],
  },
  "ai-chatbot": {
    services: [
      { href: "/tjenester/timebestilling", label: "Timebestilling på nettsiden" },
      { href: "/tjenester/kundeportal", label: "Kundeportal for henvendelser" },
      { href: "/tjenester/nettside", label: "Skreddersydd nettside for bedrift" },
    ],
    posts: ["nettside-som-genererer-leads", "konverteringsoptimalisering"],
  },
  vedlikehold: {
    services: [
      { href: "/tjenester/nettside", label: "Skreddersydd nettside for bedrift" },
      { href: "/tjenester/seo", label: "SEO og synlighet på Google" },
      { href: "/webbyra-oslo", label: "Webbyrå i Oslo" },
    ],
    posts: ["vanlige-feil-med-nettsiden", "mobiloptimalisering", "tegn-paa-ny-nettside"],
  },
  kundeportal: {
    services: [
      { href: "/tjenester/timebestilling", label: "Timebestilling på nettsiden" },
      { href: "/tjenester/ai-chatbot", label: "AI-chatbot for bedrift" },
      { href: "/tjenester/nettside", label: "Skreddersydd nettside for bedrift" },
    ],
    posts: ["nettside-som-genererer-leads"],
  },
};

export function ReadMore({ side }: { side: Side }) {
  const { services, posts } = LINKS[side];
  const articles = posts.map((slug) => getBlogPost(slug)).filter((p) => p !== undefined);
  const id = `lv-${side}`;

  return (
    <section className="sp-sec sp-line" aria-labelledby={id}>
      <div className="wrap sp-split">
        <SecHead id={id} title={<>Les <Marker>videre</Marker></>} />
        <div className="lv-cols">
          <div>
            <b className="lv-label">Henger sammen med</b>
            <ul className="lv-list">
              {services.map((s) => (
                <li key={s.href}>
                  <Link href={s.href}>{s.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          {articles.length > 0 && (
            <div>
              <b className="lv-label">Artikler</b>
              <ul className="lv-list">
                {articles.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/blogg/${p.slug}`}>{p.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
