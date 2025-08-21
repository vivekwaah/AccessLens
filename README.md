# 🕵️‍♂️ AccessLens

**AccessLens** is a highly configurable, developer-friendly accessibility auditing tool inspired by Chrome Lighthouse. It scans web pages for accessibility issues using customizable rules and provides detailed reports.

---

## 📦 Monorepo Structure

This project uses Turborepo for managing multiple apps and packages:

```
access-lens/
├── apps/
│   ├── api/      # Express backend with Puppeteer
│   └── web/      # React frontend
├── packages/     # Shared utilities (optional)
├── turbo.json    # Turborepo config
├── package.json  # Root config
```

---

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Development

This will run both the frontend and backend in parallel using Turborepo:

```bash
npm run dev
```

---

## 🧠 Features

- 🔍 Accessibility Scanning using Puppeteer
- 🧾 Custom Rule Engine (JSON or MongoDB)
- 🖼️ Live Preview of scanned page (via iframe)
- 📊 Grouped Issue Reports by rule type
- 📤 PDF Export (planned)
- 🛠️ Admin Portal for rule management (planned)
- 🔗 Sharable Report URLs (planned)
- 🕸️ Sitemap & Multi-page Scanning (planned)
- 🤖 GenAI Integration for smart suggestions (planned)

---

## 🧪 Rule Format

Rules are defined in `assets/rules.json`.

---

## 🧰 Tech Stack

- **Frontend:** React + Tailwind CSS + React Router
- **Backend:** Express + Puppeteer
- **Database:** MongoDB (planned)
- **Monorepo:** Turborepo
- **Queue System:** BullMQ / Redis (planned)
- **PDF Export:** Puppeteer / jsPDF (planned)
- **GenAI:** OpenAI / Azure OpenAI (planned)
