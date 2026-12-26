(() => {
  const D = window.PORTFOLIO;
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const P = D.profile;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- original SVG cover illustrations ---------- */
  const ART = {
    pipeline: () => `
<svg viewBox="0 0 800 500" role="img" aria-label="Illustration: four-stage AI agent pipeline with a security monitor and risk score" xmlns="http://www.w3.org/2000/svg">
 <defs><linearGradient id="pg" x1="0" x2="1"><stop offset="0" stop-color="#10b981"/><stop offset="1" stop-color="#22d3ee"/></linearGradient>
 <pattern id="pgd" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#e6efe9"/></pattern></defs>
 <rect width="800" height="500" fill="#f1f5f0"/><rect width="800" height="500" fill="url(#pgd)"/>
 <rect x="40" y="36" width="720" height="40" rx="10" fill="#ffffff" stroke="#d6e4dc"/>
 <circle cx="64" cy="56" r="5" fill="#ef4444"/><circle cx="82" cy="56" r="5" fill="#eab308"/><circle cx="100" cy="56" r="5" fill="#10b981"/>
 <text x="124" y="61" fill="#6b7280" font-family="monospace" font-size="13">runtime monitor · inter-agent traffic</text>
 ${[0,1,2,3].map(i=>{const x=70+i*175;return `<g><rect x="${x}" y="130" width="130" height="96" rx="16" fill="#ffffff" stroke="${i===2?'#f59e0b':'#cfe0d6'}" stroke-width="${i===2?2:1}"/>
 <circle cx="${x+30}" cy="162" r="14" fill="none" stroke="url(#pg)" stroke-width="3"/><rect x="${x+54}" y="152" width="56" height="7" rx="3" fill="#dfe9e3"/><rect x="${x+54}" y="166" width="40" height="7" rx="3" fill="#dfe9e3"/>
 <text x="${x+18}" y="208" fill="#0f2a1f" font-family="monospace" font-size="13">agent_0${i+1}</text></g>${i<3?`<path d="M${x+136} 178 h34" stroke="${i===1?'#f59e0b':'#10b981'}" stroke-width="2.5" stroke-dasharray="${i===1?'6 5':'0'}"/><path d="M${x+164} 172 l7 6 -7 6" fill="none" stroke="${i===1?'#f59e0b':'#10b981'}" stroke-width="2.5"/>`:''}`}).join('')}
 <rect x="418" y="242" width="120" height="28" rx="14" fill="#fef2f2" stroke="#ef4444"/><text x="436" y="261" fill="#b91c1c" font-family="monospace" font-size="12">BLOCKED · 0.87</text>
 <rect x="40" y="300" width="460" height="164" rx="16" fill="#ffffff" stroke="#d6e4dc"/>
 <text x="64" y="332" fill="#6b7280" font-family="monospace" font-size="12">4-signal risk</text>
 ${[['lexical',.72],['semantic drift',.58],['role auth',.34],['tool auth',.81]].map(([l,v],i)=>`<text x="64" y="${364+i*26}" fill="#0f2a1f" font-family="monospace" font-size="12">${l}</text><rect x="190" y="${354+i*26}" width="280" height="10" rx="5" fill="#e6efe9"/><rect x="190" y="${354+i*26}" width="${280*v}" height="10" rx="5" fill="url(#pg)"/>`).join('')}
 <rect x="520" y="300" width="240" height="164" rx="16" fill="#ffffff" stroke="#d6e4dc"/>
 <path d="M570 420 a70 70 0 0 1 140 0" fill="none" stroke="#e6efe9" stroke-width="16" stroke-linecap="round"/>
 <path d="M570 420 a70 70 0 0 1 118 -50" fill="none" stroke="url(#pg)" stroke-width="16" stroke-linecap="round"/>
 <text x="640" y="414" text-anchor="middle" fill="#0f2a1f" font-family="Georgia,serif" font-size="30" font-weight="700">HIGH</text>
 <text x="640" y="336" text-anchor="middle" fill="#6b7280" font-family="monospace" font-size="12">pipeline risk</text>
</svg>`,
    shield: () => `
<svg viewBox="0 0 800 500" role="img" aria-label="Illustration: central security shield surrounded by AI agents and verification layers" xmlns="http://www.w3.org/2000/svg">
 <defs><radialGradient id="sg"><stop offset="0" stop-color="rgba(16,185,129,.35)"/><stop offset="1" stop-color="rgba(16,185,129,0)"/></radialGradient>
 <linearGradient id="sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#34d399"/><stop offset="1" stop-color="#047857"/></linearGradient></defs>
 <rect width="800" height="500" fill="#f1f5f0"/><circle cx="400" cy="250" r="230" fill="url(#sg)"/>
 ${[200,150,100].map((r,i)=>`<circle cx="400" cy="250" r="${r}" fill="none" stroke="${['#d6e4dc','#c4d9cc','#a7c7b5'][i]}" stroke-dasharray="${i===0?'4 8':'0'}"/>`).join('')}
 ${[0,1,2,3,4,5].map(i=>{const a=i*Math.PI/3-Math.PI/2,x=400+200*Math.cos(a),y=250+200*Math.sin(a);return `<line x1="400" y1="250" x2="${x}" y2="${y}" stroke="#d6e4dc"/><g><circle cx="${x}" cy="${y}" r="30" fill="#ffffff" stroke="${i===4?'#f59e0b':'#10b981'}" stroke-width="2"/><circle cx="${x}" cy="${y-6}" r="7" fill="none" stroke="#0f2a1f" stroke-width="2"/><path d="M${x-12} ${y+14} a12 10 0 0 1 24 0" fill="none" stroke="#0f2a1f" stroke-width="2"/></g><circle cx="${400+150*Math.cos(a+.5)}" cy="${250+150*Math.sin(a+.5)}" r="6" fill="${i===4?'#f59e0b':'#22d3ee'}"/>`}).join('')}
 <path d="M400 168 l70 26 v52 c0 44 -30 70 -70 82 c-40 -12 -70 -38 -70 -82 v-52z" fill="url(#sh)"/>
 <path d="M372 252 l20 20 l38 -40" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
 <text x="760" y="470" text-anchor="end" fill="#6b7280" font-family="monospace" font-size="13">verify → authorize → monitor → respond</text>
</svg>`,
    phones: () => `
<svg viewBox="0 0 800 500" role="img" aria-label="Illustration: two smartphone screens showing a habit dashboard with checklists and progress" xmlns="http://www.w3.org/2000/svg">
 <defs><linearGradient id="hb" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#10b981"/><stop offset="1" stop-color="#0f3d2e"/></linearGradient></defs>
 <rect width="800" height="500" fill="#f1f5f0"/><circle cx="560" cy="120" r="220" fill="rgba(16,185,129,.12)"/>
 ${[[190,60,-6],[430,40,5]].map(([x,y,r],k)=>`<g transform="rotate(${r} ${x+100} ${y+200})"><rect x="${x}" y="${y}" width="200" height="410" rx="34" fill="#0f3d2e"/><rect x="${x+10}" y="${y+10}" width="180" height="390" rx="26" fill="#f6f4ee"/>
 <rect x="${x+70}" y="${y+20}" width="60" height="8" rx="4" fill="#0f3d2e"/>
 ${k===0?`<text x="${x+26}" y="${y+66}" fill="#0f2a1f" font-family="Georgia,serif" font-size="20" font-weight="700">Today</text>
 ${['Morning run','Read 20 min','Drink water','Code practice','Sleep by 11'].map((t,i)=>`<rect x="${x+22}" y="${y+86+i*56}" width="156" height="44" rx="12" fill="#fff"/><rect x="${x+32}" y="${y+98+i*56}" width="20" height="20" rx="6" fill="${i<3?'#10b981':'none'}" stroke="#10b981" stroke-width="2"/>${i<3?`<path d="M${x+37} ${y+108+i*56} l4 4 l7 -8" fill="none" stroke="#fff" stroke-width="2.5"/>`:''}<text x="${x+62}" y="${y+113+i*56}" fill="#374151" font-family="sans-serif" font-size="13">${t}</text>`).join('')}`
 :`<text x="${x+26}" y="${y+66}" fill="#0f2a1f" font-family="Georgia,serif" font-size="20" font-weight="700">Progress</text>
 <circle cx="${x+100}" cy="${y+150}" r="56" fill="none" stroke="#e3f5ec" stroke-width="14"/><circle cx="${x+100}" cy="${y+150}" r="56" fill="none" stroke="url(#hb)" stroke-width="14" stroke-linecap="round" stroke-dasharray="246 352" transform="rotate(-90 ${x+100} ${y+150})"/>
 <text x="${x+100}" y="${y+158}" text-anchor="middle" fill="#0f2a1f" font-family="Georgia,serif" font-size="24" font-weight="700">70%</text>
 ${[40,70,55,90,65,80,45].map((h,i)=>`<rect x="${x+30+i*21}" y="${y+330-h}" width="13" height="${h}" rx="5" fill="${i===3?'#10b981':'#a7f3d0'}"/>`).join('')}
 <text x="${x+26}" y="${y+360}" fill="#6b7280" font-family="sans-serif" font-size="12">This week</text>`}</g>`).join('')}
</svg>`
  };

  const cover = (p, big) => {
    if (p.cover.kind === "screenshot") {
      return `<div class="cover"><img src="${esc(p.cover.src)}" alt="${esc(p.cover.alt || p.title)}" loading="lazy"><span class="cover-label">Screenshot</span></div>`;
    }
    return `<div class="cover">${ART[p.cover.art] ? ART[p.cover.art]() : ""}<span class="cover-label">Illustration</span></div>`;
  };
  const statusCls = s => /research|development/i.test(s) ? "status rd" : "status";
  const tags = arr => arr.map(t => `<span>${esc(t)}</span>`).join("");

  /* ---------- fill content ---------- */
  const bind = (k, v) => document.querySelectorAll(`[data-bind="${k}"]`).forEach(el => el.textContent = v);
  bind("shortName", P.shortName); bind("badge", P.badge); bind("aboutText", D.about.text);
  bind("projectsTitle", D.projectsIntro.title); bind("projectsText", D.projectsIntro.text);
  $("[data-bind=greeting]").innerHTML = `Hi, I'm <strong>${esc(P.name)}</strong> — ${esc(P.role)}. ${esc(P.intro)}`;
  const [h1a, h1b, h1c] = P.headline;
  $("#heroTitle").innerHTML = `${esc(h1a)} <em>${esc(h1b)}</em> ${esc(h1c)}`;
  const resume = $("#resumeBtn"); if (P.resume) { resume.href = P.resume; resume.setAttribute("download", "A_R_Vigneshwaran_Resume.pdf"); resume.dataset.download = "A_R_Vigneshwaran_Resume.pdf"; } else resume.remove();
  if (P.resume) { const m = document.createElement("a"); m.href = P.resume; m.className = "menu-resume"; m.setAttribute("download", "A_R_Vigneshwaran_Resume.pdf"); m.dataset.download = "A_R_Vigneshwaran_Resume.pdf"; m.textContent = "Download Resume"; $("#navLinks").appendChild(m); }
  const photo = $("#heroPhoto"); photo.src = P.photo; photo.alt = `3D cartoon portrait of ${P.name}`;
  $("#stats").innerHTML = P.stats.map(s => `<div class="stat"><b>${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join("");
  const icons = [
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>',
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6ee7b7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>'
  ];
  $("#chips").innerHTML = P.floatingChips.slice(0, 3).map((c, i) => `<div class="chip${i === 1 ? " dark" : ""}" data-depth="${i === 1 ? 36 : 26}"><div class="in">${icons[i]}<span>${esc(c)}</span></div></div>`).join("");

  $("#education").innerHTML = D.about.education.map(e => `<b>${esc(e.title)}</b><span>${esc(e.place)}</span><span>${esc(e.meta)}</span>`).join("");
  $("#interests").innerHTML = D.about.interests.map(t => `<span class="pill">${esc(t)}</span>`).join("");
  $("#skillsGrid").innerHTML = D.skills.map(g => `<div class="skill-card reveal card3d"><h3>${esc(g.group)}</h3><div class="tags">${g.items.map(i => `<span class="tag">${esc(i)}</span>`).join("")}</div></div>`).join("");

  function renderProjects() {
  const sorted = [...D.projects].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  $("#projectsGrid").innerHTML = sorted.map(p => `
    <article class="project reveal card3d${p.featured ? " featured" : ""}">
      ${cover(p)}
      <div class="body">
        <div class="meta"><span class="cat">${esc(p.category)}</span><span class="${statusCls(p.status)}">${esc(p.status)}</span></div>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.summary)}</p>
        <div class="tags-dark">${tags(p.stack)}</div>
        <div class="card-btns"><button class="btn btn-light btn-sm" data-open="${esc(p.id)}">View Project →</button>${p.report ? `<a class="btn btn-outline btn-sm" href="${esc(p.report)}" target="_blank" rel="noopener">View Report</a>` : ""}${p.github ? `<a class="btn btn-outline btn-sm" href="${esc(p.github)}" target="_blank" rel="noopener">GitHub</a>` : ""}${p.demo ? `<a class="btn btn-outline btn-sm" href="${esc(p.demo)}" target="_blank" rel="noopener">Live Demo</a>` : ""}</div>
      </div>
    </article>`).join("");
  }
  renderProjects();

  if (D.moreProjects?.length) {
    $("#moreProjects").innerHTML = D.moreProjects.map(m => `<div class="more-item reveal card3d"><b>${esc(m.title)}</b><span>${esc(m.text)}${m.stack?.length ? " · " + m.stack.map(esc).join(", ") : ""}</span></div>`).join("");
  } else $("#moreWrap").remove();

  $("#experienceList").innerHTML = D.experience.map(x => `<div class="exp reveal from-left"><div class="exp-head"><b>${esc(x.role)}</b><span>${esc(x.period)}</span></div><div class="org">${esc(x.org)}</div><ul>${x.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul></div>`).join("");
  function renderCerts() {
  $("#certs").innerHTML = D.certifications.map((c, i) => typeof c === "string" ? `<li>${esc(c)}</li>` :
    `<li class="cert"><div><b>${esc(c.title)}</b><span>${esc([c.issuer, c.date].filter(Boolean).join(" · "))}</span></div>${c.image || c.pdf ? `<button class="cert-btn" data-cert="${i}" aria-label="View certificate: ${esc(c.title)}">View</button>` : ""}</li>`).join("");
  }
  renderCerts();
  $("#activities").innerHTML = D.activities.map(a => `<span class="pill">${esc(a)}</span>`).join("");

  const links = [];
  if (P.email) {
    const subj = encodeURIComponent("Opportunity for A R Vigneshwaran");
    links.push(`<a class="btn btn-dark" href="mailto:${esc(P.email)}?subject=${subj}">Email me</a>`);
    links.push(`<a class="btn btn-outline" href="https://mail.google.com/mail/?view=cm&fs=1&to=${esc(P.email)}&su=${subj}" target="_blank" rel="noopener">Open in Gmail</a>`);
    links.push(`<button class="btn btn-outline" data-copy="${esc(P.email)}">Copy email</button>`);
  }
  if (P.github) links.push(`<a class="btn btn-outline" href="${esc(P.github)}" target="_blank" rel="noopener">GitHub</a>`);
  if (P.linkedin) links.push(`<a class="btn btn-outline" href="${esc(P.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>`);
  if (P.resume) links.push(`<a class="btn btn-outline" href="${esc(P.resume)}" download="A_R_Vigneshwaran_Resume.pdf" data-download="A_R_Vigneshwaran_Resume.pdf">Download Resume</a>`);
  $("#contactLinks").innerHTML = links.join("");
  $("#footerText").textContent = `© ${new Date().getFullYear()} ${P.name}`;

  /* ---------- toast + copy ---------- */
  const toast = document.createElement("div"); toast.className = "toast"; toast.setAttribute("role", "status"); document.body.appendChild(toast);
  let tt; const showToast = m => { toast.textContent = m; toast.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove("show"), 2600); };
  const copyText = t => {
    const done = () => showToast(`Copied: ${t}`);
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(t).then(done, () => fallbackCopy(t, done)); else fallbackCopy(t, done);
  };
  const fallbackCopy = (t, done) => { const a = document.createElement("textarea"); a.value = t; a.style.position = "fixed"; a.style.opacity = "0"; document.body.appendChild(a); a.select(); try { document.execCommand("copy"); done(); } catch (e) { showToast(t); } a.remove(); };


  /* ---------- reliable download / open ---------- */
  const openUrl = url => { const w = window.open(url, "_blank"); if (w) { try { w.opener = null; } catch (e) {} } else location.href = url; };
  const downloadFile = async (url, name) => {
    showToast("Downloading resume…");
    try {
      const r = await fetch(url, { cache: "no-store" }); if (!r.ok) throw new Error(r.status);
      const blob = await r.blob(); const u = URL.createObjectURL(blob);
      const a = document.createElement("a"); a.href = u; a.download = name; a.rel = "noopener";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(u), 8000);
      showToast("Resume downloaded ✓");
    } catch (e) { showToast("Opening resume…"); openUrl(url); }
  };

  /* ---------- modal ---------- */
  const modal = $("#modal"); let lastFocus = null;
  const openModal = id => {
    const p = D.projects.find(x => x.id === id); if (!p) return;
    const info = [p.team && `<span><b>Team:</b> ${esc(p.team)}</span>`, p.org && `<span><b>Organization:</b> ${esc(p.org)}</span>`, p.duration && `<span><b>Duration:</b> ${esc(p.duration)}</span>`, p.brand && `<span><b>Brand:</b> ${esc(p.brand)}</span>`].filter(Boolean).join("");
    const btns = [p.report && `<a class="btn btn-light btn-sm" href="${esc(p.report)}" target="_blank" rel="noopener">View Report</a>`, p.github && `<a class="btn btn-light btn-sm" href="${esc(p.github)}" target="_blank" rel="noopener">GitHub</a>`, p.demo && `<a class="btn btn-outline btn-sm" href="${esc(p.demo)}" target="_blank" rel="noopener">Live Demo</a>`].filter(Boolean).join("");
    $("#modalBody").innerHTML = `${cover(p)}
      <div class="m-body">
        <div class="meta"><span class="cat">${esc(p.category)}</span><span class="${statusCls(p.status)}">${esc(p.status)}</span></div>
        <h3 id="modalTitle">${esc(p.fullTitle || p.title)}</h3>
        ${info ? `<div class="m-info">${info}</div>` : ""}
        <p>${esc(p.description)}</p>
        <h4>${esc(p.featuresLabel || "Features")}</h4>
        <ul>${p.features.map(f => `<li>${esc(f)}</li>`).join("")}</ul>
        <h4>${esc(p.stackLabel || "Tech Stack")}</h4>
        <div class="tags-dark">${tags(p.stack)}</div>
        ${p.gallery?.length ? `<h4>Screenshots</h4><div class="gallery${p.phoneShots ? " phones" : ""}">${p.gallery.map(g => `<figure><img src="${esc(g.src)}" alt="${esc(g.caption)}" loading="lazy"><figcaption>${esc(g.caption)}</figcaption></figure>`).join("")}</div>` : ""}
        ${btns ? `<div class="m-links">${btns}</div>` : ""}
      </div>`;
    lastFocus = document.activeElement; modal.hidden = false; document.body.style.overflow = "hidden";
    $(".modal-panel").scrollTop = 0; $(".modal-close").focus();
  };
  const openCert = i => {
    const c = D.certifications[i]; if (!c) return;
    $("#modalBody").innerHTML = `${c.image ? `<div class="cert-view"><img src="${esc(c.image)}" alt="Certificate: ${esc(c.title)}"></div>` : ""}
      <div class="m-body"><div class="meta"><span class="cat">${esc(c.issuer)}</span>${c.date ? `<span class="status">${esc(c.date)}</span>` : ""}</div>
      <h3 id="modalTitle">${esc(c.title)}</h3>
      ${c.pdf ? `<div class="m-links"><a class="btn btn-light btn-sm" href="${esc(c.pdf)}" target="_blank" rel="noopener" data-openurl>Open PDF</a></div>` : ""}</div>`;
    lastFocus = document.activeElement; modal.hidden = false; document.body.style.overflow = "hidden";
    $(".modal-panel").scrollTop = 0; $(".modal-close").focus();
  };
  const closeModal = () => { modal.hidden = true; document.body.style.overflow = ""; lastFocus?.focus(); };
  document.addEventListener("click", e => {
    const o = e.target.closest("[data-open]"); if (o) return openModal(o.dataset.open);
    const ct = e.target.closest("[data-cert]"); if (ct) return openCert(+ct.dataset.cert);
    const cp = e.target.closest("[data-copy]"); if (cp) { copyText(cp.dataset.copy); }
    const dl = e.target.closest("[data-download]"); if (dl) { e.preventDefault(); downloadFile(dl.getAttribute("href"), dl.dataset.download); return; }
    const op = e.target.closest("[data-openurl]"); if (op) { e.preventDefault(); openUrl(op.getAttribute("href")); return; }
    if (e.target.closest("[data-close]")) closeModal();
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

  /* ---------- theme toggle ---------- */
  const themeBtn = $("#themeBtn"), root = document.documentElement;
  const syncTheme = () => { const d = root.dataset.theme === "dark"; themeBtn.setAttribute("aria-label", d ? "Switch to light mode" : "Switch to dark mode"); };
  syncTheme();
  themeBtn.addEventListener("click", () => {
    const d = root.dataset.theme !== "dark";
    if (d) root.dataset.theme = "dark"; else delete root.dataset.theme;
    try { localStorage.setItem("theme", d ? "dark" : "light"); } catch (e) {}
    syncTheme();
  });

  /* ---------- mobile menu ---------- */
  const menuBtn = $("#menuBtn"), navLinks = $("#navLinks");
  menuBtn.addEventListener("click", () => { const o = navLinks.classList.toggle("open"); menuBtn.setAttribute("aria-expanded", o); });
  navLinks.addEventListener("click", e => { if (e.target.closest("a")) { navLinks.classList.remove("open"); menuBtn.setAttribute("aria-expanded", false); } });

  /* ---------- reveal on scroll + active nav ---------- */
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: .12 });
  window.PF = {
    D, esc, cover, tags, statusCls,
    rerender() { renderProjects(); renderCerts(); document.querySelectorAll("#projectsGrid .reveal, #certs .reveal").forEach(el => io.observe(el)); },
    observe: el => io.observe(el),
    toast: m => showToast(m),
    download: (u, n) => downloadFile(u, n)
  };
  document.querySelectorAll(".reveal, .eyebrow").forEach(el => {
    const sibs = [...el.parentElement.children].filter(c => c.classList.contains("reveal"));
    const idx = Math.max(0, sibs.indexOf(el));
    el.style.transitionDelay = `${Math.min(idx, 6) * 110}ms`; io.observe(el);
  });
  const bar = document.createElement("div"); bar.className = "progress"; document.body.appendChild(bar);
  const heroText = $(".hero-text");
  addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    if (!reduce && innerWidth > 860 && scrollY < innerHeight) { heroText.style.transform = `translateY(${scrollY * .18}px)`; heroText.style.opacity = 1 - scrollY / (innerHeight * 1.1); }
  }, { passive: true });
  const navIO = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) navLinks.querySelectorAll("a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  ["hero", "about", "skills", "terminal", "projects", "experience", "contact"].forEach(id => { const s = document.getElementById(id); if (s) navIO.observe(s); });

  /* ---------- 3D tilt (mouse) ---------- */
  const hero = $("#hero"), wrap = $("#charWrap"), blob = $("#heroBlob"), chips = [...document.querySelectorAll(".chip")];
  if (!reduce && matchMedia("(pointer: fine)").matches) {
    let raf = 0;
    hero.addEventListener("mousemove", e => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = hero.getBoundingClientRect();
        const mx = (e.clientX - r.left) / r.width * 2 - 1, my = (e.clientY - r.top) / r.height * 2 - 1;
        wrap.style.transform = `rotateY(${mx * 12}deg) rotateX(${-my * 8}deg) translateX(${mx * 10}px)`;
        blob.style.transform = `translate(${-mx * 30}px, ${-my * 24}px)`;
        chips.forEach(c => { const d = +c.dataset.depth; c.style.transform = `translate(${mx * d}px, ${my * d * .7}px)`; });
      });
    });
    hero.addEventListener("mouseleave", () => { wrap.style.transform = ""; blob.style.transform = ""; chips.forEach(c => c.style.transform = ""); });
  }

  /* ================= INTERACTIVE LAYER ================= */
  const fine = matchMedia("(pointer: fine)").matches;

  // split section headings into words for staggered reveal
  document.querySelectorAll(".h2").forEach(h => {
    const walk = node => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(w => {
          if (!w) return;
          if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(w)); return; }
          const s = document.createElement("span"); s.className = "w"; s.innerHTML = `<span>${esc(w)}</span>`; frag.appendChild(s);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== "BR") walk(n);
    });
    walk(h);
    h.querySelectorAll(".w > span").forEach((s, i) => s.style.transitionDelay = `${i * 70}ms`);
    h.classList.add("split");
  });
  const hio = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("words-in"); hio.unobserve(en.target); } }), { threshold: .3 });
  document.querySelectorAll(".h2.split").forEach(h => hio.observe(h));

  // hero intro animation
  requestAnimationFrame(() => document.body.classList.add("loaded"));

  // rotating role text under the badge
  const roles = ["Security Analyst", "VAPT Engineer", "AI Security Engineer", "Software Engineer"];
  const typer = document.createElement("div"); typer.className = "typer reveal"; typer.innerHTML = `<span class="typer-pre">Aspiring</span> <span class="typer-txt"></span><span class="caret"></span>`;
  $("#heroTitle").after(typer);
  const tt2 = typer.querySelector(".typer-txt");
  if (reduce) tt2.textContent = roles[0]; else {
    let ri = 0, ci = 0, del = false;
    const tick = () => {
      const w = roles[ri]; tt2.textContent = w.slice(0, ci);
      if (!del && ci < w.length) ci++; else if (del && ci > 0) ci--; else if (!del) { del = true; return setTimeout(tick, 1600); } else { del = false; ri = (ri + 1) % roles.length; }
      setTimeout(tick, del ? 40 : 80);
    };
    tick();
  }
  io.observe(typer);

  // animated counters
  document.querySelectorAll(".stat b").forEach(b => {
    const n = parseInt(b.textContent, 10); if (isNaN(n) || reduce) return;
    b.textContent = "0";
    const cio = new IntersectionObserver(es => es.forEach(en => {
      if (!en.isIntersecting) return; cio.disconnect();
      const t0 = performance.now(); const step = t => { const p = Math.min((t - t0) / 1200, 1); b.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }));
    cio.observe(b);
  });

  if (fine && !reduce) {
    // cursor glow
    const glow = document.createElement("div"); glow.className = "cursor-glow"; document.body.appendChild(glow);
    let gx = innerWidth / 2, gy = innerHeight / 2, cx = gx, cy = gy;
    addEventListener("mousemove", e => { gx = e.clientX; gy = e.clientY; glow.classList.add("on"); }, { passive: true });
    document.addEventListener("mouseleave", () => glow.classList.remove("on"));
    const loop = () => { cx += (gx - cx) * .14; cy += (gy - cy) * .14; glow.style.transform = `translate(${cx}px, ${cy}px)`; requestAnimationFrame(loop); }; loop();
    document.addEventListener("mouseover", e => glow.classList.toggle("big", !!e.target.closest("a, button, .project, .skill-card")));

    // 3D tilt + spotlight on cards
    const tiltSel = ".project, .skill-card, .more-item, .exp, .edu, .plain-list li";
    document.addEventListener("mousemove", e => {
      const c = e.target.closest(tiltSel); if (!c || !c.classList.contains("in") && c.classList.contains("reveal")) return;
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      const k = c.classList.contains("project") ? 5 : 7;
      c.style.transform = `perspective(900px) rotateX(${(.5 - y) * k}deg) rotateY(${(x - .5) * k}deg) translateY(-6px)`;
      c.style.setProperty("--mx", `${x * 100}%`); c.style.setProperty("--my", `${y * 100}%`);
      c.classList.add("lit");
    }, { passive: true });
    document.addEventListener("mouseout", e => {
      const c = e.target.closest(tiltSel); if (!c || c.contains(e.relatedTarget)) return;
      c.style.transform = ""; c.classList.remove("lit");
    });

    // magnetic buttons
    document.querySelectorAll(".btn, .theme-btn, .cert-btn").forEach(b => {
      b.addEventListener("mousemove", e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px, ${(e.clientY - r.top - r.height / 2) * .35}px)`; });
      b.addEventListener("mouseleave", () => b.style.transform = "");
    });
  }

  // tap ripple on buttons (all devices)
  document.addEventListener("pointerdown", e => {
    const b = e.target.closest(".btn, .cert-btn"); if (!b || reduce) return;
    const r = b.getBoundingClientRect(), s = document.createElement("span"); s.className = "ripple";
    s.style.left = `${e.clientX - r.left}px`; s.style.top = `${e.clientY - r.top}px`; b.appendChild(s); setTimeout(() => s.remove(), 650);
  });

  // section parallax for eyebrows/headings (desktop)
  if (fine && !reduce) {
    const heads = [...document.querySelectorAll(".section .h2")];
    addEventListener("scroll", () => heads.forEach(h => { const r = h.getBoundingClientRect(); const d = (r.top - innerHeight / 2) / innerHeight; h.style.translate = `0 ${d * -18}px`; }), { passive: true });
  }
})();
