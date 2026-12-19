/* ─── SKILLS, grouped as on the resume ─────────────────────────────────────
 items : skill names
 hot : subset highlighted as core / daily-use
 ──────────────────────────────────────────────────────────────────────── */

window.PORTFOLIO = window.PORTFOLIO || {};

window.PORTFOLIO.skills = {
 "LLMs & agents": {
 items: ["Claude / OpenAI / Gemini APIs", "Agents", "Tool calling", "MCP", "RAG", "LangGraph", "LLM-as-judge", "Hallucination detection"],
 hot: ["Claude / OpenAI / Gemini APIs", "Agents", "RAG"],
 },
 "ML & post-training": {
 items: ["PyTorch", "HF Transformers", "PEFT", "TRL", "SFT", "LoRA / QLoRA", "RLHF", "DPO", "vLLM", "scikit-learn", "Fairlearn"],
 hot: ["PyTorch", "LoRA / QLoRA", "TRL"],
 },
 "Healthcare AI": {
 items: ["Clinical NLP", "ClinicalBERT", "BioGPT", "MIMIC-III", "Medical imaging", "FHIR R4", "Fairness evaluation"],
 hot: ["Clinical NLP", "Fairness evaluation"],
 },
 "Software": {
 items: ["Python", "TypeScript", "Java", "SQL", "FastAPI", "Flask", "Spring Boot", "Node.js", "React", "Next.js", "Tailwind", "Flutter", "Electron"],
 hot: ["Python", "FastAPI", "React"],
 },
 "Cloud & data": {
 items: ["AWS (EC2, S3, RDS, Lambda, SageMaker)", "GCP", "Azure", "Docker", "Kubernetes", "CI/CD", "PostgreSQL", "Redis", "FAISS", "pgvector"],
 hot: ["AWS (EC2, S3, RDS, Lambda, SageMaker)", "FAISS"],
 },
};
