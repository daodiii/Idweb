import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { SEO } from "@/lib/content/seo";
import { bricolage, figtree, inter, youngSerif } from "@/lib/home/fonts";
import { Hero, HERO_PHOTOS, type HeroLayout, type HeroPhoto } from "@/components/home/hero";
import { LogoTicker } from "@/components/home/logo-ticker";
import { WorkSection } from "@/components/home/work-section";
import { ServicesSection } from "@/components/home/services-section";
import { DemoSection } from "@/components/home/demo-section";
import { Testimonials } from "@/components/home/testimonials";
import { QuoteSection } from "@/components/home/quote-section";
import { MarkerReveal } from "@/components/home/marker-reveal";
import { Moment } from "@/components/home/moment";
import { ButtonGlow } from "@/components/home/button-glow";
import { FLYT_HTML } from "@/components/home/markup/flyt";
import "@/styles/a-klar.css";
import "@/styles/a-klar-tjenester.css";
import "@/styles/a-klar-calm.css";
import "@/styles/a-klar-hero.css";

export const metadata: Metadata = pageMetadata({ title: SEO.home.title, description: SEO.home.description, path: "/" });

/**
 * Landing page — «A · Klar». Light, calm and concrete: a hero with a client landscape in device frames, the client logos
 * sliding past, selected work (client cards beside sticky text), the services with one example at a time (the live demos for bookings and the web shop included), the clients' testimonials, one full-width moment (Bjørvika under the northern lights), a live demo of how we work (the process) and the quote request («Få et pristilbud»).
 * All styles live in a-klar.css (services section: a-klar-tjenester.css) under the .ka scope. The .calm class opts the
 * homepage into the stricter calm system (a-klar-calm.css, docs/specs/calm-homepage.md) without touching other .ka pages.
 * Its face is Schibsted Grotesk (--font-brand, set on <body>). The client faces (Bricolage, Figtree, Young Serif, Inter)
 * belong to the example clients in the services section and the ticker.
 */
// PREVIEW ONLY (remove after the pick): ?hero=panorama|over&foto=forste-lys|nordlys|fjordlys
export default async function Home({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const q = await searchParams;
  const layout: HeroLayout = q.hero === "over" ? "over" : "panorama";
  const photo: HeroPhoto = typeof q.foto === "string" && q.foto in HERO_PHOTOS ? (q.foto as HeroPhoto) : "forste-lys";
  return (
    <div className={`ka calm ${bricolage.variable} ${figtree.variable} ${youngSerif.variable} ${inter.variable}`}>
      <MarkerReveal />
      <ButtonGlow />
      <Hero layout={layout} photo={photo} />
      <LogoTicker />
      <WorkSection />
      <ServicesSection />
      {/* the clients' words follow the services, so the examples are answered by real clients before the Bjørvika image */}
      <Testimonials />
      <Moment />
      <DemoSection id="prosess" html={FLYT_HTML} warm />
      <QuoteSection />
    </div>
  );
}
