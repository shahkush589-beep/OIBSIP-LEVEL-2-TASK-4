# God of War Ragnarok Authentication System ⚡

A visually spectacular, Norse-themed Login & Register authentication system based on the Level 2 Task 4 specification. It features interactive screen-shakes, ambient canvas-based lightning & embers, and an intro splash screen card styled directly from the task specifications.

## Features
- **Spec-Accurate Splash Card**: The application opens with a layout mirroring the exact Level 2 Task 4 card specification.
- **Dynamic Zoom Transition**: Clicking "Click Here" triggers page-shaking thunder, a flash of lightning, and zooms/fades the intro card to reveal the login screen.
- **Web Audio Sound Effects**: The browser synthesizes high-quality deep-bass rumbling thunder crackles on demand.
- **Real-time FX Canvas**: Interactive background rendering Thor's crackling blue lightning bolts clashing from the right, and Kratos' fiery orange sparks rising from the left.
- **Valhalla Gate Aesthetics**: Metallic Norse borders, runic text styling, glowing Spartan Rage error outlines, and Bifrost portal symbols on the dashboard.
- **Pro Terminal CLI**: Serves files with a Python or Express server loaded via `.env` files that displays a massive custom ASCII art dashboard in your console window.

---

## Running the Project

Since Python is installed on your system, you can run the server directly without installing any packages!

### Option A: Python Runner (Recommended)

Run the Python dev server in your terminal:
```bash
python server.py
```

Your console will clear and show a beautiful styled CLI welcome banner with environment details and a random Kratos quote!

### Option B: Node.js Runner

If Node.js and NPM are available:
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the server:
   ```bash
   npm run dev
   ```

---

## Configuration (`.env`)

You can edit `.env` in the root directory to customize the server's realm profile:
```env
PORT=3000
REALM=Midgard
DEVELOPER=Kratos
THEME=Ragnarok
```
