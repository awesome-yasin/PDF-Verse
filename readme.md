# PDF Forge

A self-hosted PDF toolkit. Merge, split, rotate, watermark, edit and convert PDFs from your browser, running on your own machine or server. Your files are processed in memory and never stored.

## Tools

| Tool | Path | What it does |
|---|---|---|
| Merge PDF | `/` | Combine several PDFs into one. Drag files to set the order. |
| Split PDF | `/splitpdf` | Split a PDF into separate files |
| Edit PDF | `/pdfeditor` | Add text, images, shapes and annotations |
| Watermark PDF | `/watermark-pdf` | Stamp text or an image on every page |
| Delete pages | `/delete` | Remove selected pages |
| Rotate PDF | `/rotate-pdf` | Rotate pages |
| Add page numbers | `/add-page-number` | Number every page |
| PDF to Word | `/pdf-to-word` | Extract text into a `.docx` |
| PDF to Excel | `/pdf-to-excel` | Extract tables into a `.xlsx` |
| PDF to PowerPoint | `/pdf-to-ppt` | Extract text into a `.pptx` |
| PDF to JPG / PNG / TIFF | `/pdf-to-jpg`, `/pdf-to-png`, `/pdf-to-tiff` | Render pages as images (in the browser) |
| PDF to JSON | `/pdf-to-json` | Extract text and metadata as JSON |
| PDF to TXT | `/pdf-to-txt` | Extract plain text |
| Word to PDF | `/word-to-pdf` | Convert a `.docx` to PDF (uses headless Chromium) |

## Built with

Node.js, Express, EJS, [pdf-lib](https://pdf-lib.js.org/), Multer, Bootstrap, jQuery, SortableJS, Puppeteer.

## Run with Docker (recommended)

Works on amd64 and arm64, including most home NAS devices.

```sh
git clone https://github.com/sjshas2255/PDF-Forge.git
cd PDF-Forge
docker compose up -d --build
```

Then open `http://<your-host>:3000`.

### Private access with Tailscale

If the host is on your Tailscale network, open `http://<host-tailscale-name>:3000` from any of your Tailscale devices. Nothing is exposed to the internet unless you turn on Tailscale Funnel or forward the port on your router.

PDF Forge has **no login**, so anyone who can reach the port can use it. Keep it on a private network. To make it reachable over Tailscale only (not your LAN), bind the port to the host's Tailscale IP in `docker-compose.yml`:

```yaml
ports:
  - "<tailscale-ip>:3000:3000"
```

## Run locally with Node

Requires Node.js 18 or newer.

```sh
npm install
npm start
```

Open http://localhost:3000. Set `PORT` to use a different port (see `.env.example`).

## Project layout

```
index.js            Express app: registers every router, serves /public
routes/             One router per tool (GET renders the page, POST processes the file)
views/              EJS page per tool; views/includes/ holds the nav, footer and shared sections
public/css, js      Client-side styles and scripts (public/js/vendor holds third-party files)
public/images       Icons and illustrations
Dockerfile          Production image with system Chromium
docker-compose.yml  One-command self-hosting
```

## Contributing

1. Fork the repo and create a branch (`git checkout -b feature/my-change`)
2. Commit your changes
3. Push the branch and open a pull request

## License

MIT. See [LICENSE](LICENSE). PDF Forge is a fork of an earlier open-source project; the original copyright notice is kept in the LICENSE file as the MIT License requires.
