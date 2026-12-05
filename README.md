# ThreadLoop

**Waste intelligence for small garment factories.** Catch fabric defects early, find the line or shift that causes them, put a taka figure on the loss, and grade leftover *jhut* (fabric waste) so it sells for more.

**Aethermind 2026** · National Innovation Challenge by BRAC University Computer Club (BUCC)
**Track:** Industry and Enterprise Automation · **Main UN SDG target:** 12.5 (secondary: 9.4)
**Team JU_Segfault** · Team ID AM26-0571

| Round 1 deliverable | Link |
|---|---|
| Live frontend prototype | https://threadloop-ten.vercel.app |
| Pitch deck (PDF, 7 slides) | https://drive.google.com/file/d/14keczY82pine4ybDXY4PWCwBs1GCyIa2/view?usp=sharing · copy in [`docs/ThreadLoop_Pitch_Deck.pdf`](docs/ThreadLoop_Pitch_Deck.pdf) |
| 3-minute video pitch | https://youtu.be/FEb4JgOZjMM |
| Source code (this repo, MIT) | https://github.com/mijan-x/threadloop |

> **Round 1 status:** this repository holds only a **static frontend mockup and documentation**, as the rulebook requires until 11 Dec 2026, 12:00 PM. No backend, database or AI code is included yet. **All numbers in the prototype are simulated demo data** and are labelled as such on every screen.

---

## The problem

Meet Rina, a line operator at a small garment subcontractor (an example persona). A faint flaw in her fabric is caught only at end-of-line inspection, after cutting, sewing and labour are already spent. The piece is rejected and thrown on a pile. Nobody records which line, machine, shift or fabric lot caused it, what it cost, or where the scrap went.

Three failures feed each other in small and mid-sized factories:

1. **Late and inconsistent detection:** manual checking depends on tired eyes over long shifts.
2. **No data trail:** defects are written on paper or not at all, so the same mistake repeats and nobody can cost it.
3. **Untracked waste:** rejects and offcuts leave the factory unmeasured and are sold unsorted as low-value scrap.

**Why it matters (public sources):**

- Bangladesh's garment factories produce an estimated **0.4–0.5 million tonnes of jhut a year** (The Financial Express, citing industry insiders).
- **Under 5%** is upcycled locally; over 55% is exported to recyclers abroad (GIZ & H&M study, reported by Dhaka Tribune, Aug 2024).
- The government-set value of **sorted white jhut is $600/tonne vs $235/tonne for unsorted colour jhut** (The Financial Express, BTGWPEA). Sorting is where the money is.

## The solution: one loop

**Detect → Log → Find the cause → Cost → Recover**

1. **Detect:** a worker photographs fabric with a phone. The model returns the defect type, a confidence score and a box showing where the defect is. Below the confidence threshold the result is marked **"Review required"** for a human, and is never passed silently as "no defect".
2. **Log:** every result is saved with line, machine, shift, fabric lot and time (results only, no customer images).
3. **Find the cause:** hotspot rules find clusters, e.g. "Line 3, shift B: broken yarn".
4. **Cost:** a cost model converts defects into fabric loss and rework cost in taka.
5. **Recover:** waste lots are graded (A–D) and marked reuse / resell / recycle / discard. The share kept out of the dump is the **"waste recovered"** figure, our SDG 12.5 metric.

ThreadLoop **assists** inspectors; it does not replace them.

## Prototype

The site has a **landing page** (`index.html`) and the **app** (`app.html`), which works on desktop and phone (sidebar on desktop, bottom tab bar on phone) and switches fully between **English and Bangla**.

| Screen | User | What it shows |
|---|---|---|
| Scan | Operator / QC | Sample swatches or **your own uploaded photo**; defect class, confidence and location box; the result as a QC inspection tag with a **"Review required"** state below 70% confidence; line / machine / shift / lot |
| Defect log | Supervisor | Weekly KPIs, line × shift heatmap, hotspot insight, recent defects |
| Waste & cost | Owner | Monthly loss in ৳, loss by line, the cost rules |
| Jhut grading | Waste manager | Grade and route each lot, live "waste recovered" %, graded vs unsorted value |
| Report | Owner / buyer | Monthly quality and waste summary, **Save as PDF** (print-ready layout) |

**About photo upload:** in Round 1 there is no trained model. An uploaded photo is checked **in the browser only** by a simple brightness-anomaly test that marks the most unusual patch; the photo never leaves the device. The screen says this. The trained detector arrives in the build phase.

| | |
|---|---|
| ![Landing page](docs/screenshots/0-landing.jpg) | ![Scan](docs/screenshots/1-scan.jpg) |
| ![Defect log](docs/screenshots/2-defect-log.jpg) | ![Waste and cost](docs/screenshots/3-waste-cost.jpg) |
| ![Jhut grading](docs/screenshots/4-jhut-grading.jpg) | ![Report](docs/screenshots/5-report.jpg) |

### Run locally

Plain HTML, CSS and JavaScript with no build step.

```bash
git clone https://github.com/mijan-x/threadloop.git
cd threadloop
npx serve .        # or open index.html in a browser
```

