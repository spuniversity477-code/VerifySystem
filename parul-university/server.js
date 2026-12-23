// Zero-dependency Full-Stack Backend + Static Server for Parul University Practice Site
// Run with: npm start  (or node server.js)

const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { initDatabase, hashPassword, verifyPassword } = require("./db");

const PORT = Number(process.env.PORT || 8765);
const ROOT_DIR = path.resolve(__dirname);
const SESSION_COOKIE = "pu_session";
const MAX_BODY_BYTES = 1024 * 1024; // 1 MB
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

const db = initDatabase();

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8"
};

function sendJson(res, status, payload, extraHeaders = {}) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(body),
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Cache-Control": "no-store",
    ...extraHeaders
  });
  res.end(body);
}

function parseCookies(header) {
  const out = {};
  if (!header) return out;
  for (const part of header.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    out[k] = decodeURIComponent(v);
  }
  return out;
}

function hashToken(rawToken) {
  return crypto.createHash("sha256").update(String(rawToken)).digest("hex");
}

function createSession(userId) {
  const rawToken = crypto.randomBytes(32).toString("hex");
  const tokenHash = hashToken(rawToken);
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS).toISOString();
  db.prepare("INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)").run(tokenHash, userId, expiresAt);
  return { rawToken, expiresAt };
}

function getSessionUser(req) {
  const cookies = parseCookies(req.headers.cookie);
  const rawToken = cookies[SESSION_COOKIE];
  if (!rawToken) return null;
  const row = db.prepare(`
    SELECT u.id, u.role, u.enrollment_no, u.name, u.email, u.program, u.created_at, s.expires_at, s.token_hash
    FROM sessions s
    JOIN users u ON u.id = s.user_id
    WHERE s.token_hash = ?
  `).get(hashToken(rawToken));
  if (!row) return null;
  if (new Date(row.expires_at).getTime() < Date.now()) {
    db.prepare("DELETE FROM sessions WHERE token_hash = ?").run(row.token_hash);
    return null;
  }
  return {
    id: row.id,
    role: row.role,
    enrollmentNo: row.enrollment_no,
    name: row.name,
    email: row.email,
    program: row.program,
    createdAt: row.created_at
  };
}

function setSessionCookie(rawToken) {
  return `${SESSION_COOKIE}=${encodeURIComponent(rawToken)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${Math.floor(SESSION_TTL_MS / 1000)}`;
}

function clearSessionCookie() {
  return `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`;
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let total = 0;
    const chunks = [];
    req.on("data", (chunk) => {
      total += chunk.length;
      if (total > MAX_BODY_BYTES) {
        reject(Object.assign(new Error("Request body too large"), { status: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      const raw = Buffer.concat(chunks).toString("utf8").trim();
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(Object.assign(new Error("Invalid JSON body"), { status: 400 }));
      }
    });
    req.on("error", reject);
  });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || "").trim());
}

function cleanStr(val, max = 300) {
  return String(val ?? "").trim().slice(0, max);
}

function slugify(str) {
  return String(str || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48) || `prog-${Date.now()}`;
}

function formatProgram(row) {
  return {
    id: row.id,
    title: row.title,
    subtitle: row.subtitle,
    faculty: row.faculty,
    level: row.level,
    demand: Boolean(row.demand),
    duration: row.duration,
    eligibility: row.eligibility,
    fee: row.fee,
    mode: row.mode,
    createdAt: row.created_at
  };
}

