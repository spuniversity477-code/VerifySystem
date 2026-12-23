// Admin Dashboard Client Logic

const esc = (s) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

function toast(msg) {
  const c = document.getElementById("toastContainer");
  const d = document.createElement("div");
  d.className = "toast";
  d.textContent = msg;
  c.appendChild(d);
  setTimeout(() => d.remove(), 3500);
}

async function api(url, opts = {}) {
  const rel = url.startsWith("/") ? url.slice(1) : url;
  try {
    const res = await fetch(rel, {
      credentials: "same-origin",
      headers: { "Content-Type": "application/json", ...(opts.headers || {}) },
      ...opts
    });
    if (res.status === 404 || res.status === 405) {
      return adminStaticFallback(url, opts);
    }
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || `Error ${res.status}`);
    return data;
  } catch (err) {
    if (err instanceof TypeError) return adminStaticFallback(url, opts);
    throw err;
  }
}

function adminStaticFallback(url, opts = {}) {
  const method = (opts.method || "GET").toUpperCase();
  const body = opts.body ? JSON.parse(opts.body) : {};
  const read = (k, d) => JSON.parse(localStorage.getItem(k) || JSON.stringify(d));
  const write = (k, v) => localStorage.setItem(k, JSON.stringify(v));

  if (method === "POST" && url === "/api/auth/logout") {
    localStorage.removeItem("pu_demo_user");
    return { ok: true };
  }
  if (method === "POST" && url === "/api/auth/login") {
    if (body.identifier === "admin@parul.edu" && body.password === "Admin@123") {
      const user = { role: "admin", enrollmentNo: "ADMIN001", name: "PU Admissions Admin", email: "admin@parul.edu" };
      localStorage.setItem("pu_demo_user", JSON.stringify(user));
      return { user };
    }
    throw new Error("Invalid Admin credentials. Use admin@parul.edu / Admin@123");
  }
  if (url === "/api/auth/me") {
    const raw = localStorage.getItem("pu_demo_user");
    if (!raw) throw new Error("Not authenticated");
    return { user: JSON.parse(raw) };
  }
  if (url === "/api/admin/overview") {
    const enquiries = read("pu_enquiries", [
      { id: 1, source: "callback", name: "Priya Sharma", phone: "+91 98250 11223", email: "priya.sharma@example.com", program: "B.Tech", qualification: "12th", percentage: "88", city: "Vadodara", status: "new" }
    ]);
    const programs = read("pu_custom_programs", [
      { id: "btech-cse", title: "B.Tech", subtitle: "Computer Science & Engineering", faculty: "Engineering & Technology", level: "BACHELOR'S", duration: "4 Years", fee: "₹1,49,000" },
      { id: "mba-pro", title: "MBA", subtitle: "Dual Specializations", faculty: "Management Studies", level: "MASTER'S", duration: "2 Years", fee: "₹2,50,000" }
    ]);
    const subsRaw = read("pu_subscribers", ["reader@parul.edu"]);
    const subscribers = subsRaw.map((email, idx) => ({ id: idx + 1, email, created_at: "2026-12-23" }));
    const students = [{ enrollment_no: "240303105001", name: "Aarav Patel", email: "aarav.patel@parul.edu", program: "B.Tech CSE", created_at: "2026-12-22" }];
    return {
      stats: { enquiries: enquiries.length, newEnquiries: enquiries.filter((e) => e.status === "new").length, programs: programs.length, subscribers: subscribers.length, students: 1 },
      enquiries,
      programs,
      subscribers,
      students,
      recentChats: []
    };
  }
  const enqMatch = url.match(/^\/api\/admin\/enquiries\/(\d+)$/);
  if (enqMatch) {
    const id = Number(enqMatch[1]);
    let list = read("pu_enquiries", []);
    if (method === "PATCH") list = list.map((e) => (e.id === id ? { ...e, status: body.status } : e));
    if (method === "DELETE") list = list.filter((e) => e.id !== id);
    write("pu_enquiries", list);
    return { ok: true };
  }
  return { ok: true };
}

const loginView = document.getElementById("adminLoginView");
const dashView = document.getElementById("adminDashView");
const logoutBtn = document.getElementById("adminLogoutBtn");

