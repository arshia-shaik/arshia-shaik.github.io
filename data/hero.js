/* ─── HERO, identity, contact links, about copy ───────────────────────────
 Edit your name, links, tagline and the "proof" stats here.
 proof : the 3 headline stats in the hero. Keep them short.
 about : paragraphs for the About section.
 ──────────────────────────────────────────────────────────────────────── */

window.PORTFOLIO = window.PORTFOLIO || {};

window.PORTFOLIO.hero = {
 name: ["Arshia Mubias", "Shaik"],
 role: "AI / ML Engineer",
 headline: "LLM agents · evaluation · post-training · clinical AI",
 tagline:
 "I build AI that has to be right: language-model agents, the methods to evaluate them, and tools that clinical staff actually use.",
 locale: "New Jersey · open to relocation",
 status: "Open to full-time AI / ML roles",
 school: "M.S. Computer Science · USC · GPA 3.83",
 grad: "May 2026",
 email: "arshiamubiasshaik@gmail.com",
 github: "https://github.com/arshia-shaik",
 linkedin: "https://www.linkedin.com/in/arshiamubiasshaik",
 medium: "@arshiamubiasshaik",
 mediumUrl: "https://medium.com/@arshiamubiasshaik",
 resumeUrl: "assets/ArshiaShaik_Resume.pdf",
 portrait: "assets/portrait.webp",

 /* the hero terminal types these [command, output] pairs on a loop */
 terminal: [
 ["whoami", "AI/ML engineer · LLM agents, evaluation, post-training"],
 ["make demo", "paperstorm · 1,051 scanned pages processed in 4m43s · verifier caught 183/183 planted false sentences"],
 ["cat impact/keck.log", "RAG tool deployed at Keck Medicine of USC, adopted by clinical staff"],
 ["python eval_fairness.py --model clinicalbert", "equalized-odds disparity: 1.00 → 0.50 · accuracy loss: none"],
 ["git log --oneline -1 instanova", "top build @ google deepmind × instalily · 270M LoRA agent, on-device"],
 ["echo $STATUS", "open to full-time AI/ML roles · NJ · open to relocation"],
 ],

 proof: [
 { v: "Deployed", k: "RAG tool adopted by clinical staff at Keck Medicine of USC" },
 { v: "−50%", k: "fairness disparity in clinical LLMs, 40K+ MIMIC-III records, no accuracy loss" },
 { v: "Top Build", k: "Google DeepMind × InstaLILY, on-device agent on a 270M LoRA model" },
 ],
};

window.PORTFOLIO.about = {
 title: "AI for places where mistakes cost something.",
 body: [
 "I'm an AI/ML engineer focused on large language model agents, how to evaluate them, and how to post-train them, with most of my applied work in healthcare.",
 "At Keck Medicine of USC I noticed clinical staff rebuilding the same material by hand, so I built a retrieval-augmented LLM tool that generates it from the institution's own content library, trained the staff on it, and it replaced the manual process.",
 "On the research side, I fine-tuned clinical language models on 40,000+ MIMIC-III records and cut demographic disparity in half without losing accuracy. I also built CNN screening for diabetic retinopathy, tuned to miss fewer sick patients. Now I'm working on a harder question: how do you measure what an agent has actually learned?",
 "I finished my M.S. in Computer Science at USC in May 2026 (GPA 3.83). I'm based in New Jersey and open to relocating.",
 ],
 facts: [
 ["Now", "Graduate Researcher, Agent Learning & Evaluation, USC"],
 ["Focus", "LLM agents · evaluation · post-training · clinical AI"],
 ["Degree", "M.S. CS, USC · 3.83 GPA · May 2026"],
 ["Based", "New Jersey · open to relocation"],
 ["Certs", "AWS ×2 · GCP · Azure ×2"],
 ],
 quote: "Software helps you work faster. The interesting part is helping people think better.",
};
