import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { PageHead } from "@/components/klar/page-head";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { LegalDoc } from "@/components/sider/juridisk/legal-doc";
import "@/styles/sider/juridisk.css";

export const metadata: Metadata = pageMetadata({
  title: "Vilkår og betingelser",
  description: "Vilkårene for nettsider, systemer og drift fra Ilyas Solutions: tilbud og avtale, betaling, angrerett, eierskap, ansvar og oppsigelse.",
  path: "/vilkar",
});

const SECTIONS: { num: string; id?: string; heading: string; body: React.ReactNode }[] = [
  {
    num: "01",
    heading: "Hvem vi er",
    body: (
      <p>
        Vilkårene gjelder tjenester fra Ilyas Solutions v/ Daod Ilyas, org.nr. 837 228 972. Du når oss på{" "}
        <a href="mailto:post@ilyassolutions.no">post@ilyassolutions.no</a> og <a href="tel:+4741125458">+47 411 25 458</a>.
        Gjeldende versjon står alltid på denne siden.
      </p>
    ),
  },
  {
    num: "02",
    heading: "Tilbud og betaling",
    body: (
      <p>
        Tilbud gjelder i 30 dager, og prisene er uten mva. Prosjekter betales 50 % ved oppstart og 50 % ved lansering.
        Driftsavtaler faktureres månedlig. Betalingsfristen er 14 dager, og ved forsinket betaling påløper
        forsinkelsesrente etter forsinkelsesrenteloven.
      </p>
    ),
  },
  {
    num: "03",
    heading: "Eierskap",
    body: (
      <p>
        Når alt er betalt, eier du koden og designet vi har laget for deg, og du eier alltid innholdet du gir oss. Vi kan
        vise prosjektet som referanse, med mindre vi avtaler noe annet.
      </p>
    ),
  },
  {
    num: "04",
    heading: "Drift og oppsigelse",
    body: <p>Driftsavtaler har ingen bindingstid og kan sies opp med én måneds skriftlig varsel.</p>,
  },
  {
    num: "05",
    heading: "Angrerett",
    body: (
      <>
        <p>
          <strong>Er du forbruker</strong> og avtalen inngås på nett, e-post, telefon eller utenfor vårt faste
          forretningssted, har du 14 dagers angrerett etter angrerettloven, regnet fra dagen avtalen ble inngått. Vi
          starter ikke arbeidet før angrefristen er ute, med mindre du uttrykkelig ber om det. Går du fra avtalen etter
          at vi har startet på din forespørsel, betaler du for det som er utført frem til du ga beskjed. Er tjenesten
          levert i sin helhet innen fristen, etter at du har bedt om det og bekreftet at angreretten da går tapt, har du
          ikke lenger angrerett. Gi beskjed på <a href="mailto:post@ilyassolutions.no">post@ilyassolutions.no</a>, gjerne
          med Forbrukertilsynets standard angreskjema.
        </p>
        <p>
          <strong>For næringsdrivende</strong> gjelder ikke angrerett. Avbryter du prosjektet etter oppstart, betaler du
          for arbeidet som er gjort, og vi betaler tilbake forskudd for arbeid som ikke er gjort.
        </p>
      </>
    ),
  },
  {
    num: "06",
    heading: "Ansvar",
    body: (
      <p>
        Vårt ansvar er begrenset til det du har betalt for tjenesten, og vi dekker ikke indirekte tap. Begrensningen
        gjelder ikke overfor forbrukere i den grad loven gir deg sterkere rettigheter.
      </p>
    ),
  },
  {
    num: "07",
    heading: "Uenighet",
    body: (
      <p>
        Vi prøver først å bli enige. Lykkes ikke det, avgjøres saken av de alminnelige domstolene i Norge, med
        selskapets hjemsted som verneting. Norsk lov gjelder. Er du forbruker, kan du også klage til Forbrukertilsynet,
        og du kan alltid reise sak ved domstolen der du bor.
      </p>
    ),
  },
];

export default function VilkarPage() {
  return (
    <div className="ka pg-legal">
      <BreadcrumbJsonLd
        items={[
          { name: "Hjem", href: "/" },
          { name: "Vilkår", href: "/vilkar" },
        ]}
      />
      <PageHead
        solo
        crumbs={[
          { name: "Hjem", href: "/" },
          { name: "Vilkår", href: "/vilkar" },
        ]}
        title="Vilkår for våre tjenester."
        lede="Det vi avtaler. Sist oppdatert 11. desember 2026."
      />
      <LegalDoc sections={SECTIONS} />
    </div>
  );
}
