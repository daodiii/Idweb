/** The two ads, drawn: a sponsored Google result and a sponsored post in a feed, for the made-up example business Brattvik Elektro. */

function Mark({ big = false }: { big?: boolean }) {
  return <i className={`an-mark${big ? " big" : ""}`}>BE</i>;
}

export function SearchAd() {
  return (
    <div className="an-card an-search" aria-hidden="true">
      <div className="an-q">
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7">
          <circle cx="7" cy="7" r="5" />
          <path d="M11 11l3.5 3.5" />
        </svg>
        elektriker bærum
      </div>
      <div className="an-dm">
        <b>Sponset</b>
        <Mark />
        brattvikelektro.no
      </div>
      <b className="an-tt">Elektriker i Bærum – ledig denne uken</b>
      <p className="an-sn">Sikringsskap, lader til elbil og feilsøking. Fast pris før vi starter.</p>
      <div className="an-sl">
        <span>Få tilbud</span>
        <span>Ring oss</span>
      </div>
    </div>
  );
}

export function FeedAd() {
  return (
    <div className="an-card an-feed" aria-hidden="true">
      <div className="an-fh">
        <Mark big />
        <span>
          <b>Brattvik Elektro</b>
          <small>Sponset</small>
        </span>
      </div>
      <svg className="an-img" viewBox="0 0 268 120" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="an-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2B3A55" />
            <stop offset=".7" stopColor="#8A6A78" />
            <stop offset="1" stopColor="#E7A982" />
          </linearGradient>
        </defs>
        <rect width="268" height="120" fill="url(#an-sky)" />
        <path d="M0 92 Q70 84 140 90 T268 86 V120 H0Z" fill="#3B3F45" />
        <path d="M40 92 V56 L80 32 L120 56 V92Z" fill="#E9E2D6" />
        <path d="M34 58 L80 29 L126 58" fill="none" stroke="#7A3524" strokeWidth="5" strokeLinejoin="round" />
        <rect x="54" y="62" width="15" height="13" fill="#FFD48C" />
        <rect x="88" y="62" width="15" height="30" fill="#5B4A3E" />
        <rect x="150" y="62" width="8" height="30" rx="2" fill="#F4F1EA" />
        <circle cx="154" cy="70" r="2.2" fill="#5CD08B" />
        <path d="M154 80 C 159 96, 171 96, 179 88" fill="none" stroke="#14161B" strokeWidth="2" />
        <path d="M172 92 Q176 76 194 74 H224 Q238 74 244 84 L250 86 V96 H172Z" fill="#C24A1C" />
        <path d="M190 76 H222 L232 84 H184Z" fill="#9FC3DA" />
        <circle cx="190" cy="96" r="7" fill="#14161B" />
        <circle cx="234" cy="96" r="7" fill="#14161B" />
      </svg>
      <p>Lader til elbilen, montert på én dag.</p>
      <div className="an-cta">
        Få tilbud <span>→</span>
      </div>
    </div>
  );
}

/** One new inquiry in the inbox, marked with the ad it came from. */
export function LeadRow({ initials, name, need, from, kind }: { initials: string; name: string; need: string; from: string; kind: "g" | "m" }) {
  return (
    <div className="an-row">
      <i>{initials}</i>
      <span>
        <b>{name}</b>
        <small>{need}</small>
      </span>
      <em className={kind}>{from}</em>
    </div>
  );
}

/** The feed ad inside a phone, with the area it is shown in. */
export function PhoneFeed() {
  return (
    <div className="an-phone" aria-hidden="true">
      <div className="an-phone-top">
        <span>09:41</span>
        <i />
      </div>
      <FeedAd />
      <span className="an-area">Vises i Bærum og omegn</span>
    </div>
  );
}

/* ---------- the four small pictures on the way from ad to inquiry ---------- */

export function StepSearch() {
  return (
    <div className="an-mini" aria-hidden="true">
      <div className="an-q">
        <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="7" cy="7" r="5" />
          <path d="M11 11l3.5 3.5" />
        </svg>
        elektriker bærum
      </div>
      <div className="an-dm">
        <b>Sponset</b>
        <Mark />
        brattvikelektro.no
      </div>
      <b className="an-tt">Elektriker i Bærum – ledig denne uken</b>
    </div>
  );
}

export function StepLanding() {
  return (
    <div className="an-mini an-mini-lp" aria-hidden="true">
      <div className="an-bar">
        <i />
        <i />
        <i />
        <span>brattvikelektro.no/tilbud</span>
      </div>
      <div className="an-lp">
        <b>Lader til elbilen, montert på én dag.</b>
        <span className="an-btn">Få tilbud</span>
      </div>
    </div>
  );
}

export function StepForm() {
  return (
    <div className="an-mini" aria-hidden="true">
      <b className="an-fh2">Få tilbud på jobben</b>
      <span className="an-lbl">Navn</span>
      <span className="an-fld">Kari Nilsen</span>
      <span className="an-lbl">Hva gjelder det?</span>
      <span className="an-fld">Lader til elbil</span>
      <span className="an-btn ok">Sendt ✓</span>
    </div>
  );
}

export function StepInbox() {
  return (
    <div className="an-mini an-mini-in" aria-hidden="true">
      <b className="an-fh2">Nye henvendelser</b>
      <LeadRow initials="KN" name="Kari Nilsen" need="Lader til elbil" from="Google" kind="g" />
      <LeadRow initials="OB" name="Ola Berg" need="Sikringsskap" from="Facebook" kind="m" />
    </div>
  );
}

/** The monthly report, in words rather than numbers: what worked, what did not, and what changes next month. */
export function ReportCard() {
  const rows = [
    ["Google-søk", "Flest henvendelser, til lavest pris per henvendelse.", "g"],
    ["Facebook og Instagram", "Mange så annonsen, færre tok kontakt.", "m"],
    ["Neste måned", "Mer av budsjettet til Google-søk, ny tekst på Facebook.", "n"],
  ] as const;
  return (
    <div className="an-report" aria-label="Eksempel på månedsrapport">
      <div className="an-report-h">
        <span>
          <b>Rapport for november</b>
          <small>Brattvik Elektro</small>
        </span>
        <span className="sp-tag">Eksempel</span>
      </div>
      <ul>
        {rows.map(([h, p, k]) => (
          <li key={h}>
            <i className={k} />
            <span>
              <b>{h}</b>
              <small>{p}</small>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
