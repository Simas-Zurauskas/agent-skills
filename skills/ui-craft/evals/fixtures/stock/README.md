# Greenacre Lane Allotments: plots admin

Committee admin for an allotment society. Vite, React, Tailwind CSS v4 and shadcn/ui components.

```bash
npm install
npm run dev      # local server
npm run build    # writes dist/; open dist/index.html?screen=<id> through any static server
```

- Screens live in `src/screens/` and are listed in `src/App.tsx`; `?screen=<id>` picks one.
- UI components are in `src/components/ui/` (shadcn, `components.json`); the theme is `src/index.css`.
- Data is in `src/data.ts`. All names, addresses and figures are invented.
