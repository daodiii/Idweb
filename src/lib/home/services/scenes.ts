/**
 * The four service scenes for the homepage canvas (Annonsering, Kundeportal, Synlighet, Drift), each for a fictional example client. Every scene is static
 * markup authored here plus a timeline of steps; nothing user-supplied is ever inserted.
 * Ported from the approved mockup (idweb-hero/tjenester/tjenester2.html, «Lerretet»).
 */
import { EIO, type Api, type Scene } from "./scene-kit";
import type { SceneKey } from "./data";

/* ---------- small SVG pieces ---------- */
const CHECK_W = '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7.4l2.6 2.6L11 4.4"/></svg>';
/* Brattvik Elektro: a house at dusk with an electric car charging in the drive, the picture in the feed ad. */
const EV = `<svg viewBox="0 0 268 88" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="sv-evs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2B3A55"/><stop offset=".7" stop-color="#8A6A78"/><stop offset="1" stop-color="#E7A982"/></linearGradient></defs>
  <rect width="268" height="88" fill="url(#sv-evs)"/>
  <path d="M0 66 Q70 58 140 64 T268 60 V88 H0Z" fill="#3B3F45"/>
  <path d="M40 66 V36 L76 16 L112 36 V66Z" fill="#E9E2D6"/><path d="M34 38 L76 13 L118 38" fill="none" stroke="#7A3524" stroke-width="5" stroke-linejoin="round"/>
  <rect x="52" y="42" width="14" height="12" fill="#FFD48C"/><rect x="84" y="42" width="14" height="24" fill="#5B4A3E"/>
  <rect x="150" y="40" width="7" height="26" rx="2" fill="#F4F1EA"/><circle cx="153.5" cy="47" r="2" fill="#5CD08B"/>
  <path d="M153.5 56 C 158 70, 170 70, 178 62" fill="none" stroke="#14161B" stroke-width="2"/>
  <path d="M172 66 Q176 52 192 50 H222 Q236 50 242 60 L248 62 V70 H172Z" fill="#C24A1C"/><path d="M188 52 H220 L230 60 H182Z" fill="#9FC3DA"/>
  <circle cx="190" cy="70" r="6" fill="#14161B"/><circle cx="232" cy="70" r="6" fill="#14161B"/></svg>`;

