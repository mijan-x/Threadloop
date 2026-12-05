# ThreadLoop — 3-minute video pitch script

Aethermind 2026 · Team JU_Segfault · **Keep it under 3:00.** Upload to YouTube as **Unlisted**.

How to record it fast: show the deck full-screen for the talking parts, then screen-record the live prototype for the demo. Speak at a calm pace; each section below is timed at about 140 words per minute.

---

## 0:00–0:30 · Introduction: team, product, main problem
**Screen:** Slide 1 (cover), then Slide 2 (problem)

> Hi, we are Team JU_Segfault from Jahangirnagar University, and this is **ThreadLoop**.
>
> Meet Rina, a line operator at a small garment subcontractor. A roll of fabric reaches her line with a faint flaw. She sews it, and it is caught only at the end of the line, after cutting, sewing and labour are spent. The piece goes on a reject pile. Nobody records which line or shift caused it, what it cost, or where the scrap goes.
>
> Small factories find defects late, keep no data, and lose the waste.

## 0:30–2:25 · How it works and the technology
**Screen:** Slide 3 (market) for ~20 s, then the **live prototype** for ~70 s, then Slide 5 (tech) for ~25 s

**Market (0:30–0:50)**
> This waste is huge. Bangladesh's factories produce around 0.4 to 0.5 million tonnes of *jhut* a year, and under five percent is upcycled locally. Sorting matters: sorted white jhut is valued at six hundred dollars a tonne, against two hundred thirty-five for unsorted colour jhut. Most small factories sell it unsorted.

**Demo (0:50–2:00):** click through the prototype while speaking
> ThreadLoop is one loop: detect, log, find the cause, cost, and recover.
>
> **Scan.** The operator photographs the fabric. Our model returns the defect type, a confidence score and where it is. *(Click Sample A, then Sample B.)* When the model isn't sure, like this broken yarn at 58 percent, it says **"Review required"** and a supervisor decides. It never passes an uncertain result as "no defect".
>
> **Defect log.** Every result is saved with line, machine, shift and fabric lot. Our hotspot rules find the cause: here, Line 3 after lunch has two and a half times the average defects.
>
> **Waste and cost.** The cost engine turns defects into taka, so the owner sees what each line is losing every month.
>
> **Jhut grading.** The waste manager grades each lot and chooses reuse, resell, recycle or discard. *(Change one choice.)* The "waste recovered" number updates live, and graded jhut is worth almost double the unsorted price.
>
> **Report.** A monthly quality and waste report for the owner and for buyer audits.
>
> All numbers in this prototype are simulated.

**Technology (2:00–2:25)**
> Under the hood: a mobile web app sends photos to our detection service, a YOLO-family model **we train and test ourselves** on fabric-defect data. Results go to a PostgreSQL defect log, then our own analytics, cost engine and grading rules. This isn't a wrapper around someone else's API. The logic is ours, and we will report precision, recall and false alarms honestly.

## 2:25–2:45 · UN SDG target
**Screen:** Slide 7 (impact)

> ThreadLoop targets **SDG 12.5**: substantially reduce waste through prevention, reduction, recycling and reuse. We prevent waste by catching defects at the line, reduce it by finding the cause, and recover it by grading jhut. Our main measure is the **percentage of fabric waste recovered**, in kilograms. We also support SDG 9.4, resource-efficient industry.

## 2:45–3:00 · Market launch and growth plan
**Screen:** Slide 6 (business), end on Slide 7

> We charge a monthly fee per production line, plus a small commission on graded jhut we help sell. We will start with free pilots at two or three subcontractors in Gazipur and Narayanganj, then grow to whole factories and an offcut marketplace for recyclers. ThreadLoop: turn every defect and every scrap into data and money. Thank you.

---

**YouTube title:** ThreadLoop — Aethermind 2026 | Team JU_Segfault | Industry & Enterprise Automation
**Description:** add the prototype link, the GitHub link and the line "Prototype data is simulated."
If you use any AI voice or AI-generated visuals, label them clearly in the video, as the rulebook requires.
