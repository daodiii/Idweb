import { BookingWidget } from "@/components/tjenester/booking-parts";
import { ChatWindow } from "@/components/tjenester/chat-parts";
import { GoogleCard } from "@/components/tjenester/seo-parts";
import { SearchAd } from "@/components/tjenester/annonsering-parts";
import { NightLog } from "@/components/tjenester/mnt-parts";
import { EntryRow } from "@/components/tjenester/portal-parts";
import { ENTRIES } from "@/components/tjenester/kundeportal-content";
import { UiOrders } from "@/components/tjenester/shop-ui";
import { QAS } from "@/components/tjenester/chatbot-content";
import type { ServicePageSlug } from "@/components/tjenester/pages";
import Image from "next/image";

/** Each service's own working interface, taken from its page (the website is a real client site). */
export function IndexArt({ slug }: { slug: ServicePageSlug }) {
  return (
    <div className={`tx-art tx-art-${slug}`} data-ui>
      {slug === "nettside" && (
        <span className="tc-browser">
          <span className="tc-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="tc-shot">
            <Image src="/images/arbeid/mk-auto-desktop-hd.webp" alt="" fill sizes="(max-width:1100px) 90vw, 700px" />
          </span>
        </span>
      )}
      {slug === "timebestilling" && <BookingWidget />}
      {slug === "nettbutikk" && <UiOrders />}
      {slug === "ai-chatbot" && (
        <ChatWindow
          messages={[
            { from: "me", text: QAS[0].q },
            { from: "bot", text: QAS[0].a },
          ]}
          input={false}
        />
      )}
      {slug === "seo" && <GoogleCard />}
      {slug === "annonsering" && <SearchAd />}
      {slug === "vedlikehold" && <NightLog kind="update" />}
      {slug === "kundeportal" && (
        <div className="tx-entries">
          {ENTRIES.slice(0, 3).map((e) => (
            <EntryRow key={e.id} e={e} />
          ))}
        </div>
      )}
    </div>
  );
}