const FLOUR = [[186, 76], [196, 72], [208, 70], [222, 73], [234, 78], [204, 80], [216, 84], [192, 86], [228, 88], [244, 86]];
const BAKE = (id: string) => `<svg viewBox="0 0 286 140" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
  <linearGradient id="${id}a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F8D78E"/><stop offset=".55" stop-color="#E6AC3A"/><stop offset="1" stop-color="#C98418"/></linearGradient>
  <radialGradient id="${id}l" cx=".18" cy=".08" r=".75"><stop offset="0" stop-color="#FFF6DD" stop-opacity=".75"/><stop offset="1" stop-color="#FFF6DD" stop-opacity="0"/></radialGradient>
  <linearGradient id="${id}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B27641"/><stop offset="1" stop-color="#774421"/></linearGradient>
  <radialGradient id="${id}b" cx=".42" cy=".28" r=".8"><stop offset="0" stop-color="#F4C77E"/><stop offset=".45" stop-color="#C7772E"/><stop offset="1" stop-color="#7A3A12"/></radialGradient>
  <radialGradient id="${id}r" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#F2C178"/><stop offset="1" stop-color="#97491A"/></radialGradient>
  <radialGradient id="${id}s"><stop offset="0" stop-color="#3A2618" stop-opacity=".5"/><stop offset="1" stop-color="#3A2618" stop-opacity="0"/></radialGradient></defs>
  <rect width="286" height="140" fill="url(#${id}a)"/><rect width="286" height="140" fill="url(#${id}l)"/>
  <path d="M112 120 Q200 98 296 112 V140 H104Z" fill="url(#${id}w)"/>
  <path d="M126 127 Q200 108 292 119 M136 135 Q210 118 292 129" stroke="#5E3417" stroke-width="1" opacity=".35" fill="none"/>
  <ellipse cx="206" cy="114" rx="66" ry="9" fill="url(#${id}s)"/>
  <path d="M150 108 Q148 70 206 64 Q262 62 266 104 Q252 118 206 118 Q160 118 150 108Z" fill="url(#${id}b)"/>
  <path d="M168 92 Q200 72 246 82" fill="none" stroke="#F9DEAA" stroke-width="5.5" stroke-linecap="round" opacity=".9"/>
  <path d="M170 93 Q200 75 246 83.5" fill="none" stroke="#8B4516" stroke-width="1.3" opacity=".55"/>
  <g fill="#FFF8EA" opacity=".6">${FLOUR.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.3"/>`).join("")}</g>
  <ellipse cx="134" cy="114" rx="21" ry="13" fill="url(#${id}r)"/><path d="M122 110 q12 -8 24 0" stroke="#F9DEAA" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".85"/>
  <path d="M262 30 Q254 64 250 100" stroke="#C99A3C" stroke-width="1.6" fill="none"/>
  <g fill="#E9C77A">${[36, 46, 56, 66].map((y, i) => `<ellipse cx="${260 - i * 2.2}" cy="${y}" rx="3" ry="5.5" transform="rotate(-24 ${260 - i * 2.2} ${y})"/><ellipse cx="${265 - i * 2.2}" cy="${y + 4}" rx="3" ry="5.5" transform="rotate(24 ${265 - i * 2.2} ${y + 4})"/>`).join("")}</g></svg>`;
const TICK = '<svg class="ck" viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="8" fill="none" stroke="#0B5232" stroke-width="1.6" stroke-dasharray="51" stroke-dashoffset="51" transform="rotate(-90 9 9)"/><path d="M5.5 9.2l2.3 2.3 4.6-4.8" fill="none" stroke="#0B5232" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="14" stroke-dashoffset="14"/></svg>';
const NI = {
  home: '<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M2 6.5 7 2.5l5 4V12H2z"/></svg>',
  cal: '<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="2" y="3" width="10" height="9" rx="2"/><path d="M2 6h10M5 1.5v3M9 1.5v3"/></svg>',
  list: '<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M5 4h7M5 7h7M5 10h7M2 4h.5M2 7h.5M2 10h.5"/></svg>',
  doc: '<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M3.5 1.5h5l2.5 2.5v8.5h-7.5z"/></svg>',
  chat: '<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M2 3.5h10v6H6l-3 2.5v-2.5H2z"/></svg>',
};

/* ---------- scenes ---------- */
export const SCENES: Record<SceneKey, Scene> = {
  ads: {
    dur: 7800,
    html: `<div class="sc sc-ads">
      <div class="card ad-srch hid" style="left:16px;top:16px;width:300px;height:196px">
        <div class="ad-q"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="#5A606C" stroke-width="1.7"><circle cx="7" cy="7" r="5"/><path d="M11 11l3.5 3.5"/></svg><span class="v"></span></div>
        <div class="ad-hit hid">
          <div class="ad-dm"><b>Sponset</b><i class="ad-fv">BE</i>brattvikelektro.no</div>
          <div class="ad-tt">Elektriker i Bærum – ledig denne uken</div>
          <div class="ad-sn">Sikringsskap, lader til elbil og feilsøking. Fast pris før vi starter.</div>
          <div class="ad-sl"><span>Få tilbud</span><span>Ring oss</span></div>
        </div>
      </div>
      <div class="card ad-feed hid" style="left:16px;top:224px;width:300px;height:200px">
        <div class="ad-fh"><i class="ad-fv">BE</i><span><b>Brattvik Elektro</b><small>Sponset</small></span></div>
        <div class="ad-img">${EV}</div>
        <p>Lader til elbilen, montert på én dag.</p>
        <div class="ad-cta">Få tilbud<span>→</span></div>
      </div>
      <div class="bw ad-lp hid" style="left:332px;top:16px;width:292px;height:236px">
        <div class="bar"><i></i><i></i><i></i><span class="url" style="width:164px;margin-left:-64px">brattvikelektro.no/tilbud</span></div>
        <div class="ad-form">
          <h4>Få tilbud på jobben</h4>
          <label>Navn</label><div class="ad-fld f1"><span class="v"></span></div>
          <label>Hva gjelder det?</label><div class="ad-fld f2"><span class="v"></span></div>
          <div class="ad-send"><span class="s1">Send</span><span class="s2">Sendt ✓</span></div>
        </div>
      </div>
      <div class="card ad-inbox hid" style="left:332px;top:264px;width:292px;height:160px">
        <div class="ad-ih">Nye henvendelser<small>i dag</small></div>
        <div class="ad-row r1 hid"><i>KN</i><span><b>Kari Nilsen</b><small>Lader til elbil</small></span><em class="g">Fra Google-annonsen</em></div>
        <div class="ad-row r2 hid"><i>OB</i><span><b>Ola Berg</b><small>Nytt sikringsskap</small></span><em class="m">Fra Facebook-annonsen</em></div>
      </div>
    </div>`,
    run(a: Api) {
      a.show(".ad-srch", 0, { d: 550, from: "translateY(10px) scale(.985)" });
      a.type(".ad-q .v", "elektriker bærum", 300, 22);
      a.show(".ad-hit", 1250, { from: "translateY(6px)" });
      a.show(".ad-feed", 1650, { d: 550, from: "translateY(10px) scale(.985)" });
      a.cursor(".ad-tt", 2150);
      a.at(2900, () => a.q(".ad-hit").classList.add("on"));
      a.show(".ad-lp", 3000, { d: 550, from: "translateX(14px)" });
      a.at(3500, () => a.q(".f1").classList.add("focus"));
      a.type(".f1 .v", "Kari Nilsen", 3500, 22);
      a.at(4150, () => { a.q(".f1").classList.remove("focus"); a.q(".f2").classList.add("focus"); });
      a.type(".f2 .v", "Lader til elbil", 4150, 24);
      a.at(4850, () => a.q(".f2").classList.remove("focus"));
      a.cursor(".ad-send", 4850);
      a.at(5550, () => a.q(".ad-send").classList.add("ok"));
      a.away(5750);
      a.show(".ad-inbox", 5800, { d: 500, from: "translateY(10px)" });
      a.show(".ad-row.r1", 6150, { from: "translateX(-8px)" });
      a.show(".ad-row.r2", 6750, { from: "translateX(-8px)" });
    },
  },

  portal: {
    dur: 6900,
    html: `<div class="sc sc-portal">
      <div class="pt blk" style="left:170px;top:50px;width:300px;height:340px">
        <div class="login">
          <div class="brand"><i class="mkr"></i><span>Bjølsen Fysioterapi</span></div>
          <h4>Logg inn på Min side</h4>
          <label>E-post</label><div class="fld f1"><span class="v"></span></div>
          <label>Passord</label><div class="fld f2"><span class="v"></span></div>
          <div class="lbtn blk"><span class="bt">Logg inn</span><i class="spin"></i></div>
          <small>Glemt passord?</small>
        </div>
        <div class="dash">
          <aside>
            <div class="brand"><i class="mkr"></i><span>Bjølsen</span></div>
            <div class="ni on">${NI.home}Oversikt</div>
            <div class="ni">${NI.cal}Timer</div>
            <div class="ni">${NI.list}Treningsprogram</div>
            <div class="ni">${NI.doc}Dokumenter</div>
            <div class="ni">${NI.chat}Meldinger<span class="dot">1</span></div>
            <div class="me"><i>M</i>Maria Holm</div>
          </aside>
          <main>
            <div class="mh"><h4>Hei, Maria</h4><p>Her er det som skjer denne uken.</p></div>
            <div class="tiles">
              <div class="tl blk hid"><span class="lb">Neste time</span><span class="bgn">Torsdag 14:30</span><span class="smt">Hos Ingrid, sal 2</span><div class="row"><span class="p">Flytt time</span><span>Avbestill</span></div></div>
              <div class="tl blk hid"><span class="lb">Treningsprogram</span><span class="bgn">3 nye øvelser</span><div class="exr"><i class="y"></i>Knebøy mot vegg</div><div class="exr"><i></i>Utfall</div><div class="exr"><i></i>Balanse på ett bein</div></div>
              <div class="tl blk hid"><span class="lb">Dokumenter</span><div class="up"><span class="doc"></span><div style="flex:1"><span class="nm">Henvisning.pdf</span><div class="pb"><i></i></div><div class="stt"><span class="a">Laster opp …</span><span class="b">Lagret</span></div></div></div><div class="old"><span class="doc"></span>Kvittering, april</div></div>
              <div class="tl blk hid"><span class="lb">Meldinger</span><div class="msg"><i>I</i><p><b>Ingrid</b>Hvordan kjennes kneet etter økta i går?</p></div><div class="row"><span class="p">Svar</span></div></div>
            </div>
          </main>
        </div>
        <div class="toast hid">${CHECK_W}<span>Timen er bekreftet. Påminnelse sendes dagen før.</span></div>
      </div>
    </div>`,
    run(a: Api) {
      const pt = a.q(".pt");
      a.enter(".pt", 0);
      a.cursor(".f1", 300);
      a.at(920, () => a.q(".f1").classList.add("focus"));
      a.type(".f1 .v", "maria@epost.no", 950, 30);
      a.cursor(".f2", 1450);
      a.at(2070, () => { a.q(".f1").classList.remove("focus"); a.q(".f2").classList.add("focus"); });
      a.type(".f2 .v", "••••••••", 2100, 40);
      a.cursor(".lbtn", 2350);
      a.at(2990, () => { a.q(".f2").classList.remove("focus"); a.q(".lbtn").classList.add("loading"); });
      a.away(3150);
      a.at(3550, () => {
        a.anim(a.q(".login"), [{ opacity: 1 }, { opacity: 0 }], { duration: 180, fill: "forwards" });
        a.anim(pt, [{ left: "170px", top: "50px", width: "300px", height: "340px" }, { left: "16px", top: "16px", width: "608px", height: "408px" }], { duration: 720, fill: "forwards", easing: EIO });
      });
      a.at(3980, () => {
        const d = a.q(".dash");
        d.classList.add("on");
        a.anim(d.querySelector("aside"), [{ opacity: 0, transform: "translateX(-10px)" }, { opacity: 1, transform: "none" }], { duration: 450, fill: "backwards" });
        a.anim(d.querySelector(".mh"), [{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], { duration: 450, delay: 80, fill: "backwards" });
      });
      a.show(".tl", 4150, { stagger: 80 });
      a.at(4800, () => a.anim(a.q(".pb i"), [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: 900, fill: "forwards", easing: "cubic-bezier(.4,0,.2,1)" }));
      a.at(5750, () => a.q(".up").classList.add("ok"));
      a.show(".toast", 6000, { from: "translateY(-8px) scale(.98)" });
    },
  },

  seo: {
    dur: 8400,
    html: `<div class="sc sc-seo">
      <div class="card srch hid" style="left:16px;top:16px;width:372px;height:408px">
        <div class="qf blk"><svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="#5A606C" stroke-width="1.7"><circle cx="7" cy="7" r="5"/><path d="M11 11l3.5 3.5"/></svg><span class="v"></span></div>
        <div class="res">
          <div class="rw blk a hid" style="top:0"><div class="dm"><i class="fv" style="background:#8FA7C7"></i>tannhelsedrammen.no</div><div class="tt">Tannhelse Drammen – allmenn tannbehandling</div><div class="sn">Undersøkelse, fyllinger og tannrens for hele familien.</div></div>
          <div class="rw blk b hid" style="top:72px"><div class="dm"><i class="fv" style="background:#D7A2B4"></i>smilestudio.no</div><div class="tt">Smilestudio – tannbleking og estetikk</div><div class="sn">Tannbleking, skallfasetter og usynlig tannregulering.</div></div>
          <div class="rw blk c hid" style="top:144px"><div class="dm"><i class="fv" style="background:#B9BEC8"></i>tannlegeguiden.no</div><div class="tt">Tannleger i Drammen – sammenlign klinikker</div><div class="sn">Oversikt over klinikker i Drammen og omegn.</div></div>
          <div class="rw blk lia hid" style="top:216px"><div class="dm"><i class="fv" style="background:#0B7285"></i>liatannklinikk.no</div><div class="tt">Lia Tannklinikk – akutt tannlege i Drammen</div><div class="rx"><div class="rx1"><span class="open">Åpent nå</span>· til 20:00 · Bragernes torg 4</div><div class="sl"><span>Bestill time</span><span>Akutt-time</span><span>Finn oss</span></div></div></div>
        </div>
      </div>
      <span class="sd hid" style="left:410px;top:292px">Åpningstider</span>
      <span class="sd hid" style="left:430px;top:324px">Adresse</span>
      <span class="sd hid" style="left:418px;top:356px">Akutt-timer</span>
      <div class="card mp hid" style="left:404px;top:16px;width:220px;height:150px">
        <svg class="mapbg" viewBox="0 0 220 150" preserveAspectRatio="none" aria-hidden="true"><rect width="220" height="150" fill="#EDF1F3"/><path d="M-10 108 Q60 92 110 112 T230 100 V130 Q150 120 110 132 T-10 138Z" fill="#CFE2EA"/><g stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"><path d="M0 46 H220"/><path d="M70 0 V150"/><path d="M150 0 L176 150"/></g><g stroke="#fff" stroke-width="3.5" fill="none"><path d="M0 78 H220"/><path d="M110 0 V100"/><path d="M28 0 V150"/><path d="M190 0 V90"/></g><rect x="78" y="54" width="26" height="18" rx="2" fill="#DCE3D9"/><rect x="118" y="20" width="24" height="20" rx="2" fill="#E4E7EC"/></svg>
        <span class="rip"></span>
        <svg class="pin hid" viewBox="0 0 22 30" aria-hidden="true"><path d="M11 29s9-9.6 9-17A9 9 0 0 0 2 12c0 7.4 9 17 9 17z" fill="#0B7285"/><circle cx="11" cy="11.5" r="3.6" fill="#fff"/></svg>
        <div class="ml hid"><b>Lia Tannklinikk</b><small>Åpent til 20:00</small></div>
      </div>
      <div class="card ai hid" style="left:404px;top:182px;width:220px;height:242px">
        <div class="aih"><svg width="14" height="14" viewBox="0 0 14 14" fill="#0B5232" aria-hidden="true"><path d="M7 0l1.6 4.4L13 6l-4.4 1.6L7 12 5.4 7.6 1 6l4.4-1.6z"/></svg>AI-svar</div>
        <div class="ub hid">Akutt tannlege i Drammen i kveld?</div>
        <div class="an"></div>
        <span class="src hid">liatannklinikk.no ↗</span>
      </div>
    </div>`,
    run(a: Api) {
      a.show(".srch", 0, { d: 550, from: "translateY(10px) scale(.985)" });
      a.type(".qf .v", "tannlege drammen akutt", 300, 24);
      a.show(".rw", 1400, { stagger: 90 });
      a.show(".sd", 2150, { stagger: 120, from: "translateX(10px) scale(.96)" });
      a.at(2800, () => {
        const L = a.pos(a.q(".rw.lia"));
        a.qa(".sd").forEach((c, j) => {
          const p = a.pos(c);
          a.anim(c, [{ transform: "none", opacity: 1 }, { transform: `translate(${L.x + 110 + j * 64 - p.x}px,${L.y + 64 - p.y}px) scale(.7)`, opacity: 0 }], { duration: 560, delay: j * 70, fill: "forwards", easing: EIO });
        });
      });
      a.at(3150, () => a.q(".rw.lia").classList.add("rich"));
      a.at(3650, () => Object.entries({ lia: 0, a: 112, b: 184, c: 256 }).forEach(([k, top]) => (a.q(".rw." + k).style.top = top + "px")));
      a.show(".mp", 4350);
      a.at(4560, () => {
        const p = a.q(".pin"); p.classList.remove("hid");
        a.anim(p, [{ transform: "translateY(-26px)", opacity: 0 }, { transform: "translateY(2px)", opacity: 1, offset: 0.7 }, { transform: "none", opacity: 1 }], { duration: 520, fill: "backwards", easing: "cubic-bezier(.3,0,.5,1)" });
        a.anim(a.q(".rip"), [{ transform: "scale(.4)", opacity: 0.7 }, { transform: "scale(1.8)", opacity: 0 }], { duration: 700, delay: 380, fill: "forwards" });
      });
      a.show(".ml", 4900, { from: "translateY(4px)" });
      a.show(".ai", 5100);
      a.show(".ub", 5350, { from: "translateY(4px)" });
      a.type(".an", "Lia Tannklinikk på Bragernes tar akutt-timer til kl. 20 i dag. Du kan bestille direkte på nettsiden deres.", 5800, 60);
      a.show(".src", 7700, { from: "translateY(4px)" });
    },
  },

  ops: {
    dur: 6000,
    html: `<div class="sc sc-ops">
      <div class="card log hid" style="left:16px;top:16px;width:286px;height:190px">
        <div class="lh"><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M10.8 1.6A6.6 6.6 0 1 0 14.4 11 5.4 5.4 0 0 1 10.8 1.6z" fill="#033E21"/></svg>I natt<span class="stx a">Automatisk</span><span class="stx ok hid">Alt i orden</span></div>
        <div class="lr hid"><time>03:00</time>Sikkerhetskopi tatt${TICK}</div>
        <div class="lr hid"><time>03:02</time>Oppdateringer installert${TICK}</div>
        <div class="lr hid"><time>03:04</time>Skjemaer og sider sjekket${TICK}</div>
        <div class="lr hid"><time>03:05</time>Sertifikat fornyet${TICK}</div>
      </div>
      <div class="card chat hid" style="left:16px;top:218px;width:286px;height:206px">
        <div class="chh"><i>VB</i>Vang Bakeri<small>Meldinger</small></div>
        <div class="msgs">
          <div class="bl b1 hid">Kan dere legge inn at vi har stengt 17. mai?<span class="rct hid"><svg width="11" height="11" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 10.5S1 7.4 1 4.2A2.6 2.6 0 0 1 6 3a2.6 2.6 0 0 1 5 1.2c0 3.2-5 6.3-5 6.3z" fill="#E0464E"/></svg></span></div>
          <span class="ops-tm t1 hid">08:14</span>
          <div class="slot"><div class="bl br dots hid"><i></i><i></i><i></i></div><div class="bl br b2 hid">Fikset! Det ligger ute nå.</div></div>
          <span class="ops-tm r t2 hid">08:21 · Sett</span>
        </div>
      </div>
      <div class="bw blk hid" style="left:318px;top:16px;width:306px;height:408px">
        <div class="bar"><i></i><i></i><i></i><span class="url" style="width:130px;margin-left:-55px">vangbakeri.no</span></div>
        <div class="s3">
          <div class="ban">Stengt 17. mai. Gratulerer med dagen!</div>
          <div class="vn">Vang Bakeri<i></i></div>
          <div class="vh blk"><h4>Ferskt fra ovnen hver morgen.</h4><span>Se brødene</span>${BAKE("sv-vb")}</div>
          <div class="hrs blk"><h6>Åpningstider</h6>
            <div class="hr new"><b>17. mai</b><b>Stengt</b></div>
            <div class="hr"><span>Mandag–fredag</span><span>07–17</span></div>
            <div class="hr"><span>Lørdag</span><span>08–15</span></div>
            <div class="hr"><span>Søndag</span><span>Stengt</span></div>
          </div>
        </div>
      </div>
    </div>`,
    run(a: Api) {
      a.show(".log", 0, { d: 500, from: "translateY(10px)" });
      a.show(".bw", 120, { d: 500, from: "translateY(10px)" });
      a.show(".chat", 240, { d: 500, from: "translateY(10px)" });
      [0, 1, 2, 3].forEach((j) => a.at(450 + j * 380, () => {
        const r = a.qa(".lr")[j];
        r.classList.remove("hid");
        a.anim(r, [{ opacity: 0, transform: "translateX(-6px)" }, { opacity: 1, transform: "none" }], { duration: 350, fill: "backwards" });
        a.anim(r.querySelector(".ck circle"), [{ strokeDashoffset: 51 }, { strokeDashoffset: 0 }], { duration: 420, delay: 100, fill: "both" });
        a.anim(r.querySelector(".ck path"), [{ strokeDashoffset: 14 }, { strokeDashoffset: 0 }], { duration: 260, delay: 420, fill: "both" });
      }));
      a.at(2150, () => (a.q(".lh .a").style.opacity = "0"));
      a.show(".lh .ok", 2200, { from: "translateY(3px)" });
      a.show(".b1", 2450, { from: "translateY(6px) scale(.98)" });
      a.show(".t1", 2550, { from: "none" });
      a.show(".dots", 3050, { from: "translateY(4px)" });
      a.at(3850, () => (a.q(".dots").style.display = "none"));
      a.show(".b2", 3850, { from: "translateY(6px) scale(.98)" });
      a.at(4250, () => { a.q(".ban").classList.add("on"); a.q(".hr.new").classList.add("on"); });
      a.at(4500, () => a.anim(a.q(".hr.new"), [{ backgroundColor: "rgba(227,167,47,.45)" }, { backgroundColor: "rgba(227,167,47,.12)" }], { duration: 1400, fill: "forwards", easing: "ease-out" }));
      a.pop(".rct", 5100);
      a.show(".t2", 5150, { from: "none" });
    },
  },
};

/* where the camera looks inside each scene over time: [ms, x, y, w, h] in canvas units */
export const FOCUS: Record<SceneKey, number[][]> = {
  ads: [[0, 16, 16, 300, 408], [2900, 332, 16, 292, 236], [5700, 0, 0, 640, 440]],
  portal: [[0, 165, 45, 310, 350], [3500, 0, 0, 640, 440], [4500, 166, 60, 458, 364], [5900, 330, 10, 300, 260], [6700, 0, 0, 640, 440]],
  seo: [[0, 16, 16, 372, 408], [4250, 396, 10, 236, 424], [7900, 0, 0, 640, 440]],
  ops: [[0, 16, 16, 286, 190], [2300, 16, 210, 286, 214], [4100, 312, 10, 318, 420], [5300, 0, 0, 640, 440]],
};
