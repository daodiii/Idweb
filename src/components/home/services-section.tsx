"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Arrow } from "@/components/home/arrow";
import { Marker } from "@/components/home/marker";
import { ChatWindow } from "@/components/tjenester/chat-parts";
import { QAS } from "@/components/tjenester/chatbot-content";
import { BENTO } from "@/lib/home/services/bento";
import { startServicesStage } from "@/lib/home/services-stage";

/**
 * Services: a bento grid of all eight services, each tile on its own light field. Six tiles carry the service's animated
 * example (decorative, aria-hidden); the name, one line and link are server-rendered, so the grid reads and works without
 * script. The whole tile is the link (the name's link is stretched over it).
 */
export function ServicesSection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    return startServicesStage(ref.current);
  }, []);

  return (
    <section className="services sv" id="tjenester" aria-labelledby="tjenester-h" ref={ref}>
      <div className="wrap">
        {/* the whole service range sits in one deep navy box, so the page has a single bold block between the work and the demo */}
        <div className="sv-box">
        <div className="sec-h sv-head">
          <h2 id="tjenester-h">
            Alt bedriften trenger på nett, fra én <Marker>leverandør</Marker>
          </h2>
        </div>
        <ul className="bt-grid">
          {BENTO.map((t) => (
            <li key={t.k} className={`bt-tile bt-${t.k}${t.dark ? " bt-dark" : ""}`} style={{ ["--bt-tint" as string]: t.tint }}>
              {t.example && (
                <div className="bt-stage" aria-hidden="true" data-nosnippet data-ui>
                  <div className="bt-frame" data-bt={t.k}>
                    {t.k === "chat" ? (
                      // the chatbot page's own window and first question; services-stage.ts plays it in once
                      <ChatWindow messages={[{ from: "me", text: QAS[0].q }, { from: "bot", text: QAS[0].a }]} typing />
                    ) : (
                      <div className="bt-host" />
                    )}
                  </div>
                </div>
              )}
              <div className="bt-txt">
                <h3 className="bt-name">
                  <Link className="bt-a" href={t.href}>
                    {t.name.slice(0, t.name.lastIndexOf(" ") + 1)}
                    {/* the arrow stays with the last word when the name wraps */}
                    <span className="bt-end">
                      {t.name.slice(t.name.lastIndexOf(" ") + 1)}
                      <Arrow size={18} />
                    </span>
                  </Link>
                </h3>
                <p className="bt-line">{t.line}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="bt-note">Bedriftene i eksemplene er oppdiktet.</p>
        <noscript>
          <style>{".ka .bt-stage{display:none}"}</style>
        </noscript>
        </div>
      </div>
    </section>
  );
}
