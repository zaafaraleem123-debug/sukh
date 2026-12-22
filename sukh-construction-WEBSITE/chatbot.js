/* Sukh Construction: a simple help chat with set answers. Nothing leaves the page until the visitor taps WhatsApp or call. */
(function () {
  'use strict';
  const S = window.SITE || {};
  const css = `
.lt-btn{position:fixed;right:18px;bottom:18px;z-index:70;display:flex;align-items:center;gap:10px;padding:9px 18px 9px 9px;border:0;border-radius:10px;background:#2a2522;color:#fff;font:700 .95rem 'Source Sans 3',system-ui,sans-serif;cursor:pointer;box-shadow:0 14px 30px -12px rgba(24,21,19,.75);transition:transform .35s cubic-bezier(.22,.7,.2,1),background .3s}
.lt-btn:hover{transform:translateY(-3px);background:#221e1b}.lt-btn i{width:34px;height:34px;border-radius:8px;background:repeating-linear-gradient(-45deg,#f2b705 0 6px,#ffd24d 6px 12px);color:#2a2522;display:grid;place-items:center;font-style:normal;font-size:1rem;font-weight:800;transition:transform .5s cubic-bezier(.22,.7,.2,1)}.lt-btn:hover i{transform:rotate(-10deg)}
.lt-box{position:fixed;right:18px;bottom:84px;z-index:80;width:min(370px,calc(100vw - 24px));height:min(520px,calc(100vh - 120px));display:flex;flex-direction:column;background:#f6f3ee;border-radius:12px;overflow:hidden;box-shadow:0 30px 60px -20px rgba(24,21,19,.6);transform-origin:bottom right;animation:ltIn .35s cubic-bezier(.22,.7,.2,1)}
@keyframes ltIn{from{opacity:0;transform:scale(.92) translateY(10px)}to{opacity:1;transform:none}}
.lt-head{display:flex;align-items:center;gap:10px;padding:14px 16px;background:#2a2522;color:#fff;border-bottom:6px solid transparent;border-image:repeating-linear-gradient(-45deg,#f2b705 0 10px,#2a2522 10px 20px) 6}
.lt-head b{font:800 1.08rem 'Archivo',system-ui,sans-serif;display:block}.lt-head small{color:#ffd24d;font:600 .78rem 'Source Sans 3',sans-serif}
.lt-head button{margin-left:auto;background:transparent;border:0;color:#fff;font-size:1.5rem;cursor:pointer;width:36px;height:36px;border-radius:50%}.lt-head button:hover{background:rgba(255,255,255,.15)}
.lt-log{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px}
.lt-msg{max-width:86%;padding:10px 14px;border-radius:10px;font:.96rem/1.5 'Source Sans 3',system-ui,sans-serif;white-space:pre-line;animation:ltIn .3s ease}
.lt-bot{background:#fff;color:#1f1b18;border:1px solid #e4ddd3;border-bottom-left-radius:3px;align-self:flex-start}.lt-bot a{color:#a8432b;font-weight:700;text-decoration-thickness:2px}
.lt-me{background:#2a2522;color:#fff;border-bottom-right-radius:3px;align-self:flex-end}
.lt-chips{display:flex;flex-wrap:wrap;gap:6px}.lt-chips button{border:1.5px solid #2a2522;background:#fff;color:#2a2522;border-radius:6px;padding:6px 12px;font:600 .88rem 'Source Sans 3',system-ui,sans-serif;cursor:pointer;transition:background .25s,color .25s}.lt-chips button:hover{background:#2a2522;color:#fff}
.lt-form{display:flex;gap:8px;padding:12px;border-top:1px solid #e4ddd3;background:#fff}.lt-form input{flex:1;min-width:0;border:2px solid #e4ddd3;border-radius:8px;padding:10px 12px;font:inherit}.lt-form input:focus{outline:0;border-color:#2a2522}
.lt-form button{border:0;background:#f2b705;color:#2a2522;border-radius:8px;padding:0 14px;font-weight:800;cursor:pointer}
.lt-typing{display:inline-flex;gap:4px}.lt-typing span{width:6px;height:6px;border-radius:50%;background:#9a9089;animation:ltDot 1s infinite}.lt-typing span:nth-child(2){animation-delay:.15s}.lt-typing span:nth-child(3){animation-delay:.3s}
@keyframes ltDot{0%,100%{opacity:.3}50%{opacity:1}}
@media(max-width:640px){.lt-btn{bottom:84px;right:12px;padding:8px}.lt-btn span{display:none}.lt-box{right:12px;bottom:144px;height:min(480px,calc(100vh - 170px))}}
@media(prefers-reduced-motion:reduce){.lt-box,.lt-msg{animation:none}}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const btn = document.createElement('button');
  btn.className = 'lt-btn'; btn.type = 'button'; btn.setAttribute('aria-label', 'Chat with Sukh Construction'); btn.setAttribute('aria-expanded', 'false');
  btn.innerHTML = '<i aria-hidden="true">?</i><span>Ask the site office</span>';
  document.body.appendChild(btn);
  let box, log, input, started = false;

  const tel = () => `<a href="${S.phoneHref}">${S.phone}</a>`;
  const tel2 = () => `<a href="${S.phone2Href}">${S.phone2}</a>`;
  const wa = (t) => `<a href="https://wa.me/${S.whatsapp}?text=${encodeURIComponent(t || `Hi ${S.name}, I’d like a quote for `)}" target="_blank" rel="noopener">WhatsApp</a>`;
  const svc = (id, tab, label) => `<a href="services.html?tab=${tab}#${id}">${label}</a>`;
  const MAIN = ['Services', 'Get a quote', 'Areas', 'Contact'];
  const MAP = { 'Services': 'services', 'Get a quote': 'quote', 'Areas': 'area', 'Contact': 'contact', 'Leak': 'leak', 'Extensions': 'extension', 'Lofts': 'loft', 'Roofing': 'roofing work', 'Planning': 'planning permission' };
  const intents = [
    { re: /leak|drip|water (coming|getting)|coming through|damp patch|stain on (the )?ceiling/i, run: () => say(`Sorry to hear that. While you get help:\n1. Catch the drips with a bucket or towels.\n2. Keep water away from lights and sockets. Switch that circuit off if it’s safe to.\n3. Take photos inside and of the roof from the ground.\n4. Don’t go up on the roof yourself.\nThen call ${tel()} or send the photos on ${wa(`Hi ${S.name}, my roof is leaking. `)}.`).then(() => chips(['Contact', 'Roofing'])) },
    { re: /quote|price|cost|how much|estimate|£|cheap|budget|per (square|m)/i, run: () => say(`Every job is different, so we price it once we’ve seen it. The quickest way: send photos and a line about the job on ${wa()}, or use the <a href="quote.html">quote form</a>.`).then(() => chips(['Contact', 'Services'])) },
    { re: /planning|permission|permitted|building reg|party wall|council|architect|drawings?|plans/i, run: () => say(`Many single-storey extensions are permitted development, but it depends on the house. Building regulations usually apply, and the Party Wall Act may if you’re near a shared wall. Check the Planning Portal or Hounslow Council, and ask us when we visit. <a href="index.html#plan">Four things to check</a>`).then(() => chips(['Extensions', 'Get a quote'])) },
    { re: /extension|extend|kitchen|rear|side return|wrap.?around|orangery|lantern/i, run: () => say(`Single-storey rear and side extensions, from the footings to the finished room. On the <a href="index.html#top">home page</a> you can watch one go up stage by stage. ${svc('ext', 'building', 'House extensions')}`).then(() => chips(['Planning', 'Get a quote'])) },
    { re: /loft|attic|dormer|velux|roof window/i, run: () => say(`Loft conversions: dormer or Velux, turning the loft into a bedroom, office or bathroom. ${svc('loft', 'building', 'Loft conversions')}`).then(() => chips(['Planning', 'Get a quote'])) },
    { re: /brick|wall|repoint|pointing|mortar|pier/i, run: () => say(`New brickwork, garden walls and repointing. ${svc('brick', 'building', 'Brickwork & repointing')}`).then(() => chips(['Get a quote', 'Services'])) },
    { re: /renovat|refurb|knock|open plan|structural|steel|rsj|refit/i, run: () => say(`Renovations, knock-throughs and general building work. ${svc('reno', 'building', 'Renovations')}`).then(() => chips(['Get a quote', 'Services'])) },
    { re: /ground|footing|foundation|dig|concrete|base|drain|garden room|outbuilding/i, run: () => say(`Groundworks: footings, concrete bases and drainage runs. ${svc('ground', 'building', 'Groundworks & foundations')}`).then(() => chips(['Get a quote', 'Services'])) },
    { re: /flat roof|\bfelt\b|rubber|epdm|grp|fibreglass|garage roof/i, run: () => say(`Flat roofs on extensions, garages and dormers: rubber (EPDM), fibreglass (GRP) or felt. ${svc('flat', 'roofing', 'Flat roofs')}`).then(() => chips(['Get a quote', 'Roofing'])) },
    { re: /new roof|re.?roof|replace (the|my) roof|whole roof|slate|tiles?\b|slipped|storm|repair/i, run: () => say(`Roof repairs, and new roofs and re-roofs. ${svc('repairs', 'roofing', 'Roof repairs')} · ${svc('reroof', 'roofing', 'Re-roofs')}`).then(() => chips(['Get a quote', 'Leak'])) },
    { re: /chimney|lead|flashing|stack/i, run: () => say(`Chimneys and leadwork: repointing, lead flashing and chimney caps. ${svc('chimney', 'roofing', 'Chimneys & leadwork')}`).then(() => chips(['Get a quote', 'Roofing'])) },
    { re: /fascia|soffit|gutter|downpipe|upvc|barge/i, run: () => say(`uPVC fascias and soffits, and guttering and downpipes. ${svc('fascias', 'roofing', 'Fascias, soffits & guttering')}`).then(() => chips(['Get a quote', 'Roofing'])) },
    { re: /roofing|roof/i, run: () => say(`Roofing: repairs, new roofs and re-roofs, flat roofs, chimneys and leadwork, fascias and guttering. ${svc('repairs', 'roofing', 'All roofing')}`).then(() => chips(['Leak', 'Get a quote'])) },
    { re: /insur|guarantee|warrant|qualif|accredit|certif|review|how long|experience|years|timescale|start date/i, run: () => say(`Please ask us about that directly for your job. Call ${tel()} or ${tel2()}, or message on ${wa()}.`).then(() => chips(MAIN)) },
    { re: /area|where|cover|near|local|postcode|location|based|hounslow|feltham|isleworth|heston|twickenham|ealing|southall|hayes/i, run: () => say(`We’re based in Hounslow. Send your postcode on ${wa(`Hi ${S.name}, do you cover my area? My postcode is `)} and we’ll confirm.`).then(() => chips(MAIN)) },
    { re: /service|what do you do|offer|help with|do you do/i, run: () => say(`Building: extensions, loft conversions, brickwork, renovations and groundworks. Roofing: repairs, re-roofs, flat roofs, chimneys, fascias and guttering. <a href="services.html">All services</a>`).then(() => chips(['Extensions', 'Lofts', 'Roofing', 'Get a quote'])) },
    { re: /contact|phone|call|number|whatsapp|text|message|hours|open/i, run: () => say(`📞 Call ${tel()} or ${tel2()}\n💬 ${wa()}\n✉️ Text ${tel()}\nOr <a href="contact.html">see all the ways to reach us</a>.`).then(() => chips(MAIN)) },
    { re: /^(hi|hello|hey|hiya|alright|yo|sat sri akal|salaam|good (morning|afternoon|evening))\b/i, run: () => say('Hi! What are you planning?').then(() => chips(MAIN)) },
    { re: /thank|cheers|\bta\b|great|perfect|nice/i, run: () => say('No problem. Speak soon!').then(() => chips(MAIN)) },
  ];
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  async function say(html, ms = 550) {
    const t = document.createElement('div'); t.className = 'lt-msg lt-bot'; t.innerHTML = '<span class="lt-typing"><span></span><span></span><span></span></span>';
    log.appendChild(t); log.scrollTop = log.scrollHeight; await wait(ms); t.innerHTML = html; log.scrollTop = log.scrollHeight;
  }
  function me(text) { const m = document.createElement('div'); m.className = 'lt-msg lt-me'; m.textContent = text; log.appendChild(m); log.scrollTop = log.scrollHeight; }
  function chips(list) {
    const c = document.createElement('div'); c.className = 'lt-chips';
    list.forEach((l) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = l; b.addEventListener('click', () => { c.remove(); me(l); handle(MAP[l] || l); }); c.appendChild(b); });
    log.appendChild(c); log.scrollTop = log.scrollHeight;
  }
  async function handle(q) {
    const hit = intents.find((i) => i.re.test(q));
    if (hit) return hit.run();
    await say(`Best to ask us directly. Message us on ${wa()} or call ${tel()}.`); chips(MAIN);
  }
  function open() {
    if (!box) {
      box = document.createElement('div'); box.className = 'lt-box'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Chat with Sukh Construction');
      box.innerHTML = '<div class="lt-head"><div><b>Site office</b><small>Building or roofing questions? Ask away</small></div><button type="button" aria-label="Close chat">×</button></div><div class="lt-log" aria-live="polite"></div><form class="lt-form"><label for="lt-in" style="position:absolute;left:-9999px">Your message</label><input id="lt-in" autocomplete="off" placeholder="Type a question…" maxlength="300"><button type="submit">Send</button></form>';
      document.body.appendChild(box); log = box.querySelector('.lt-log'); input = box.querySelector('#lt-in');
      box.querySelector('.lt-head button').addEventListener('click', close);
      box.querySelector('form').addEventListener('submit', (e) => { e.preventDefault(); const v = input.value.trim(); if (!v) return; input.value = ''; log.querySelectorAll('.lt-chips').forEach((c) => c.remove()); me(v); handle(v); });
    }
    box.hidden = false; btn.setAttribute('aria-expanded', 'true'); input.focus();
    if (!started) { started = true; say('Hi! Welcome to <strong>Sukh Construction &amp; Roofing</strong> in Hounslow. Ask about extensions, lofts, brickwork, roofing, or how to get a quote.', 300).then(() => chips(MAIN)); }
  }
  function close() { if (!box) return; box.hidden = true; btn.setAttribute('aria-expanded', 'false'); btn.focus(); }
  btn.addEventListener('click', () => (box && !box.hidden ? close() : open()));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && box && !box.hidden) close(); });
})();
