import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { PageHead } from "@/components/klar/page-head";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { LegalDoc } from "@/components/sider/juridisk/legal-doc";
import "@/styles/sider/juridisk.css";
import { SEO } from "@/lib/content/seo";
import { CookieSettingsButton } from "@/components/ui/cookie-settings-button";

export const metadata: Metadata = pageMetadata({ title: SEO.privacy.title, description: SEO.privacy.description, path: "/personvern" });

const SECTIONS: { num: string; heading: string; body: React.ReactNode }[] = [
  {
    num: "01",
    heading: "Hvem er ansvarlig",
    body: (
      <p>
        Ilyas Solutions v/ Daod Ilyas (org.nr. 837 228 972) er ansvarlig for personopplysningene vi får gjennom denne
        nettsiden. Spørsmål om personvern sender du til <a href="mailto:post@ilyassolutions.no">post@ilyassolutions.no</a>.
      </p>
    ),
  },
  {
    num: "02",
    heading: "Hva vi samler inn, og hvorfor",
    body: (
      <ul>
        <li>
          Det du skriver i skjemaene eller sender oss på e-post og telefon. Vi bruker det til å svare deg og lage tilbud
          (GDPR art. 6 nr. 1 bokstav b og f).
        </li>
        <li>Fakturaopplysninger hvis du blir kunde, fordi bokføringsloven krever det (bokstav c).</li>
        <li>Statistikk om hvordan siden brukes, bare hvis du sier ja (bokstav a).</li>
        <li>Tekniske logger hos vertsleverandøren, som IP-adresse og tidspunkt, for å holde siden trygg (bokstav f).</li>
      </ul>
    ),
  },
  {
    num: "03",
    heading: "Informasjonskapsler",
    body: (
      <>
        <p>
          Vi bruker Google Analytics bare hvis du godtar det. Sier du nei, lagres bare valget ditt. Du kan endre valget
          når som helst.
        </p>
        <p>
          <CookieSettingsButton className="btn dark">Endre valget om informasjonskapsler</CookieSettingsButton>
        </p>
      </>
    ),
  },
  {
    num: "04",
    heading: "Hvem som får opplysningene",
    body: (
      <p>
        Vi selger aldri personopplysninger. Leverandørene som drifter nettsiden, e-posten og statistikken behandler dem
        på våre vegne, under databehandleravtale. Noen av dem, blant annet Google, er amerikanske. Overføring til USA
        skjer etter EU–US Data Privacy Framework eller EU-kommisjonens standardkontrakter.
      </p>
    ),
  },
  {
    num: "05",
    heading: "Hvor lenge vi tar vare på dem",
    body: (
      <p>
        Henvendelser som ikke blir et kundeforhold, sletter vi etter 12 måneder. Fakturaer og regnskap oppbevarer vi i 5
        år, slik bokføringsloven krever. Statistikk slettes automatisk etter høyst 14 måneder.
      </p>
    ),
  },
  {
    num: "06",
    heading: "Dine rettigheter",
    body: (
      <p>
        Du kan be om innsyn, retting og sletting, protestere mot behandlingen og trekke tilbake et samtykke. Skriv til{" "}
        <a href="mailto:post@ilyassolutions.no">post@ilyassolutions.no</a>, så svarer vi innen 30 dager. Mener du at vi
        bryter reglene, kan du klage til{" "}
        <a href="https://www.datatilsynet.no" target="_blank" rel="noopener noreferrer">
          Datatilsynet
        </a>
        .
      </p>
    ),
  },
];

export default function PersonvernPage() {
  return (
    <div className="ka pg-legal">
      <BreadcrumbJsonLd
        items={[
          { name: "Hjem", href: "/" },
          { name: "Personvern", href: "/personvern" },
        ]}
      />
      <PageHead
        solo
        crumbs={[
          { name: "Hjem", href: "/" },
          { name: "Personvern", href: "/personvern" },
        ]}
        title="Slik tar vi vare på ditt personvern."
        lede="Klart og ryddig. Sist oppdatert 11. desember 2026."
      />
      <LegalDoc sections={SECTIONS} />
    </div>
  );
}
