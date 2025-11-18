Project quick orientation for AI coding assistants

Purpose
- Short, actionable instructions to help an AI agent make correct, low-risk edits in this small static web project.

Key files
- `index.html` — main UI (forms, table, filters). Uses plain DOM elements and IDs.
- `script/dataBahanAjar.js` — Vue data model (global `app` Vue instance) containing lists: `upbjjList`, `kategoriList`, `stok`, `paket`, and `tracking`.
- `style/style.css` — global styles.
- `stok.html`, `tracking.html` — placeholder pages (mostly empty).

Important high-level notes
- This is a static, single-folder web project (no build system). Changes are applied directly to HTML/JS/CSS files and tested by opening pages in a browser or using a simple static server.
- Two different UI patterns appear to coexist and are not fully wired together: `index.html` references `StokBahanAjar.js` and manipulates DOM elements directly (IDs like `stokTableBody`, `selectedUpbjj`), while `script/dataBahanAjar.js` defines a Vue instance bound to `#app`. Before changing behavior, verify which approach is intended and keep filenames/IDs consistent.

Editing conventions and safety
- Preserve global variable names used by the UI: e.g., `app` (Vue instance) and arrays named `stok`, `upbjjList`, `kategoriList` in `script/dataBahanAjar.js` — other files may reference them directly.
- When adding fields to `stok` objects, update both the sample data in `script/dataBahanAjar.js` and any code that renders table columns in `index.html` (IDs and column ordering matter).
- Do not rename files without updating the HTML that loads them. Example: `index.html` currently loads `StokBahanAjar.js` but the repository contains `script/dataBahanAjar.js` — agents should either (a) update `index.html` to load the correct path `script/dataBahanAjar.js`, or (b) add/rename a file to match `StokBahanAjar.js`. Prefer editing `index.html` to use the existing `script/` path unless the user asks otherwise.

Patterns to follow when coding
- DOM-driven page (index.html): UI elements are selected by ID and updated imperatively. Keep changes minimal and explicit (e.g., update `stokTableBody` HTML rather than introducing a new rendering system without a migration plan).
- Vue data model (script/dataBahanAjar.js): the file contains static example data (arrays/objects). If converting index.html to use Vue bindings, keep the same data shape so `stok` items still have keys: `kode, judul, kategori, upbjj, lokasiRak, harga, qty, safety, catatanHTML`.

Dev/run/debug tips
- No build step. Test locally by opening `index.html` in a browser or running a simple static server (e.g., `python -m http.server` or `npx serve`) and navigating to the page.
- Inspect console for errors about missing files (404s) or undefined variables — common symptom of the index/script mismatch mentioned above.
- When changing JS filenames/paths, update the script tag in `index.html` (currently `<script src="StokBahanAjar.js"></script>`).

When you make edits
- Start with a small change and reload the page to confirm no console errors (missing script, undefined `app`, or missing DOM IDs). Example safe edits: add a new `stok` item to `script/dataBahanAjar.js` and verify a rendering change, or fix the script src path in `index.html` to `script/dataBahanAjar.js`.
- If you replace the DOM-based rendering with Vue, update `index.html` to include an element with `id="app"` (the Vue instance mounts to `#app`) and migrate one UI area at a time.

Examples from this repo
- Missing/mismatched script: `index.html` includes `<script src="StokBahanAjar.js"></script>` but the repo has `script/dataBahanAjar.js` (see `script/dataBahanAjar.js`).
- Data shape example (in `script/dataBahanAjar.js`):
  - stok[0]: { kode: "EKMA4116", judul: "Pengantar Manajemen", kategori: "MK Wajib", upbjj: "Jakarta", lokasiRak: "R1-A3", harga: 65000, qty: 28, safety: 20, catatanHTML: "..." }

If uncertain, ask the user
- Which UI approach should be canonical: DOM-manipulation in `index.html` or Vue in `script/dataBahanAjar.js`? Don't migrate all at once without confirmation.
- Should I rename files or update `index.html` script tags when fixing missing scripts?

Files to inspect when implementing features
- `index.html` — templates and element IDs used by scripts.
- `script/dataBahanAjar.js` — canonical sample data and (optionally) Vue usage.
- `style/style.css` — update styles here (avoid inlining unless needed).

End of file
