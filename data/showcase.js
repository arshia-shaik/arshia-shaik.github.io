/* ─── SHOWCASE, the Present-mode deck ─────────────────────────────────────
 Plain-language versions of the projects, written for anyone (no jargon).
 Order here = order of slides. Each entry:
 n : project id from projects.js (screenshot + title come from there)
 name : (optional) short display name if the project title is long
 cat : short category shown above the title
 oneLine : what it is, in one plain sentence
 problem : the problem, for a non-technical person
 built : what I built
 result : what it achieved (keep "synthetic" where the data was synthetic)
 steps : 3–5 simple steps for the running diagram [label, description]
 hl : index of the step to highlight
 ──────────────────────────────────────────────────────────────────────── */

window.PORTFOLIO = window.PORTFOLIO || {};

window.PORTFOLIO.showcase = {
 title: "Things I've built",
 intro: "I'm an AI/ML engineer. Most of my work is AI for healthcare, where mistakes matter, so I build systems that show their work.",
 projects: [
 {
 n: "P-13", cat: "Healthcare · AI summaries",
 oneLine: "Turns a patient's scattered medical records into a one-minute summary a clinician can trust.",
 problem: "When a patient moves between hospitals, clinics, labs and pharmacies, their records arrive as a pile of documents that often disagree. A clinician has about a minute to make sense of them.",
 built: "A system that reads everything, writes a short brief tailored to the reader (doctor, pharmacist, care manager), and links every sentence to the exact line it came from.",
 result: "A second AI fact-checks every sentence and removes anything it can't prove. In testing on synthetic records it caught 125 of 127 planted errors, and never merged two different patients.",
 steps: [["Collect", "records from 7 organizations"], ["Match", "the same patient across places, without mixing people up"], ["Summarize", "a one-minute brief for the reader's role"], ["Fact-check", "drop any sentence it can't trace to a source"]],
 hl: 3,
 },
 {
 n: "P-10", cat: "Healthcare · document AI",
 oneLine: "Reads a 1,000-page medical file and drafts the report a doctor needs.",
 problem: "In injury cases, doctors read through thousands of scanned pages by hand to write a single report.",
 built: "A pipeline that reads every scanned page, removes duplicates, builds a timeline of every visit, spots records that should exist but don't and fetches them, then drafts the report.",
 result: "Every sentence can be traced back to its source page. A checker caught 183 of 183 planted false sentences, and the reading steps handled 1,051 pages in under 5 minutes on a laptop. All synthetic data.",
 steps: [["Read", "every scanned page"], ["Organize", "a timeline of every visit and finding"], ["Find gaps", "disagreements and missing records"], ["Write & check", "draft the report, drop anything untraceable"]],
 hl: 3,
 },
 {
 n: "P-12", cat: "Healthcare · voice AI",
 oneLine: "Writes the doctor's notes live, while they examine the patient.",
 problem: "In medical-legal exams, every line of the report can be questioned in court, and doctors spend hours writing it up afterwards.",
 built: "A web app that listens to the exam, picks out each finding as it's said, and fills in a structured note in real time, each value linked to the exact second it was spoken.",
 result: "It catches corrections (\"40… actually 45\") and contradictions on the spot. 60 of 60 findings correct across synthetic test exams. You can try it live.",
 steps: [["Listen", "to the conversation in the room"], ["Understand", "pick out each finding as it's said"], ["Check", "keep only what was actually said"], ["Sign", "the doctor confirms and signs"]],
 hl: 2,
 },
 {
 n: "P-11", cat: "Healthcare · AI agent",
 oneLine: "Matches patients to clinical trials, and says \"I don't know\" when it isn't sure.",
 problem: "Finding the right clinical trial means reading messy notes and long eligibility rules, and a confident wrong guess can be unsafe.",
 built: "An AI agent that turns a doctor's note into a patient profile, runs safety checks, and matches the patient against live trials from ClinicalTrials.gov.",
 result: "When it isn't confident, it doesn't guess; it hands the case to a person. It passed all 19 test cases, many designed to trick it (synthetic data).",
 steps: [["Read", "the doctor's note"], ["Know its limits", "says \"not sure\" instead of guessing"], ["Safety check", "allergies, drug interactions, vitals"], ["Match", "to live clinical trials"], ["Hand off", "unclear cases go to a person"]],
 hl: 1,
 },
 {
 n: "P-07", name: "Fair Clinical AI", cat: "Healthcare · fair AI",
 oneLine: "Found and halved unfair bias in medical AI models.",
 problem: "AI models trained on hospital records can quietly work better for some groups of patients than for others.",
 built: "I trained two medical language models on 40,000+ de-identified hospital records, measured how fairly they treated 5 demographic groups, and then fixed the gap.",
 result: "Cut the unfairness gap in half, with no loss in accuracy.",
 steps: [["Train", "two medical language models"], ["Measure", "fairness across 5 patient groups"], ["Fix", "rebalance data and adjust decisions"], ["Result", "half the gap, same accuracy"]],
 hl: 2,
 },
 {
 n: "P-06", cat: "Healthcare · mobile app",
 oneLine: "A companion app that helps people with Alzheimer's stay independent.",
 problem: "People with Alzheimer's struggle to recognize faces and keep up with routines, and caregivers can't be there every minute.",
 built: "A phone app that recognizes familiar faces, talks in cloned family voices, and helps with daily routines, plus a caregiver dashboard with location alerts and an SOS button.",
 result: "Built end to end at the UC Berkeley AI Hackathon.",
 steps: [["See", "recognize a familiar face"], ["Remember", "answer \"who is this?\" and \"what's next?\""], ["Speak", "in a family member's voice"], ["Protect", "location alerts and SOS for caregivers"]],
 hl: 2,
 },
 {
 n: "P-03", name: "Cognitive Load Agent", cat: "AI agent · runs on your laptop",
 oneLine: "A tiny AI that notices when you're overloaded and steps in, without the cloud.",
 problem: "Most AI assistants are huge, run in the cloud, and send your data away.",
 built: "I fine-tuned a small model (270M parameters) so the model itself is the agent: it watches signals like typing and webcam, decides what to do, and acts, all on the laptop.",
 result: "Won a Top Build award at the Google DeepMind × InstaLILY hackathon. Built in 8 hours, with zero cloud calls.",
 steps: [["Sense", "typing, screen and webcam signals"], ["Decide", "a small fine-tuned model picks the action"], ["Act", "steps in to help"], ["Learn", "remembers what worked"]],
 hl: 1,
 },
 {
 n: "P-01", cat: "Social impact · AI",
 oneLine: "Helps people find free food just by asking in plain words.",
 problem: "Nearly 48 million Americans don't have reliable access to food while billions of pounds of it get thrown away, and getting help usually means forms, accounts and stigma.",
 built: "A chat-style app: people describe what they need (including halal, kosher or vegan), providers post food in plain text, and Claude matches them and checks food safety.",
 result: "Selected from hundreds of teams at the SoCal Claude Builder Club Hackathon. No account needed.",
 steps: [["Ask", "\"halal dinner near me tonight\""], ["Understand", "needs treated as requirements"], ["Match", "to nearby food that fits"], ["Pick up", "no forms, no account"]],
 hl: 2,
 },
 ],
};
