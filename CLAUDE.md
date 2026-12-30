# CLAUDE.md

Guidance for Claude Code when working in this repository.

## Project

PDF Forge: a self-hosted PDF toolkit. Node.js + Express server rendering EJS pages, one page per tool. No database, no auth, no persistent storage: uploads are held in memory (Multer `memoryStorage`) and the result is streamed back.

## Commands

```sh
npm install           # install dependencies
npm start             # run on PORT (default 3000)
docker compose up -d --build   # build and run the container
```

There is no test suite or linter. Verify changes by running the app and loading the affected page(s); for server-side tools, POST a real file to the route.

## Architecture

- `index.js` creates the Express app, registers every router from `routes/`, and serves `public/` as static files.
- Each file in `routes/` is an Express router for one tool:
  - `GET /<tool-path>` renders `views/<view>.ejs`
  - `POST /<action>` takes the upload via Multer, processes it (mostly with `pdf-lib`), and sends the file back as a download.
- Route paths and view names do not always match the file name; check the router (e.g. `routes/split.js` serves `/splitpdf`, `routes/rotate.js` serves `/rotate-pdf`).
- `views/includes/` holds shared partials: `nav.ejs`, `footer.ejs`, `alltools.ejs`, `services.ejs`, `howto.ejs`.
- `public/js/<tool>.js` holds client-side code for a page. PDF to JPG/PNG/TIFF render pages in the browser (pdf.js from a CDN); there is no server route for them.
- `public/js/vendor/` holds vendored third-party files (SortableJS). Do not edit them; replace them with a newer upstream copy.
- Word to PDF (`routes/word-to-pdf.js`) uses `mammoth` (docx to HTML) and `puppeteer` (HTML to PDF). In Docker it uses the system Chromium via `PUPPETEER_EXECUTABLE_PATH`, with the sandbox disabled through `PUPPETEER_NO_SANDBOX`.

## Conventions

- New tool: add `routes/<tool>.js` (export a router), register it in `index.js`, add `views/<tool>.ejs` using the shared includes, and link it in `nav.ejs` and `alltools.ejs`.
- Use `multer.memoryStorage()`; never write uploads to disk.
- Page titles follow `PDF Forge - <Action> online`.
- Client scripts are plain JS or jQuery loaded with `<script>` tags; there is no bundler.

## Repo rules

- This is a public repo. Never commit personal or infrastructure details: hostnames, IPs, Tailscale names, NAS models, local paths, emails, or `.env` values. Use placeholders like `<your-host>`.
- Keep the original copyright line in `LICENSE` (MIT requires it).
- `origin` is this fork; `upstream` is the original project.

## Known issues

- Several single-file tools (split, rotate, delete, watermark, PDF to JSON/Excel/PPT) have `multiple` on their file input, but the server only accepts one file (`upload.single`). Selecting more than one fails.
- jQuery 3.2.1 and other front-end libraries are loaded from CDNs without SRI hashes; jQuery 3.2.1 has known XSS CVEs.
- `cors()` is enabled for all origins.
- `PDFDocument.load(..., { ignoreEncryption: true })` in merge lets encrypted PDFs load, but their pages may come out blank because they are not decrypted.
- The "Why choose" section in `views/includes/services.ejs` mentions a Compress tool that does not exist.
