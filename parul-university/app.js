// Full-Stack Interactive Frontend Logic — Parul University (Exact Visual + Live SQLite API)

document.addEventListener("DOMContentLoaded", () => {
  initMegaMenus();
  initSearchOverlay();
  initMobileDrawer();
  initHeroSlider();
  renderAccreditations();
  initProgramFinder();
  initReasonsSection();
  initLearnCarousel();
  initMentorsSection();
  initRecruiterMarquee();
  renderPlacements();
  renderFounders();
  initResearchCarousel();
  initLifeSection();
  initVoicesCarousel();
  initBlogCarousel();
  initDialogs();
  initAuthSession();
  initForms();
  initCoachBot();
  initScrollReveal();
});

const IS_API_AVAILABLE = location.protocol.startsWith("http");
let LIVE_PROGRAMS = [...PU_DATA.programs];

function localStaticApiFallback(path, options = {}) {
  const method = (options.method || "GET").toUpperCase();
  const body = options.body ? JSON.parse(options.body) : {};
  const readList = (k, def = []) => JSON.parse(localStorage.getItem(k) || JSON.stringify(def));
  const saveList = (k, v) => localStorage.setItem(k, JSON.stringify(v));

  if (path.startsWith("/api/programs")) {
    const u = new URL(path, "http://local");
    const fac = u.searchParams.get("faculty") || "";
    const q = (u.searchParams.get("q") || "").toLowerCase();
    const list = PU_DATA.programs.filter(
      (p) => (!fac || fac === "All Faculties" || p.faculty === fac) &&
             (!q || p.title.toLowerCase().includes(q) || p.subtitle.toLowerCase().includes(q) || p.faculty.toLowerCase().includes(q))
    );
    return { programs: list, total: list.length };
  }
  if (method === "POST" && path === "/api/enquiries") {
    const list = readList("pu_enquiries");
    const id = list.length + 101;
    list.unshift({ id, ...body, status: "new", created_at: new Date().toISOString().slice(0, 19).replace("T", " ") });
    saveList("pu_enquiries", list);
    return { id, message: "Enquiry saved! Our admissions team will reach out within 24 hours." };
  }
  if (method === "POST" && path === "/api/newsletter") {
    const subs = readList("pu_subscribers");
    if (subs.includes(body.email)) return { alreadySubscribed: true, message: "You are already subscribed to PU Mirror!" };
    subs.push(body.email);
    saveList("pu_subscribers", subs);
    return { alreadySubscribed: false, message: "Subscribed to PU Mirror newsletter!" };
  }
  if (method === "POST" && path === "/api/chat") {
    const s = String(body.message || "").toLowerCase();
    if (s.includes("placement")) return { reply: "2026 highlights: ₹60 LPA highest package, ₹9L–₹10L average, and 3,500+ recruiters (Microsoft, TCS, Capgemini, Reliance)." };
    if (s.includes("scholar")) return { reply: "Three merit tiers: 100% tuition waiver (90%+), 50% waiver (75%–90%), plus Special Sports & Innovation waivers." };
    if (s.includes("fee") || s.includes("b.tech")) return { reply: "B.Tech starts at ₹1,49,000/yr (4 Years), Diploma ₹83,000/yr, MBA ₹2,50,000/yr." };
    return { reply: "Main campus spans 250 acres in Vadodara with 44 hostels, 400+ labs, 750-bed hospital, and 75+ countries!" };
  }
  if (method === "POST" && path === "/api/auth/login") {
    if (body.identifier === "admin@parul.edu" && body.password === "Admin@123") {
      const user = { role: "admin", enrollmentNo: "ADMIN001", name: "PU Admissions Admin", email: "admin@parul.edu", program: "Administration" };
      localStorage.setItem("pu_demo_user", JSON.stringify(user));
      return { user };
    }
    if ((body.identifier === "240303105001" || body.identifier === "aarav.patel@parul.edu") && body.password === "Student@123") {
      const user = { role: "student", enrollmentNo: "240303105001", name: "Aarav Patel", email: "aarav.patel@parul.edu", program: "B.Tech CSE" };
      localStorage.setItem("pu_demo_user", JSON.stringify(user));
      return { user };
    }
    throw new Error("Invalid credentials. Try 240303105001 / Student@123 or admin@parul.edu / Admin@123.");
  }
  if (method === "POST" && path === "/api/auth/register") {
    const user = {
      role: "student",
      enrollmentNo: "PU2026" + Math.floor(100000 + Math.random() * 900000),
      name: body.name,
      email: body.email,
      program: body.program || "B.Tech CSE"
    };
    localStorage.setItem("pu_demo_user", JSON.stringify(user));
    return { user };
  }
  if (path === "/api/auth/me") {
    const u = localStorage.getItem("pu_demo_user");
    if (!u) throw new Error("Not authenticated");
    return { user: JSON.parse(u), enquiries: readList("pu_enquiries") };
  }
  throw new Error("Endpoint unavailable");
}

