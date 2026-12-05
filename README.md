# ThreadLoop

**Waste intelligence for small garment factories.** Catch fabric defects early, find the line or shift that causes them, put a taka figure on the loss, and grade leftover *jhut* so it sells for more.

Aethermind 2026 (BRAC University Computer Club) · Track: **Industry and Enterprise Automation** · Main UN SDG target: **12.5** (secondary: 9.4)

Team **JU_Segfault** · Md. Mijanur Rahman (Team Leader) · Antu Dev Nath · Aindrela Rani Kar · Provat Das

- Live prototype: https://threadloop-ten.vercel.app
- Pitch deck (PDF): https://drive.google.com/file/d/14keczY82pine4ybDXY4PWCwBs1GCyIa2/view?usp=sharing
- Video pitch: https://youtu.be/hgA9tSLKfhU

> **Round 1 status:** this repository holds only a **static frontend mockup and documentation**, as the rulebook requires until 11 Dec 2026, 12:00 PM. **All numbers in the prototype are simulated demo data** and are labelled as such.

## The problem

Small and mid-sized garment factories and subcontractors find defects late (at end-of-line inspection, after cutting and sewing are spent), record them on paper or not at all, and lose track of the waste that follows. Bangladesh's factories produce an estimated 0.4–0.5 million tonnes of jhut a year, and under 5% is upcycled locally. Sorted jhut is worth far more than unsorted jhut, yet most factories sell it unsorted to middlemen.

Sources: The Financial Express, "Throwaway RMG wastes can earn billions"; GIZ & H&M study reported by Dhaka Tribune (Aug 2024).

## The loop

**Detect → Log → Find the cause → Cost → Recover**

1. **Detect:** a worker photographs fabric with a phone. The model returns defect type, confidence and a box. Below the confidence threshold the result is marked **"Review required"** for a human, never passed silently.
2. **Log:** every result is saved with line, machine, shift, fabric lot and time (results only, no customer images).
3. **Find the cause:** hotspot rules find clusters (e.g. "Line 3, shift B: broken yarn").
4. **Cost:** a cost model converts defects to fabric loss and rework cost in taka.
5. **Recover:** waste lots are graded (A–D) and marked reuse / resell / recycle / discard. The share kept out of the dump is the **"waste recovered"** number, which is our SDG 12.5 metric.

## Prototype screens (this repo)

| Screen | User | What it shows |
|---|---|---|
| 1 · Scan | Operator / QC | Defect class, confidence, location box, "Review required" flag |
| 2 · Defect log | Supervisor | Log table, line × shift heatmap, hotspot insight |
| 3 · Waste & cost | Owner | Monthly loss in ৳, loss by line, cost rules |
| 4 · Jhut grading | Waste manager | Grade and route each lot, live "waste recovered" %, graded vs unsorted value |
| 5 · Report | Owner / buyer | Monthly quality & waste summary |

Partial Bangla interface (toggle in the header).

### Run locally

It is a single static file. Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

Deploy: import the repo in Vercel (framework preset: **Other**, no build command, output directory `.`).

## Planned architecture (build phase, from 11 Dec)

Phone/tablet web app → detection service (our trained model) → defect log (PostgreSQL) → analytics & cost engine → waste & reuse tracker → dashboard, PDF reports, threshold alerts.

Planned stack: React + Tailwind, FastAPI, PyTorch with a YOLO-family detector, PostgreSQL. We will check every model library's license for compatibility with this repo's license before adding it.

### What is our own logic (not an API wrapper)

- A defect detector **we train and evaluate**, with a validation-chosen confidence threshold and a locked test set. We will report precision, recall and false alarms openly.
- Hotspot and cause rules over the defect log.
- The defect-to-taka cost model.
- Jhut grading and reuse rules.

### Known limits we design around

Small defects and hard cases (e.g. broken yarn), lighting and colour changes, and the gap between public datasets and a real production line. ThreadLoop **assists** inspectors; it does not replace them.

## AI tools, external APIs and open-source disclosure

| Item | Used for |
|---|---|
| Claude (Anthropic), AI assistant | Helped draft the prototype HTML/CSS/JS, this README, the pitch deck layout and the video script. The team reviewed and edited all output. |
| Google Fonts (Space Grotesk, Inter, Hind Siliguri) | Typefaces loaded in the prototype |

No external AI API is called by the prototype. The fabric images in the prototype are hand-coded SVG illustrations, not photos.

## Team & contributors

| Member | Role | GitHub |
|---|---|---|
| Md. Mijanur Rahman | Team Leader | [@mijan-x](https://github.com/mijan-x) |
| Antu Dev Nath | Team member | — |
| Aindrela Rani Kar | Team member | — |
| Provat Das | Team member | [@Provat84](https://github.com/Provat84) |
| — | Collaborator | [@Maverick-145](https://github.com/Maverick-145) |

During the build phase (Dec 11–20) every member who writes code commits from their own GitHub account, as the rulebook requires.

## License

[MIT](LICENSE) © 2026 Team JU_Segfault. The team keeps full ownership of the product.
