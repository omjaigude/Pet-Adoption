/* ============================================================
   PawPal — App Logic (SPA router + view renderers)
   ============================================================ */

const App = {
  state: {
    route: "home",
    params: {},
    filters: {
      species: [],
      size: [],
      gender: [],
      vax: [],
      location: [],
      search: "",
      ageMax: 10,
      sort: "featured",
    },
    galleryIndex: 0,
    applyStep: 1,
    applyData: {},
    dashTab: "overview",
  },

  icon(name, size = 18) {
    const icons = {
      search: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>`,
      heart: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z"/></svg>`,
      heartFill: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z"/></svg>`,
      paw: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="9" r="2"/><circle cx="10" cy="5.5" r="2"/><circle cx="15" cy="5.5" r="2"/><circle cx="19" cy="9" r="2"/><path d="M12 12c-3.3 0-6 2.1-6 4.9 0 1.7 1.5 3.1 3.3 2.7.9-.2 1.8-.4 2.7-.4s1.8.2 2.7.4c1.8.4 3.3-1 3.3-2.7 0-2.8-2.7-4.9-6-4.9Z"/></svg>`,
      shield: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 4 5v6c0 5 3.4 8.7 8 11 4.6-2.3 8-6 8-11V5l-8-3Z"/><path d="m9 12 2 2 4-4"/></svg>`,
      menu: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,
      close: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>`,
      plus: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>`,
      users: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/></svg>`,
      home: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><path d="M9 22V12h6v10"/></svg>`,
      building: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="1"/><path d="M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/></svg>`,
      chart: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M18 17V9M13 17V5M8 17v-3"/></svg>`,
      bell: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>`,
      file: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M9 13h6M9 17h6M9 9h1"/></svg>`,
      upload: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M17 8l-5-5-5 5M12 3v12"/></svg>`,
      check: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`,
      chevRight: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`,
      chevLeft: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>`,
      pin: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
      sparkle: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l1.8 5.6L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.4Z"/><path d="M19 14l.8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8Z"/></svg>`,
      chat: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.4 8.4 0 0 1-8.9 8.4 8.5 8.5 0 0 1-3.8-.9L3 20l1.05-3.5a8.3 8.3 0 0 1-1-4 8.4 8.4 0 0 1 8.9-8.4A8.5 8.5 0 0 1 21 11.5Z"/></svg>`,
      send: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/></svg>`,
      shieldCheck: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 4 5v6c0 5 3.4 8.7 8 11 4.6-2.3 8-6 8-11V5l-8-3Z"/><path d="m9 12 2 2 4-4"/></svg>`,
      trash: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0-1 14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2L4 6"/></svg>`,
      eye: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8Z"/><circle cx="12" cy="12" r="3"/></svg>`,
      card: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>`,
    };
    return icons[name] || "";
  },

  toast(msg, type = "success") {
    const wrap = document.getElementById("toastWrap");
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = `${this.icon(type === "success" ? "check" : "bell", 16)}<span>${msg}</span>`;
    wrap.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(8px)";
      el.style.transition = ".3s ease";
      setTimeout(() => el.remove(), 300);
    }, 3200);
  },

  navigate(route, params = {}) {
    this.state.route = route;
    this.state.params = params;
    this.state.applyStep = 1;
    window.scrollTo({ top: 0 });
    location.hash = route + (params.id ? "/" + params.id : "");
    this.render();
    this.closeMobileMenu();
  },

  parseHash() {
    const h = location.hash.replace("#", "") || "home";
    const [route, id] = h.split("/");
    return { route: route || "home", params: id ? { id } : {} };
  },

  closeMobileMenu() {
    document.getElementById("mobileMenu").classList.remove("open");
  },

  requireAuth(role) {
    const s = Store.session();
    if (!s) {
      this.toast("Please log in to continue", "info");
      this.navigate("login");
      return false;
    }
    if (role && s.role !== role) {
      this.toast("You do not have access to this page", "info");
      this.navigate("home");
      return false;
    }
    return true;
  },

  syncSiteBranding() {
    const cfg = Store.settings();
    const name = cfg.siteName || "PawPal";
    document
      .querySelectorAll("#navSiteName, #footerSiteName")
      .forEach((el) => (el.textContent = name));
    const tagline = document.getElementById("footerTagline");
    if (tagline) tagline.textContent = cfg.footerTagline || "";
    document.title = `${name} — ${cfg.heroTitle || "Find Your Perfect Companion"}`;
  },

  initTheme() {
    const saved = SafeStorage.getItem("pp_theme") || "light";
    document.documentElement.setAttribute("data-theme", saved);
    this.updateThemeToggleIcon(saved);
    document.getElementById("themeToggle").addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme");
      const next = cur === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      SafeStorage.setItem("pp_theme", next);
      this.updateThemeToggleIcon(next);
    });
  },
  updateThemeToggleIcon(mode) {
    const btn = document.getElementById("themeToggle");
    if (!btn) return;
    btn.innerHTML =
      mode === "dark"
        ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>`
        : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z"/></svg>`;
  },

  init() {
    window.addEventListener("hashchange", () => {
      const { route, params } = this.parseHash();
      this.state.route = route;
      this.state.params = params;
      this.render();
    });
    const { route, params } = this.parseHash();
    this.state.route = route;
    this.state.params = params;
    document.getElementById("year").textContent = new Date().getFullYear();
    window.addEventListener("scroll", () => {
      document
        .getElementById("mainNav")
        .classList.toggle("scrolled", window.scrollY > 10);
    });
    this.initTheme();
    this.syncSiteBranding();
    this.render();
    this.initChatWidget();
    // Show the splash briefly so it feels like a deliberate loading state
    // rather than a flash of unstyled content, then reveal the app.
    setTimeout(() => {
      const splash = document.getElementById("appSplash");
      if (splash) splash.classList.add("hide");
    }, 700);
  },

  render() {
    this.renderNav();
    const root = document.getElementById("app");
    const r = this.state.route;
    let html = "";
    switch (r) {
      case "home":
        html = Views.home();
        break;
      case "browse":
        html = Views.browse();
        break;
      case "pet":
        html = Views.petDetail(this.state.params.id);
        break;
      case "apply":
        if (!Store.session()) {
          SafeStorage.setItem(
            "pp_pending_route",
            JSON.stringify({ route: "apply", params: this.state.params }),
          );
          this.toast(
            "Please log in to continue your adoption application",
            "info",
          );
          html = Views.login();
          this.state.route = "login";
          if (location.hash.replace("#", "") !== "login")
            location.hash = "login";
          break;
        }
        html = Views.apply(this.state.params.id);
        break;
      case "login":
        html = Views.login();
        break;
      case "signup":
        html = Views.signup();
        break;
      case "success-stories":
        html = Views.successStories();
        break;
      case "donate":
        html = Views.donate();
        break;
      case "about":
        html = Views.about();
        break;
      case "contact":
        html = Views.contact();
        break;
      case "shelters":
        html = Views.shelters();
        break;
      case "dashboard":
        html = Views.dashboard();
        break;
      default:
        html = Views.notFound();
    }
    root.innerHTML = html;
    this.afterRender();
  },

  renderNav() {
    const s = Store.session();
    const links = [
      { id: "home", label: "Home" },
      { id: "browse", label: "Browse Pets" },
      { id: "shelters", label: "Shelters" },
      { id: "success-stories", label: "Success Stories" },
      { id: "donate", label: "Donate" },
      { id: "about", label: "About" },
      { id: "contact", label: "Contact" },
    ];
    const linksHtml = links
      .map(
        (l) =>
          `<a href="#${l.id}" class="${this.state.route === l.id ? "active" : ""}">${l.label}</a>`,
      )
      .join("");
    const authHtml = s
      ? `<a href="#dashboard" class="btn btn-secondary btn-sm">${this.icon("users", 15)} ${s.name.split(" ")[0]}</a>`
      : `<a href="#login" class="btn btn-ghost btn-sm">Login</a>`;
    document.getElementById("navLinks").innerHTML = linksHtml;
    document.getElementById("navAuth").innerHTML = authHtml;
    document.getElementById("mobileMenuLinks").innerHTML =
      links.map((l) => `<a href="#${l.id}">${l.label}</a>`).join("") +
      (s
        ? `<a href="#dashboard">Dashboard</a><a href="#" id="mobileLogout">Log out</a>`
        : `<a href="#login">Login</a><a href="#signup">Sign up</a>`);
  },

  afterRender() {
    // Content-critical wiring runs first and is never allowed to be skipped
    // because of an unrelated error (e.g. IntersectionObserver missing in
    // some restricted/embedded viewers). Each controller call is isolated.
    const r = this.state.route;
    const safe = (fn) => {
      try {
        fn();
      } catch (err) {
        console.error("PawPal render error:", err);
      }
    };
    if (r === "home") safe(Controllers.home.bind(Controllers));
    if (r === "browse") safe(Controllers.browse.bind(Controllers));
    if (r === "pet") safe(() => Controllers.petDetail(this.state.params.id));
    if (r === "apply") safe(() => Controllers.apply(this.state.params.id));
    if (r === "login") safe(Controllers.login.bind(Controllers));
    if (r === "signup") safe(Controllers.signup.bind(Controllers));
    if (r === "donate") safe(Controllers.donate.bind(Controllers));
    if (r === "contact") safe(Controllers.contact.bind(Controllers));
    if (r === "dashboard") safe(Controllers.dashboard.bind(Controllers));
    safe(Controllers.faq);
    safe(lucideReveal); // purely cosmetic scroll-reveal — never block core rendering
    document.querySelectorAll("#app [data-nav]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const [route, id] = el.dataset.nav.split("/");
        App.navigate(route, id ? { id } : {});
      });
    });
    const ml = document.getElementById("mobileLogout");
    if (ml)
      ml.addEventListener("click", (e) => {
        e.preventDefault();
        Store.setSession(null);
        App.toast("Logged out");
        App.navigate("home");
      });
  },

  initChatWidget() {
    const fab = document.getElementById("aiFab");
    const win = document.getElementById("chatWindow");
    fab.addEventListener("click", () => win.classList.toggle("open"));
    document
      .getElementById("chatClose")
      .addEventListener("click", () => win.classList.remove("open"));
    const form = document.getElementById("chatForm");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("chatInput");
      const val = input.value.trim();
      if (!val) return;
      this.addChatMsg(val, "user");
      input.value = "";
      this.showTyping();
      setTimeout(() => {
        this.removeTyping();
        this.addChatMsg(this.chatReply(val), "bot");
      }, 900);
    });
  },
  addChatMsg(text, who) {
    const body = document.getElementById("chatBody");
    const div = document.createElement("div");
    div.className = `chat-msg ${who}`;
    div.textContent = text;
    body.appendChild(div);
    body.scrollTop = body.scrollHeight;
  },
  showTyping() {
    const body = document.getElementById("chatBody");
    const div = document.createElement("div");
    div.className = "chat-msg bot typing-dots";
    div.id = "typingIndicator";
    div.innerHTML = "<span></span><span></span><span></span>";
    body.appendChild(div);
    body.scrollTop = body.scrollHeight;
  },
  removeTyping() {
    const t = document.getElementById("typingIndicator");
    if (t) t.remove();
  },
  downloadApplicationPDF(app, pet) {
    const w = window.open("", "_blank", "width=800,height=900");
    if (!w) { App.toast("Please allow pop-ups to download PDF", "info"); return; }
    const statusColor = app.status === "Approved" ? "#1a7a4a" : app.status === "Rejected" ? "#c15b46" : "#8a5f10";
    w.document.write(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>PawPal — Adoption Application ${app.id}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: Georgia, serif; color: #1a1a1a; background: #fff; padding: 48px; max-width: 720px; margin: 0 auto; }
    .header { display: flex; align-items: center; gap: 14px; border-bottom: 3px solid #2d6a4f; padding-bottom: 20px; margin-bottom: 28px; }
    .logo-icon { width: 44px; height: 44px; background: #2d6a4f; border-radius: 12px; display: flex; align-items: center; justify-content: center; color: #fff; font-size: 22px; }
    h1 { font-size: 26px; color: #2d6a4f; }
    .subtitle { font-size: 13px; color: #666; margin-top: 3px; }
    .section { margin-bottom: 24px; }
    .section h2 { font-size: 14px; text-transform: uppercase; letter-spacing: 1px; color: #666; border-bottom: 1px solid #e5e5e5; padding-bottom: 6px; margin-bottom: 12px; }
    .row { display: flex; padding: 7px 0; border-bottom: 1px solid #f0f0f0; font-size: 14px; }
    .row span { width: 180px; color: #666; flex-shrink: 0; }
    .row strong { color: #1a1a1a; }
    .status-badge { display: inline-block; padding: 3px 12px; border-radius: 20px; font-size: 13px; font-weight: 700; color: #fff; background: ${statusColor}; }
    .footer { margin-top: 40px; padding-top: 16px; border-top: 1px solid #e5e5e5; font-size: 12px; color: #999; display: flex; justify-content: space-between; }
    @media print { body { padding: 24px; } }
  </style>
</head>
<body>
  <div class="header">
    <div class="logo-icon">🐾</div>
    <div>
      <h1>Adoption Application</h1>
      <div class="subtitle">PawPal · ${new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</div>
    </div>
  </div>
  <div class="section">
    <h2>Application Details</h2>
    <div class="row"><span>Application ID</span><strong>${app.id}</strong></div>
    <div class="row"><span>Date Submitted</span><strong>${new Date(app.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</strong></div>
    <div class="row"><span>Status</span><strong><span class="status-badge">${app.status}</span></strong></div>
  </div>
  <div class="section">
    <h2>Pet Information</h2>
    <div class="row"><span>Pet Name</span><strong>${app.petName}</strong></div>
    <div class="row"><span>Shelter</span><strong>${app.shelterName}</strong></div>
    ${pet ? `<div class="row"><span>Species</span><strong>${pet.species || '—'}</strong></div><div class="row"><span>Breed</span><strong>${pet.breed || '—'}</strong></div><div class="row"><span>Adoption Fee</span><strong>₹${pet.adoptionFee}</strong></div>` : ''}
  </div>
  <div class="section">
    <h2>Applicant Information</h2>
    <div class="row"><span>Full Name</span><strong>${app.name}</strong></div>
    <div class="row"><span>Email</span><strong>${app.email}</strong></div>
    <div class="row"><span>Phone</span><strong>${app.phone || '—'}</strong></div>
    <div class="row"><span>City</span><strong>${app.city || '—'}</strong></div>
  </div>
  <div class="section">
    <h2>Home Details</h2>
    <div class="row"><span>Home Type</span><strong>${app.homeType || '—'}</strong></div>
    <div class="row"><span>Reason</span><strong>${app.reason || '—'}</strong></div>
  </div>
  <div class="footer">
    <span>PawPal · hello@pawpal.com</span>
    <span>Generated ${new Date().toLocaleString()}</span>
  </div>
  <script>window.onload = function() { window.print(); }<\/script>
</body>
</html>`);
    w.document.close();
  },

  chatReply(msg) {
    const m = msg.toLowerCase();
    if (m.includes("adopt") && m.includes("how"))
      return "Great question! Browse our pets, tap 'Adopt Now' on a profile, and fill out the short application. Shelters usually respond within 2-3 days. 🐾";
    if (m.includes("fee") || m.includes("cost") || m.includes("price"))
      return "Adoption fees range from ₹800–₹3,500 and cover vaccinations, deworming, and sterilization already provided.";
    if (m.includes("dog"))
      return "We currently have wonderful dogs of many breeds and sizes available! Head to Browse Pets and filter by 'Dog' to see them all.";
    if (m.includes("cat"))
      return "We have lovely cats looking for a home — from playful kittens to calm adults. Check the Browse page and filter by 'Cat'.";
    if (m.includes("document") || m.includes("id"))
      return "For the application you'll need a valid ID proof and an address proof — both can be uploaded as photos or PDFs.";
    if (m.includes("hi") || m.includes("hello") || m.includes("hey"))
      return "Hey there! 🐾 I'm Buddy, your PawPal assistant. Ask me about adoption, fees, or which pet might suit your lifestyle!";
    return "Thanks for reaching out! For personalised help, try our AI Recommendation panel on the homepage, or browse pets directly. Is there anything specific about adoption I can help with?";
  },
};

function lucideReveal() {
  const items = document.querySelectorAll(".reveal");
  if (typeof IntersectionObserver === "undefined") {
    // No IntersectionObserver support (older/embedded browsers) — just show everything.
    items.forEach((it) => it.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  items.forEach((it) => io.observe(it));
}

document.addEventListener("DOMContentLoaded", () => App.init());
