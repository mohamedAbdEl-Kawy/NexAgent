import express from "express";
import cors from "cors";

import { supportAgent } from "./agents/SupportAgent.js";
import { reactiveAgent } from "./agents/ReactiveAgent.js";
import { weatherAgent } from "./agents/WeatherAgent.js";
import { planningAgent } from "./agents/PlanningAgent.js";
import { geminiPlanningAgent } from "./agents/GeminiPlanningAgent.js";
import { reminderAgent } from "./agents/ReminderAgent.js";

const app = express();

app.use(cors());
app.use(express.json());

app.post("/reactive", async (req, res) => {
    try {
        res.json({ answer: await reactiveAgent(req.body.message) });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post("/support", async (req, res) => {
    try {
        res.json({ answer: await supportAgent(req.body.message) });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post("/weather", async (req, res) => {
    try {
        res.json(await weatherAgent(req.body.message));
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post("/plan", async (req, res) => {
    try {
        res.json({ result: await planningAgent(req.body.task) });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post("/gemini-plan", async (req, res) => {
    try {
        res.json({ steps: await geminiPlanningAgent(req.body.task) });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post("/reminder", async (req, res) => {
    try {
        res.json(await reminderAgent(req.body.message, req.body.email));
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(5000, () => console.log("Server running on port 5000"));
