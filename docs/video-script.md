# ThreadLoop — voice-over script

Timed to the 2:58 video ThreadLoop_Pitch_Video_no_audio.mp4.

**[0:00–0:12] Cover**  
Hi, we are Team JU_Segfault, and this is ThreadLoop — turning every garment defect and every scrap of jhut into data, and into money.

**[0:12–0:30] Problem**  
Meet Rina, a line operator at a small garment subcontractor. A faint flaw in her fabric is caught only at the end of the line — after cutting, sewing and labour are spent. The piece is rejected, and nobody records why, or where the scrap goes.

**[0:30–0:45] Market**  
And this waste is huge. Bangladesh’s factories produce around half a million tonnes of jhut a year, and under five percent is upcycled locally. Yet sorted jhut is worth more than double the unsorted price.

**[0:45–0:55] The loop**  
ThreadLoop is one loop: detect, log, find the cause, cost, and recover — with a view for everyone on the factory floor.

**[0:55–1:13] Demo · Scan**  
The operator photographs the fabric. Our model shows the defect type, where it is, and a confidence score.  
*[1:02 — broken yarn sample opens]* But when it isn’t sure — like this broken yarn at fifty-eight percent — it says *review required*, and a supervisor decides.

**[1:13–1:26] Demo · Defect log**  
Every result is logged with line, machine, shift and fabric lot. Our hotspot rules find the cause: Line 3, after lunch, has two and a half times the average defects.

**[1:26–1:37] Demo · Waste & cost**  
The cost engine turns defects into taka, so the owner sees what each line loses every month — and Line 3 is the biggest leak.

**[1:37–1:51] Demo · Jhut grading**  
The waste manager grades each lot: reuse, resell, recycle or discard.  
*[1:43 — Discard clicked]* Discard more, and waste recovered drops.  
*[1:47 — Reuse clicked]* Reuse it, and it climbs back. Graded jhut earns almost double.

**[1:51–2:00] Demo · Report**  
Finally, a monthly quality and waste report for the owner and for buyer audits. All numbers here are simulated.

**[2:00–2:25] How it works**  
Under the hood: the phone app sends photos to our detection service — a YOLO-family model we train and test ourselves. Results go to a PostgreSQL defect log, then to our own hotspot rules, cost model and jhut-grading rules. So this isn’t a wrapper around an outside API. And we’ll report precision, recall and false alarms honestly.

**[2:25–2:45] SDG impact**  
ThreadLoop targets SDG twelve point five: substantially reduce waste through prevention, reduction, recycling and reuse. We prevent waste by catching defects at the line, reduce it by fixing the cause, and recover it by grading jhut. Our main number: the percentage of fabric waste recovered.

**[2:45–2:55] Business**  
We charge a monthly fee per production line, plus a small commission on graded jhut — starting with free pilots in Gazipur and Narayanganj.

**[2:55–2:58] End card**  
ThreadLoop. Thank you.

**YouTube description:** Live prototype: https://threadloop-ten.vercel.app · Code: https://github.com/mijan-x/threadloop · Prototype data is simulated. Video assembled with AI assistance (Claude); voice by the team.
