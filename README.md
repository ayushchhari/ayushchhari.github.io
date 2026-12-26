# Ayush Chhari: website in React

Research-paper design (newspaper grid, YA Hand (Ayush's handwriting; Roboto Mono for missing symbols), white, soft black, emerald `#047857`, royal blue `#2447C6`).
**Private draft: `noindex` is on. Do not publish without Ayush's explicit approval.**

    npm install
    npm run dev       # http://localhost:5173
    npm run build     # output in dist/
    npm run preview   # serve dist/

No Node? `start-site.bat` serves the built `dist/` with Python.

## Where things are
- `src/data.jsx`: the main content lists (timeline, instruments, poster figures, talks, gallery, rules)
- `src/components/`: `Home`, `Methods`, `Results`, `FieldNotes` are the four pages of the paper; `Layout` has the grid, boxes and captions
- `src/components/Explainer.jsx`: plays the 11 animations; `Canvas3D.jsx`: globe and collaborator network
- `src/canvas/`: the drawing code, with no page lookups. `mountGlobe` and `mountNetwork` return `{ zoom, destroy }`
- `src/figures.jsx`: line diagrams (SVG); `src/styles.css`: all styles, including phone and print
- `public/assets/`: photos, poster figures, logos, CV, high-detail country borders

`design/` holds the UI frames of the earlier design, not this one.
