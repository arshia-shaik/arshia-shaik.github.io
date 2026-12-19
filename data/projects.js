/* ─── PROJECTS, polaroid wall ─────────────────────────────────────────────
 Each project has:
 n , short ID (P-01, P-02, ...), also drives the project image folder
 folder , subdirectory under `assets/projects/` where screenshots live
 e.g. folder: "p-01-full" → assets/projects/p-01-full/<filename>
 year , display year
 title , [first part, second part], second part is rendered italic+lime
 ital , alternate italic accent (optional)
 tag , short event/source tag shown in lime caps
 status , small status badge (SHIPPED, PUBLISHED, etc.)
 blurb , short headline description
 bullets , array of detail bullets
 stack , array of tech tags
 metrics , array of {k,v,bar?,ital?} stat pills
 role , your role on the project
 details , longer narrative paragraph
 imgs , array of FILENAMES inside `assets/projects/<folder>/`.
 imgs[0] is used as the polaroid COVER.
 imgs[1..3] are shown as small thumbnails below the caption.
 Convention: name the cover `cover.webp` (or .png/.jpg) and the rest
 `screen-1.png`, `screen-2.png`, etc. Drop the files in the folder
 and list filenames here. Click thumbnails opens full image.
 paper     : (optional) PDF filename inside the project folder. Renders a
              "Read paper →" CTA on the card. e.g. paper: "tofu-paper.pdf"
 repo      : (optional) GitHub URL. Renders a "⌘ code →" CTA.
 codeNote  : (optional) shown instead of a code link, e.g. for private repos.
 wide      : (optional) true makes the featured card full width.
 demo      : (optional) live demo URL. Renders a "▶ live demo →" CTA.
 demoLabel : (optional) custom label for the demo CTA, e.g. "play our game".
 featured  : (optional) number; puts the project in Selected Work + Present
              mode, sorted ascending (1 shows first).
 coverPos  : (optional) object-position for the cover, e.g. "left top", or
              "contain #hex" to fit the whole image on that background.
 viz       : (optional) "bias" draws a before/after chart instead of a cover.
 flow      : "how it works" steps [{k, v, hl?}], drawn as a pipeline diagram
              on the card, in the case study and on the slide. hl marks the
              key step.
 kind      : (optional) "fun" places the project under the Side Projects
              divider at the bottom, with a prominent primary play button.
 To add a new project: copy any block, paste at the TOP (or, for fun
 projects, at the BOTTOM), and create assets/projects/<folder>/.
 ──────────────────────────────────────────────────────────────────────── */

window.PORTFOLIO = window.PORTFOLIO || {};