async function apiFetch(path, options = {}) {
  const relPath = path.startsWith("/") ? path.slice(1) : path;
  try {
    const res = await fetch(relPath, {
      credentials: "same-origin",
      headers: { "Content-Type": "application/json", ...(options.headers || {}) },
      ...options
    });
    if (res.status === 404 || res.status === 405) {
      return localStaticApiFallback(path, options);
    }
    let data = {};
    try {
      data = await res.json();
    } catch {
      data = {};
    }
    if (!res.ok) {
      throw new Error(data.error || `Request failed (${res.status})`);
    }
    return data;
  } catch (err) {
    if (err instanceof TypeError) {
      return localStaticApiFallback(path, options);
    }
    throw err;
  }
}

function showToast(message) {
  const container = document.getElementById("toastContainer");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3600);
}

/* ---------- Mega Menus ---------- */
function initMegaMenus() {
  const navList = document.getElementById("primaryNavLinks");
  const panel = document.getElementById("megaPanel");
  const content = document.getElementById("megaPanelContent");
  let activeKey = null;

  Object.keys(PU_DATA.megaMenus).forEach((label) => {
    const li = document.createElement("li");
    li.className = "nav-item";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.setAttribute("aria-expanded", "false");
    btn.innerHTML = `${label} <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="6 9 12 15 18 9"></polyline></svg>`;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (activeKey === label) {
        closeMega();
      } else {
        openMega(label, btn);
      }
    });
    li.appendChild(btn);
    navList.appendChild(li);
  });

  function openMega(label, btn) {
    navList.querySelectorAll("button").forEach((b) => b.setAttribute("aria-expanded", "false"));
    btn.setAttribute("aria-expanded", "true");
    activeKey = label;
    const menu = PU_DATA.megaMenus[label];

    if (menu.isFourCol) {
      content.innerHTML = `
        <div class="mega-grid mega-grid--4">
          ${menu.columns
            .map(
              (col) => `
            <div class="mega-col">
              <h5>${col.title}</h5>
              <ul>${col.items.map((item) => `<li><a href="#programs" data-select-faculty="${item}">${item}</a></li>`).join("")}</ul>
            </div>`
            )
            .join("")}
        </div>`;
    } else {
      content.innerHTML = `
        <div class="mega-grid">
          <div class="mega-feature">
            <div>
              <h4>${menu.featureTitle}</h4>
              <p>${menu.featureSub}</p>
            </div>
            <button type="button" class="btn btn-gold btn-sm" data-open-dialog="enquiryDialog">${menu.featureCta} →</button>
          </div>
          <div class="mega-col">
            <h5>${menu.col1Title}</h5>
            <ul>${menu.col1.map((i) => `<li><a href="#programs">${i}</a></li>`).join("")}</ul>
          </div>
          <div class="mega-col">
            <h5>${menu.col2Title}</h5>
            <ul>${menu.col2.map((i) => `<li><a href="#outcomes">${i}</a></li>`).join("")}</ul>
          </div>
          <div class="mega-bottom">
            ${menu.bottom.map((b) => `<a href="#admissions" class="mega-chip-card">${b}</a>`).join("")}
          </div>
        </div>`;
    }

    content.querySelectorAll("[data-select-faculty]").forEach((link) => {
      link.addEventListener("click", () => {
        const fac = link.dataset.selectFaculty;
        const sel = document.getElementById("facultyFilter");
        if (sel && PU_DATA.faculties.includes(fac)) {
          sel.value = fac;
          sel.dispatchEvent(new Event("change"));
        }
        closeMega();
      });
    });

    panel.hidden = false;
  }

  function closeMega() {
    panel.hidden = true;
    activeKey = null;
    navList.querySelectorAll("button").forEach((b) => b.setAttribute("aria-expanded", "false"));
  }

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".main-nav")) closeMega();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMega();
  });
}

