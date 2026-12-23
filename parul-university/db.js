// Zero-dependency SQLite database module (Node.js v24 built-in node:sqlite)

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { DatabaseSync } = require("node:sqlite");

const DATA_DIR = path.join(__dirname, "data");
const DB_PATH = path.join(DATA_DIR, "parul.db");

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(String(password), salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

function verifyPassword(password, storedHash) {
  if (!storedHash || !storedHash.includes(":")) return false;
  const [salt, keyHex] = storedHash.split(":");
  const keyBuf = Buffer.from(keyHex, "hex");
  const derivedBuf = crypto.scryptSync(String(password), salt, 64);
  if (keyBuf.length !== derivedBuf.length) return false;
  return crypto.timingSafeEqual(keyBuf, derivedBuf);
}

const SEED_PROGRAMS = [
  { id: "btech-cse", title: "B.Tech", subtitle: "Computer Science & Engineering (AI, Cloud, Cyber Security)", faculty: "Engineering & Technology", level: "BACHELOR'S", demand: 1, duration: "4 Years", eligibility: "10+2 PCM (45%+)", fee: "₹1,49,000", mode: "Full Time" },
  { id: "bba-hons", title: "BBA (Hons.)", subtitle: "Finance, Marketing, Business Analytics & Entrepreneurship", faculty: "Management Studies", level: "BACHELOR'S", demand: 1, duration: "3 / 4 Years", eligibility: "10+2 Any Stream", fee: "₹1,15,000", mode: "Full Time" },
  { id: "btech-lateral", title: "B.Tech – Lateral Entry", subtitle: "Direct 2nd Year Admission in Civil, Mechanical, CSE & ECE", faculty: "Engineering & Technology", level: "BACHELOR'S", demand: 0, duration: "3 Years", eligibility: "Diploma in Engg.", fee: "₹1,35,000", mode: "Full Time" },
  { id: "de-diploma", title: "D.E (Diploma Engg.)", subtitle: "Civil, Computer, Electrical, Mechanical & Automobile", faculty: "Engineering & Technology", level: "DIPLOMA", demand: 1, duration: "3 Years", eligibility: "10th Pass (SSC)", fee: "₹83,000", mode: "Full Time" },
  { id: "mba-pro", title: "MBA", subtitle: "Dual Specializations in Strategy, FinTech, HR & Operations", faculty: "Management Studies", level: "MASTER'S", demand: 1, duration: "2 Years", eligibility: "Graduation (50%+)", fee: "₹2,50,000", mode: "Full Time" },
  { id: "bsc-hons", title: "B.Sc. (Hons.)", subtitle: "Biotechnology, Microbiology, Forensic Science & Chemistry", faculty: "Applied Sciences", level: "BACHELOR'S", demand: 0, duration: "3 / 4 Years", eligibility: "10+2 Science", fee: "₹95,000", mode: "Full Time" },
  { id: "bca-ai", title: "BCA (Hons.)", subtitle: "Full-Stack Development, Data Science & Cloud Computing", faculty: "IT & Computer Science", level: "BACHELOR'S", demand: 1, duration: "3 / 4 Years", eligibility: "10+2 Any Stream", fee: "₹1,05,000", mode: "Full Time" },
  { id: "bpharm", title: "B.Pharm", subtitle: "Pharmaceutical Sciences, Formulation & Regulatory Affairs", faculty: "Pharmacy", level: "BACHELOR'S", demand: 1, duration: "4 Years", eligibility: "10+2 PCB/PCM", fee: "₹1,62,000", mode: "Full Time" },
  { id: "bdes", title: "B.Des", subtitle: "UI/UX, Product Design, Fashion & Visual Communication", faculty: "Design", level: "BACHELOR'S", demand: 1, duration: "4 Years", eligibility: "10+2 Any Stream", fee: "₹1,95,000", mode: "Full Time" },
  { id: "bballb", title: "B.A. LL.B. (Hons.)", subtitle: "Integrated Constitutional, Corporate & Cyber Law", faculty: "Law", level: "BACHELOR'S", demand: 0, duration: "5 Years", eligibility: "10+2 (45%+)", fee: "₹1,40,000", mode: "Full Time" },
  { id: "mbbs", title: "MBBS", subtitle: "Clinical Medicine with 750-Bed Multi-Specialty Hospital", faculty: "Medicine", level: "BACHELOR'S", demand: 1, duration: "5.5 Years", eligibility: "NEET + 10+2 PCB", fee: "₹2,50,000*", mode: "Full Time" },
  { id: "barch", title: "B.Arch", subtitle: "Sustainable Architecture, Urban Planning & Parametric Design", faculty: "Architecture & Planning", level: "BACHELOR'S", demand: 0, duration: "5 Years", eligibility: "10+2 PCM + NATA", fee: "₹1,55,000", mode: "Full Time" },
  { id: "bcom-hons", title: "B.Com (Hons.)", subtitle: "Accounting, Taxation, ACCA Integrated & FinTech", faculty: "Commerce", level: "BACHELOR'S", demand: 0, duration: "3 / 4 Years", eligibility: "10+2 Commerce/Any", fee: "₹78,000", mode: "Full Time" },
  { id: "emba", title: "E-MBA (Executive)", subtitle: "Weekend & Hybrid Leadership Program for Working Professionals", faculty: "Management Studies", level: "MASTER'S", demand: 1, duration: "2 Years", eligibility: "Grad + Work Exp.", fee: "₹1,80,000", mode: "Hybrid" },
  { id: "msc-agri", title: "B.Sc. (Hons.) Agriculture", subtitle: "Precision Farming, Soil Science & Agri-Business", faculty: "Agriculture", level: "BACHELOR'S", demand: 0, duration: "4 Years", eligibility: "10+2 PCB/PCM", fee: "₹1,10,000", mode: "Full Time" }
];

function initDatabase() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const db = new DatabaseSync(DB_PATH);

  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS programs (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      subtitle TEXT NOT NULL,
      faculty TEXT NOT NULL,
      level TEXT NOT NULL,
      demand INTEGER NOT NULL DEFAULT 0,
      duration TEXT NOT NULL,
      eligibility TEXT NOT NULL,
      fee TEXT NOT NULL,
      mode TEXT NOT NULL DEFAULT 'Full Time',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS enquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      source TEXT NOT NULL DEFAULT 'modal',
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      program TEXT DEFAULT '',
      qualification TEXT DEFAULT '',
      percentage TEXT DEFAULT '',
      city TEXT DEFAULT '',
      message TEXT DEFAULT '',
      status TEXT NOT NULL DEFAULT 'new' CHECK(status IN ('new','contacted','enrolled')),
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS subscribers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      role TEXT NOT NULL DEFAULT 'student' CHECK(role IN ('student','admin')),
      enrollment_no TEXT UNIQUE,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      program TEXT DEFAULT '',
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS sessions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      token_hash TEXT NOT NULL UNIQUE,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      expires_at TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS chat_messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      session_key TEXT NOT NULL,
      sender TEXT NOT NULL CHECK(sender IN ('user','bot')),
      content TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  // Seed programs if empty
  const progCount = db.prepare("SELECT COUNT(*) AS c FROM programs").get().c;
  if (progCount === 0) {
    const insertProg = db.prepare(`
      INSERT INTO programs (id, title, subtitle, faculty, level, demand, duration, eligibility, fee, mode)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const p of SEED_PROGRAMS) {
      insertProg.run(p.id, p.title, p.subtitle, p.faculty, p.level, p.demand, p.duration, p.eligibility, p.fee, p.mode);
    }
  }

  // Seed demo admin & student accounts if not present
  const existingAdmin = db.prepare("SELECT id FROM users WHERE email = ?").get("admin@parul.edu");
  if (!existingAdmin) {
    db.prepare(`
      INSERT INTO users (role, enrollment_no, name, email, program, password_hash)
      VALUES ('admin', 'ADMIN001', 'PU Admissions Admin', 'admin@parul.edu', 'Administration', ?)
    `).run(hashPassword("Admin@123"));
  }

  const existingStudent = db.prepare("SELECT id FROM users WHERE enrollment_no = ?").get("240303105001");
  if (!existingStudent) {
    db.prepare(`
      INSERT INTO users (role, enrollment_no, name, email, program, password_hash)
      VALUES ('student', '240303105001', 'Aarav Patel', 'aarav.patel@parul.edu', 'B.Tech CSE', ?)
    `).run(hashPassword("Student@123"));
  }

  // Seed 2 sample enquiries only if empty so admin panel looks lively immediately
  const enqCount = db.prepare("SELECT COUNT(*) AS c FROM enquiries").get().c;
  if (enqCount === 0) {
    const insertEnq = db.prepare(`
      INSERT INTO enquiries (source, name, phone, email, program, qualification, percentage, city, message, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    insertEnq.run("callback", "Priya Sharma", "+91 98250 11223", "priya.sharma@example.com", "B.Tech", "12th", "88", "Vadodara", "Interested in CSE AI specialization & hostel fees.", "new");
    insertEnq.run("modal", "Rohan Verma", "+91 99130 44556", "rohan.verma@example.com", "MBA", "Bachelor's", "79", "Surat", "Looking for Udaan scholarship eligibility details.", "contacted");
    insertEnq.run("callback", "Aarav Patel", "+91 97270 88990", "aarav.patel@parul.edu", "B.Tech", "12th", "91", "Ahmedabad", "Confirming semester enrollment & lab access.", "enrolled");
  }

  const subCount = db.prepare("SELECT COUNT(*) AS c FROM subscribers").get().c;
  if (subCount === 0) {
    db.prepare("INSERT INTO subscribers (email) VALUES (?)").run("reader@parul.edu");
  }

  return db;
}

module.exports = { initDatabase, hashPassword, verifyPassword };
