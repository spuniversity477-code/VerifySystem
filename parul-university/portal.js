// Student Portal Client Logic

const esc = (s) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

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
      return portalStaticFallback(url, opts);
    }
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || `Error ${res.status}`);
    return data;
  } catch (err) {
    if (err instanceof TypeError) return portalStaticFallback(url, opts);
    throw err;
  }
}

function portalStaticFallback(url, opts = {}) {
  const method = (opts.method || "GET").toUpperCase();
  const body = opts.body ? JSON.parse(opts.body) : {};
  if (method === "POST" && url === "/api/auth/logout") {
    localStorage.removeItem("pu_demo_user");
    return { ok: true };
  }
  if (method === "POST" && url === "/api/auth/login") {
    if ((body.identifier === "240303105001" || body.identifier === "aarav.patel@parul.edu") && body.password === "Student@123") {
      const user = { role: "student", enrollmentNo: "240303105001", name: "Aarav Patel", email: "aarav.patel@parul.edu", program: "B.Tech CSE" };
      localStorage.setItem("pu_demo_user", JSON.stringify(user));
      return { user };
    }
    throw new Error("Invalid credentials. Use 240303105001 / Student@123");
  }
  if (url === "/api/auth/me") {
    const raw = localStorage.getItem("pu_demo_user");
    if (!raw) throw new Error("Not authenticated");
    const user = JSON.parse(raw);
    const all = JSON.parse(localStorage.getItem("pu_enquiries") || "[]");
    return { user, enquiries: all.filter((e) => !e.email || e.email.toLowerCase() === user.email.toLowerCase()) };
  }
  throw new Error("Unavailable");
}

function renderPortal({ user, enquiries }) {
  document.getElementById("portalLoginView").hidden = true;
  document.getElementById("portalMainView").hidden = false;
  document.getElementById("studentLogoutBtn").hidden = false;

  document.getElementById("stRoleBadge").textContent = user.role.toUpperCase();
  document.getElementById("stName").textContent = `Welcome, ${user.name}`;
  document.getElementById("stMeta").textContent = `${user.email} · Authenticated via SQLite Session`;
  document.getElementById("stEnroll").textContent = user.enrollmentNo || "—";
  document.getElementById("stProg").textContent = user.program || "General";
  document.getElementById("stEnqCount").textContent = enquiries.length;

  document.getElementById("stEnqTbody").innerHTML = enquiries.length
    ? enquiries
        .map(
          (e) => `
      <tr>
        <td>#${e.id}</td>
        <td><strong>${esc(e.program || "—")}</strong></td>
        <td>${esc(e.message || "—")}</td>
        <td><span class="status-badge status-badge--${esc(e.status)}">${esc(e.status)}</span></td>
        <td>${esc(e.created_at)}</td>
      </tr>`
        )
        .join("")
    : `<tr><td colspan="5" style="text-align:center;color:var(--pu-muted);">No enquiries submitted with ${esc(user.email)} yet.</td></tr>`;
}

document.getElementById("studentLogoutBtn").addEventListener("click", async () => {
  await api("/api/auth/logout", { method: "POST" });
  location.reload();
});

document.getElementById("portalLoginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  try {
    await api("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({
        identifier: document.getElementById("sId").value.trim(),
        password: document.getElementById("sPass").value
      })
    });
    const me = await api("/api/auth/me");
    renderPortal(me);
    toast("Signed in successfully!");
  } catch (err) {
    toast(`⚠️ ${err.message}`);
  }
});

api("/api/auth/me")
  .then(renderPortal)
  .catch(() => {
    // Wait on login form
  });