/* ---------- Search Overlay ---------- */
function initSearchOverlay() {
  const toggle = document.getElementById("searchToggle");
  const overlay = document.getElementById("searchOverlay");
  const input = document.getElementById("globalSearchInput");
  const results = document.getElementById("globalSearchResults");
  const form = document.getElementById("globalSearchForm");

  toggle.addEventListener("click", (e) => {
    e.stopPropagation();
    const isHidden = overlay.hidden;
    overlay.hidden = !isHidden;
    toggle.setAttribute("aria-expanded", String(isHidden));
    if (isHidden) input.focus();
  });

  function updateResults() {
    const q = input.value.trim().toLowerCase();
    const matches = LIVE_PROGRAMS.filter(
      (p) => !q || p.title.toLowerCase().includes(q) || p.faculty.toLowerCase().includes(q) || p.subtitle.toLowerCase().includes(q)
    );
    results.innerHTML =
      matches
        .slice(0, 5)
        .map(
          (p) => `<a href="#programs" class="search-result-item" data-search-pick="${p.title}">
          <strong>${p.title}</strong>
          <span style="font-size:0.75rem;color:var(--pu-electric);font-weight:700;">${p.faculty}</span>
        </a>`
        )
        .join("") || `<div style="padding:10px;font-size:0.85rem;color:var(--pu-muted);">No matching programs found.</div>`;

    results.querySelectorAll("[data-search-pick]").forEach((item) => {
      item.addEventListener("click", () => {
        const searchEl = document.getElementById("programSearch");
        searchEl.value = item.dataset.searchPick;
        searchEl.dispatchEvent(new Event("input"));
        overlay.hidden = true;
      });
    });
  }

  input.addEventListener("input", updateResults);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const searchEl = document.getElementById("programSearch");
    searchEl.value = input.value;
    searchEl.dispatchEvent(new Event("input"));
    document.getElementById("programs").scrollIntoView({ behavior: "smooth" });
    overlay.hidden = true;
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest("#searchOverlay") && !e.target.closest("#searchToggle")) {
      overlay.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

/* ---------- Mobile Drawer ---------- */
function initMobileDrawer() {
  const drawer = document.getElementById("mobileDrawer");
  document.getElementById("mobileMenuOpen").addEventListener("click", () => (drawer.hidden = false));
  document.getElementById("mobileMenuClose").addEventListener("click", () => (drawer.hidden = true));
  drawer.addEventListener("click", (e) => {
    if (e.target === drawer || e.target.closest("a") || e.target.closest("[data-open-dialog]")) {
      drawer.hidden = true;
    }
  });
}

/* ---------- 1. Hero Slider + Slide 2 Showcase Carousel ---------- */
function initHeroSlider() {
  const slides = document.querySelectorAll(".hero-slide");
  const dots = document.querySelectorAll(".hero-dot");
  let current = 0;
  let timer = null;

  function goTo(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("is-active", i === current));
    dots.forEach((d, i) => d.classList.toggle("is-active", i === current));
  }

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      goTo(Number(dot.dataset.heroDot));
      restart();
    });
  });

  function restart() {
    clearInterval(timer);
    timer = setInterval(() => goTo(current + 1), 8000);
  }
  const heroEl = document.querySelector(".hero");
  if (heroEl) {
    heroEl.addEventListener("mouseenter", () => clearInterval(timer));
    heroEl.addEventListener("mouseleave", restart);
  }
  restart();

  // Slide 2 inner showcase carousel (convocation guests, Nobel laureates & Placement-card-LP01..07)
  const scImg = document.getElementById("heroShowcaseImg");
  const scLabel = document.getElementById("heroShowcaseLabel");
  const scDots = document.getElementById("heroShowcaseDots");
  if (scImg && PU_DATA.heroShowcase?.length) {
    let scIdx = 0;
    const renderShowcase = () => {
      const item = PU_DATA.heroShowcase[scIdx];
      scImg.src = item.img;
      scImg.alt = item.label;
      scLabel.textContent = item.label;
      scDots.querySelectorAll(".hero-mini-dot").forEach((b, i) => b.classList.toggle("is-active", i === scIdx));
    };
    scDots.innerHTML = PU_DATA.heroShowcase
      .map((_, i) => `<button type="button" class="hero-mini-dot ${i === 0 ? "is-active" : ""}" data-sc="${i}" aria-label="Showcase card ${i + 1}"></button>`)
      .join("");
    scDots.querySelectorAll(".hero-mini-dot").forEach((b) =>
      b.addEventListener("click", () => {
        scIdx = Number(b.dataset.sc);
        renderShowcase();
      })
    );
    setInterval(() => {
      scIdx = (scIdx + 1) % PU_DATA.heroShowcase.length;
      renderShowcase();
    }, 3600);
  }
}

/* ---------- 2. Accreditation Laurel Vertical Marquee ---------- */
function renderAccreditations() {
  const track = document.getElementById("accredTrack");
  const items = [...PU_DATA.accreditations, ...PU_DATA.accreditations];
  track.innerHTML = items
    .map((a) => {
      const leftWing = a.goldLaurel ? "paruluniversity.ac.in-images/left-flower.png" : "paruluniversity.ac.in-images/Vector.png";
      const rightWing = a.goldLaurel ? "paruluniversity.ac.in-images/right-flower.png" : "paruluniversity.ac.in-images/Vector-1.png";
      return `
      <article class="accred-card">
        <div class="accred-card-text">
          <h3>${a.title}</h3>
          <p>${a.sub}</p>
        </div>
        <div class="accred-laurel-badge">
          <img src="${leftWing}" alt="" class="laurel-wing" loading="lazy" />
          <div class="accred-logo-stack">
            <img src="${a.img}" alt="${a.title}" loading="lazy" />
            <span class="accred-year-pill">${a.year}</span>
          </div>
          <img src="${rightWing}" alt="" class="laurel-wing" loading="lazy" />
        </div>
      </article>`;
    })
    .join("");
}

