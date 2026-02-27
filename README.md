# Only One Landing Page

Config-driven landing page template. One config file + floating menu to switch theme, accent, layout, and sections. Desktop view only.

**Home** (`/`) — Our product: the landing page theme.  
**Sample** (`/sample`) — ClipBg demo so users can see how the template looks with a real product (background remove).

## Stack

- React 19 + TypeScript
- Vite
- React Router
- SCSS (design tokens, layout presets)
- Lucide React + react-icons

## Commands

```bash
npm install
npm run dev     # http://localhost:5173
npm run build
npm run preview # preview production build
```

## Routes

| Path     | Description                          |
|----------|--------------------------------------|
| `/`      | Home — template product landing      |
| `/sample`| Sample page — ClipBg (reference)     |

Open the **floating menu** (palette button, bottom-right): on home you’ll see **View sample page**; on the sample page you’ll see **Back to home**.

## Usage

1. **Home** content: `src/config/home.ts`. **Sample** content: `src/config/sample.ts`.
2. Use the floating menu to switch Theme, Accent, Layout, and sections. Choices persist in `localStorage`.
3. Share a link with query params: `?theme=light&accent=emerald&layout=saas`.
4. Click **Copy Config** in the menu to copy the current config as JSON.

**Deploy:** For client-side routing, serve `index.html` for all paths (e.g. Vercel/Netlify SPA redirect).
