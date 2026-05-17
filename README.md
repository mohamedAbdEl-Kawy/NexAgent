
# 🤖 NexAgent — Multi-AI Agent Dashboard

> A modular, multi-agent AI dashboard powered by OpenAI GPT-4o, Google Gemini, and real-time APIs — all in one sleek interface. This project was required for the Advanced GenAI Course at **Intensive Training Program** at **ITI**.

---

## ✨ Features

| Agent                | Description                                             |
| -------------------- | ------------------------------------------------------- |
| ⚡**Reactive** | General-purpose GPT-4o chat assistant                   |
| 🛟**Support**  | Technical support agent with MongoDB caching & logs     |
| 🌤**Weather**  | Natural language weather queries via WeatherAPI         |
| 🗂**Planner**  | Multi-step task planning and execution with GPT-4o      |
| ✦**Gemini**   | Task planning powered by Google Gemini 2.0 Flash        |
| ⏰**Reminder** | AI-parsed reminders sent to your email via cron + Gmail |

---

## 🛠 Tech Stack

**Frontend**

* React 18 + Vite
* Axios
* CSS-in-JS (inline styles)

**Backend**

* Node.js + Express
* OpenAI SDK (`gpt-4o-mini`)
* Google Generative AI SDK (`gemini-2.0-flash`)
* MongoDB (caching & logs for Support Agent)
* node-cron + Nodemailer (Reminder Agent)
* WeatherAPI (Weather Agent)

---

## 📁 Project Structure

```
nexagent/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ChatBox.jsx       # Main chat UI with per-agent routing
│   │   │   ├── Sidebar.jsx       # Agent switcher
│   │   │   └── Message.jsx       # Message bubble component
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── backend/
    ├── agents/
    │   ├── ReactiveAgent.js
    │   ├── SupportAgent.js
    │   ├── WeatherAgent.js
    │   ├── PlanningAgent.js
    │   ├── GeminiPlanningAgent.js
    │   └── ReminderAgent.js
    ├── server.js
    └── package.json
```

---

## 🚀 Getting Started

### Prerequisites

* Node.js v18+
* MongoDB instance (local or Atlas)
* API keys (see [Environment Variables](https://claude.ai/chat/cd50446a-fcaa-4182-b4f0-88bfa388350c#-environment-variables))

---

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/nexagent.git
cd nexagent
```

---

### 2. Install Dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

---

### 3. Configure Environment Variables

Create a `.env` file inside the `backend/` directory:

```env
openai_api_key=your_openai_api_key
gemini_api_key=your_google_gemini_api_key
weather_api_key=your_weatherapi_key
mongo_uri=your_mongodb_connection_string
gmail_user=your_gmail_address@gmail.com
gmail_pass=your_gmail_app_password
```

> ⚠️ For Gmail, use an [App Password](https://support.google.com/accounts/answer/185833), not your regular password.

---

### 4. Run the App

```bash
# Terminal 1 — Start backend
cd backend
node server.js

# Terminal 2 — Start frontend
cd frontend
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173/) in your browser.

---

## 🔌 API Endpoints

| Method | Endpoint         | Body                   | Description                |
| ------ | ---------------- | ---------------------- | -------------------------- |
| POST   | `/reactive`    | `{ message }`        | General AI chat            |
| POST   | `/support`     | `{ message }`        | Support agent with caching |
| POST   | `/weather`     | `{ message }`        | Weather lookup by city     |
| POST   | `/plan`        | `{ task }`           | GPT-4o multi-step planner  |
| POST   | `/gemini-plan` | `{ task }`           | Gemini multi-step planner  |
| POST   | `/reminder`    | `{ message, email }` | Schedule an email reminder |

---

## 🧠 Agent Details

### ⚡ Reactive Agent

A simple, stateless GPT-4o chat agent. Best for quick questions, summaries, and general tasks.

### 🛟 Support Agent

Answers technical support questions. Before calling the AI, it checks MongoDB for a cached answer to the same question — saving tokens and speeding up repeated queries. All interactions are logged.

### 🌤 Weather Agent

Extracts the city name from your natural language message using GPT-4o, then fetches live weather data from [WeatherAPI](https://www.weatherapi.com/).

**Example:** `"What's the weather like in Tokyo right now?"`

### 🗂 Planner Agent

Breaks a complex task into steps using GPT-4o, executes each step individually, then summarizes the results into a final output.

### ✦ Gemini Planner

Same planning approach as the Planner Agent but powered by Google Gemini 2.0 Flash — useful for comparing outputs between models.

### ⏰ Reminder Agent

Parses a natural language reminder using GPT-4o (extracting task, date, and time), schedules a cron job, and sends an email at the specified time via Gmail.

**Example:** `"Remind me to submit the report on 2025-09-01 at 08:30"`

---

## 🔒 Security Notes

* Never commit your `.env` file. Add it to `.gitignore`.
* Use environment variables for all secrets.
* For production, replace `node server.js` with a process manager like [PM2](https://pm2.keymetrics.io/).

---

## 📄 License

ITI © 2026 NexAgent