/* ---------- 3. Program Finder (Live Backend API + Fallback) ---------- */
function initProgramFinder() {
  const facultySelect = document.getElementById("facultyFilter");
  const searchInput = document.getElementById("programSearch");
  const grid = document.getElementById("programsGrid");
  const countEl = document.getElementById("programCount");
  const toggleBtn = document.getElementById("toggleAllPrograms");
  const modalProgram = document.getElementById("mProgram");

  let showAll = false;
  let searchTimer = null;

  facultySelect.innerHTML = PU_DATA.faculties.map((f) => `<option value="${f}">${f}</option>`).join("");

  function syncModalPrograms(list) {
    const prev = modalProgram.value;
    modalProgram.innerHTML = list.map((p) => `<option value="${p.title}">${p.title} — ${p.faculty}</option>`).join("");
    if (prev && list.some((p) => p.title === prev)) modalProgram.value = prev;
  }

  const clockSvg = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`;
  const checkSvg = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M20 6 9 17l-5-5"/></svg>`;

  function paintCards(filtered, fac, q) {
    const visible = showAll || fac !== "All Faculties" || q ? filtered : filtered.slice(0, 6);
    countEl.textContent = `${filtered.length} program${filtered.length === 1 ? "" : "s"} found`;

    grid.innerHTML = visible.length
      ? visible
          .map(
            (p) => `
      <article class="course-card">
        <div>
          <div class="course-badges">
            <span class="pill pill-lavender">${p.level}</span>
            ${p.demand ? `<span class="pill pill-crimson">NEW AND IN-DEMAND</span>` : ""}
          </div>
          <h3>${p.title}</h3>
          <p class="course-sub">${p.subtitle}</p>
          <div class="course-meta">
            <span>${clockSvg} ${p.duration}</span>
            <span>${checkSvg} ${p.eligibility}</span>
            <span>${p.mode}</span>
          </div>
        </div>
        <div class="course-footer">
          <div class="course-fee">
            <span>Annual Fees</span>
            <strong>${p.fee}/ year*</strong>
          </div>
          <button type="button" class="fyp-ask-btn" data-enquire-program="${p.title}">Get fees &amp; eligibility</button>
        </div>
      </article>`
          )
          .join("")
      : `<div style="grid-column:1/-1;text-align:center;padding:40px;background:rgba(255,255,255,0.08);border-radius:16px;">
          <h3 style="margin:0 0 8px;">No programs match your filter.</h3>
          <p style="margin:0;color:rgba(255,255,255,0.78);">Try selecting "All Faculties" or clearing your search query.</p>
        </div>`;

    grid.querySelectorAll("[data-enquire-program]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const title = btn.dataset.enquireProgram;
        document.getElementById("enquiryContext").textContent = `Requesting fee structure & eligibility details for ${title}.`;
        modalProgram.value = title;
        document.getElementById("enquiryDialog").showModal();
      });
    });

    toggleBtn.hidden = filtered.length <= 6 || fac !== "All Faculties" || Boolean(q);
    toggleBtn.textContent = showAll ? "Show top 6 programs" : "View all programs";
  }

  async function render() {
    const fac = facultySelect.value;
    const q = searchInput.value.trim();

    if (IS_API_AVAILABLE) {
      try {
        const params = new URLSearchParams();
        if (fac && fac !== "All Faculties") params.set("faculty", fac);
        if (q) params.set("q", q);
        const data = await apiFetch(`/api/programs?${params.toString()}`);
        if (!q && fac === "All Faculties") {
          LIVE_PROGRAMS = data.programs;
          syncModalPrograms(LIVE_PROGRAMS);
        }
        paintCards(data.programs, fac, q);
        return;
      } catch {
        // Static fallback
      }
    }

    const ql = q.toLowerCase();
    const filtered = LIVE_PROGRAMS.filter((p) => {
      const matchFac = fac === "All Faculties" || p.faculty === fac;
      const matchQ = !ql || p.title.toLowerCase().includes(ql) || p.subtitle.toLowerCase().includes(ql) || p.faculty.toLowerCase().includes(ql);
      return matchFac && matchQ;
    });
    paintCards(filtered, fac, q);
  }

  syncModalPrograms(LIVE_PROGRAMS);
  facultySelect.addEventListener("change", render);
  searchInput.addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(render, 180);
  });
  toggleBtn.addEventListener("click", () => {
    showAll = !showAll;
    render();
  });

  render();
}

