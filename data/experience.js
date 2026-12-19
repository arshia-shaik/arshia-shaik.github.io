/* ─── EXPERIENCE, roles, newest first ─────────────────────────────────────
 Each entry:
 slug : unique ID
 role, org, loc
 ts / end : "Jul 2026" style dates, end "Present" for current roles
 current : true for active roles (pulsing dot)
 brief : one-sentence summary
 bullets : accomplishment lines
 stack : tech tags
 metrics : [{k,v}] stats
 logo : (optional) assets/orgs/<file>
 ──────────────────────────────────────────────────────────────────────── */

window.PORTFOLIO = window.PORTFOLIO || {};

window.PORTFOLIO.experiences = [
 {
 slug: "USC-AGENT-26",
 role: "Graduate Researcher, Agent Learning & Evaluation",
 org: "University of Southern California",
 loc: "Los Angeles, CA",
 ts: "Jul 2026", end: "Present",
 current: true,
 brief:
 "Building a way to turn what an agent has learned into something you can measure and check.",
 bullets: [
 "Architecting an evaluation framework where an encoder LLM distills an agent's behavior into a compact description, and a frozen decoder must reproduce unseen behavior from that description alone",
 "Applying RL post-training against the frozen decoder so the encoder and decoder can't collude",
 "Multi-decoder evaluation to verify the knowledge transfers across different models, not just one",
 ],
 stack: ["Python", "PyTorch", "HF Transformers", "TRL", "PEFT", "LoRA", "RL post-training", "Docker", "W&B"],
 metrics: [
 { k: "focus", v: "agent eval" },
 { k: "method", v: "RL post-training" },
 ],
 logo: "assets/orgs/usc.png",
 },
 {
 slug: "KECK-25",
 role: "Graduate Assistant, Software",
 org: "Keck Medicine of USC",
 loc: "Los Angeles, CA",
 ts: "May 2025", end: "May 2026",
 brief:
 "Found a repetitive manual workflow among clinical staff and replaced it with a retrieval-augmented LLM tool they adopted.",
 bullets: [
 "Identified a repetitive manual workflow among non-technical clinical staff",
 "Designed a retrieval-augmented LLM tool (FAISS + FastAPI) that generates structured material on demand from an institutional content library",
 "Owned delivery end to end, from discovery through deployment, and drove adoption by training staff, replacing the manual process",
 ],
 stack: ["Python", "Claude / LLM APIs", "RAG", "FAISS", "FastAPI", "Linux"],
 metrics: [
 { k: "status", v: "adopted" },
 { k: "manual process", v: "replaced" },
 ],
 logo: "assets/orgs/keck.png",
 },
 {
 slug: "USC-VITERBI-25",
 role: "Graduate Research Assistant, Diabetic Retinopathy",
 org: "USC Viterbi School of Engineering",
 loc: "Los Angeles, CA",
 ts: "Jan 2025", end: "May 2025",
 brief:
 "CNN pipelines for automated diabetic-retinopathy screening on retinal fundus images.",
 bullets: [
 "Built CNN screening pipelines on retinal fundus images, reaching 81% accuracy",
 "Owned preprocessing (histogram equalization, green-channel filtering, denoising) and class-imbalance augmentation",
 "Patient-level validation to prevent leakage, with the model tuned to prioritize fewer false negatives",
 ],
 stack: ["Python", "PyTorch", "TensorFlow", "OpenCV", "scikit-learn"],
 metrics: [{ k: "accuracy", v: "81%" }],
 logo: "assets/orgs/usc.png",
 },
 {
 slug: "TECHM-22",
 role: "Software Development Engineer Intern",
 org: "Tech Mahindra",
 loc: "Pune, India",
 ts: "Jul 2022", end: "Sep 2022",
 brief: "Spring Boot services on AWS and a SQL schema built for production load.",
 bullets: [
 "Built Spring Boot services on AWS with caching, making data retrieval 25% faster",
 "Designed a SQL schema for 10,000+ daily transactions, making queries 40% faster",
 ],
 stack: ["Java", "Spring Boot", "AWS", "SQL"],
 metrics: [
 { k: "retrieval", v: "+25%" },
 { k: "queries", v: "+40%" },
 { k: "daily tx", v: "10K+" },
 ],
 logo: "assets/orgs/techm.png",
 },
 {
 slug: "RIZEE-22",
 role: "Cloud Intern",
 org: "MyLearning Plus (RIZEE)",
 loc: "Hyderabad, India",
 ts: "Apr 2022", end: "May 2022",
 brief: "Led a GCP → AWS migration for a platform with 5,000+ daily users.",
 bullets: [
 "Led the GCP → AWS migration (EC2, S3, RDS, CloudWatch), cutting cost by 30%",
 "Moved ML inference to SageMaker, cutting prediction latency by 45%",
 ],
 stack: ["AWS", "GCP", "EC2", "RDS", "SageMaker", "CloudWatch"],
 metrics: [
 { k: "cost", v: "−30%" },
 { k: "latency", v: "−45%" },
 { k: "daily users", v: "5K+" },
 ],
 logo: "assets/orgs/rizee.png",
 },
 {
 slug: "DRDO-21",
 role: "Research Intern",
 org: "DRDL, DRDO (Defence Research & Development Organisation)",
 loc: "Hyderabad, India",
 ts: "Jul 2021", end: "Sep 2021",
 brief: "Radar data fusion and airborne-object classification for defence research.",
 bullets: [
 "Built a Kalman-filter radar data-fusion pipeline that merged tracks and removed duplicate detections",
 "Researched ML models for classifying airborne objects from radar data",
 ],
 stack: ["Python", "Kalman Filter", "Signal Processing", "ML"],
 },
];
