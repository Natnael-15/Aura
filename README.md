# AURA | Haute Parfumerie & Olfactory Atelier

AURA is an immersive cinematic storefront for high-end bespoke fragrances. It features modular multi-layered parallax scrolling, elegant typography, fluid micro-interactions, and a personalized sensory profiling engine.

<p align="left">
  <a href="https://aura-olfactory.vercel.app" target="_blank">
    <img src="https://img.shields.io/badge/Live_Demo-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Storefront Demo" />
  </a>
</p>

> [!NOTE]
> This project is a demonstration of modern creative frontend engineering, responsive design, and dynamic client-server interactions.

---

## Design Highlights

- **Cinematic Parallax Visuals:** Smooth, overlapping imagery presenting premium fragrance bottles.
- **Olfactory Atelier:** An interactive profiling quiz that maps answers to custom scent formulations.
- **Sophisticated Typography:** Tailored pairings of editorial serif and monospace typography.
- **Subtle Micro-Animations:** Clean, motion-designed drawers, hover states, and transitions.

---

## Local Development

### Prerequisites

Ensure you have **Node.js** (v18 or higher) installed.

### Setup and Running

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure Environment Variables (Optional):**
   Copy `.env.example` to `.env.local` or create a `.env` file at the root:
   ```env
   GEMINI_API_KEY=your_api_key_here
   ```
   *Note: If no API key is specified, the Bespoke Scent Atelier will run in Demo Mode and serve a beautifully crafted, pre-configured luxury formula.*

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   The application will start at `http://localhost:3000`.

---

## Tech Stack

- **Client:** React (v19), Tailwind CSS, Motion (Framer Motion), Lucide React
- **Server:** Node.js, Express, TSX, API Integration (Optional, for custom profiling generation)
- **Bundler:** Vite