function generateCoachReply(question) {
  const s = question.toLowerCase();
  const progCount = db.prepare("SELECT COUNT(*) AS c FROM programs").get().c;

  if (s.includes("placement") || s.includes("package") || s.includes("job") || s.includes("recruit")) {
    return "Parul University 2026 placement highlights include ₹60 LPA highest package, ₹9L–₹10L typical average, and 3,500+ recruiting partners including Microsoft, TCS (252 placed), Capgemini (157 placed), Reliance (108 placed), Deloitte & Goldman Sachs.";
  }
  if (s.includes("scholar") || s.includes("waiver") || s.includes("udaan")) {
    return "Three transparent scholarship tiers are available: 100% full tuition waiver (90%+ score), 50% waiver (75%–90%), plus Special waivers for Sports, Innovation & Need-Based applicants. You can apply via the Callback Form!";
  }
  if (s.includes("fee") || s.includes("b.tech") || s.includes("btech") || s.includes("mba") || s.includes("diploma")) {
    const matched = db.prepare("SELECT title, fee, duration FROM programs WHERE LOWER(title) LIKE ? LIMIT 3").all(
      s.includes("mba") ? "%mba%" : s.includes("diploma") ? "%diploma%" : "%b.tech%"
    );
    if (matched.length) {
      return "Live fee info from our database: " + matched.map((m) => `${m.title} — ${m.fee}/yr (${m.duration})`).join(" | ") + ".";
    }
    return "Indicative tuition ranges from ₹78,000/yr to ₹2,50,000/yr depending on faculty. Browse all programs in the Program Finder!";
  }
  if (s.includes("campus") || s.includes("hostel") || s.includes("size") || s.includes("location")) {
    return "The main campus spans 250 acres in Waghodia, Vadodara, with 44 hostels, 400+ specialised labs, a 750-bed teaching hospital, and students from 75+ countries.";
  }
  if (s.includes("login") || s.includes("portal") || s.includes("admin")) {
    return "You can sign in from the Student Login button using demo student ID 240303105001 (Student@123), or visit /admin.html for the Admin Dashboard (admin@parul.edu / Admin@123).";
  }
  if (s.includes("program") || s.includes("course")) {
    return `We currently have ${progCount} active programs in the live SQLite database across 21 faculties. Try filtering by faculty or searching in the Program Finder above!`;
  }
  return `Thanks for asking! We currently list ${progCount} programs in our database. Ask me about placements, scholarships, fees, campus life, or submit the Admissions Callback Form for a 24-hr reply.`;
}

