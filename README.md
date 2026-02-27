# Only One Landing Page

Config-driven landing page template. One config file + floating menu to switch theme, accent, layout, and sections. Desktop view only.

## Stack

- React 19 + TypeScript
- Vite
- SCSS (design tokens, layout presets)
- Lucide React (icons)

## Commands

```bash
npm install
npm run dev     # http://localhost:5173
npm run build
npm run preview # preview production build
```

## Usage

1. Edit `src/config/default.ts` to change content (nav, hero, features, pricing, FAQ, etc.).
2. Use the **floating palette button** (bottom-right) to switch Theme (Dark/Light/System), Accent color, Layout preset (Developer/SaaS/Minimal), and toggle sections. Choices persist in `localStorage`.
3. Share a link with query params: `?theme=light&accent=emerald&layout=saas`.
4. Click **Copy Config** in the menu to copy the current config as JSON.
