import express from "express";
import { Log } from "../middleware/log.js";
     
const app = express();
app.use(express.json());

app.get("/", async (req, res) => {
  try {
    await Log("info", "Root endpoint accessed");
    res.send("Backend is running");
  } catch (error) {
    await Log("error", "Error in root endpoint");
    res.status(500).send("Internal Server Error");
  }
});

app.post("/shorten", async (req, res) => {
  try {
    const { url } = req.body;
    if (!url) {
      await Log("error", "No URL provided");
      return res.status(400).json({ error: "URL is required" });
    }
    const randomId = Math.random().toString(36).substring(2, 8);
    const shortUrl = `http://short.ly/${randomId}`;
    await Log("info", `URL shortened: ${url} -> ${shortUrl}`);
    res.json({ shortUrl });
  } catch (error) {
    await Log("error", "Error in /shorten handler");
    res.status(500).json({ error: "Internal Server Error" });
  }
});

const PORT = 5000;
app.listen(PORT, async () => {
  await Log("info", `Server started on port ${PORT}`);
  console.log(`Server running on port ${PORT}`);
});