async function handleApi(req, res, urlObj) {
  const method = req.method || "GET";
  const pathname = urlObj.pathname;

  // Health check
  if (method === "GET" && pathname === "/api/health") {
    return sendJson(res, 200, {
      status: "ok",
      backend: "node:http + node:sqlite",
      counts: {
        programs: db.prepare("SELECT COUNT(*) AS c FROM programs").get().c,
        enquiries: db.prepare("SELECT COUNT(*) AS c FROM enquiries").get().c,
        subscribers: db.prepare("SELECT COUNT(*) AS c FROM subscribers").get().c,
        users: db.prepare("SELECT COUNT(*) AS c FROM users").get().c
      }
    });
  }

  // ---- Programs (Public GET) ----
  if (method === "GET" && pathname === "/api/programs") {
    const faculty = cleanStr(urlObj.searchParams.get("faculty"), 100);
    const q = cleanStr(urlObj.searchParams.get("q"), 100).toLowerCase();

    let sql = "SELECT * FROM programs WHERE 1=1";
    const params = [];
    if (faculty && faculty !== "All Faculties") {
      sql += " AND faculty = ?";
      params.push(faculty);
    }
    if (q) {
      sql += " AND (LOWER(title) LIKE ? OR LOWER(subtitle) LIKE ? OR LOWER(faculty) LIKE ?)";
      const like = `%${q}%`;
      params.push(like, like, like);
    }
    sql += " ORDER BY demand DESC, created_at ASC, title ASC";
    const rows = db.prepare(sql).all(...params);
    return sendJson(res, 200, { programs: rows.map(formatProgram), total: rows.length });
  }

  // ---- Enquiries (Public POST) ----
  if (method === "POST" && pathname === "/api/enquiries") {
    const body = await readJsonBody(req);
    const name = cleanStr(body.name, 120);
    const phone = cleanStr(body.phone, 40);
    const email = cleanStr(body.email, 160).toLowerCase();

    if (!name || !phone || !isValidEmail(email)) {
      return sendJson(res, 400, { error: "Please provide a valid name, phone number, and email address." });
    }

    const source = body.source === "callback" ? "callback" : "modal";
    const program = cleanStr(body.program, 120);
    const qualification = cleanStr(body.qualification, 60);
    const percentage = cleanStr(body.percentage, 12);
    const city = cleanStr(body.city, 80);
    const message = cleanStr(body.message, 600);

    const info = db.prepare(`
      INSERT INTO enquiries (source, name, phone, email, program, qualification, percentage, city, message)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(source, name, phone, email, program, qualification, percentage, city, message);

    return sendJson(res, 201, {
      id: Number(info.lastInsertRowid),
      message: "Enquiry saved successfully! Our admissions team will reach out within 24 hours."
    });
  }

  // ---- Newsletter (Public POST) ----
  if (method === "POST" && pathname === "/api/newsletter") {
    const body = await readJsonBody(req);
    const email = cleanStr(body.email, 160).toLowerCase();
    if (!isValidEmail(email)) {
      return sendJson(res, 400, { error: "Please enter a valid email address." });
    }
    const existing = db.prepare("SELECT id FROM subscribers WHERE email = ?").get(email);
    if (existing) {
      return sendJson(res, 200, { alreadySubscribed: true, message: "You are already subscribed to PU Mirror!" });
    }
    db.prepare("INSERT INTO subscribers (email) VALUES (?)").run(email);
    return sendJson(res, 201, { alreadySubscribed: false, message: "Subscribed to PU Mirror newsletter!" });
  }

  // ---- PU Coach Chatbot (Public POST) ----
  if (method === "POST" && pathname === "/api/chat") {
    const body = await readJsonBody(req);
    const question = cleanStr(body.message, 400);
    const sessionKey = cleanStr(body.sessionKey, 80) || "guest";
    if (!question) {
      return sendJson(res, 400, { error: "Message cannot be empty." });
    }
    const reply = generateCoachReply(question);
    const stmt = db.prepare("INSERT INTO chat_messages (session_key, sender, content) VALUES (?, ?, ?)");
    stmt.run(sessionKey, "user", question);
    stmt.run(sessionKey, "bot", reply);
    return sendJson(res, 200, { reply });
  }

  // ---- Auth: Register Student ----
  if (method === "POST" && pathname === "/api/auth/register") {
    const body = await readJsonBody(req);
    const name = cleanStr(body.name, 120);
    const email = cleanStr(body.email, 160).toLowerCase();
    const program = cleanStr(body.program, 120) || "B.Tech";
    const password = String(body.password || "");

    if (!name || !isValidEmail(email) || password.length < 6) {
      return sendJson(res, 400, { error: "Name, valid email, and password (min 6 chars) are required." });
    }
    const exists = db.prepare("SELECT id FROM users WHERE email = ?").get(email);
    if (exists) {
      return sendJson(res, 409, { error: "An account with this email already exists." });
    }

    const enrollNo = `PU${new Date().getFullYear()}${String(Math.floor(100000 + Math.random() * 900000))}`;
    const info = db.prepare(`
      INSERT INTO users (role, enrollment_no, name, email, program, password_hash)
      VALUES ('student', ?, ?, ?, ?, ?)
    `).run(enrollNo, name, email, program, hashPassword(password));

    const userId = Number(info.lastInsertRowid);
    const { rawToken } = createSession(userId);
    return sendJson(
      res,
      201,
      { user: { id: userId, role: "student", enrollmentNo: enrollNo, name, email, program } },
      { "Set-Cookie": setSessionCookie(rawToken) }
    );
  }

  // ---- Auth: Login ----
  if (method === "POST" && pathname === "/api/auth/login") {
    const body = await readJsonBody(req);
    const identifier = cleanStr(body.identifier, 160);
    const password = String(body.password || "");
    if (!identifier || !password) {
      return sendJson(res, 400, { error: "Please enter your Enrollment ID / Email and password." });
    }
    const user = db.prepare(`
      SELECT * FROM users WHERE LOWER(email) = LOWER(?) OR enrollment_no = ?
    `).get(identifier, identifier);

    if (!user || !verifyPassword(password, user.password_hash)) {
      return sendJson(res, 401, { error: "Invalid credentials. Try demo Student (240303105001 / Student@123) or Admin (admin@parul.edu / Admin@123)." });
    }

    const { rawToken } = createSession(user.id);
    return sendJson(
      res,
      200,
      {
        user: {
          id: user.id,
          role: user.role,
          enrollmentNo: user.enrollment_no,
          name: user.name,
          email: user.email,
          program: user.program
        }
      },
      { "Set-Cookie": setSessionCookie(rawToken) }
    );
  }

  // ---- Auth: Logout ----
  if (method === "POST" && pathname === "/api/auth/logout") {
    const cookies = parseCookies(req.headers.cookie);
    if (cookies[SESSION_COOKIE]) {
      db.prepare("DELETE FROM sessions WHERE token_hash = ?").run(hashToken(cookies[SESSION_COOKIE]));
    }
    return sendJson(res, 200, { ok: true }, { "Set-Cookie": clearSessionCookie() });
  }

  // ---- Auth: Current User + Enquiries ----
  if (method === "GET" && pathname === "/api/auth/me") {
    const user = getSessionUser(req);
    if (!user) return sendJson(res, 401, { error: "Not authenticated" });
    const myEnquiries = db.prepare(`
      SELECT id, source, program, status, message, created_at
      FROM enquiries WHERE LOWER(email) = LOWER(?)
      ORDER BY created_at DESC
    `).all(user.email);
    return sendJson(res, 200, { user, enquiries: myEnquiries });
  }

  // ---- Admin Guard ----
  const isAdminRoute =
    pathname.startsWith("/api/admin/") ||
    (method === "POST" && pathname === "/api/programs") ||
    (method === "DELETE" && pathname.startsWith("/api/programs/"));

  if (isAdminRoute) {
    const user = getSessionUser(req);
    if (!user) return sendJson(res, 401, { error: "Admin login required." });
    if (user.role !== "admin") return sendJson(res, 403, { error: "Forbidden: Admin role required." });
  }

  // ---- Admin Overview ----
  if (method === "GET" && pathname === "/api/admin/overview") {
    const stats = {
      programs: db.prepare("SELECT COUNT(*) AS c FROM programs").get().c,
      enquiries: db.prepare("SELECT COUNT(*) AS c FROM enquiries").get().c,
      newEnquiries: db.prepare("SELECT COUNT(*) AS c FROM enquiries WHERE status = 'new'").get().c,
      subscribers: db.prepare("SELECT COUNT(*) AS c FROM subscribers").get().c,
      students: db.prepare("SELECT COUNT(*) AS c FROM users WHERE role = 'student'").get().c,
      chats: db.prepare("SELECT COUNT(*) AS c FROM chat_messages").get().c
    };
    const enquiries = db.prepare("SELECT * FROM enquiries ORDER BY id DESC LIMIT 200").all();
    const subscribers = db.prepare("SELECT * FROM subscribers ORDER BY id DESC LIMIT 200").all();
    const students = db.prepare("SELECT id, enrollment_no, name, email, program, created_at FROM users WHERE role = 'student' ORDER BY id DESC LIMIT 200").all();
    const programs = db.prepare("SELECT * FROM programs ORDER BY demand DESC, created_at DESC").all().map(formatProgram);
    const recentChats = db.prepare("SELECT * FROM chat_messages ORDER BY id DESC LIMIT 40").all();
    return sendJson(res, 200, { stats, enquiries, subscribers, students, programs, recentChats });
  }

  // ---- Admin: Add Program ----
  if (method === "POST" && pathname === "/api/programs") {
    const body = await readJsonBody(req);
    const title = cleanStr(body.title, 80);
    const subtitle = cleanStr(body.subtitle, 220);
    const faculty = cleanStr(body.faculty, 100);
    const level = cleanStr(body.level, 30).toUpperCase() || "BACHELOR'S";
    const duration = cleanStr(body.duration, 40) || "3 Years";
    const eligibility = cleanStr(body.eligibility, 80) || "10+2";
    const fee = cleanStr(body.fee, 40) || "₹1,00,000";
    const mode = cleanStr(body.mode, 30) || "Full Time";
    const demand = body.demand ? 1 : 0;

    if (!title || !subtitle || !faculty) {
      return sendJson(res, 400, { error: "Title, subtitle, and faculty are required." });
    }
    let id = slugify(title);
    if (db.prepare("SELECT id FROM programs WHERE id = ?").get(id)) {
      id = `${id}-${Date.now().toString(36)}`;
    }
    db.prepare(`
      INSERT INTO programs (id, title, subtitle, faculty, level, demand, duration, eligibility, fee, mode)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(id, title, subtitle, faculty, level, demand, duration, eligibility, fee, mode);
    const created = db.prepare("SELECT * FROM programs WHERE id = ?").get(id);
    return sendJson(res, 201, { program: formatProgram(created) });
  }

  // ---- Admin: Delete Program ----
  if (method === "DELETE" && pathname.startsWith("/api/programs/")) {
    const id = decodeURIComponent(pathname.slice("/api/programs/".length));
    const info = db.prepare("DELETE FROM programs WHERE id = ?").run(id);
    if (info.changes === 0) return sendJson(res, 404, { error: "Program not found." });
    return sendJson(res, 200, { ok: true });
  }

  // ---- Admin: Update Enquiry Status ----
  const enqPatchMatch = pathname.match(/^\/api\/admin\/enquiries\/(\d+)$/);
  if (method === "PATCH" && enqPatchMatch) {
    const id = Number(enqPatchMatch[1]);
    const body = await readJsonBody(req);
    const status = cleanStr(body.status, 20);
    if (!["new", "contacted", "enrolled"].includes(status)) {
      return sendJson(res, 400, { error: "Invalid status value." });
    }
    const info = db.prepare("UPDATE enquiries SET status = ? WHERE id = ?").run(status, id);
    if (info.changes === 0) return sendJson(res, 404, { error: "Enquiry not found." });
    return sendJson(res, 200, { ok: true, id, status });
  }

  // ---- Admin: Delete Enquiry ----
  if (method === "DELETE" && enqPatchMatch) {
    const id = Number(enqPatchMatch[1]);
    const info = db.prepare("DELETE FROM enquiries WHERE id = ?").run(id);
    if (info.changes === 0) return sendJson(res, 404, { error: "Enquiry not found." });
    return sendJson(res, 200, { ok: true });
  }

  // ---- Admin: Delete Subscriber ----
  const subDelMatch = pathname.match(/^\/api\/admin\/subscribers\/(\d+)$/);
  if (method === "DELETE" && subDelMatch) {
    const id = Number(subDelMatch[1]);
    const info = db.prepare("DELETE FROM subscribers WHERE id = ?").run(id);
    if (info.changes === 0) return sendJson(res, 404, { error: "Subscriber not found." });
    return sendJson(res, 200, { ok: true });
  }

  return sendJson(res, 404, { error: `API endpoint not found: ${method} ${pathname}` });
}

function serveStatic(req, res, urlObj) {
  let reqPath = decodeURIComponent(urlObj.pathname);
  if (reqPath === "/") reqPath = "/index.html";

  // Block sensitive server/database files from ever being served statically
  const lower = reqPath.toLowerCase();
  if (
    lower.startsWith("/data/") ||
    lower === "/db.js" ||
    lower === "/server.js" ||
    lower === "/package.json" ||
    lower.endsWith(".db") ||
    lower.endsWith(".db-wal") ||
    lower.endsWith(".db-shm")
  ) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Forbidden");
    return;
  }

  const resolved = path.resolve(ROOT_DIR, "." + reqPath);
  if (!resolved.startsWith(ROOT_DIR + path.sep) && resolved !== ROOT_DIR) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Forbidden");
    return;
  }

  fs.stat(resolved, (err, stat) => {
    if (err || !stat.isFile()) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not Found");
      return;
    }
    const ext = path.extname(resolved).toLowerCase();
    const mime = MIME_TYPES[ext] || "application/octet-stream";
    res.writeHead(200, {
      "Content-Type": mime,
      "Content-Length": stat.size,
      "X-Content-Type-Options": "nosniff"
    });
    fs.createReadStream(resolved).pipe(res);
  });
}

const server = http.createServer(async (req, res) => {
  try {
    const urlObj = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
    if (urlObj.pathname.startsWith("/api/")) {
      await handleApi(req, res, urlObj);
      return;
    }
    serveStatic(req, res, urlObj);
  } catch (err) {
    const status = err && Number.isInteger(err.status) ? err.status : 500;
    console.error("Server error:", err.message);
    sendJson(res, status, { error: status === 500 ? "Internal server error" : err.message });
  }
});

server.listen(PORT, () => {
  console.log(`Parul University Full-Stack Server running at http://localhost:${PORT}/`);
  console.log(`Admin Dashboard: http://localhost:${PORT}/admin.html`);
  console.log(`Student Portal:  http://localhost:${PORT}/portal.html`);
});
