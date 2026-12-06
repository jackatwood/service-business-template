/*
  Builds every page from the details in business.js.
  You shouldn't need to edit this file.
*/
{
  const OWN = window.BUSINESS || {};
  const PRESETS = window.PRESETS || {};
  let B = OWN;

  // ---------- helpers ----------
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const tel = (p) => "tel:" + String(p || "").replace(/[^\d+]/g, "");
  const slug = (s) => String(s).toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const initials = (n) => String(n || "").replace(/&/g, " ").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("");
  const fmtHour = (h) => { const n = Number(h); const hr = n % 12 || 12; const m = Math.round((n % 1) * 60); return hr + (m ? ":" + String(m).padStart(2, "0") : "") + (n < 12 || n === 24 ? "am" : "pm"); };
  const list = (a) => (Array.isArray(a) ? a : []);

  const ICONS = {
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
    menu: '<path d="M4 8h16M4 16h16"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    star: '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>'
  };
  const icon = (n, cls = "") => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;

  const PAGES = [["index.html", "Home"], ["services.html", "Services"], ["about.html", "About"], ["contact.html", "Contact"]];
  const here = (location.pathname.split("/").pop() || "index.html").toLowerCase();

  const WHEN = ["As soon as possible", "This week", "Next week", "I'm flexible"];
  const STEPS = [
    ["Tell us what you need", "Fill in the work order or call. We reply within the hour during business hours."],
    ["We come to look", "A free visit in a two-hour window, with a text when we're on the way."],
    ["Approve a fixed price", "You get a written quote. The price doesn't change once you say yes."],
    ["We do the job and clean up", "Work done right, area left tidy, and a warranty on everything we do."]
  ];

  // ---------- pieces ----------
  const R = {};

  R.header = () => `
    <a class="skip" href="#main">Skip to content</a>
    <div class="wrap bar">
      <a class="brand-mark" href="index.html"><span class="mono" aria-hidden="true">${esc(initials(B.name))}</span><span>${esc(B.name)}</span></a>
      <nav class="nav" id="nav" aria-label="Main">
        <ul>${PAGES.map(([href, label]) => `<li><a href="${href}"${href === here ? ' aria-current="page"' : ""}>${label}</a></li>`).join("")}</ul>
      </nav>
      <a class="call" href="${tel(B.phone)}" aria-label="Call ${esc(B.phone)}">${icon("phone")}<span>${esc(B.phone)}</span></a>
      <a class="btn btn-light" href="contact.html">Book a visit</a>
      <button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav" aria-label="Open menu">${icon("menu")}</button>
    </div>`;

  R.hero = () => {
    const svcs = list(B.services).slice(0, 5);
    const no = String(1000 + ((new Date().getDate() * 37 + new Date().getMonth() * 11) % 8999)).padStart(4, "0");
    return `
    <div class="wrap hero-grid">
      <div>
        <p class="where">${icon("pin")}${esc(B.trade)} in ${esc(B.city)}</p>
        <h1>${esc(B.headline)}</h1>
        <p class="lead">${esc(B.intro)}</p>
        <div class="actions">
          <a class="btn btn-light" href="#ticket">Request a visit</a>
          <a class="btn btn-ghost" href="${tel(B.phone)}">${icon("phone")}Call ${esc(B.phone)}</a>
        </div>
        ${B.emergency ? `<p class="emergency"><i aria-hidden="true"></i>${esc(B.emergency)}</p>` : ""}
        <ul class="facts">${list(B.stats).slice(0, 3).map((s) => `<li><b>${esc(s.value)}</b><span>${esc(s.label)}</span></li>`).join("")}</ul>
      </div>
      <form class="ticket" id="ticket" aria-labelledby="tk-title" novalidate>
        <div class="tk-head"><h2 id="tk-title">Work order</h2><span class="tk-no">No. ${no}</span></div>
        <fieldset>
          <legend>What do you need?</legend>
          ${svcs.map((s, i) => `
            <label class="line">
              <input type="radio" name="svc" value="${i}"${i === 0 ? " checked" : ""}>
              <span class="box">${icon("check")}</span>
              <span class="ln-name">${esc(s.name)}</span><span class="leader" aria-hidden="true"></span>
              <span class="ln-price">${esc(s.from)}</span>
            </label>`).join("")}
        </fieldset>
        <div class="tk-detail" id="tk-detail" aria-live="polite"></div>
        <fieldset>
          <legend>When?</legend>
          <div class="chips">${WHEN.map((w, i) => `<label><input type="radio" name="when" value="${esc(w)}"${i === 0 ? " checked" : ""}><span>${esc(w)}</span></label>`).join("")}</div>
        </fieldset>
        <div id="tk-action"><button class="btn btn-ink" type="submit">Request this job</button></div>
        <div class="stamp" aria-hidden="true">Requested</div>
      </form>
    </div>`;
  };

  R.trust = () => `<ul class="wrap">${list(B.trust).map((t) => `<li>${icon("shield")}${esc(t)}</li>`).join("")}</ul>`;

  R.services = () => `
    <div class="wrap">
      <div class="sec-head">
        <h2>Services and starting prices</h2>
        <p>Every job gets a fixed written quote before work starts. These are typical starting points so you know roughly what to expect.</p>
      </div>
      <div class="invoice">
        <div class="inv-row inv-head" aria-hidden="true"><span>Service</span><span>Typical time</span><span style="text-align:right">Starts at</span><span></span></div>
        ${list(B.services).map((s) => `
          <a class="inv-row" href="services.html#${slug(s.name)}">
            <div><h3>${esc(s.name)}</h3><p>${esc(s.summary)}</p></div>
            <span class="inv-time">${icon("clock")}${esc(s.time)}</span>
            <span class="inv-price">${esc(s.from)}</span>
            <span class="inv-go">Details</span>
          </a>`).join("")}
        <div class="inv-foot"><span>Not sure what you need? Describe the problem and we'll tell you.</span><a class="btn btn-brand" href="contact.html">Get a free quote</a></div>
      </div>
    </div>`;

  R.process = () => `
    <div class="wrap">
      <div class="sec-head"><h2>How booking works</h2><p>Four steps, no surprises. Most customers go from first message to finished job in a few days.</p></div>
      <ol class="steps">${(list(B.steps).length ? B.steps.map((s) => [s.title, s.text]) : STEPS).map(([t, p]) => `<li><h3>${esc(t)}</h3><p>${esc(p)}</p></li>`).join("")}</ol>
    </div>`;

  R.reviews = () => {
    const r = B.rating || {};
    return `
    <div class="wrap reviews-grid">
      <div>
        <h2>What customers say</h2>
        ${r.score ? `<div class="score" aria-hidden="true">${esc(r.score)}</div>
        <div class="stars" aria-hidden="true">${icon("star", "fill").repeat(5)}</div>
        <p class="score-note">Rated ${esc(r.score)} out of 5 from ${esc(r.count)} reviews on ${esc(r.source)}</p>` : ""}
      </div>
      <div>
        <ul class="quotes">${list(B.reviews).map((q) => `<li><blockquote>“${esc(q.quote)}”</blockquote><cite><b>${esc(q.name)}</b>, ${esc(q.detail)}</cite></li>`).join("")}</ul>
        ${B === OWN ? "" : '<p class="sample-note">Sample reviews for the demo business.</p>'}
      </div>
    </div>`;
  };

  R.visit = () => `
    <div class="wrap visit">
      <div class="panel">
        <h2>Where we work</h2>
        <p>Based in ${esc(B.city)}. If your town isn't listed, ask anyway: we often travel for larger jobs.</p>
        <ul class="areas">${list(B.areas).map((a) => `<li>${icon("pin")}${esc(a)}</li>`).join("")}</ul>
      </div>
      <div class="panel"><h2>Hours</h2>${hoursBlock()}</div>
    </div>`;

  R.closer = () => `
    <div class="wrap">
      <h2>${esc(B.closer || "Tell us about the job. We'll take it from there.")}</h2>
      <div class="side">
        <a class="big-phone" href="${tel(B.phone)}">${esc(B.phone)}</a>
        <a class="btn btn-light" href="contact.html">Book a visit online</a>
      </div>
    </div>`;

  R.footer = () => `
    <div class="wrap">
      <div class="foot-grid">
        <div>
          <a class="brand-mark" href="index.html"><span class="mono" aria-hidden="true">${esc(initials(B.name))}</span><span>${esc(B.name)}</span></a>
          <p>${esc(B.trade)} in ${esc(B.city)}.</p>
        </div>
        <div><h3>Pages</h3><ul>${PAGES.map(([href, l]) => `<li><a href="${href}">${l}</a></li>`).join("")}</ul></div>
        <div><h3>Services</h3><ul>${list(B.services).slice(0, 5).map((s) => `<li><a href="services.html#${slug(s.name)}">${esc(s.name)}</a></li>`).join("")}</ul></div>
        <div><h3>Contact</h3><ul>
          <li><a href="${tel(B.phone)}">${esc(B.phone)}</a></li>
          <li><a href="mailto:${esc(B.email)}">${esc(B.email)}</a></li>
          <li>${esc(B.address)}</li>
        </ul></div>
      </div>
      <div class="legal"><span>© ${new Date().getFullYear()} ${esc(B.name)}</span><span>Licensed and insured</span></div>
    </div>`;

  // ---------- inner pages ----------
  const page = () => document.body.dataset.page || "home";
  const ticketNo = () => String(1000 + ((new Date().getDate() * 37 + new Date().getMonth() * 11) % 8999));
  const about = () => B.about || {};

  R.pagehead = () => {
    const a = about();
    const heads = {
      services: ["Services", "What we do, what it usually costs and what's included. Every job starts with a free, fixed written quote."],
      about: [`About ${B.name}`, a.intro || `A local ${String(B.trade).toLowerCase()} company serving ${B.city}${a.founded ? ` since ${a.founded}` : ""}.`],
      contact: ["Book a visit", "Tell us what you need and when. We call back within the hour during business hours."]
    };
    const [t, p] = heads[page()] || ["", ""];
    const jump = page() === "services" && list(B.services).length > 1
      ? `<nav class="jump" aria-label="Jump to a service">${list(B.services).map((s) => `<a href="#${slug(s.name)}">${esc(s.name)}</a>`).join("")}</nav>` : "";
    return `<div class="wrap"><p class="where">${icon("pin")}${esc(B.trade)} in ${esc(B.city)}</p><h1>${esc(t)}</h1><p class="lead">${esc(p)}</p>${jump}</div>`;
  };

  // Services page
  R.servicelist = () => `
    <div class="wrap svc-list">${list(B.services).map((s) => `
      <article class="svc" id="${slug(s.name)}">
        <div>
          <h2>${esc(s.name)}</h2>
          <p class="svc-sum">${esc(s.summary)}</p>
          ${list(s.includes).length ? `<h3 class="inc-h">What's included</h3><ul class="inc">${s.includes.map((i) => `<li>${icon("check")}${esc(i)}</li>`).join("")}</ul>` : ""}
        </div>
        <aside class="spec" aria-label="${esc(s.name)} at a glance">
          <dl>
            <div><dt>Typical time</dt><dd>${esc(s.time)}</dd></div>
            <div><dt>Starts at</dt><dd class="spec-price">${esc(s.from)}</dd></div>
          </dl>
          <a class="btn btn-ink" href="contact.html?${esc(new URLSearchParams({ service: s.name }).toString())}">Request this service</a>
        </aside>
      </article>`).join("")}
    </div>`;

  const defaultFaqs = () => [
    { q: "How soon can you come out?", a: "Most jobs can be scheduled within a few days. If it's urgent, call us and we'll tell you the earliest time we have." },
    { q: "Do you charge for estimates?", a: "No. We look at the job and give you a written, fixed price for free." },
    { q: "Are you licensed and insured?", a: "Yes. We're fully licensed and insured, and we're happy to send proof on request." },
    { q: "Which areas do you serve?", a: `${list(B.areas).join(", ")} and nearby. If you're not sure, just ask.` },
    { q: "Do you guarantee your work?", a: "Yes. If something we did isn't right, we come back and fix it." }
  ];
  R.faq = () => {
    const faqs = list(B.faqs).length ? B.faqs : defaultFaqs();
    return `
    <div class="wrap faq-grid">
      <div><h2>Common questions</h2><p class="faq-note">Something else on your mind? Call <a href="${tel(B.phone)}">${esc(B.phone)}</a> and ask.</p></div>
      <div class="faq">${faqs.map((f, i) => `<details${i === 0 ? " open" : ""}><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("")}</div>
    </div>`;
  };

  // About page
  R.story = () => {
    const a = about();
    const story = list(a.story).length ? a.story : [
      `${B.name} is a local ${String(B.trade).toLowerCase()} company serving ${B.city}.`,
      "We built the business on a few simple ideas: show up when we say, price the job before we start, and leave every home better than we found it.",
      "Most of our work comes from customers recommending us to friends and neighbors. We'd like to earn your recommendation too."
    ];
    return `
    <div class="wrap story">
      <div class="story-text"><h2>${esc(a.title || "Our story")}</h2>${story.map((p) => `<p>${esc(p)}</p>`).join("")}</div>
      <aside class="ticket card-ticket" aria-label="At a glance">
        <div class="tk-head"><h2>At a glance</h2>${a.founded ? `<span class="tk-no">Since ${esc(a.founded)}</span>` : ""}</div>
        <dl class="glance">
          ${list(B.stats).map((s) => `<div><dt>${esc(s.label)}</dt><dd>${esc(s.value)}</dd></div>`).join("")}
          <div><dt>Service area</dt><dd>${esc(B.city)}</dd></div>
        </dl>
      </aside>
    </div>`;
  };

  R.values = () => {
    const vals = list(about().values).length ? about().values : [
      { title: "On time, every time", text: "You get an arrival window and a heads-up when we're on the way." },
      { title: "Price first, work second", text: "A written, fixed quote before we start. No surprise charges." },
      { title: "Leave it cleaner", text: "We protect your home while we work and clean up before we leave." }
    ];
    return `
    <div class="wrap">
      <div class="sec-head"><h2>What you can count on</h2><p>Promises we make on every job, and the standard we hold our team to.</p></div>
      <ul class="values">${vals.map((v) => `<li><h3>${esc(v.title)}</h3><p>${esc(v.text)}</p></li>`).join("")}</ul>
      <ul class="badges">${list(B.trust).map((t) => `<li>${icon("shield")}${esc(t)}</li>`).join("")}</ul>
    </div>`;
  };

  R.team = () => {
    const team = list(about().team);
    if (!team.length) return "";
    return `
    <div class="wrap">
      <div class="sec-head"><h2>The people who'll show up</h2><p>Every one of them is trained, background-checked and proud of their work.</p></div>
      <ul class="team">${team.map((m) => `
        <li>
          ${m.photo ? `<img src="${esc(m.photo)}" alt="${esc(m.name)}" loading="lazy" width="400" height="460">` : `<div class="avatar" aria-hidden="true">${esc(initials(m.name))}</div>`}
          <b>${esc(m.name)}</b><span>${esc(m.role)}</span>
        </li>`).join("")}
      </ul>
    </div>`;
  };

  // Contact page
  const hoursBlock = () => {
    const now = new Date(), day = now.getDay(), h = now.getHours() + now.getMinutes() / 60;
    const hours = list(B.hours);
    const today = hours.find((x) => list(x.days).includes(day));
    const open = today && !today.closed && h >= today.open && h < today.close;
    return `<p class="status${open ? "" : " closed"}"><i aria-hidden="true"></i>${open ? "Open now" : "Closed now. Leave a message and we'll call back."}</p>
      <table class="hours"><tbody>${hours.map((x) => `<tr${x === today ? ' class="today"' : ""}><td>${esc(x.label)}</td><td>${x.closed ? "Closed" : `${fmtHour(x.open)} – ${fmtHour(x.close)}`}</td></tr>`).join("")}</tbody></table>`;
  };

  R.contact = () => {
    const field = (id, label, input, hint = "") => `
      <div class="field" data-field="${id}">
        <label for="${id}">${label}</label>
        ${input}
        ${hint ? `<p class="hint" id="${id}-hint">${hint}</p>` : ""}
        <p class="err" id="${id}-err" hidden></p>
      </div>`;
    return `
    <div class="wrap contact-grid">
      <div class="order-wrap">
        <form class="ticket order" id="order" novalidate aria-labelledby="order-title">
          <div class="tk-head"><h2 id="order-title">Work order</h2><span class="tk-no">No. ${ticketNo()}</span></div>
          <div class="err-summary" id="err-summary" tabindex="-1" hidden></div>
          <div class="row2">
            ${field("f-name", "Your name <span class=\"req\">(required)</span>", `<input id="f-name" name="name" type="text" autocomplete="name" required aria-describedby="f-name-err">`)}
            ${field("f-phone", "Phone <span class=\"req\">(required)</span>", `<input id="f-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" required aria-describedby="f-phone-err">`)}
          </div>
          <div class="row2">
            ${field("f-email", "Email", `<input id="f-email" name="email" type="email" autocomplete="email" aria-describedby="f-email-hint f-email-err">`, "Optional, for a written quote")}
            ${field("f-where", "Job address or ZIP", `<input id="f-where" name="address" type="text" autocomplete="street-address" aria-describedby="f-where-hint f-where-err">`, "Helps us confirm we cover your area")}
          </div>
          ${field("f-service", "What do you need?", `<select id="f-service" name="service">${list(B.services).map((s) => `<option>${esc(s.name)}</option>`).join("")}<option>Something else</option></select>`)}
          <fieldset class="field">
            <legend>When?</legend>
            <div class="chips">${WHEN.map((w, i) => `<label><input type="radio" name="when" value="${esc(w)}"${i === 0 ? " checked" : ""}><span>${esc(w)}</span></label>`).join("")}</div>
          </fieldset>
          ${field("f-details", "Tell us about the job", `<textarea id="f-details" name="details" rows="4" aria-describedby="f-details-hint f-details-err"></textarea>`, "What's happening, where in the home, anything we should know")}
          <fieldset class="field">
            <legend>Best way to reach you</legend>
            <div class="chips">${["Call", "Text", "Email"].map((w, i) => `<label><input type="radio" name="reach" value="${w}"${i === 0 ? " checked" : ""}><span>${w}</span></label>`).join("")}</div>
          </fieldset>
          <button class="btn btn-ink" type="submit">Send request</button>
          <p class="send-err" id="send-err" role="alert" hidden></p>
          <p class="fine">We only use your details to reply to this request.</p>
          <div class="stamp" aria-hidden="true">Received</div>
        </form>
      </div>
      <aside class="contact-side">
        <div class="panel">
          <h2>Call us</h2>
          <a class="big-phone" href="${tel(B.phone)}">${esc(B.phone)}</a>
          ${B.emergency ? `<p class="emergency on-panel"><i aria-hidden="true"></i>${esc(B.emergency)}</p>` : ""}
        </div>
        <div class="panel">
          <h2>Email or visit</h2>
          <ul class="contact-list">
            <li><a href="mailto:${esc(B.email)}">${esc(B.email)}</a></li>
            <li>${esc(B.address)}</li>
          </ul>
        </div>
      </aside>
    </div>`;
  };

  // ---------- behaviour ----------
  function wireOrder() {
    const form = document.getElementById("order");
    if (!form) return;
    const params = new URLSearchParams(location.search);
    const want = params.get("service");
    if (want) {
      const opt = [...form.service.options].find((o) => o.value === want);
      if (opt) form.service.value = want;
    }
    const when = params.get("when");
    if (when) [...form.querySelectorAll('input[name="when"]')].forEach((r) => { r.checked = r.value === when; });

    const rules = {
      name: (v) => (v.trim() ? "" : "Enter your name so we know who to ask for."),
      phone: (v) => (v.replace(/\D/g, "").length >= 7 ? "" : "Enter a phone number with area code, like (555) 123-4567."),
      email: (v) => (!v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? "" : "Check the email address, or leave it blank.")
    };
    const check = (name) => {
      const el = form.elements[name];
      const msg = rules[name](el.value);
      const err = document.getElementById(el.id + "-err");
      err.textContent = msg; err.hidden = !msg;
      el.setAttribute("aria-invalid", msg ? "true" : "false");
      el.closest(".field").classList.toggle("bad", !!msg);
      return msg;
    };
    Object.keys(rules).forEach((n) => form.elements[n].addEventListener("blur", () => { if (form.elements[n].value || form.dataset.tried) check(n); }));

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      form.dataset.tried = "1";
      const bad = Object.keys(rules).map((n) => [n, check(n)]).filter(([, m]) => m);
      const sum = document.getElementById("err-summary");
      if (bad.length) {
        sum.innerHTML = `<p><b>Please fix ${bad.length === 1 ? "this" : "these"} before sending:</b></p><ul>${bad.map(([n, m]) => `<li><a href="#${form.elements[n].id}">${esc(m)}</a></li>`).join("")}</ul>`;
        sum.hidden = false; sum.focus();
        return;
      }
      sum.hidden = true;
      const btn = form.querySelector('button[type="submit"]'), sendErr = document.getElementById("send-err");
      sendErr.hidden = true;
      if (B.formEndpoint) {
        btn.disabled = true; btn.textContent = "Sending…";
        try {
          const res = await fetch(B.formEndpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
          if (!res.ok) throw new Error(res.status);
        } catch (err) {
          btn.disabled = false; btn.textContent = "Send request";
          sendErr.textContent = `Your request didn't go through. Try again, or call us at ${B.phone}.`;
          sendErr.hidden = false;
          return;
        }
      }
      const first = form.elements.name.value.trim().split(/\s+/)[0];
      form.classList.add("stamped");
      const done = document.createElement("div");
      done.className = "order-done"; done.setAttribute("role", "status"); done.tabIndex = -1;
      done.innerHTML = `<h2>Thanks, ${esc(first)}. Request received.</h2>
        <p>We'll ${form.reach.value === "Text" ? "text" : form.reach.value === "Email" ? "email" : "call"} you within the hour during business hours about <b>${esc(form.service.value.toLowerCase())}</b>.</p>
        <p>Need us sooner? Call <a href="${tel(B.phone)}">${esc(B.phone)}</a>.</p>
        ${B.formEndpoint ? "" : '<p class="owner-note">Site owner: this form isn\'t connected yet, so nothing was sent. Add a formEndpoint in business.js to receive requests by email.</p>'}`;
      [...form.children].forEach((c) => { if (!c.classList.contains("tk-head") && !c.classList.contains("stamp")) c.hidden = true; });
      form.appendChild(done);
      done.focus();
    });
  }

  function wireTicket() {
    const form = document.getElementById("ticket");
    if (!form) return;
    const svcs = list(B.services);
    const detail = document.getElementById("tk-detail");
    const show = () => {
      const s = svcs[Number(form.svc.value)] || {};
      detail.innerHTML = `<p>${esc(s.summary)}</p><p class="meta">${icon("clock")}Usually takes ${esc(s.time)}</p>`;
    };
    form.addEventListener("change", (e) => { if (e.target.name === "svc") show(); });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const s = svcs[Number(form.svc.value)] || {};
      const when = form.when.value;
      form.classList.remove("stamped"); void form.offsetWidth; form.classList.add("stamped");
      const q = new URLSearchParams({ service: s.name || "", when }).toString();
      document.getElementById("tk-action").innerHTML = `
        <p class="tk-next"><b>${esc(s.name)}</b>, ${esc(when.toLowerCase())}. One more step: tell us how to reach you.</p>
        <a class="btn btn-ink" href="contact.html?${esc(q)}">Add your contact details</a>`;
    });
    show();
  }

  function wireHeader() {
    const header = document.querySelector(".site-header");
    const btn = document.querySelector(".menu-btn"), nav = document.getElementById("nav");
    if (btn && nav) btn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      btn.innerHTML = icon(open ? "close" : "menu");
    });
    const onScroll = () => header && header.classList.toggle("scrolled", scrollY > 8);
    if (!wireHeader.done) { addEventListener("scroll", onScroll, { passive: true }); wireHeader.done = true; }
    onScroll();
  }

  function demoSwitcher() {
    document.querySelector(".demo")?.remove();
    if (!OWN.demoSwitcher || !Object.keys(PRESETS).length) return;
    const el = document.createElement("div");
    el.className = "demo";
    const opts = [["own", `${OWN.trade} (business.js)`], ...Object.entries(PRESETS).map(([k, p]) => [k, p.trade])];
    let cur = "own"; try { cur = sessionStorage.getItem("preset") || "own"; } catch (e) {}
    el.innerHTML = `<label for="demo-sel">Preview as</label><select id="demo-sel">${opts.map(([k, l]) => `<option value="${k}"${k === cur ? " selected" : ""}>${esc(l)}</option>`).join("")}</select>`;
    document.body.appendChild(el);
    el.querySelector("select").addEventListener("change", (e) => {
      try { sessionStorage.setItem("preset", e.target.value); } catch (err) {}
      render();
      document.getElementById("demo-sel")?.focus();
    });
  }

  function pickBusiness() {
    let key = "own";
    if (OWN.demoSwitcher) { try { key = sessionStorage.getItem("preset") || "own"; } catch (e) {} }
    B = key !== "own" && PRESETS[key] ? { demoSwitcher: true, ...PRESETS[key] } : OWN;
  }

  function applyTheme() {
    const s = document.documentElement.style;
    s.setProperty("--brand", B.brand || "#1f3bd6");
    s.setProperty("--on-brand", B.brandText || "#ffffff");
    s.setProperty("--ticket", B.ticket || "#ffd94a");
    const page = document.body.dataset.page || "home";
    const label = { home: `${B.trade} in ${B.city}`, services: "Services", about: "About", contact: "Contact" }[page];
    document.title = page === "home" ? `${B.name} | ${label}` : `${label} | ${B.name}`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", B.intro || "");
  }

  function render() {
    pickBusiness();
    applyTheme();
    document.querySelectorAll("[data-render]").forEach((el) => {
      const fn = R[el.dataset.render];
      if (fn) el.innerHTML = fn();
    });
    wireHeader();
    document.querySelectorAll("[data-render]").forEach((el) => { el.hidden = !el.innerHTML.trim(); });
    wireTicket();
    wireOrder();
    demoSwitcher();
  }

  render();
}
