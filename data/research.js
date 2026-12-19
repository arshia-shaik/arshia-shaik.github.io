/* ─── RESEARCH / PAPERS ───────────────────────────────────────────────────
 title, venue, year, summary
 status : short badge (IN PROGRESS, COMPLETED)
 project : (optional) project `n` it maps to (opens that project)
 pdf : (optional) path to the paper PDF
 ──────────────────────────────────────────────────────────────────────── */

window.PORTFOLIO = window.PORTFOLIO || {};

window.PORTFOLIO.research = [
 {
 title: "Measuring Transferable Agent Knowledge with Frozen-Decoder Reconstruction",
 venue: "Agent learning research · USC",
 year: "2026",
 status: "IN PROGRESS",
 summary:
 "An encoder LLM compresses an agent's behavior into a description, and a frozen decoder has to reproduce unseen behavior from it. RL post-training blocks collusion, and multiple decoders check that the knowledge transfers across models.",
 },
 {
 title: "Bias Detection & Mitigation in Clinical LLMs",
 venue: "Research paper · USC",
 year: "2025",
 status: "COMPLETED",
 project: "P-07",
 summary:
 "Fine-tuned BioGPT and ClinicalBERT on 40,000+ MIMIC-III records and cut Equalized-Odds disparity by 50% across 5 demographic groups, with no accuracy loss.",
 },
 {
 title: "Machine Unlearning in LLMs: Why Gradient-Ascent Unlearning Fails",
 venue: "Research paper · USC",
 year: "2025",
 status: "COMPLETED",
 project: "P-05",
 pdf: "assets/projects/p-05-tofu/tofu-paper.pdf",
 summary:
 "A two-orders-of-magnitude learning-rate sweep on Phi-1.5 and the TOFU benchmark shows the failure is structural (entangled representations), not just bad hyperparameters.",
 },
];