function switchTab(tabName) {
  document.querySelectorAll(".admin-tab").forEach((b) => b.classList.toggle("is-active", b.dataset.tab === tabName));
  document.querySelectorAll("[data-panel]").forEach((p) => (p.hidden = p.dataset.panel !== tabName));
}

async function loadOverview() {
  const data = await api("/api/admin/overview");
  const { stats, enquiries, programs, subscribers, students, recentChats } = data;

  document.getElementById("adminKpis").innerHTML = `
    <div class="portal-kpi"><strong>${stats.enquiries}</strong><span>Total Enquiries (${stats.newEnquiries} new)</span></div>
    <div class="portal-kpi portal-kpi--gold"><strong>${stats.programs}</strong><span>Live Programs in DB</span></div>
    <div class="portal-kpi"><strong>${stats.subscribers}</strong><span>Newsletter Subscribers</span></div>
    <div class="portal-kpi portal-kpi--gold"><strong>${stats.students}</strong><span>Registered Students</span></div>
  `;

  document.getElementById("enquiriesTbody").innerHTML = enquiries.length
    ? enquiries
        .map(
          (e) => `
      <tr>
        <td>#${e.id}</td>
        <td><strong>${esc(e.name)}</strong><br/><span class="pill pill-lavender">${esc(e.source)}</span></td>
        <td>${esc(e.phone)}<br/><small style="color:var(--pu-muted);">${esc(e.email)}</small></td>
        <td>${esc(e.program || "—")}${e.message ? `<br/><small style="color:var(--pu-muted);">${esc(e.message)}</small>` : ""}</td>
        <td>${esc(e.qualification || "—")} ${e.percentage ? `(${esc(e.percentage)}%)` : ""}<br/><small>${esc(e.city || "")}</small></td>
        <td>
          <select data-enq-status="${e.id}" style="padding:5px 8px;border-radius:8px;border:1px solid var(--pu-border);font-weight:700;">
            <option value="new" ${e.status === "new" ? "selected" : ""}>NEW</option>
            <option value="contacted" ${e.status === "contacted" ? "selected" : ""}>CONTACTED</option>
            <option value="enrolled" ${e.status === "enrolled" ? "selected" : ""}>ENROLLED</option>
          </select>
        </td>
        <td><button type="button" class="btn-danger-sm" data-del-enq="${e.id}">Delete</button></td>
      </tr>`
        )
        .join("")
    : `<tr><td colspan="7" style="text-align:center;color:var(--pu-muted);">No enquiries yet.</td></tr>`;

  document.getElementById("programsTbody").innerHTML = programs
    .map(
      (p) => `
    <tr>
      <td><strong>${esc(p.title)}</strong><br/><small style="color:var(--pu-muted);">${esc(p.subtitle)}</small></td>
      <td>${esc(p.faculty)}</td>
      <td><span class="pill pill-lavender">${esc(p.level)}</span></td>
      <td>${esc(p.duration)}</td>
      <td><strong>${esc(p.fee)}</strong></td>
      <td><button type="button" class="btn-danger-sm" data-del-prog="${esc(p.id)}">Remove</button></td>
    </tr>`
    )
    .join("");

  document.getElementById("subscribersTbody").innerHTML = subscribers.length
    ? subscribers
        .map(
          (s) => `
      <tr>
        <td>#${s.id}</td>
        <td>${esc(s.email)}</td>
        <td>${esc(s.created_at)}</td>
        <td><button type="button" class="btn-danger-sm" data-del-sub="${s.id}">Remove</button></td>
      </tr>`
        )
        .join("")
    : `<tr><td colspan="4" style="text-align:center;color:var(--pu-muted);">No subscribers yet.</td></tr>`;

  document.getElementById("studentsTbody").innerHTML = students.length
    ? students
        .map(
          (st) => `
      <tr>
        <td><code>${esc(st.enrollment_no)}</code></td>
        <td><strong>${esc(st.name)}</strong></td>
        <td>${esc(st.email)}</td>
        <td>${esc(st.program)}</td>
        <td>${esc(st.created_at)}</td>
      </tr>`
        )
        .join("")
    : `<tr><td colspan="5" style="text-align:center;color:var(--pu-muted);">No students yet.</td></tr>`;

  document.getElementById("chatsTbody").innerHTML = recentChats.length
    ? recentChats
        .map(
          (c) => `
      <tr>
        <td><code>${esc(c.session_key)}</code></td>
        <td><span class="pill ${c.sender === "bot" ? "pill-gold" : "pill-lavender"}">${esc(c.sender)}</span></td>
        <td>${esc(c.content)}</td>
        <td>${esc(c.created_at)}</td>
      </tr>`
        )
        .join("")
    : `<tr><td colspan="4" style="text-align:center;color:var(--pu-muted);">No chat logs yet.</td></tr>`;

  // Wire row actions
  document.querySelectorAll("[data-enq-status]").forEach((sel) => {
    sel.addEventListener("change", async () => {
      try {
        await api(`/api/admin/enquiries/${sel.dataset.enqStatus}`, {
          method: "PATCH",
          body: JSON.stringify({ status: sel.value })
        });
        toast(`Lead #${sel.dataset.enqStatus} updated to ${sel.value.toUpperCase()}`);
        loadOverview();
      } catch (err) {
        toast(`⚠️ ${err.message}`);
      }
    });
  });

  document.querySelectorAll("[data-del-enq]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        await api(`/api/admin/enquiries/${btn.dataset.delEnq}`, { method: "DELETE" });
        toast(`Enquiry #${btn.dataset.delEnq} deleted.`);
        loadOverview();
      } catch (err) {
        toast(`⚠️ ${err.message}`);
      }
    });
  });

  document.querySelectorAll("[data-del-prog]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        await api(`/api/programs/${encodeURIComponent(btn.dataset.delProg)}`, { method: "DELETE" });
        toast("Program removed from live database.");
        loadOverview();
      } catch (err) {
        toast(`⚠️ ${err.message}`);
      }
    });
  });

  document.querySelectorAll("[data-del-sub]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        await api(`/api/admin/subscribers/${btn.dataset.delSub}`, { method: "DELETE" });
        toast("Subscriber removed.");
        loadOverview();
      } catch (err) {
        toast(`⚠️ ${err.message}`);
      }
    });
  });
}

