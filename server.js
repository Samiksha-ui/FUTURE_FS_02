const express = require("express");
const fs = require("fs");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const FILE = path.join(__dirname, "leads.json");

/* Create file if not exists */
if (!fs.existsSync(FILE)) {
  fs.writeFileSync(FILE, "[]");
}

/* ---------------- LOGIN ---------------- */
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;

  if (username === "admin" && password === "admin123") {
    return res.json({ success: true });
  }

  res.json({ success: false });
});

/* ---------------- LEADS ---------------- */

// Get leads
app.get("/api/leads", (req, res) => {
  const leads = JSON.parse(fs.readFileSync(FILE));
  res.json(leads);
});

// Add lead
app.post("/api/leads", (req, res) => {
  const leads = JSON.parse(fs.readFileSync(FILE));

  const newLead = {
    id: Date.now(),
    name: req.body.name,
    email: req.body.email,
    status: "new",
    notes: ""
  };

  leads.push(newLead);
  fs.writeFileSync(FILE, JSON.stringify(leads, null, 2));

  res.json(newLead);
});

// Update status
app.put("/api/leads/:id", (req, res) => {
  let leads = JSON.parse(fs.readFileSync(FILE));

  leads = leads.map(l =>
    l.id == req.params.id ? { ...l, status: req.body.status } : l
  );

  fs.writeFileSync(FILE, JSON.stringify(leads, null, 2));

  res.json({ success: true });
});

// Update notes
app.put("/api/leads/:id/notes", (req, res) => {
  let leads = JSON.parse(fs.readFileSync(FILE));

  leads = leads.map(l =>
    l.id == req.params.id ? { ...l, notes: req.body.notes } : l
  );

  fs.writeFileSync(FILE, JSON.stringify(leads, null, 2));

  res.json({ success: true });
});

/* ---------------- START ---------------- */
app.listen(3000, () => {
  console.log("CRM running at http://localhost:3000");
});