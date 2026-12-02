"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <div className="ka">
      <section className="lost">
        <div className="wrap">
          <p className="code">Feil</p>
          <h1>Noe gikk galt</h1>
          <p className="lede">Beklager, siden kunne ikke vises. Prøv igjen, eller gå til forsiden.</p>
          <div className="actions">
            <button type="button" onClick={reset} className="btn">
              Prøv igjen
            </button>
            <Link href="/" className="link">
              Til forsiden
            </Link>
          </div>
          <p className="reach">
            Skjer det igjen? Ring <a href="tel:+4798406164">984 06 164</a> eller skriv til <a href="mailto:hei@idweb.no">hei@idweb.no</a>, så hjelper vi dere.
          </p>
        </div>
      </section>
    </div>
  );
}
