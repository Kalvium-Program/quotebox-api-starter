import express from "express";
import type { Quote } from "./types";

const app = express();
app.use(express.json());

const quotes: Quote[] = [];

// GET /health
app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

// GET /quotes
app.get("/quotes", (_req, res) => {
  res.status(200).json(quotes);
});

// POST /quotes
app.post("/quotes", (req, res) => {
  const rawText: unknown = req.body?.text;

  if (typeof rawText !== "string" || !rawText.trim()) {
    return res.status(400).json({
      error: "text must be a non-empty string"
    });
  }

  const quote: Quote = {
    id: quotes.length + 1,
    text: rawText.trim()
  };

  quotes.push(quote);

  return res.status(201).json(quote);
});

// JSON 404 after all routes
app.use((_req, res) => {
  res.status(404).json({ error: "Route not found" });
});

export default app;