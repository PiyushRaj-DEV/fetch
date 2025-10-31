// backend/index.js
import express from "express";
const app = express();

app.get("/api/message", (req, res) => {
  res.json({ text: "Hello from Express API 👋" });
});

app.listen(5000, () => console.log("✅ Server running on http://localhost:5000"));