/* ---------- 5. Why Parul University (10-Slide 1-by-1 Showcase) ---------- */
function initReasonsSection() {
  const stage = document.getElementById("reasonStage");
  const counter = document.getElementById("reasonCounter");
  const dotsWrap = document.getElementById("reasonDots");
  let active = 0;

  function render() {
    const item = PU_DATA.reasons[active];
    const total = PU_DATA.reasons.length;
    counter.textContent = `${String(active + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;

    stage.innerHTML = `
      <div class="reason-slide-copy">
        <div style="display:flex;align-items:center;gap:12px;">
          <span class="reason-num-box">${item.num}</span>
          <span class="pill pill-lavender">${item.tag}</span>
        </div>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
        <span class="reason-metric">${item.metric}</span>
      </div>
      <div class="reason-slide-photo">
        <img src="${item.image}" alt="${item.title}" />
      </div>
    `;

    dotsWrap.innerHTML = PU_DATA.reasons
      .map((_, i) => `<button type="button" class="dot-btn ${i === active ? "is-active" : ""}" data-reason-dot="${i}" aria-label="Reason ${i + 1}"></button>`)
      .join("");

    dotsWrap.querySelectorAll(".dot-btn").forEach((b) =>
      b.addEventListener("click", () => {
        active = Number(b.dataset.reasonDot);
        render();
      })
    );
  }

  document.getElementById("prevReasonBtn").addEventListener("click", () => {
    active = (active - 1 + PU_DATA.reasons.length) % PU_DATA.reasons.length;
    render();
  });
  document.getElementById("nextReasonBtn").addEventListener("click", () => {
    active = (active + 1) % PU_DATA.reasons.length;
    render();
  });

  render();
}

/* ---------- 6. How You Learn Photo Carousel ---------- */
function initLearnCarousel() {
  const track = document.getElementById("learnTrack");
  track.innerHTML = PU_DATA.learnCards
    .map(
      (c) => `
    <article class="lcard">
      <img src="${c.image}" alt="${c.title}" loading="lazy" />
      <div class="lcard-overlay">
        <span class="lcard-session">Session 2027 - 28</span>
        <div>
          <div class="lcard-chips">${c.chips.map((ch) => `<span>${ch}</span>`).join("")}</div>
          <span class="lcard-tag">${c.tag}</span>
          <h3>${c.title}</h3>
          <p>${c.desc}</p>
        </div>
      </div>
    </article>`
    )
    .join("");
  wireProgressCarousel("learnTrack", "learnProgress");
}

/* ---------- 7. Meet Your Mentors (3 Panels × 6 Real Faculty Portraits) ---------- */
function initMentorsSection() {
  const grid = document.getElementById("mentorsGrid");
  const railFill = document.getElementById("mentorRailFill");
  const buttons = document.querySelectorAll("[data-mentor-panel]");

  function render(panelKey) {
    const items = PU_DATA.mentorPanels[panelKey] || PU_DATA.mentorPanels.industry;
    grid.innerHTML = items
      .map(
        (m) => `
      <article class="fcard">
        <div class="fcard-media">
          <img src="${m.image}" alt="${m.name}" loading="lazy" />
          <div class="fcard-social"><span>in</span><span>ID</span></div>
        </div>
        <div class="fcard-body">
          <h3>${m.name}</h3>
          <p class="fcard-dept">${m.role}</p>
          <div class="fcard-tags">
            <span>${m.qual}</span>
            <span>${m.tag}</span>
          </div>
        </div>
      </article>`
      )
      .join("");
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      if (railFill) railFill.style.height = btn.dataset.railPct || "33%";
      render(btn.dataset.mentorPanel);
    });
  });

  render("industry");
}

/* ---------- 9. Recruiter Logos Marquee (All 29 Real Logos) ---------- */
function initRecruiterMarquee() {
  const r1 = document.getElementById("recruiterRow1");
  const r2 = document.getElementById("recruiterRow2");
  const build = (arr) =>
    [...arr, ...arr]
      .map((item) => `<span class="brand-logo-item"><img src="${item.src}" alt="${item.name}" loading="lazy" /></span>`)
      .join("");
  r1.innerHTML = build(PU_DATA.recruitersRow1);
  r2.innerHTML = build(PU_DATA.recruitersRow2);
}

/* ---------- 10. Placement Highlight Cards ---------- */
function renderPlacements() {
  document.getElementById("placementsGrid").innerHTML = PU_DATA.placements
    .map(
      (p) => `
    <article class="placement-card">
      <div class="placement-card-top">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
      </div>
      <div class="placement-card-bottom">
        <p class="placement-pkg">${p.pkg}</p>
        <p class="placement-student">${p.name}</p>
        <div class="placement-company-box">
          ${
            p.companyLogo
              ? `<img src="${p.companyLogo}" alt="${p.company}" loading="lazy" />`
              : `<span class="placement-company-text">${p.company}</span>`
          }
        </div>
        <button type="button" class="link-arrow" data-story-name="${p.name}">Read Success Story →</button>
      </div>
    </article>`
    )
    .join("");

  document.querySelectorAll("[data-story-name]").forEach((btn) =>
    btn.addEventListener("click", () => showToast(`Viewing ${btn.dataset.storyName}'s verified placement highlight.`))
  );
}

