# ThreadLoop — 3-minute video pitch script (voice-over)

Aethermind 2026 · Team JU_Segfault. The silent video `ThreadLoop_Pitch_Video_no_audio.mp4` is **2:58** long. Each block below matches what is on screen at that time. Read at a calm pace (about 140 words a minute). Upload to YouTube as **Unlisted**.

The video carries a small "Made with AI assistance (Claude)" label, as the rulebook asks for AI-made video.

---

## 0:00–0:30 · Introduction (rulebook: team, product, main problem)

**0:00–0:12 · Cover**
> Hi, we are Team JU_Segfault, and this is **ThreadLoop**: a phone-based tool that turns every garment defect and every scrap of jhut into data, and into money.

**0:12–0:30 · Problem**
> Meet Rina, a line operator at a small garment subcontractor. She sews a panel from fabric with a faint flaw. It is caught only at the end of the line, after cutting, sewing and labour are spent. The piece goes on a reject pile. Nobody records which line or shift caused it, what it cost, or where the scrap goes.

## 0:30–2:25 · How it works and the technology

**0:30–0:45 · Market**
> This waste is huge. Bangladesh's factories produce around 0.4 to 0.5 million tonnes of jhut a year, and under five percent is upcycled locally. Sorted white jhut is valued at six hundred dollars a tonne, against two hundred thirty-five for unsorted colour jhut.

**0:45–0:55 · The loop**
> ThreadLoop is one loop: detect, log, find the cause, cost, and recover, with a view for every person on the floor.

**0:55–1:13 · Demo: Scan**
> The operator photographs the fabric. Our model returns the defect type, a confidence score and where it is. *(1:02, Sample B is clicked)* When the model isn't sure, like this broken yarn at fifty-eight percent, it says **review required**, and a supervisor decides. It never passes an uncertain result as "no defect".

**1:13–1:26 · Demo: Defect log**
> Every result is logged with line, machine, shift and fabric lot. Our hotspot rules find the cause: Line 3, after lunch, has two and a half times the average defects.

**1:26–1:37 · Demo: Waste & cost**
> The cost engine turns defects into taka, so the owner sees exactly what each line is losing every month.

**1:37–1:51 · Demo: Jhut grading**
> The waste manager grades each lot and chooses reuse, resell, recycle or discard. *(1:43, a lot is set to Discard; 1:47, back to Reuse)* The waste-recovered number updates live, and graded jhut is worth almost double the unsorted price.

**1:51–2:00 · Demo: Report**
> A monthly quality and waste report, for the owner and for buyer audits. All numbers in this prototype are simulated.

**2:00–2:25 · Technology**
> Under the hood, a mobile web app sends photos to our detection service: a YOLO-family model we train and test ourselves. Results go to a PostgreSQL defect log, then our own hotspot rules, cost model and jhut-grading rules. This isn't a wrapper around someone else's API. We will report precision, recall and false alarms honestly.

## 2:25–2:45 · UN SDG target

**2:25–2:45 · Impact slide**
> ThreadLoop targets **SDG 12.5**: substantially reduce waste through prevention, reduction, recycling and reuse. We prevent waste by catching defects at the line, reduce it by finding the cause, and recover it by grading jhut. Our main measure is the percentage of fabric waste recovered. We also support SDG 9.4.

## 2:45–3:00 · Market launch and growth plan

**2:45–2:55 · Business slide**
> We charge a monthly fee per production line, plus a small commission on graded jhut we help sell. We start with free pilots at subcontractors in Gazipur and Narayanganj.

**2:55–2:58 · End card**
> ThreadLoop. Thank you.

---

**YouTube title:** ThreadLoop — Aethermind 2026 | Team JU_Segfault | Industry & Enterprise Automation
**Description:** Live prototype: https://threadloop-ten.vercel.app · Code: https://github.com/mijan-x/threadloop · Prototype data is simulated. Video assembled with AI assistance (Claude); voice by the team.
