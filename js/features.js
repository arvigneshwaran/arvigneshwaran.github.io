/* Live features: terminal, contact form, Google Sheet content, GitHub repos, visitor counter */
(() => {
  const PF = window.PF; if (!PF) return;
  const D = PF.D, P = D.profile, I = D.integrations || {}, esc = PF.esc;
  const $ = (s, el = document) => el.querySelector(s);

  /* ===================== 1. INTERACTIVE TERMINAL ===================== */
  const out = $("#termOut"), inp = $("#termIn"), term = $("#terminalBox");
  if (out && inp) {
    const line = (html, cls = "") => { const d = document.createElement("div"); d.className = "t-line " + cls; d.innerHTML = html; out.appendChild(d); out.scrollTop = out.scrollHeight; };
    const prompt = cmd => line(`<span class="t-prompt">visitor@vignesh:~$</span> ${esc(cmd)}`);
    const list = arr => arr.map(x => `  <span class="t-dim">›</span> ${x}`).join("<br>");
    const C = {
      help: () => list(Object.keys(C).filter(k => !["sudo", "hack", "rm"].includes(k)).map(k => `<button class="t-cmd" data-cmd="${k}">${k}</button>`)),
      whoami: () => `<b>${esc(P.name)}</b> — ${esc(P.role)}<br>${esc(P.intro)}`,
      about: () => esc(D.about.text),
      skills: () => D.skills.map(g => `<span class="t-key">${esc(g.group).padEnd(14, " ")}</span> ${g.items.map(esc).join(", ")}`).join("<br>"),
      projects: () => list(D.projects.map(p => `<b>${esc(p.title)}</b> <span class="t-dim">[${esc(p.status)}]</span> — <button class="t-link" data-open="${esc(p.id)}">open</button>`)),
      experience: () => D.experience.map(x => `<b>${esc(x.role)}</b> @ ${esc(x.org)} <span class="t-dim">(${esc(x.period)})</span>`).join("<br>"),
      certs: () => list(D.certifications.map(c => typeof c === "string" ? esc(c) : `${esc(c.title)} <span class="t-dim">— ${esc(c.issuer)}</span>`)),
      education: () => D.about.education.map(e => `${esc(e.title)} — ${esc(e.place)} <span class="t-dim">(${esc(e.meta)})</span>`).join("<br>"),
      contact: () => `email   <a href="mailto:${esc(P.email)}">${esc(P.email)}</a><br>github  <a href="${esc(P.github)}" target="_blank" rel="noopener">${esc(P.github)}</a>${P.linkedin ? `<br>linkedin <a href="${esc(P.linkedin)}" target="_blank" rel="noopener">${esc(P.linkedin)}</a>` : ""}`,
      resume: () => { if (P.resume) PF.download(P.resume, "A_R_Vigneshwaran_Resume.pdf"); return "Downloading resume…"; },
      github: () => { window.open(P.github, "_blank"); return `Opening ${esc(P.github)}…`; },
      nmap: () => `Starting Nmap scan on vignesh.dev …<br><span class="t-key">PORT      STATE  SERVICE</span><br>443/tcp   open   portfolio<br>8080/tcp  open   curiosity<br>1337/tcp  open   learning<br>22/tcp    <span class="t-warn">filtered</span> secrets<br><span class="t-dim">Nmap done: 1 human up — ready to hire.</span>`,
      theme: () => { $("#themeBtn")?.click(); return `Theme switched to ${document.documentElement.dataset.theme === "dark" ? "dark" : "light"}.`; },
      date: () => new Date().toString(),
      clear: () => { out.innerHTML = ""; return null; },
      sudo: () => `<span class="t-warn">[sudo] permission denied:</span> nice try. This incident will be reported to… Vignesh.`,
      hack: () => `<span class="t-warn">Access denied.</span> Ethical hackers ask permission first.`,
      rm: () => `<span class="t-warn">rm: refusing to delete the portfolio.</span>`
    };
    const hist = []; let hi = 0;
    const run = raw => {
      const cmd = raw.trim(); if (!cmd) return;
      hist.push(cmd); hi = hist.length; prompt(cmd);
      const key = cmd.toLowerCase().split(/\s+/)[0];
      const fn = C[key];
      const res = fn ? fn() : `command not found: ${esc(key)} — type <button class="t-cmd" data-cmd="help">help</button>`;
      if (res !== null && res !== undefined) line(res, fn ? "" : "t-err");
    };
    inp.addEventListener("keydown", e => {
      if (e.key === "Enter") { run(inp.value); inp.value = ""; }
      else if (e.key === "ArrowUp") { if (hi > 0) inp.value = hist[--hi]; e.preventDefault(); }
      else if (e.key === "ArrowDown") { inp.value = hi < hist.length - 1 ? hist[++hi] : (hi = hist.length, ""); e.preventDefault(); }
      else if (e.key === "Tab") { const m = Object.keys(C).filter(k => k.startsWith(inp.value.toLowerCase())); if (m.length === 1) inp.value = m[0]; e.preventDefault(); }
    });
    document.addEventListener("click", e => { const b = e.target.closest("[data-cmd]"); if (b) { run(b.dataset.cmd); if (matchMedia("(pointer: fine)").matches) inp.focus(); } });
    term.addEventListener("click", e => { if (!e.target.closest("a, button") && matchMedia("(pointer: fine)").matches) inp.focus(); });

    // welcome banner, then auto-type "whoami" the first time it scrolls into view
    line(`<span class="t-ok">●</span> secure shell established — type <button class="t-cmd" data-cmd="help">help</button> or tap a command below.`);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    new IntersectionObserver((es, ob) => {
      if (!es[0].isIntersecting) return; ob.disconnect();
      if (reduce) return run("whoami");
      let i = 0; const w = "whoami";
      const t = setInterval(() => { inp.value = w.slice(0, ++i); if (i === w.length) { clearInterval(t); setTimeout(() => { run(w); inp.value = ""; }, 350); } }, 110);
    }, { threshold: .5 }).observe(term);
  }

  /* ===================== 2. CONTACT FORM (FormSubmit, or Web3Forms when a key is set) ===================== */
  const form = $("#contactForm");
  if (form) {
    const status = $("#formStatus"), btn = form.querySelector("button[type=submit]");
    const say = (html, cls) => { status.innerHTML = html; status.className = "form-status " + cls; };
    const links = d => {
      const su = encodeURIComponent("Portfolio message from " + d.name), body = encodeURIComponent(`${d.message}\n\n— ${d.name} (${d.email})`);
      return {
        mail: `mailto:${P.email}?subject=${su}&body=${body}`,
        gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(P.email)}&su=${su}&body=${body}`
      };
    };
    const alt = l => `<a href="${esc(l.mail)}">your email app</a> or <a href="${esc(l.gmail)}" target="_blank" rel="noopener">Gmail</a>`;
    form.addEventListener("submit", async e => {
      e.preventDefault();
      if (form._honey.value) return;
      const data = { name: form.name.value.trim(), email: form.email.value.trim(), message: form.message.value.trim() };
      if (!data.name || !/^\S+@\S+\.\S+$/.test(data.email) || data.message.length < 5) return say("Please fill in your name, a valid email and a short message.", "err");
      const l = links(data);
      if (!I.web3formsKey && !I.contactFormEmail) {
        location.href = l.mail;
        return say(`Your message is ready to send in ${alt(l)}.`, "ok");
      }
      btn.disabled = true; btn.textContent = "Sending…"; say("", "");
      try {
        const w3 = !!I.web3formsKey, subject = `Portfolio message from ${data.name}`;
        const r = await fetch(w3 ? "https://api.web3forms.com/submit" : `https://formsubmit.co/ajax/${encodeURIComponent(I.contactFormEmail)}`, {
          method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(w3 ? { access_key: I.web3formsKey, ...data, subject, from_name: "Portfolio website" }
            : { ...data, _subject: subject, _template: "table", _captcha: "false", _replyto: data.email })
        });
        const j = await r.json().catch(() => ({}));
        if (!r.ok || String(j.success) !== "true") throw new Error(j.message || j.body?.message || j.error || `error ${r.status}`);
        form.reset(); say("Thanks! Your message was sent — I'll reply soon.", "ok"); PF.toast("Message sent ✓");
      } catch (err) {
        const why = String(err && err.message || err || "");
        say(`Couldn't send right now. Please use ${alt(l)} instead.<br><small>Reason: ${esc(/failed to fetch|networkerror|load failed/i.test(why) ? "the mail service could not be reached" : why)}</small>`, "err");
      } finally { btn.disabled = false; btn.textContent = "Send message"; }
    });
  }

  /* ===================== 3. GOOGLE SHEET CONTENT ===================== */
  const parseCSV = txt => {
    const rows = []; let row = [], f = "", q = false;
    for (let i = 0; i < txt.length; i++) {
      const c = txt[i];
      if (q) { if (c === '"') { if (txt[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
      else if (c === '"') q = true; else if (c === ",") { row.push(f); f = ""; }
      else if (c === "\n" || c === "\r") { if (c === "\r" && txt[i + 1] === "\n") i++; row.push(f); rows.push(row); row = []; f = ""; }
      else f += c;
    }
    if (f || row.length) { row.push(f); rows.push(row); }
    const head = (rows.shift() || []).map(h => h.trim().toLowerCase().replace(/\s+/g, "_"));
    return rows.filter(r => r.some(x => x.trim())).map(r => Object.fromEntries(head.map((h, i) => [h, (r[i] || "").trim()])));
  };
  const split = (s, sep) => (s || "").split(sep).map(x => x.trim()).filter(Boolean);
  const truthy = s => /^(yes|true|1|y)$/i.test(s || "");
  const loadSheet = async () => {
    let changed = false;
    try {
      if (I.sheetProjectsCsv) {
        const rows = parseCSV(await (await fetch(I.sheetProjectsCsv, { cache: "no-store" })).text());
        if (rows.length) {
          D.projects = rows.map((r, i) => ({
            id: r.id || `p${i}`, title: r.title, fullTitle: r.full_title || r.title, category: r.category, status: r.status,
            summary: r.summary, description: r.description || r.summary, featured: truthy(r.featured),
            featuresLabel: r.features_label || "Key Features", features: split(r.features, "|"),
            stackLabel: r.stack_label || "Tech Stack", stack: split(r.stack, ","),
            cover: r.cover_image ? { kind: "screenshot", src: r.cover_image, alt: r.title } : { kind: "illustration", art: r.cover_art || "shield" },
            gallery: split(r.gallery, "|").map(src => ({ src, caption: r.title })), github: r.github, demo: r.demo,
            org: r.organization, duration: r.duration, brand: r.brand
          }));
          changed = true;
        }
      }
      if (I.sheetCertificationsCsv) {
        const rows = parseCSV(await (await fetch(I.sheetCertificationsCsv, { cache: "no-store" })).text());
        if (rows.length) { D.certifications = rows.map(r => ({ title: r.title, issuer: r.issuer, date: r.date, image: r.image, pdf: r.pdf })); changed = true; }
      }
    } catch (e) { console.warn("Sheet not loaded, using data.js", e); }
    if (changed) PF.rerender();
  };
  loadSheet();

  /* ===================== 4. GITHUB REPOS ===================== */
  const ghWrap = $("#ghWrap"), ghGrid = $("#ghRepos");
  if (ghWrap && I.githubUser) {
    const key = `gh:${I.githubUser}`;
    const show = repos => {
      const list = repos.filter(r => !r.fork && !r.private && r.name.toLowerCase() !== `${I.githubUser}.github.io`.toLowerCase() && (!I.githubTopic || (r.topics || []).includes(I.githubTopic)));
      if (!list.length) return;
      ghGrid.innerHTML = list.slice(0, 6).map(r => `
        <a class="gh-card reveal card3d" href="${esc(r.html_url)}" target="_blank" rel="noopener">
          <div class="gh-top"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z"/></svg><b>${esc(r.name.replace(/[-_]/g, " "))}</b></div>
          <p>${esc(r.description || "No description yet.")}</p>
          <div class="gh-meta">${r.language ? `<span>● ${esc(r.language)}</span>` : ""}<span>★ ${r.stargazers_count}</span><span>Updated ${new Date(r.pushed_at).toLocaleDateString(undefined, { month: "short", year: "numeric" })}</span></div>
        </a>`).join("");
      ghWrap.hidden = false; ghGrid.querySelectorAll(".reveal").forEach(PF.observe);
    };
    try { const c = JSON.parse(sessionStorage.getItem(key) || "null"); if (c && Date.now() - c.t < 6e5) { show(c.d); } else throw 0; }
    catch (e) {
      fetch(`https://api.github.com/users/${encodeURIComponent(I.githubUser)}/repos?per_page=100&sort=pushed`, { headers: { Accept: "application/vnd.github+json" } })
        .then(r => r.ok ? r.json() : []).then(d => { try { sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), d })); } catch (e) {} show(d); }).catch(() => {});
    }
  }

  /* ===================== 5. VISITOR COUNTER (GoatCounter) ===================== */
  const vc = $("#visitors");
  if (I.goatcounter) {
    const base = `https://${encodeURIComponent(I.goatcounter)}.goatcounter.com`;
    const s = document.createElement("script"); s.async = true; s.src = "https://gc.zgo.at/count.js"; s.dataset.goatcounter = `${base}/count`; document.body.appendChild(s);
    fetch(`${base}/counter/TOTAL.json`).then(r => r.ok ? r.json() : null).then(j => {
      if (j && j.count && vc) { vc.textContent = `${j.count} visitors`; vc.hidden = false; }
    }).catch(() => {});
  }
})();