/* ---------- 11. PIERC Founders in Residence ---------- */
function renderFounders() {
  const track = document.getElementById("foundersTrack");
  track.innerHTML = PU_DATA.founders
    .map(
      (f) => `
    <article class="founder-card">
      <div class="founder-media">
        <img src="${f.image}" alt="${f.founder}" loading="lazy" />
        <div class="founder-media-name">${f.founder}</div>
      </div>
      <div class="founder-body">
        <h4>${f.venture}</h4>
        <p>${f.desc}</p>
      </div>
    </article>`
    )
    .join("");

  document.querySelectorAll('[data-scroll-target="foundersTrack"]').forEach((btn) => {
    btn.addEventListener("click", () => {
      track.scrollBy({ left: Number(btn.dataset.scrollDir) * 360, behavior: "smooth" });
    });
  });
}

/* ---------- 13. Research Carousel ---------- */
function initResearchCarousel() {
  const wrap = document.getElementById("researchCarousel");
  const dotsWrap = document.getElementById("researchDots");
  let idx = 0;

  function render() {
    const s = PU_DATA.researchSlides[idx];
    wrap.innerHTML = `
      <div>
        <span class="pill pill-gold">${s.badge}</span>
        <h3>${s.title}</h3>
        <p>${s.summary}</p>
        <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
          <button type="button" class="btn btn-gold btn-sm" id="readResearchBtn">Read paper and Research summary →</button>
          <strong style="color:var(--pu-electric);font-size:0.95rem;">${s.stat}</strong>
        </div>
      </div>
      <img src="${s.image}" alt="${s.title}" loading="lazy" />`;

    document.getElementById("readResearchBtn").addEventListener("click", () =>
      showToast(`Research brief: "${s.title}"`)
    );

    dotsWrap.innerHTML = PU_DATA.researchSlides
      .map((_, i) => `<button type="button" class="dot-btn ${i === idx ? "is-active" : ""}" data-r-dot="${i}" aria-label="Research slide ${i + 1}"></button>`)
      .join("");

    dotsWrap.querySelectorAll(".dot-btn").forEach((b) =>
      b.addEventListener("click", () => {
        idx = Number(b.dataset.rDot);
        render();
      })
    );
  }

  render();
}

/* ---------- 14. Life at PU (3D Curved Arc Gallery + Flagship Events Split Card) ---------- */
function initLifeSection() {
  const arc = document.getElementById("lifeArcGallery");
  const arcOffsets = [
    { y: "52px", r: "-13deg" },
    { y: "24px", r: "-8deg" },
    { y: "7px", r: "-3.5deg" },
    { y: "0px", r: "0deg" },
    { y: "7px", r: "3.5deg" },
    { y: "24px", r: "8deg" },
    { y: "52px", r: "13deg" }
  ];
  arc.innerHTML = PU_DATA.lifeArcPhotos
    .map((p, i) => {
      const o = arcOffsets[i] || { y: "0px", r: "0deg" };
      return `
      <div class="life-arc-card" style="--arc-y:${o.y};--arc-r:${o.r};">
        <img src="${p.img}" alt="${p.cap}" loading="lazy" />
        <span>${p.cap}</span>
      </div>`;
    })
    .join("");

  const flagship = document.getElementById("lifeFlagship");
  const bar = document.getElementById("lifeEventsBar");
  let active = 0;

  function renderEvent() {
    const ev = PU_DATA.events[active];
    flagship.innerHTML = `
      <div class="lf-text">
        <span class="lf-month">${ev.title} · ${ev.month}</span>
        <h3>${ev.title}</h3>
        <p class="lf-sub">${ev.subtitle}</p>
        <p class="lf-desc">${ev.desc}</p>
        <span class="lf-stat">${ev.stat}</span>
      </div>
      <div class="lf-media">
        <img src="${ev.image}" alt="${ev.title}" />
      </div>
    `;

    bar.innerHTML = PU_DATA.events
      .map(
        (e, i) =>
          `<button type="button" class="life-tab-pill ${i === active ? "is-active" : ""}" data-life-idx="${i}">${e.title}</button>`
      )
      .join("");

    bar.querySelectorAll(".life-tab-pill").forEach((btn) =>
      btn.addEventListener("click", () => {
        active = Number(btn.dataset.lifeIdx);
        renderEvent();
      })
    );
  }

  renderEvent();
}

/* ---------- Progress Carousels Helper ---------- */
function wireProgressCarousel(trackId, progressId) {
  const track = document.getElementById(trackId);
  const fill = document.getElementById(progressId);
  if (!track || !fill) return;
  const update = () => {
    const max = track.scrollWidth - track.clientWidth;
    const pct = max <= 0 ? 100 : Math.min(100, Math.max(20, (track.scrollLeft / max) * 100));
    fill.style.width = `${pct}%`;
  };
  track.addEventListener("scroll", update, { passive: true });
  update();

  document.querySelectorAll(`[data-scroll-target="${trackId}"]`).forEach((btn) => {
    btn.addEventListener("click", () => {
      const dir = Number(btn.dataset.scrollDir);
      track.scrollBy({ left: dir * 480, behavior: "smooth" });
    });
  });
}