window.PORTFOLIO.projects = [
 {
 n: "P-13", year: "2026", featured: 1, wide: true,
 folder: "p-13-handoff",
 title: ["Handoff", "Clinical Intelligence for Health Information Exchange"],
 ital: "Clinical Intelligence for Health Information Exchange",
 tag: "Personal project · Oct–Dec 2026 · health information exchange",
 status: "WORKING PROTOTYPE",
 blurb:
 "You solved getting the data there. This is what makes clinicians use it. A one-minute, role-specific brief from everything the exchange holds, every sentence traced to its source.",
 flow: [
   { k: "exchange", v: "~3,000 Synthea patients across orgs: FHIR R4, C-CDA, HL7 v2 ADT" },
   { k: "ingest", v: "Every record split into facts that remember document + character span" },
   { k: "match", v: "Siamese network links patients; uncertain pairs go to a human" },
   { k: "rules & risk", v: "Deterministic safety rules + 30-day readmission risk with top reasons" },
   { k: "brief", v: "Claude writes from numbered evidence; a judge model drops unproven sentences", hl: true },
   { k: "policy", v: "Opt-out, 42 CFR Part 2 consent and purpose of use, every access audited" },
   { k: "live UI", v: "WebSocket worklist; hover a sentence to draw lines to its sources" },
 ],
 bullets: [
   "Health information exchanges move records between hospitals, clinics, labs, pharmacies and nursing facilities, but the clinician gets a pile of documents that disagree and about a minute to read them",
   "Handoff writes a one-minute brief for the reader's role (primary care, pharmacist, care manager, ED physician); every sentence is traced to the exact source line, and a fact-checker removes anything it can't prove before anyone sees it",
   "Flags medication conflicts, allergy discrepancies and missed follow-ups automatically, and updates live as hospitals send admission and discharge messages",
   "Links the same patient across organizations without merging different people: a Siamese neural network plus safety rules, compared against exact-rule, Fellegi-Sunter (Splink) and char-CNN matchers",
   "Patient matching on held-out test patients: 0 false merges, 1.000 auto-link precision; 97.7% of duplicates linked automatically, 99.7% once flagged pairs are reviewed by a person",
   "Grounded brief: all 21 must-mention facts covered across demo scenarios, 125 of 127 deliberately planted errors caught by the fact-checker, 0 leaks of withheld records, every role's brief reads in under a minute, about 2 cents per brief",
   "Readmission risk: AUROC 0.705 on held-out patients with plain-language reasons; the simple model beat gradient boosting and a transformer, so it ships",
   "Enforces patient opt-out, 42 CFR Part 2 consent and minimum-necessary rules, with every access audited. 110 automated tests. All data is synthetic",
 ],
 stack: ["Python 3.12", "FastAPI", "SQLAlchemy", "Postgres + pgvector", "Redis Streams", "HAPI FHIR", "HL7 v2 / MLLP", "PyTorch", "ONNX Runtime", "Splink", "scikit-learn", "LightGBM", "SHAP", "Claude API", "Next.js", "TypeScript", "Tailwind", "TanStack Query", "Recharts", "Docker Compose", "GitHub Actions"],
 metrics: [
   { k: "false patient merges (held-out)", v: "0" },
   { k: "planted errors caught", v: "125/127" },
   { k: "readmission AUROC", v: "0.705" },
 ],
 role: "Solo · design, data, backend, ML, LLM pipeline, policy, frontend",
 details: "Getting records from one organization to another is solved; getting a clinician to use them in the minute they have is not. Handoff reads everything a health information exchange holds for a patient and writes the brief that reader needs: what changed, what's unsafe, what to do next. Claude writes only from numbered evidence, every number and drug name must appear in the cited lines, and a second model judges each sentence and drops what it can't prove. Patient matching never merges two different people, readmission risk comes with its reasons, and consent and minimum-necessary rules are enforced on every request. All data is synthetic.",
 imgs: ["cover.webp", "screen-1.webp", "screen-2.webp", "screen-3.webp", "screen-4.webp"],
 codeNote: "Code available on request",
 },
 {
 n: "P-10", year: "2026", featured: 2, wide: true,
 folder: "p-10-paperstorm",
 title: ["Paper Storm", "Medical Record Review"],
 ital: "Medical Record Review",
 tag: "Clinical document AI · synthetic workers' comp files",
 status: "LIVE DEMO",
 blurb:
 "From thousands of pages to a physician-ready report. Every line traceable. Missing records found.",
 flow: [
   { k: "read", v: "Tesseract OCR reads every scanned page" },
   { k: "clean", v: "Drops junk + duplicate pages, splits documents" },
   { k: "timeline", v: "Every visit and finding, cited to source lines" },
   { k: "gaps", v: "Flags conflicts (50 vs 67 lbs) and missing records" },
   { k: "fetch", v: "Pulls missing records over FHIR from a simulated network" },
   { k: "write", v: "Claude drafts the physician-ready report" },
   { k: "verify", v: "Verifier drops any sentence it can't trace (6 of 71)", hl: true },
 ],
 bullets: [
   "Turns a 1,000+ page synthetic workers' comp medical file into a physician-ready report",
   "Text recognition reads every scanned page; junk and duplicate pages are removed, then a timeline of every visit and finding is built",
   "Flags where providers disagree, for example 50 vs 67 lbs lifted",
   "Spots records that should exist but don't, and fetches them from a simulated health information network over FHIR",
   "Claude writes the report; a separate LLM-judge verifier drops any sentence it can't trace to a source line (6 of 71 dropped in the demo)",
   "Evaluated on real scans of 20 synthetic cases (6,407 pages): page-type accuracy 98.7%, document-boundary F1 85.2%, verifier caught 183 of 183 planted false sentences",
   "1,051 pages processed in 4m43s on a laptop (no AI calls). All data is synthetic",
 ],
 stack: ["Python", "FastAPI", "Redis Streams", "Postgres", "HAPI FHIR", "Tesseract", "Claude (claude-opus-5-5)", "Next.js", "Canvas", "Docker", "Playwright"],
 metrics: [
   { k: "page-type accuracy", v: "98.7%" },
   { k: "planted falsehoods caught", v: "183/183" },
   { k: "1,051 pages, laptop", v: "4m43s" },
 ],
 role: "Document AI · Verification",
 details: "Medical-legal review means reading thousands of scanned pages by hand. Paper Storm reads them, removes the noise, builds a cited timeline, finds where providers disagree and which records are missing, fetches those over FHIR, and has Claude draft the report. A separate verifier then checks every sentence against the lines it cites and drops anything it can't trace, so what reaches the physician is traceable line by line. Impairment, causation and apportionment are left to the physician.",
 imgs: ["cover.webp", "screen-1.webp", "screen-2.webp"],
 demo: "https://arshia-shaik.github.io/paperstorm-demo/",
 demoLabel: "Live demo",
 codeNote: "Code available on request",
 },
 {
 n: "P-12", year: "2026", featured: 3, wide: true,
 folder: "p-12-exam-room",
 title: ["Exam Room", "Evidence-Linked Ambient Scribe"],
 ital: "Evidence-Linked Ambient Scribe",
 tag: "Personal project · Dec 2026 · medical-legal evaluations (QME / AME / IME)",
 status: "LIVE DEMO",
 blurb:
 "The note writes itself while the physician examines, and every line can be traced back to the second it was said.",
 flow: [
   { k: "capture", v: "Microphone, role-play mode, or a scripted demo" },
   { k: "transcribe", v: "Browser speech-to-text, speakers labeled by turn or rules" },
   { k: "context", v: "Tracks what was just asked, so \"about a seven\" lands right" },
   { k: "extract", v: "Deterministic rules: number words, sides, corrections, contradictions" },
   { k: "verify", v: "Evidence must appear verbatim in its source sentence, or it's dropped", hl: true },
   { k: "note", v: "Completeness vs exam template, asymmetry, cited report draft" },
   { k: "sign & log", v: "Physician confirms → SHA-256 audit chain → chart; FHIR R4 export" },
 ],
 bullets: [
   "Ambient scribe for medical-legal evaluations (QME / AME / IME), where reports get deposed and cross-examined",
   "Listens to the exam, labels who is speaking, and places each finding into a structured exam note in any order; every value links to the exact sentence and second it came from",
   "Catches spoken corrections (\"40… actually 45\"), contradictions in the history, undocumented exam items and left/right asymmetries while the patient is still in the room",
   "Drafts a report section with a citation on every phrase; the physician confirms everything and signs",
   "Each visit is logged to a synthetic patient chart with a tamper-evident SHA-256 audit trail; follow-ups compare against the previous visit; FHIR R4 export",
   "No LLM and no API keys: extraction is deterministic and testable, runs on-device in ~1 ms per exam",
   "Synthetic benchmark: 60/60 findings correct across 3 exams (100% precision and recall vs hand-labelled answer keys), 16/16 robustness probes, 71 automated test assertions. A small synthetic set: it proves the pipeline, not clinical accuracy at scale",
   "3 exam templates (lumbar, shoulder, knee), optional MediaPipe gesture control, ~4,100 lines in a single static file. Never diagnoses, rates impairment or gives medical advice",
 ],
 stack: ["Vanilla JS", "HTML/CSS", "Web Speech API", "Speech Synthesis API", "Web Audio API", "WebCrypto SHA-256", "MediaPipe", "FHIR R4", "localStorage", "Node.js tests", "Python build", "GitHub Pages"],
 metrics: [
   { k: "findings correct (synthetic)", v: "60/60" },
   { k: "robustness probes", v: "16/16" },
   { k: "extraction per exam", v: "~1 ms" },
 ],
 role: "Solo · product, extraction engine, UI, deployment",
 details: "In a medical-legal exam, every line of the report can be challenged under oath. Exam Room writes the note while the physician examines, and ties every value to the exact sentence and second it came from. Deterministic rules (no LLM) handle number words, sides, corrections and contradictions, a verifier drops anything that isn't verbatim in its source, and the physician confirms and signs into a hash-chained audit trail. Best in Chrome; press P in the demo for the guided tour. Synthetic data only.",
 imgs: ["cover.webp", "screen-1.webp", "screen-2.webp", "screen-3.webp", "screen-4.webp"],
 repo: "https://github.com/arshia-shaik/exam-room",
 demo: "https://arshia-shaik.github.io/exam-room/",
 demoLabel: "Live demo",
 },
 {
 n: "P-11", year: "2026",
 folder: "p-11-trial-room",
 title: ["The Trial Room", "Clinical-Trial Matching Agent"],
 ital: "Clinical-Trial Matching Agent",
 tag: "Personal project · Sep 2026 · clinical research",
 status: "PROTOTYPE",
 blurb:
 "A clinical-trial matching agent that knows when to say \"I don't know.\" Free-text note in, confidence-scored patient profile, safety checks and trial matches out.",
 flow: [
   { k: "ingest", v: "Paste, upload a PDF, or dictate a clinical note" },
   { k: "extract", v: "Claude (or offline fallback) fills fields with confidence; abstains below 0.75", hl: true },
   { k: "validate", v: "6 deterministic safety rules; the LLM gets no vote" },
   { k: "match", v: "In-house roster + live ClinicalTrials.gov API" },
   { k: "predict", v: "30-day SAE risk with per-factor reasons + Markov projection" },
   { k: "route", v: "Google Sheets worklist + Slack alert, with local fallbacks" },
   { k: "learn", v: "Reviewer decisions train a model that predicts their action" },
 ],
 bullets: [
   "Turns a messy free-text clinical note into a structured patient profile; every field gets a confidence score, and the agent abstains instead of guessing below 0.75",
   "Hard-coded safety rules check allergy conflicts, drug interactions, dosage, impossible vitals and age; the LLM gets no vote on these checks",
   "Matches the patient to an in-house trial roster and to live recruiting studies on ClinicalTrials.gov (v2 API)",
   "Interpretable logistic-regression model estimates 30-day serious-adverse-event risk and shows each factor's contribution, plus a Markov-chain projection of how the risk moves",
   "Flagged cases go to a human reviewer; their decisions are logged to train a model that predicts the reviewer's action",
   "Synthetic eval: 19/19 cases pass (many adversarial), with 100% field accuracy, rule catch rate and abstention accuracy; all 6 safety rules fire at least once",
   "Calibration measured, not assumed: ECE 0.124 (n=34), under-confident, which is the safe direction. SAE model on synthetic data: held-out AUC 0.76, Brier 0.17 (3,200 train / 800 test)",
   "Works with zero API keys: every outside dependency has a fallback, so the app degrades instead of crashing. Includes a MediaPipe hand-gesture trial explorer",
 ],
 stack: ["Python", "Flask", "Claude API", "scikit-learn", "NumPy", "pandas", "Pydantic", "ClinicalTrials.gov v2 API", "Google Sheets API", "Slack webhooks", "Vanilla JS", "MediaPipe"],
 metrics: [
   { k: "synthetic eval cases pass", v: "19/19" },
   { k: "SAE risk AUC (synthetic)", v: "0.76" },
   { k: "calibration error (ECE)", v: "0.124" },
 ],
 role: "Solo · scope, architecture, ML, eval, frontend",
 details: "A prototype built to answer one question: can a clinical agent be trusted to say \"I don't know\"? Extraction is confidence-scored with abstention, safety checks are deterministic rules the LLM can't override, the risk model is interpretable and its calibration is measured, and anything flagged goes to a human whose decisions feed back into the system. All data and evals are synthetic.",
 imgs: ["cover.webp", "screen-1.webp", "screen-2.webp", "screen-3.webp"],
 codeNote: "Code available on request",
 },
 {
 n: "P-01", year: "2026", featured: 7,
 folder: "p-01-full",
 coverPos: "left top",
 title: ["FULL", "Food Access Platform"],
 ital: "Food Access",
 tag: "SoCal Claude Builder Club Hackathon · Selected from hundreds",
 status: "SHIPPED",
 blurb:
 "A Claude-powered platform tackling food insecurity by connecting seekers, individual providers, and restaurants through a single conversational interface, no accounts, no forms.",
 flow: [
   { k: "input", v: "Plain-text request or food posting" },
   { k: "understand", v: "Claude parses needs + runs food-safety checks", hl: true },
   { k: "rank", v: "Dietary rules as hard filters, then health, time, distance" },
   { k: "deliver", v: "Two-panel UI: phone, desktop, kiosk, no account" },
 ],
 bullets: [
 "Seeker flow: natural-language search ranked by dietary needs (halal/kosher/vegan as requirements, not suggestions), health, time, location",
 "Provider flow: Claude parses plain-text postings, runs automatic food-safety checks, publishes clean listings",
 "Two-panel device-agnostic UI, phone, library desktop, dining hall kiosk",
 "Zero accounts, zero stigmatizing language, dignity as the design brief",
 ],
 stack: ["Claude", "Fetch.ai", "Afterquery", "React", "Real-time Search"],
 metrics: [
 { k: "selected from", v: "100s", bar: 0.9 },
 { k: "accounts req'd", v: "0", bar: 0, ital: true },
 { k: "dietary rules", v: "halal·kosher·vegan", bar: 0.95 },
 ],
 role: "AI + Frontend · Team",
 details: "Started from a stat that wouldn't leave me alone: 47.9M food-insecure Americans, 120B lbs of food wasted annually. Built a Claude-powered conversational layer that meets people where they are, no accounts, no forms, dietary needs treated as requirements.",
 imgs: ["cover.webp", "screen-1.webp", "screen-2.webp"],
 repo: "https://github.com/arshia-shaik/claudecats-clean",
 },
 {
 n: "P-02", year: "2026",
 folder: "p-02-luke",
 title: ["Luke", "ADHD Desktop Companion"],
 ital: "Desktop Companion",
 tag: "Build4SC Hackathon · USC",
 status: "MVP SHIPPED · ITERATING",
 blurb:
 "A consumer desktop product: an animated AI companion that lives on your screen, watches your day, and steps in three seconds before you spiral. Built for ADHD, students, and anyone running hot.",
 flow: [
   { k: "sense", v: "App switches, activity, breaks, webcam (face-api.js)" },
   { k: "score", v: "Cognitive Load Score 0–100, every 10s", hl: true },
   { k: "coach", v: "Claude + local sentiment: 3s pause on charged messages" },
   { k: "talk", v: "'Hey Luke': Whisper in, ElevenLabs out" },
   { k: "store", v: "SQLite, nothing leaves the laptop" },
 ],
 bullets: [
 "Animated always-on desktop character, alive without being annoying",
 "Cognitive Load Score (0–100), refreshed every 10s from app-switching, activity, and break patterns",
 "Chat Coach: catches emotionally charged clipboard messages and pauses 3s before send",
 "'Hey Luke' voice, Whisper in, ElevenLabs out, fully hands-free",
 "Local-first by design: SQLite, face-api.js on-device, sentiment analysis local, no clipboard or face data leaves the laptop",
 "Multi-system integration: voice, vision, OS hooks, animation, and a persistent UI all stitched into one daily-driver app",
 ],
 stack: ["Electron", "React", "Vite", "Tailwind", "Framer Motion", "Zustand", "SQLite", "Claude", "Whisper", "ElevenLabs", "face-api.js"],
 metrics: [
 { k: "intervention", v: "3s pause", bar: 0.85 },
 { k: "load score refresh", v: "10s", bar: 0.7 },
 { k: "data leaves device", v: "no", bar: 0, ital: true },
 ],
 role: "Desktop product · Local-first AI",
 details: "Luke is a product, not a paper. Where the CLR Agent (P-03) was a research bet on fine-tuning a small model to BE the agent, Luke is the consumer surface, many features, polished UX, voice + vision + sentiment all wired into one Electron app you actually live with. The hard part wasn't a single model; it was the integration.",
 imgs: [],
 repo: "https://github.com/arshia-shaik/LukeOS",
 },
 {
 n: "P-03", year: "2026", featured: 6,
 folder: "p-03-clr-agent",
 title: ["Cognitive Load", "Reduction Agent"],
 ital: "CLR Agent",
 tag: "Google DeepMind × InstaLILY Hackathon · SF",
 status: "TOP BUILD",
 blurb:
 "An ML research build: can a 270M-parameter model be the agent itself? Fine-tuned FunctionGemma with LoRA so the model, not an orchestrator, makes perceive→reason→act decisions on multimodal load signals. 8 hours, on-device, zero cloud.",
 flow: [
   { k: "perceive", v: "Webcam (MediaPipe), keyboard/mouse, OS state" },
   { k: "reason", v: "FunctionGemma 270M + LoRA picks the action", hl: true },
   { k: "act", v: "Tool calls with human-in-the-loop" },
   { k: "adapt", v: "Persistent on-device memory" },
 ],
 bullets: [
 "Fine-tuned FunctionGemma 270M with LoRA on a hand-built signal-to-action dataset (webcam, keyboard/mouse, OS state)",
 "Single agentic loop: perceive → reason → act → adapt, with persistent memory, tool use, and human-in-the-loop intervention",
 "The model is the brain, no rules engine, no cloud calls, no external policy layer",
 "Synchronized multimodal feature extraction: MediaPipe frames, keyboard/mouse events, OS state polling",
 "Privacy-sensitive by construction, viable for healthcare and professional environments",
 ],
 stack: ["Python", "FunctionGemma 270M", "LoRA", "MediaPipe", "PyTorch"],
 metrics: [
 { k: "model size", v: "270M", bar: 0.27 },
 { k: "fine-tune", v: "LoRA", bar: 0.85 },
 { k: "cloud calls", v: "0", bar: 0, ital: true },
 ],
 role: "ML research · LoRA fine-tune",
 details: "8h hackathon at the Google DeepMind × InstaLILY SF event. The bet: instead of orchestrating a large model with rules, fine-tune a small one to BE the agent. LoRA on FunctionGemma 270M, a custom multimodal signal-to-action dataset, one tight perceive→reason→act→observe→adapt loop, persistent on-device memory. Selected as a Top Build.",
 imgs: ["cover.webp", "screen-1.webp"],
 repo: "https://github.com/arshia-shaik/Instanova",
 },
 {
 n: "P-04", year: "2026",
 folder: "p-04-freezeframe",
 title: ["FreezeFrame", "Sports Moment Reconstruction"],
 ital: "Sports Reconstruction",
 tag: "GLITCH@UCLA · Google DeepMind Gemini Hackathon",
 status: "SHIPPED · 24h",
 blurb:
 "Describe a sports moment in plain words, 'the counter where the 9 drags the center-back wide', and FreezeFrame finds it, freezes it, and reconstructs it as an interactive 3D moment you can orbit.",
 flow: [
   { k: "describe", v: "A sports moment in plain words" },
   { k: "retrieve", v: "Gemini finds the matching frame" },
   { k: "reconstruct", v: "Nano Banana Pro builds the 3D scene", hl: true },
   { k: "explore", v: "Orbit the moment from any angle" },
 ],
 bullets: [
 "Built in 24h alongside 300+ builders",
 "Powered by Nano Banana Pro + Gemini",
 "Natural-language → frame retrieval → 3D scene reconstruction → orbit camera",
 ],
 stack: ["Gemini", "Nano Banana Pro", "Computer Vision", "3D Reconstruction"],
 metrics: [
 { k: "build time", v: "24h", bar: 0.5 },
 { k: "builders", v: "300+", bar: 0.9 },
 { k: "input", v: "natural lang", bar: 0.85, ital: true },
 ],
 role: "CV · 3D Reconstruction",
 details: "24h with Gemini and Nano Banana Pro. Took natural-language descriptions of sports moments ('the counter where the 9 drags the centre-back wide'), retrieved the matching frame, and reconstructed it as a 3D scene you can orbit.",
 imgs: ["cover.webp"],
 repo: "https://github.com/adityasingh2400/FreezeFrame",
 },
 {
 n: "P-05", year: "2025",
 folder: "p-05-tofu",
 title: ["TOFU Unlearning", "Re-examined"],
 ital: "Re-examined",
 tag: "USC · Research paper · Why Gradient-Ascent Unlearning Fails",
 status: "COMPLETED",
 blurb:
 "Does Gradient Ascent fail at LLM unlearning because of the algorithm, or just bad hyperparameters? Two-orders-of-magnitude learning-rate sweep on Phi-1.5 + TOFU benchmark.",
 flow: [
   { k: "fine-tune", v: "Phi-1.5 on 4,000 TOFU QA pairs" },
   { k: "unlearn", v: "Gradient Ascent on the forget set" },
   { k: "sweep", v: "Learning rate across 100×", hl: true },
   { k: "measure", v: "Forget vs retain quality" },
   { k: "finding", v: "Both degrade: the failure is structural" },
 ],
 bullets: [
 "Fine-tuned Phi-1.5 on 4,000 QA pairs, then applied Gradient Ascent unlearning",
 "Higher LR → catastrophic degradation on both forget AND retain sets",
 "Confirms entangled LLM representations are the core barrier, tuning alone can't fix selective unlearning",
 ],
 stack: ["Phi-1.5", "TOFU Benchmark", "Gradient Ascent", "PyTorch"],
 metrics: [
 { k: "LR sweep", v: "100×", bar: 0.85 },
 { k: "QA pairs", v: "4,000", bar: 0.7 },
 { k: "verdict", v: "structural", bar: 0.9, ital: true },
 ],
 role: "Research · Solo",
 details: "A graduate research project asking whether Gradient Ascent fails LLM unlearning structurally or just from bad hyperparameters. Two-orders-of-magnitude LR sweep on Phi-1.5 + TOFU. Higher LR degraded both forget and retain sets, pointing to representation entanglement as the real barrier.",
 imgs: ["cover.webp", "screen-1.webp", "screen-2.webp"],
 paper: "tofu-paper.pdf",
 },
 {
 n: "P-06", year: "2025", featured: 5,
 folder: "p-06-alzi",
 coverPos: "contain #ebfce9",
 title: ["Alzi", "Alzheimer's Companion"],
 ital: "Alzi",
 tag: "UC Berkeley AI Hackathon",
 status: "SHIPPED",
 blurb:
 "Full-stack mobile AI app helping Alzheimer's patients maintain independence, real-time memory recall, familiar-voice interaction, daily routine support, plus a complete caregiver dashboard.",
 flow: [
   { k: "see", v: "InsightFace recognizes familiar faces" },
   { k: "recall", v: "Fine-tuned Gemini Pro answers memory questions", hl: true },
   { k: "speak", v: "LMNT clones of family voices" },
   { k: "guide", v: "Daily routines via Google Calendar" },
   { k: "protect", v: "Caregiver dashboard: roles, geofence, SOS" },
 ],
 bullets: [
 "Fine-tuned Gemini Pro + InsightFace + LMNT voice clones of family voices",
 "Caregiver dashboard with role-based access, geofenced alerts, SOS escalation, Google Calendar integration",
 "Demo-ready full-stack app in a hackathon timeframe",
 ],
 stack: ["Flutter", "Gemini Pro", "Firebase", "InsightFace", "LMNT", "Flask"],
 metrics: [
 { k: "voice cloning", v: "LMNT", bar: 0.85 },
 { k: "geofence SOS", v: "✓", bar: 0.9 },
 { k: "users", v: "patients + caregivers", bar: 0.7, ital: true },
 ],
 role: "Full-stack · Voice + Vision",
 details: "Built at the UC Berkeley AI Hackathon for Alzheimer's patients and their caregivers. Family voice clones, face-recognition memory recall, Google Calendar routines, geofenced SOS alerts. The kind of product where the AI has to be invisible.",
 imgs: ["cover.webp"],
 repo: "https://github.com/arshia-shaik/Alzi",
 },
 {
 n: "P-07", year: "2025", featured: 4,
 folder: "p-07-clinical-bias",
 viz: "bias",
 title: ["Bias Detection in", "Clinical LLMs"],
 ital: "Clinical LLMs",
 tag: "USC · Healthcare AI Research",
 status: "COMPLETED",
 blurb:
 "Fine-tuned BioGPT and ClinicalBERT on 40K+ MIMIC-III clinical records, then audited and fixed demographic bias, halving disparity with no accuracy loss.",
 flow: [
   { k: "data", v: "40K+ MIMIC-III clinical records" },
   { k: "fine-tune", v: "BioGPT + ClinicalBERT" },
   { k: "audit", v: "Equalized Odds + parity across 5 groups" },
   { k: "mitigate", v: "ThresholdOptimizer + counterfactual augmentation", hl: true },
   { k: "result", v: "−50% disparity, no accuracy loss" },
 ],
 bullets: [
 "Fairness measured across 5 demographic groups (Equalized Odds + demographic parity)",
 "−50% Equalized-Odds disparity via Fairlearn ThresholdOptimizer + counterfactual augmentation, with no accuracy loss",
 "Reproducible pipeline applicable to any clinical AI in production",
 ],
 stack: ["PyTorch", "BioGPT", "ClinicalBERT", "Fairlearn", "MIMIC-III", "HuggingFace"],
 metrics: [
 { k: "records", v: "40K+", bar: 0.8 },
 { k: "EO disparity", v: "−50%", bar: 0.5, ital: true },
 { k: "groups", v: "5", bar: 0.6 },
 ],
 role: "ML · Healthcare AI",
 details: "Audited two clinical LLMs, BioGPT and ClinicalBERT, across 5 demographic groups on 40K+ MIMIC-III records. Used Fairlearn ThresholdOptimizer + counterfactual augmentation to cut Equalized Odds disparity by ~50%, all reproducible end-to-end.",
 imgs: [],
 repo: "https://github.com/arshia-shaik/LLM-Bias-Detection",
 },
 {
 n: "P-08", year: "2025",
 folder: "p-08-music-genre",
 title: ["Music Genre", "Transformer"],
 ital: "Transformer",
 tag: "USC · Generative AI · Audio",
 status: "COMPLETED",
 blurb:
 "Benchmarked 5 deep-learning architectures for audio genre transfer on GTZAN, Transformer, CycleGAN, StarGAN, VAE, MusicGen.",
 flow: [
   { k: "data", v: "GTZAN genre dataset" },
   { k: "train", v: "Transformer, CycleGAN, StarGAN, VAE, MusicGen" },
   { k: "compare", v: "Genre accuracy after transfer" },
   { k: "winner", v: "Prompt-conditioned MusicGen", hl: true },
   { k: "demo", v: "Gradio app for live genre swap" },
 ],
 bullets: [
 "Prompt-conditioned MusicGen achieved best genre accuracy",
 "Real-time Gradio interface for live audio genre swap",
 "Reproducible baseline for audio GenAI research",
 ],
 stack: ["PyTorch", "CycleGAN", "StarGAN", "MusicGen", "Gradio", "GTZAN"],
 metrics: [
 { k: "models tested", v: "5", bar: 0.7 },
 { k: "winner", v: "MusicGen", bar: 0.95, ital: true },
 { k: "interface", v: "Gradio", bar: 0.6 },
 ],
 role: "Audio AI · Benchmark",
 details: "Compared 5 architectures (Transformer, CycleGAN, StarGAN, VAE, MusicGen) for genre transfer on GTZAN. Prompt-conditioned MusicGen won, and shipped a Gradio interface for live audio genre swap.",
 imgs: ["cover.webp"],
 repo: "https://github.com/arshia-shaik/Music-Genre-Transformation",
 },

 /* ─── FUN / SIDE PROJECT (rendered under its own divider) ─── */
 {
   n: "P-09", year: "2026",
   folder: "p-09-batcrazy",
   kind: "fun",
   title: ["BatCrazy", "Aerial Action Game"],
   ital: "Aerial Action Game",
   tag: "USC · CSCI 526 · Team SNACKD",
   status: "PLAYABLE · GOLD BUILD",
   blurb:
     "A 3D aerial action game built in Unity. Fly a bat through a near-dark forest using echolocation. Find targets, dive on them with a slow-motion projectile mechanic, finish the level before sunrise.",
   flow: [
   { k: "play", v: "Echolocation through a near-dark forest" },
   { k: "enemy AI", v: "Hunters detect, pursue, retaliate", hl: true },
   { k: "crowd", v: "Panic spreads around the campfire" },
   { k: "telemetry", v: "Attack success + time per phase" },
   { k: "iterate", v: "Alpha → Beta → Gold playtests" },
 ],
 bullets: [
     "Built the Hunter AI: humans that detect, pursue, and retaliate against the player",
     "Designed reactive child characters that panic and scatter when attacks miss nearby",
     "Implemented crowd panic-propagation across the Level 1 campfire environment",
     "Engineered the analytics pipeline: infection timestamps, attack success rate, and player time-state distribution across search / target / attack phases",
     "Co-designed 4 game metrics, validated across alpha → beta → gold playtests",
     "Team Captain for SNACKD: 5-person Unity team, 15-week build cycle, 5 public builds shipped (Alpha, Alpha Progress, Beta, Beta Survey, Gold)",
   ],
   stack: ["Unity", "C#", "Game AI", "Analytics", "GitHub Actions"],
   metrics: [
     { k: "team", v: "5" },
     { k: "builds", v: "5", ital: true },
     { k: "playable", v: "in browser" },
   ],
   role: "AI Expert · Team Captain",
   details: "CSCI 526 final project with team SNACKD. Limited-vision echolocation system meets a cinematic slow-motion attack camera. I owned the Hunter AI, the panicking-child behavior, and the analytics pipeline that drove iteration from Alpha → Beta → Gold. Five team members, five builds, fully playable in the browser today.",
   imgs: ["cover.webp", "screen-1.webp", "screen-2.webp"],
   repo: "https://github.com/CSCI-526/main-project-team6_snackd",
   demo: "https://krishna-shetty.github.io/batshitcrazy-gold/",
   demoLabel: "play our game",
 },
];

