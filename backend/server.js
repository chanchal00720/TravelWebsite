import express from "express";
import cors from "cors";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { destinations as seedDestinations } from "../frontend/src/data/destinations.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, "data");
const DESTINATIONS_FILE = path.join(DATA_DIR, "destinations.json");
const BOOKINGS_FILE = path.join(DATA_DIR, "bookings.json");
const MESSAGES_FILE = path.join(DATA_DIR, "messages.json");

function readJson(filePath, fallback = []) {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    return JSON.parse(fs.readFileSync(filePath, "utf-8"));
  } catch {
    return fallback;
  }
}

function writeJson(filePath, data) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
}

function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// Seed destinations.json once if it doesn't exist yet
if (!fs.existsSync(DESTINATIONS_FILE)) {
  writeJson(DESTINATIONS_FILE, seedDestinations);
}

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/admin", (_req, res) => {
  res.sendFile(path.join(__dirname, "admin", "index.html"));
});

app.get("/", (_req, res) => {
  res.json({
    name: "WanderLust API",
    status: "running",
    adminPanel: "http://localhost:5000/admin",
    endpoints: [
      "GET /api/health",
      "GET /api/destinations",
      "GET /api/destinations/:id",
      "POST /api/destinations",
      "PUT /api/destinations/:id",
      "DELETE /api/destinations/:id",
      "GET /api/bookings",
      "POST /api/bookings",
      "GET /api/contact",
      "POST /api/contact"
    ]
  });
});

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Destinations CRUD
app.get("/api/destinations", (req, res) => {
  const { category, search } = req.query;
  let results = readJson(DESTINATIONS_FILE, seedDestinations);

  if (category && category !== "All") {
    results = results.filter(
      (d) => d.category.toLowerCase() === String(category).toLowerCase()
    );
  }

  if (search) {
    const q = String(search).toLowerCase();
    results = results.filter((d) =>
      `${d.name} ${d.country} ${d.category}`.toLowerCase().includes(q)
    );
  }

  res.json(results);
});

app.get("/api/destinations/:id", (req, res) => {
  const all = readJson(DESTINATIONS_FILE, seedDestinations);
  const found = all.find((d) => d.id === req.params.id);
  if (!found) {
    return res.status(404).json({ error: "Destination not found" });
  }
  res.json(found);
});

app.post("/api/destinations", (req, res) => {
  const {
    name,
    country,
    category = "Islands",
    price,
    duration = "5 Days / 4 Nights",
    rating = "4.8",
    image,
    tagline = "",
    description = "",
    highlights = [],
    itinerary = []
  } = req.body || {};

  if (!name || !country || !price) {
    return res
      .status(400)
      .json({ error: "name, country, and price are required." });
  }

  const all = readJson(DESTINATIONS_FILE, seedDestinations);
  const baseId = slugify(name) || `dest-${Date.now()}`;
  const id = all.some((d) => d.id === baseId) ? `${baseId}-${Date.now()}` : baseId;

  const newDestination = {
    id,
    name: String(name).trim(),
    country: String(country).trim(),
    category: String(category).trim(),
    price: String(price).trim(),
    duration: String(duration).trim(),
    rating: String(rating).trim(),
    image:
      String(image || "").trim() ||
      "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=1200",
    tagline: String(tagline).trim(),
    description: String(description).trim(),
    highlights: Array.isArray(highlights) ? highlights : [],
    itinerary: Array.isArray(itinerary) ? itinerary : []
  };

  all.unshift(newDestination);
  writeJson(DESTINATIONS_FILE, all);
  res.status(201).json(newDestination);
});

app.put("/api/destinations/:id", (req, res) => {
  const all = readJson(DESTINATIONS_FILE, seedDestinations);
  const idx = all.findIndex((d) => d.id === req.params.id);
  if (idx === -1) {
    return res.status(404).json({ error: "Destination not found" });
  }

  const current = all[idx];
  const body = req.body || {};
  const updated = {
    ...current,
    name: body.name !== undefined ? String(body.name).trim() : current.name,
    country:
      body.country !== undefined ? String(body.country).trim() : current.country,
    category:
      body.category !== undefined
        ? String(body.category).trim()
        : current.category,
    price: body.price !== undefined ? String(body.price).trim() : current.price,
    duration:
      body.duration !== undefined
        ? String(body.duration).trim()
        : current.duration,
    rating:
      body.rating !== undefined ? String(body.rating).trim() : current.rating,
    image: body.image !== undefined ? String(body.image).trim() : current.image,
    tagline:
      body.tagline !== undefined ? String(body.tagline).trim() : current.tagline,
    description:
      body.description !== undefined
        ? String(body.description).trim()
        : current.description
  };

  all[idx] = updated;
  writeJson(DESTINATIONS_FILE, all);
  res.json(updated);
});

app.delete("/api/destinations/:id", (req, res) => {
  const all = readJson(DESTINATIONS_FILE, seedDestinations);
  const next = all.filter((d) => d.id !== req.params.id);
  if (next.length === all.length) {
    return res.status(404).json({ error: "Destination not found" });
  }
  writeJson(DESTINATIONS_FILE, next);
  res.json({ deleted: req.params.id });
});

// Bookings
app.get("/api/bookings", (_req, res) => {
  res.json(readJson(BOOKINGS_FILE));
});

app.post("/api/bookings", (req, res) => {
  const { destinationId, destinationName, fullName, email, month, travelers } =
    req.body || {};

  if (!fullName || !email || !month) {
    return res
      .status(400)
      .json({ error: "fullName, email, and month are required." });
  }

  const booking = {
    id: `bk_${Date.now()}`,
    destinationId: destinationId || "",
    destinationName: destinationName || "",
    fullName,
    email,
    month,
    travelers: travelers || "2",
    createdAt: new Date().toISOString()
  };

  const bookings = readJson(BOOKINGS_FILE);
  bookings.unshift(booking);
  writeJson(BOOKINGS_FILE, bookings);

  res.status(201).json({ message: "Booking inquiry saved.", booking });
});

// Contact Messages
app.get("/api/contact", (_req, res) => {
  res.json(readJson(MESSAGES_FILE));
});

app.post("/api/contact", (req, res) => {
  const { firstName, lastName, email, destination, message } = req.body || {};

  if (!firstName || !email || !message) {
    return res
      .status(400)
      .json({ error: "firstName, email, and message are required." });
  }

  const entry = {
    id: `msg_${Date.now()}`,
    firstName,
    lastName: lastName || "",
    email,
    destination: destination || "",
    message,
    createdAt: new Date().toISOString()
  };

  const messages = readJson(MESSAGES_FILE);
  messages.unshift(entry);
  writeJson(MESSAGES_FILE, messages);

  res.status(201).json({ message: "Contact message saved.", entry });
});

export default app;

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`WanderLust API running at http://localhost:${PORT}`);
  });
}
