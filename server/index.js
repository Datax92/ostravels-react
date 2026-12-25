// Local development server for the chat — runs the same handler Vercel uses
// (api/chat.js), so local answers match production. `npm start` in /server,
// with GEMINI_API_KEY in server/.env; Vite proxies /api to this port.
import "dotenv/config";
import express from "express";
import cors from "cors";
import handler from "../api/chat.js";

const app = express();
app.use(cors());
app.use(express.json());

app.all(["/api/chat", "/api/chat/"], handler);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Chat server running on http://localhost:${PORT}`));
