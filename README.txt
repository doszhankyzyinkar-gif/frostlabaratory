FROSTLAB (1-кезең / stage 1)
Run: open index.html in a browser (internet needed: Chart.js is loaded from jsDelivr CDN).
Implemented: design system, nav, index, simulator, dashboard, 3D lab (Three.js, CDN). 3D component text is generic textbook-level; to be replaced with content from the two source files (const COMP in js/3d-lab.js).
All 11 nav sections are built. 3D құрылғы (3d-lab.html, js/3d-lab.js) = open-world 3D game: third-person character, collectable parts, cart, 7 fridge/freezer models built from scratch (v2, rewritten); progress saved in localStorage key frostlab_v1 -> game. AI assistant is a local keyword helper. PDF report uses the browser print dialog.
AI assistant will need a backend proxy holding the API key; none exists yet.