/* ---------- 18. Voices Split-Card Carousel ---------- */
function initVoicesCarousel() {
  document.getElementById("voicesTrack").innerHTML = PU_DATA.voices
    .map(
      (v) => `
    <article class="voice-split-card">
      <div class="voice-content-side">
        <div>
          <div class="voice-quote-mark">“</div>
          <h3 class="voice-headline">${v.headline}</h3>
        </div>
        <p class="voice-quote">${v.quote}</p>
        <div class="voice-meta-foot">
          <span class="stars">${"★".repeat(v.rating)}</span>
          <img src="paruluniversity.ac.in-images/linkedin-icon.svg" alt="LinkedIn" class="voice-linkedin" loading="lazy" />
        </div>
      </div>
      <div class="voice-image-side">
        <img src="${v.image}" alt="${v.name}" loading="lazy" />
        <div class="voice-image-caption">
          <strong>${v.name}</strong>
          <span>${v.program}</span>
        </div>
      </div>
    </article>`
    )
    .join("");
  wireProgressCarousel("voicesTrack", "voicesProgress");
}

/* ---------- 20. Insight Guides Blog Carousel ---------- */
function initBlogCarousel() {
  document.getElementById("blogTrack").innerHTML = PU_DATA.blogs
    .map(
      (b) => `
    <article class="blog-card">
      <img src="${b.image}" alt="${b.title}" loading="lazy" />
      <div class="blog-body">
        <span class="pill pill-lavender" style="width:fit-content;">${b.cat}</span>
        <h3>${b.title}</h3>
        <p class="blog-excerpt">${b.excerpt}</p>
        <button type="button" class="link-arrow" data-blog-title="${b.title}">Read on the blog →</button>
      </div>
    </article>`
    )
    .join("");
  document.querySelectorAll("[data-blog-title]").forEach((btn) =>
    btn.addEventListener("click", () => showToast(`Opening student guide: "${btn.dataset.blogTitle}"`))
  );
  wireProgressCarousel("blogTrack", "blogProgress");
}

/* ---------- Native <dialog> Modals ---------- */
function initDialogs() {
  document.addEventListener("click", (e) => {
    const opener = e.target.closest("[data-open-dialog]");
    if (opener) {
      const dlg = document.getElementById(opener.dataset.openDialog);
      if (dlg) dlg.showModal();
    }
    const closer = e.target.closest("[data-close-dialog]");
    if (closer) {
      closer.closest("dialog")?.close();
    }
  });

  document.querySelectorAll("dialog.pu-dialog").forEach((dlg) => {
    dlg.addEventListener("click", (e) => {
      if (e.target === dlg) dlg.close();
    });
  });

  document.getElementById("downloadReportBtn").addEventListener("click", () =>
    showToast("Placement Report 2026 summary ready — enquire to receive full faculty breakdown.")
  );
  document.getElementById("openMirrorBtn").addEventListener("click", () =>
    showToast("PU Mirror 8-page digital edition previewed — subscribe in the footer for monthly issues!")
  );
  document.getElementById("dismissCoachBubble").addEventListener("click", () => {
    document.getElementById("coachBubble").hidden = true;
  });
}

/* ---------- Auth Session (Header & Tabs) ---------- */
function applyLoggedInUI(user) {
  const btn = document.getElementById("authHeaderBtn");
  const label = document.getElementById("authHeaderLabel");
  if (!btn || !label) return;
  if (user) {
    label.textContent = user.role === "admin" ? "Admin Panel" : user.name.split(" ")[0];
    btn.removeAttribute("data-open-dialog");
    btn.onclick = () => {
      location.href = user.role === "admin" ? "admin.html" : "portal.html";
    };
  }
}

async function initAuthSession() {
  const tabs = document.querySelectorAll("[data-auth-tab]");
  const loginForm = document.getElementById("loginForm");
  const regForm = document.getElementById("registerForm");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("is-active"));
      tab.classList.add("is-active");
      const isLogin = tab.dataset.authTab === "login";
      loginForm.style.display = isLogin ? "grid" : "none";
      regForm.style.display = isLogin ? "none" : "grid";
    });
  });

  if (!IS_API_AVAILABLE) return;
  try {
    const data = await apiFetch("/api/auth/me");
    applyLoggedInUI(data.user);
  } catch {
    // Unauthenticated guest
  }
}

