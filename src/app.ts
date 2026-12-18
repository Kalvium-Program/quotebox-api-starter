import express from "express";
import type { Quote } from "./types";

const app = express();
app.use(express.json());

const quotes: Quote[] = [];

// TODO: GET /health
// TODO: GET /quotes
// TODO: POST /quotes
// TODO: JSON 404 after all routes

export default app;
