import express from "express";
import cors from "cors";
import { v4 as uuidv4 } from "uuid";

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;
const urls = {};

app.post("/shorturls", (req, res) => {
  const { url, validity = 30, shortcode } = req.body;

  if (!url || !/^https?:\/\/.+/.test(url)) {
    return res.status(400).json({ message: "Invalid URL format" });
  }

  const code = shortcode || uuidv4().slice(0, 6);
  const expiry = new Date(Date.now() + validity * 60 * 1000);

  urls[code] = {
    originalUrl: url,
    createdAt: new Date(),
    expiry,
    clicks: [],
  };

  res.status(201).json({
    shortLink: `http://localhost:${PORT}/${code}`,
    expiry: expiry.toISOString(),
  });
});

app.get("/:code", (req, res) => {
  const entry = urls[req.params.code];
  if (!entry) return res.status(404).send("Short URL not found");
  if (new Date() > entry.expiry) return res.status(410).send("Link expired");

  entry.clicks.push({
    timestamp: new Date(),
    referrer: req.get("referer") || "direct",
  });

  res.redirect(entry.originalUrl);
});

app.get("/shorturls/:code", (req, res) => {
  const entry = urls[req.params.code];
  if (!entry) return res.status(404).json({ message: "Not found" });

  res.json({
    originalUrl: entry.originalUrl,
    createdAt: entry.createdAt,
    expiry: entry.expiry,
    totalClicks: entry.clicks.length,
    clicks: entry.clicks,
  });
});

app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