**Deploy:** import the repo in Vercel (framework preset **Other**, no build command, output directory `.`). The live site redeploys on every push to `main`.

## Planned architecture (build phase, from 11 Dec)

```
Phone / tablet web app
   → Detection service (our trained model: class, confidence, box)
   → Defect log (PostgreSQL: results only, no customer images)
   → Analytics & cost engine (hotspot rules, defect-to-taka model)
   → Waste & reuse tracker (jhut grading rules, "waste recovered")
   → Dashboard, PDF reports, threshold alerts
```

**Planned stack:** React + Tailwind (frontend), FastAPI (backend), PyTorch with a YOLO-family detector, PostgreSQL. We will check every model library's licence for compatibility with this repo's licence before adding it.

### What is our own logic (not an API wrapper)

- A defect detector **we train and evaluate ourselves**, with a confidence threshold chosen on validation data and a locked test set used once. We will report precision, recall and false alarms openly.
- Hotspot and cause rules over the defect log.
- The defect-to-taka cost model.
- Jhut grading and reuse rules.

### Known limits we design around

Small defects and hard cases (e.g. broken yarn), lighting and colour changes, one fabric type not representing another, and the gap between public datasets and a real production line.

## UN SDG alignment

- **Target 12.5** (main): substantially reduce waste generation through prevention, reduction, recycling and reuse. ThreadLoop prevents waste (catching defects at the line), reduces it (finding root causes) and recovers it (grading jhut for reuse and resale).
- **Target 9.4** (secondary): resource-efficient industry, with phone-based inspection for small factories.

**Measurable indicators:** % of fabric waste recovered (main), defects caught at the line vs at final inspection, ৳ saved per line per month, kg of jhut sold at graded prices.

## Business model

- **Subscription:** monthly fee per production line (pilot price ৳1,500 / line / month, to be validated in interviews).
- **Waste commission:** 5% of jhut sold through ThreadLoop at graded prices.
- **Free pilot:** one line free for the first month.
- **Channels:** direct visits to subcontract clusters (Gazipur, Narayanganj), industry associations, buyer-compliance programmes.

Prices and commission are hypotheses that we will test with 3–5 factory interviews during the build phase.

## Roadmap

| When | What |
|---|---|
| Dec 11–12 | Interview 3–5 factories; collect and label fabric photos lawfully |
| Dec 13–16 | Train and evaluate the detector; defect log and API |
| Dec 17–19 | Cost engine, jhut grading, dashboards, PDF report |
| Dec 20 | End-to-end demo and polish |
| After | Free pilots → paid per-line plans → offline capture, full Bangla UI, offcut marketplace |

## Repository structure

```
index.html                       Landing page
app.html                         The 5-screen app (simulated data)
assets/style.css                 Design tokens, landing and app styles (incl. print layout)
assets/app.js                    App logic: routing, scan + photo check, log, cost, jhut, report
assets/i18n.js                   All interface text in English and Bangla
assets/fabric.js                 Denim swatch illustrations (SVG)
docs/ThreadLoop_Pitch_Deck.pdf   7-slide pitch deck
docs/video-script.md             Voice-over script for the video pitch
docs/screenshots/                Screenshots
LICENSE                          MIT
```

## Rulebook compliance (Round 1)

- [x] Public repository created after 25 Nov 2026
- [x] Open-source licence (MIT) in `LICENSE`
- [x] Static frontend mockup and documentation only (no backend, database or AI code before 11 Dec, 12:00 PM)
- [x] Simulated data clearly labelled
- [x] AI tools, external services and open-source tools listed below
- [x] AI-made video and images labelled

## AI tools, external services and open-source disclosure

| Item | Used for |
|---|---|
| Claude (Anthropic), AI assistant | Helped draft the prototype HTML/CSS/JS, this README, the pitch deck, the video script, the video edit and the YouTube thumbnail. The team reviewed and edited all output. The video and thumbnail carry a "Made with AI assistance" label. |
| RNNoise (open source, model from `GregorR/rnnoise-models`), `noisereduce`, FFmpeg | Cleaning and levelling the team's recorded voice-over |
| PocketSphinx (open source) | Aligning the voice-over with the video sections |
| Google Fonts (Archivo, Hind Siliguri) | Typefaces in the prototype |
| Vercel | Hosting the static prototype |

The voice in the video is the team's own. No external AI API is called by the prototype. The fabric images in the prototype are hand-coded SVG illustrations, not photos. Photo upload uses a simple in-browser brightness check, not an AI model, and sends nothing anywhere.

## Team & contributors

| Member | Role | GitHub |
|---|---|---|
| Md. Mijanur Rahman | Team Leader | [@mijan-x](https://github.com/mijan-x) |
| Antu Dev Nath | Team member | [@Maverick-145](https://github.com/Maverick-145) |
| Aindrela Rani Kar | Team member | [@aindrela](https://github.com/aindrela) |
| Provat Das | Team member | [@Provat84](https://github.com/Provat84) |

During the build phase (Dec 11–20) every member who writes code commits from their own GitHub account, as the rulebook requires.

## License

[MIT](LICENSE) © 2026 Team JU_Segfault. The team keeps full ownership of the product.