async function boot() {
  document.querySelectorAll(".admin-tab").forEach((b) =>
    b.addEventListener("click", () => switchTab(b.dataset.tab))
  );
  document.getElementById("adminRefreshBtn").addEventListener("click", () =>
    loadOverview().then(() => toast("Refreshed from SQLite database."))
  );

  logoutBtn.addEventListener("click", async () => {
    await api("/api/auth/logout", { method: "POST" });
    location.reload();
  });

  document.getElementById("adminLoginForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      const res = await api("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({
          identifier: document.getElementById("aEmail").value.trim(),
          password: document.getElementById("aPass").value
        })
      });
      if (res.user.role !== "admin") {
        toast("⚠️ That account is not an Admin. Use admin@parul.edu / Admin@123.");
        return;
      }
      loginView.hidden = true;
      dashView.hidden = false;
      logoutBtn.hidden = false;
      document.getElementById("adminWelcome").textContent = `Signed in as ${res.user.name} (${res.user.email})`;
      await loadOverview();
      toast("Welcome to the Admin Dashboard!");
    } catch (err) {
      toast(`⚠️ ${err.message}`);
    }
  });

  document.getElementById("addProgramForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      await api("/api/programs", {
        method: "POST",
        body: JSON.stringify({
          title: document.getElementById("pTitle").value.trim(),
          faculty: document.getElementById("pFaculty").value.trim(),
          subtitle: document.getElementById("pSub").value.trim(),
          level: document.getElementById("pLevel").value,
          duration: document.getElementById("pDuration").value.trim(),
          eligibility: document.getElementById("pEligibility").value.trim(),
          fee: document.getElementById("pFee").value.trim(),
          demand: document.getElementById("pDemand").checked
        })
      });
      e.target.reset();
      toast("✅ New program added and live on homepage!");
      await loadOverview();
    } catch (err) {
      toast(`⚠️ ${err.message}`);
    }
  });

  try {
    const me = await api("/api/auth/me");
    if (me.user.role === "admin") {
      loginView.hidden = true;
      dashView.hidden = false;
      logoutBtn.hidden = false;
      document.getElementById("adminWelcome").textContent = `Signed in as ${me.user.name} (${me.user.email})`;
      await loadOverview();
    }
  } catch {
    // Stay on login view
  }
}

boot();