/* ---------- Forms (Connected to Live SQLite Backend) ---------- */
function initForms() {
  document.getElementById("callbackForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const form = e.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    const payload = {
      source: "callback",
      name: document.getElementById("cbName").value.trim(),
      phone: document.getElementById("cbPhone").value.trim(),
      email: document.getElementById("cbEmail").value.trim(),
      qualification: document.getElementById("cbQual").value,
      percentage: document.getElementById("cbPct").value,
      city: document.getElementById("cbCity").value.trim(),
      message: document.getElementById("cbMsg").value.trim()
    };
    submitBtn.disabled = true;
    try {
      const res = await apiFetch("/api/enquiries", { method: "POST", body: JSON.stringify(payload) });
      form.reset();
      showToast(`✅ ${res.message} (Ref #${res.id})`);
    } catch (err) {
      showToast(`⚠️ ${err.message}`);
    } finally {
      submitBtn.disabled = false;
    }
  });

  document.getElementById("modalEnquiryForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const form = e.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    const payload = {
      source: "modal",
      name: document.getElementById("mName").value.trim(),
      phone: document.getElementById("mPhone").value.trim(),
      program: document.getElementById("mProgram").value,
      email: document.getElementById("mEmail").value.trim()
    };
    submitBtn.disabled = true;
    try {
      const res = await apiFetch("/api/enquiries", { method: "POST", body: JSON.stringify(payload) });
      form.reset();
      document.getElementById("enquiryDialog").close();
      showToast(`✅ Enquiry saved for ${payload.name} (${payload.program}) — Ref #${res.id}`);
    } catch (err) {
      showToast(`⚠️ ${err.message}`);
    } finally {
      submitBtn.disabled = false;
    }
  });

  document.getElementById("loginForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const submitBtn = e.target.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    try {
      const res = await apiFetch("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({
          identifier: document.getElementById("loginId").value.trim(),
          password: document.getElementById("loginPass").value
        })
      });
      applyLoggedInUI(res.user);
      document.getElementById("loginDialog").close();
      showToast(`Welcome back, ${res.user.name}! Redirecting...`);
      setTimeout(() => {
        location.href = res.user.role === "admin" ? "admin.html" : "portal.html";
      }, 650);
    } catch (err) {
      showToast(`⚠️ ${err.message}`);
    } finally {
      submitBtn.disabled = false;
    }
  });

  document.getElementById("registerForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const submitBtn = e.target.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    try {
      const res = await apiFetch("/api/auth/register", {
        method: "POST",
        body: JSON.stringify({
          name: document.getElementById("regName").value.trim(),
          email: document.getElementById("regEmail").value.trim(),
          program: document.getElementById("regProgram").value.trim(),
          password: document.getElementById("regPass").value
        })
      });
      applyLoggedInUI(res.user);
      document.getElementById("loginDialog").close();
      showToast(`🎉 Account created! Enrollment ID: ${res.user.enrollmentNo}`);
      setTimeout(() => (location.href = "portal.html"), 750);
    } catch (err) {
      showToast(`⚠️ ${err.message}`);
    } finally {
      submitBtn.disabled = false;
    }
  });

  document.getElementById("newsletterForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const emailInput = e.target.querySelector('input[type="email"]');
    try {
      const res = await apiFetch("/api/newsletter", {
        method: "POST",
        body: JSON.stringify({ email: emailInput.value.trim() })
      });
      e.target.reset();
      showToast(`📰 ${res.message}`);
    } catch (err) {
      showToast(`⚠️ ${err.message}`);
    }
  });
}

/* ---------- PU Coach Chatbot ---------- */
function initCoachBot() {
  const log = document.getElementById("chatLog");
  const form = document.getElementById("chatForm");
  const input = document.getElementById("chatInput");
  const sessionKey = localStorage.getItem("pu_chat_key") || `chat_${Date.now().toString(36)}`;
  localStorage.setItem("pu_chat_key", sessionKey);

  function push(text, who) {
    const el = document.createElement("div");
    el.className = `chat-msg chat-msg--${who}`;
    el.textContent = text;
    log.appendChild(el);
    log.scrollTop = log.scrollHeight;
  }

  async function askServer(q) {
    push(q, "user");
    try {
      const res = await apiFetch("/api/chat", {
        method: "POST",
        body: JSON.stringify({ message: q, sessionKey })
      });
      push(res.reply, "bot");
    } catch {
      push("Ask me about placements (₹60 LPA top offer), scholarships (up to 100%), fees, or campus life!", "bot");
    }
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = input.value.trim();
    if (!q) return;
    input.value = "";
    askServer(q);
  });

  document.querySelectorAll("[data-chat-q]").forEach((btn) => {
    btn.addEventListener("click", () => askServer(btn.dataset.chatQ));
  });
}

/* ---------- Scroll Reveal (Reveals any element at or above viewport too!) ---------- */
function initScrollReveal() {
  const reveals = Array.from(document.querySelectorAll(".reveal"));
  const revealPassed = () => {
    const cutoff = window.innerHeight * 0.98;
    reveals.forEach((el) => {
      if (!el.classList.contains("is-visible") && el.getBoundingClientRect().top <= cutoff) {
        el.classList.add("is-visible");
      }
    });
  };

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: "0px 0px 120px 0px" }
    );
    reveals.forEach((el) => observer.observe(el));
  }

  window.addEventListener("scroll", revealPassed, { passive: true });
  window.addEventListener("scrollend", revealPassed, { passive: true });
  window.addEventListener("resize", revealPassed, { passive: true });
  window.addEventListener("load", revealPassed);
  revealPassed();
  setTimeout(revealPassed, 300);
}
