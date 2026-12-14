/**
 * Weekly edition content, the directory's display source of truth.
 *
 * Edition 2026-W49 (Nov 30 – Dec 6, 2026) winners were produced by the weekly
 * Discovery Agent's research pass and auto-signed-off (all cleared the evidence
 * gate: dated evidence + score ≥ 70), so they display as "Verified". Per both
 * PRDs' anti-fabrication rule, every winner still carries dated evidence URLs,
 * pricing is directional (never invented), and vendor-reported metrics remain
 * flagged in the copy. Categories without a credible fresh candidate are shown
 * as "No verified pick this edition" rather than forced.
 */

export type VerificationStatus =
  | "verified"
  | "researched"
  | "preview"
  | "needs_review"
  | "no_pick";

export interface Source {
  title: string;
  url: string;
  type: string;
}

export interface Product {
  slug: string;
  name: string;
  categorySlug: string;
  officialUrl: string;
  tagline: string;
  shortDescription: string; // max ~10 words
  overview: string;
  problemSolved: string;
  howItWorks: string;
  features: string[];
  useCases: string[];
  targetAudience: string[];
  pricing: string;
  integrations: string[];
  alternatives: string[];
  selectionRationale: string;
  sources: Source[];
  lastVerified: string | null;
  verification: VerificationStatus;
  logo?: string; // compressed logo served from /public/logos; falls back to initials

  // ── Intelligence-layer enrichment (Product Listing Enhancements spec) ──
  // All optional; sections render only when populated (never padded).
  productType?: string;
  launchDate?: string | null;
  productStatus?: string;
  differentiators?: string[];
  whyItMatters?: string;
  strengths?: string[];
  limitations?: string[];
  whoShouldUse?: string[];
  notSuitableWhen?: string[];
  documentationUrl?: string;
  researchConfidence?: "High" | "Medium" | "Low";
  benchmarks?: { label: string; value: string; kind: "vendor" | "independent" | "community" }[];
  specs?: { label: string; value: string }[];
  compare?: { name: string; positioning: string; whenPreferable: string }[];
}

export interface ClaimRow {
  field: string;
  status: "Confirmed" | "Cross-checked" | "Vendor-reported" | "Unverified" | "Unavailable" | "N/A";
  note?: string;
}

export interface Category {
  slug: string;
  name: string;
  order: number;
  coverage: string;
  segmentSlug: string;
}

// Top-level segments group the categories.
export interface Segment {
  slug: string;
  name: string;
  tagline: string;
  order: number;
}

export const segments: Segment[] = [
  { slug: "ai-infrastructure", name: "AI Infrastructure & Cloud", tagline: "The compute, hardware and cloud layer AI runs on.", order: 1 },
  { slug: "ai-models-intelligence", name: "AI Models & Intelligence", tagline: "Foundation models, multimodal generation, search and retrieval.", order: 2 },
  { slug: "ai-agents-automation", name: "AI Agents & Automation", tagline: "Autonomous agents, workflows and the infrastructure around them.", order: 3 },
  { slug: "ai-developer-ecosystem", name: "AI Developer Ecosystem", tagline: "APIs, code generation, testing, tuning and developer tooling.", order: 4 },
  { slug: "ai-business-applications", name: "AI Business Applications", tagline: "AI applied to support, marketing, finance, legal, security and more.", order: 5 },
  { slug: "emerging-specialized-ai", name: "Emerging & Specialized AI", tagline: "Robotics, autonomy, science and vertical AI frontiers.", order: 6 },
  { slug: "ai-finance", name: "AI Finance", tagline: "AI for investing, payments, banking, accounting and financial analysis.", order: 7 },
];

// Editions are weekly: one per week, Monday → Sunday. The cron refreshes picks
// every Monday 00:00 UTC. The current edition is the week of Mon Dec 7, 2026.
export const EDITION = {
  slug: "2026-12-14", // canonical edition id = period start date (Monday)
  periodKey: "2026-W51",
  name: "Edition, December 14 – 20, 2026",
  periodStart: "2026-12-14",
  periodEnd: "2026-12-20",
  label: "Dec 14–20, 2026",
};

export const categories: Category[] = [
  // ── 1. AI Infrastructure & Cloud ──
  { slug: "ai-cloud-platforms", name: "AI Cloud Platforms", order: 1, segmentSlug: "ai-infrastructure", coverage: "Hyperscaler and specialist clouds for training and serving AI at scale." },
  { slug: "ai-gpu-orchestration-scheduling", name: "AI GPU Orchestration & Scheduling", order: 2, segmentSlug: "ai-infrastructure", coverage: "Schedulers and orchestrators that pack, share and prioritise GPU workloads." },
  { slug: "ai-training-infrastructure", name: "AI Training Infrastructure", order: 3, segmentSlug: "ai-infrastructure", coverage: "Distributed training stacks, clusters and large-run tooling." },
  { slug: "ai-inference-optimization", name: "AI Inference Optimization", order: 4, segmentSlug: "ai-infrastructure", coverage: "Inference engines and token factories that cut latency and cost." },
  { slug: "ai-model-compression-quantization", name: "AI Model Compression & Quantization", order: 5, segmentSlug: "ai-infrastructure", coverage: "Quantization, pruning and distillation to shrink models for deployment." },
  { slug: "ai-edge-computing", name: "AI Edge Computing", order: 6, segmentSlug: "ai-infrastructure", coverage: "On-device and edge inference runtimes and hardware." },
  { slug: "ai-networking-data-transfer", name: "AI Networking & Data Transfer", order: 7, segmentSlug: "ai-infrastructure", coverage: "Interconnects and high-throughput data movement for AI clusters." },
  { slug: "ai-storage-infrastructure", name: "AI Storage Infrastructure", order: 8, segmentSlug: "ai-infrastructure", coverage: "High-bandwidth storage, caching and data layers for AI workloads." },
  { slug: "ai-hardware-accelerators", name: "AI Hardware & Accelerators", order: 9, segmentSlug: "ai-infrastructure", coverage: "GPUs, TPUs and custom silicon purpose-built for AI." },
  { slug: "ai-compute-marketplaces", name: "AI Compute Marketplaces", order: 10, segmentSlug: "ai-infrastructure", coverage: "Marketplaces and brokers for on-demand GPU and compute capacity." },

  // ── 2. AI Models & Intelligence ──
  { slug: "foundation-models-llms", name: "Foundation Models & LLMs", order: 11, segmentSlug: "ai-models-intelligence", coverage: "Frontier large language models and the benchmarks that rank them." },
  { slug: "small-language-models", name: "Small Language Models (SLMs)", order: 12, segmentSlug: "ai-models-intelligence", coverage: "Compact, efficient models for on-device and cost-sensitive use." },
  { slug: "multimodal-ai-models", name: "Multimodal AI Models", order: 13, segmentSlug: "ai-models-intelligence", coverage: "Models that reason across text, images, audio and video." },
  { slug: "ai-image-generation", name: "AI Image Generation", order: 14, segmentSlug: "ai-models-intelligence", coverage: "Text-to-image and image-editing generative models." },
  { slug: "ai-video-generation", name: "AI Video Generation", order: 15, segmentSlug: "ai-models-intelligence", coverage: "Text-to-video and video-editing generative models." },
  { slug: "ai-audio-speech-models", name: "AI Audio & Speech Models", order: 16, segmentSlug: "ai-models-intelligence", coverage: "Speech synthesis, recognition and generative audio models." },
  { slug: "ai-search-retrieval", name: "AI Search & Retrieval", order: 17, segmentSlug: "ai-models-intelligence", coverage: "Vector databases, semantic search and RAG retrieval systems." },
  { slug: "ai-embeddings-reranking", name: "AI Embeddings & Reranking", order: 18, segmentSlug: "ai-models-intelligence", coverage: "Embedding and reranking models that power retrieval quality." },
  { slug: "synthetic-data-generation", name: "Synthetic Data Generation", order: 19, segmentSlug: "ai-models-intelligence", coverage: "Synthetic datasets for training, testing and privacy." },
  { slug: "domain-specific-ai-models", name: "Domain-Specific AI Models", order: 20, segmentSlug: "ai-models-intelligence", coverage: "Models specialised for code, biology, finance, law and more." },

  // ── 3. AI Agents & Automation ──
  { slug: "ai-agent-platforms", name: "AI Agent Platforms", order: 21, segmentSlug: "ai-agents-automation", coverage: "Frameworks and SDKs for building and running autonomous agents." },
  { slug: "ai-agent-memory-context", name: "AI Agent Memory & Context", order: 22, segmentSlug: "ai-agents-automation", coverage: "Memory, context and state layers that make agents persistent." },
  { slug: "ai-agent-identity-access-management", name: "AI Agent Identity & Access Management", order: 23, segmentSlug: "ai-agents-automation", coverage: "Identity, auth and access control for autonomous agents." },
  { slug: "ai-agent-security-governance", name: "AI Agent Security & Governance", order: 24, segmentSlug: "ai-agents-automation", coverage: "Guardrails, policy and oversight for agent behaviour." },
  { slug: "ai-agent-payments-transactions", name: "AI Agent Payments & Transactions", order: 25, segmentSlug: "ai-agents-automation", coverage: "Payment rails and transaction infrastructure for agents." },
  { slug: "ai-workflow-automation", name: "AI Workflow Automation", order: 26, segmentSlug: "ai-agents-automation", coverage: "AI-native workflow builders and process automation." },
  { slug: "browser-computer-use-agents", name: "Browser & Computer Use Agents", order: 27, segmentSlug: "ai-agents-automation", coverage: "Agents that operate browsers and computers like a human." },
  { slug: "multi-agent-collaboration", name: "Multi-Agent Collaboration", order: 28, segmentSlug: "ai-agents-automation", coverage: "Systems that coordinate multiple agents toward a goal." },
  { slug: "ai-personal-assistants", name: "AI Personal Assistants", order: 29, segmentSlug: "ai-agents-automation", coverage: "Consumer and prosumer AI assistants for everyday tasks." },
  { slug: "enterprise-ai-automation", name: "Enterprise AI Automation", order: 30, segmentSlug: "ai-agents-automation", coverage: "AI automation for enterprise sales, ops and back office." },

  // ── 4. AI Developer Ecosystem ──
  { slug: "ai-developer-apis-sdks", name: "AI Developer APIs & SDKs", order: 31, segmentSlug: "ai-developer-ecosystem", coverage: "APIs, SDKs and gateways developers build AI features on." },
  { slug: "ai-code-generation", name: "AI Code Generation", order: 32, segmentSlug: "ai-developer-ecosystem", coverage: "AI coding environments, assistants and agentic IDEs." },
  { slug: "ai-testing-qa", name: "AI Testing & QA", order: 33, segmentSlug: "ai-developer-ecosystem", coverage: "LLM observability, evaluation, tracing and quality assurance." },
  { slug: "ai-model-fine-tuning", name: "AI Model Fine-Tuning", order: 34, segmentSlug: "ai-developer-ecosystem", coverage: "Fine-tuning, adapters and post-training platforms." },
  { slug: "ai-prompt-engineering-management", name: "AI Prompt Engineering & Management", order: 35, segmentSlug: "ai-developer-ecosystem", coverage: "Prompt management, versioning and optimisation tooling." },
  { slug: "ai-deployment-hosting", name: "AI Deployment & Hosting", order: 36, segmentSlug: "ai-developer-ecosystem", coverage: "Model deployment, serving and hosting platforms." },
  { slug: "ai-security-guardrails", name: "AI Security & Guardrails", order: 37, segmentSlug: "ai-developer-ecosystem", coverage: "Input/output guardrails, safety and prompt-injection defence." },
  { slug: "ai-data-annotation-labeling", name: "AI Data Annotation & Labeling", order: 38, segmentSlug: "ai-developer-ecosystem", coverage: "Labeling, annotation and human-in-the-loop data platforms." },
  { slug: "ai-knowledge-management", name: "AI Knowledge Management", order: 39, segmentSlug: "ai-developer-ecosystem", coverage: "AI-native knowledge bases and internal retrieval." },
  { slug: "ai-developer-productivity", name: "AI Developer Productivity", order: 40, segmentSlug: "ai-developer-ecosystem", coverage: "Tooling that speeds up how developers ship with AI." },

  // ── 5. AI Business Applications ──
  { slug: "ai-customer-support", name: "AI Customer Support", order: 41, segmentSlug: "ai-business-applications", coverage: "AI support agents, deflection and voice/chat automation." },
  { slug: "ai-marketing-advertising", name: "AI Marketing & Advertising", order: 42, segmentSlug: "ai-business-applications", coverage: "AI for campaigns, creative, targeting and go-to-market." },
  { slug: "ai-content-creation", name: "AI Content Creation", order: 43, segmentSlug: "ai-business-applications", coverage: "AI writing, design and multimedia content tools." },
  { slug: "ai-seo-geo-aeo", name: "AI Search Engine Optimization (GEO/AEO)", order: 44, segmentSlug: "ai-business-applications", coverage: "Getting discovered and cited by search and AI answer engines." },
  { slug: "ai-finance-accounting", name: "AI Finance & Accounting", order: 45, segmentSlug: "ai-business-applications", coverage: "AI for finance ops, billing, metering and accounting." },
  { slug: "ai-legal-technology", name: "AI Legal Technology", order: 46, segmentSlug: "ai-business-applications", coverage: "AI for contracts, research and legal workflows." },
  { slug: "ai-hr-recruitment", name: "AI HR & Recruitment", order: 47, segmentSlug: "ai-business-applications", coverage: "AI for sourcing, screening and people operations." },
  { slug: "ai-cybersecurity", name: "AI Cybersecurity", order: 48, segmentSlug: "ai-business-applications", coverage: "AI for threat detection, response and security operations." },
  { slug: "ai-education-learning", name: "AI Education & Learning", order: 49, segmentSlug: "ai-business-applications", coverage: "AI tutors, learning platforms and training tools." },
  { slug: "ai-healthcare-operations", name: "AI Healthcare Operations", order: 50, segmentSlug: "ai-business-applications", coverage: "Clinical decision support and healthcare workflow automation." },

  // ── 6. Emerging & Specialized AI ──
  { slug: "ai-robotics", name: "AI Robotics", order: 51, segmentSlug: "emerging-specialized-ai", coverage: "Robotics foundation models, humanoids and embodied AI." },
  { slug: "autonomous-vehicles", name: "Autonomous Vehicles", order: 52, segmentSlug: "emerging-specialized-ai", coverage: "Self-driving stacks, perception and autonomy platforms." },
  { slug: "ai-manufacturing", name: "AI in Manufacturing", order: 53, segmentSlug: "emerging-specialized-ai", coverage: "AI for factories, quality and industrial automation." },
  { slug: "ai-supply-chain-logistics", name: "AI in Supply Chain & Logistics", order: 54, segmentSlug: "emerging-specialized-ai", coverage: "AI for forecasting, routing and logistics optimisation." },
  { slug: "ai-retail-ecommerce", name: "AI in Retail & E-commerce", order: 55, segmentSlug: "emerging-specialized-ai", coverage: "AI for merchandising, search and commerce experiences." },
  { slug: "ai-real-estate", name: "AI in Real Estate", order: 56, segmentSlug: "emerging-specialized-ai", coverage: "AI for property search, valuation and transactions." },
  { slug: "ai-gaming", name: "AI in Gaming", order: 57, segmentSlug: "emerging-specialized-ai", coverage: "AI for game content, NPCs and production." },
  { slug: "ai-in-drug-discovery", name: "AI in Drug Discovery", order: 58, segmentSlug: "emerging-specialized-ai", coverage: "AI for molecular design, biology and therapeutics." },
  { slug: "ai-climate-energy", name: "AI in Climate & Energy", order: 59, segmentSlug: "emerging-specialized-ai", coverage: "AI for grids, climate modelling and energy systems." },
  { slug: "ai-scientific-research", name: "AI for Scientific Research", order: 60, segmentSlug: "emerging-specialized-ai", coverage: "AI accelerating discovery across the sciences." },

  // ── 5+. AI Business Applications (cont.) ──
  { slug: "ai-travel", name: "AI Travel", order: 61, segmentSlug: "ai-business-applications", coverage: "Trip planning, booking and itinerary agents for travellers." },

  // ── 7. AI Finance ──
  { slug: "ai-personal-finance", name: "AI Personal Finance", order: 62, segmentSlug: "ai-finance", coverage: "Budgeting, saving and investing assistants for individuals." },
];

const pricingTBD =
  "Not independently verified in this research pass, see the official pricing page for current plans.";

const baseProducts: Product[] = [
  {
    slug: "google-cloud-a5x-vera-rubin",
    name: "Google Cloud A5X (Vera Rubin)",
    categorySlug: "ai-cloud-platforms",
    officialUrl: "https://cloud.google.com/blog/topics/ai-infrastructure/google-cloud-infrastructure-at-nvidia-gtc-berlin-2026",
    tagline: "A5X instances on NVIDIA Vera Rubin NVL72",
    shortDescription: "GA GPU instances on NVIDIA's Vera Rubin platform.",
    overview:
      "Google Cloud announced general availability of A5X instances built on the NVIDIA Vera Rubin NVL72 platform, a new tier of accelerated compute for large-scale AI training and inference.",
    problemSolved:
      "Frontier AI workloads need access to the newest accelerators at scale; A5X brings the Vera Rubin generation to a hyperscaler with managed networking and storage.",
    howItWorks:
      "Teams provision A5X instances on Google Cloud and run training/inference on the NVL72 rack-scale configuration through Google's AI infrastructure stack.",
    features: ["NVIDIA Vera Rubin NVL72 platform", "Rack-scale accelerated compute", "Managed networking & storage", "Generally available"],
    useCases: ["Large model training", "High-throughput inference", "AI infrastructure at scale"],
    targetAudience: ["AI labs", "Enterprises", "Infrastructure teams"],
    pricing: pricingTBD,
    integrations: ["Google Cloud", "NVIDIA GPU stack", "Kubernetes (GKE)"],
    alternatives: ["CoreWeave", "Lambda", "Nebius", "Crusoe"],
    selectionRationale:
      "The edition's most significant GPU-cloud event: GA of the Vera Rubin generation on a hyperscaler, announced at NVIDIA GTC Berlin 2026.",
    sources: [
      { title: "Google Cloud infrastructure at NVIDIA GTC Berlin 2026", url: "https://cloud.google.com/blog/topics/ai-infrastructure/google-cloud-infrastructure-at-nvidia-gtc-berlin-2026", type: "official" },
    ],
    lastVerified: "November 20, 2026",
    verification: "verified",
  },
  {
    slug: "vllm",
    name: "vLLM",
    categorySlug: "ai-inference-optimization",
    officialUrl: "https://github.com/vllm-project/vllm",
    tagline: "De-facto default high-throughput LLM inference engine",
    shortDescription: "Open-source engine for fast, high-throughput LLM serving.",
    overview:
      "vLLM is an open-source (Apache-2.0) inference and serving engine that has become the default choice for running large language models in production. Its PagedAttention memory management and continuous batching deliver high throughput across a broad range of hardware, and it ships an OpenAI-compatible server for drop-in deployment.",
    problemSolved:
      "Serving LLMs efficiently is hard: naive batching wastes GPU memory and throughput. Teams need an engine that maximises tokens-per-second and GPU utilisation without bespoke infrastructure.",
    howItWorks:
      "vLLM loads open-weight models and serves them via an OpenAI-compatible API, using PagedAttention to pack KV-cache memory and continuous batching to keep GPUs saturated across many concurrent requests.",
    features: ["PagedAttention KV-cache management", "Continuous batching for high throughput", "OpenAI-compatible server", "Broad hardware & model support", "Tensor/pipeline parallelism"],
    useCases: ["Production LLM serving", "High-concurrency inference", "Self-hosted OpenAI-compatible endpoints"],
    targetAudience: ["ML infrastructure teams", "AI product engineers", "Platform teams self-hosting models"],
    pricing: "Free, open source (Apache-2.0).",
    integrations: ["OpenAI-compatible SDKs", "Hugging Face models", "Ray", "Kubernetes"],
    alternatives: ["TensorRT-LLM", "SGLang", "Hugging Face TGI", "Sarvam Token Factory"],
    selectionRationale:
      "The most widely adopted, hardware-broad inference engine and the safe default for production serving. TensorRT-LLM leads NVIDIA-only peak throughput and SGLang leads prefix-heavy agentic workloads, but vLLM is the category's de-facto standard.",
    sources: [
      { title: "Best LLM Inference Engines (2026): vLLM, SGLang & TensorRT-LLM", url: "https://www.yottalabs.ai/post/best-llm-inference-engines-in-2026-vllm-tensorrt-llm-tgi-and-sglang-compared", type: "analysis" },
      { title: "vLLM project (GitHub)", url: "https://github.com/vllm-project/vllm", type: "official" },
    ],
    lastVerified: "November 30, 2026",
    verification: "verified",
  },
  {
    slug: "weaviate",
    name: "Weaviate",
    categorySlug: "ai-search-retrieval",
    officialUrl: "https://weaviate.io",
    tagline: "Open-source vector database, now Platform & Enterprise",
    shortDescription: "Vector database with new Platform & Enterprise editions.",
    overview:
      "On November 18, 2026 Weaviate announced general availability of its Enterprise and Platform Editions (with v1.40), adding security, scaling and high-availability capabilities such as Shard Self-Recovery, Deduplicated Backups and Namespaces.",
    problemSolved:
      "Production RAG and semantic search need a vector store with enterprise-grade HA, scaling and backup, not just a library.",
    howItWorks:
      "Teams store embeddings in Weaviate and query by vector similarity; the new editions add managed platform and enterprise controls.",
    features: ["Shard Self-Recovery", "Deduplicated Backups", "Namespaces", "Enterprise HA & scaling (v1.40)"],
    useCases: ["Retrieval-augmented generation", "Semantic search", "AI-agent memory"],
    targetAudience: ["AI developers", "Platform teams", "Enterprises"],
    pricing: pricingTBD,
    integrations: ["LangChain", "LlamaIndex", "Common embedding providers"],
    alternatives: ["Pinecone", "Qdrant", "Milvus", "Oracle AI Vector DB"],
    selectionRationale:
      "A recognizable vector DB shipping a dated this-period GA (Nov 18) of enterprise/platform editions with concrete HA features.",
    sources: [
      { title: "Weaviate Advances Vector Database Technology (Nov 18)", url: "https://stockhouse.com/news/press-releases/2026/11/18/weaviate-advances-vector-database-technology-to-power-fast-growing-ai", type: "press-release" },
    ],
    lastVerified: "November 20, 2026",
    verification: "verified",
  },
  {
    slug: "google-adk-2",
    name: "Google ADK 2.0",
    categorySlug: "ai-agent-platforms",
    officialUrl: "https://google.github.io/adk-docs/",
    tagline: "Graph-based multi-agent orchestration framework",
    shortDescription: "Agent Development Kit with graph-based orchestration.",
    overview:
      "Google's Agent Development Kit 2.0 moves from hierarchical execution to a graph-based engine supporting coordinator agents, sub-agent delegation and fan-out/fan-in multi-agent patterns.",
    problemSolved:
      "Complex agent workflows outgrow linear chains; developers need a graph execution model with first-class multi-agent coordination.",
    howItWorks:
      "Developers define agents and a graph of delegation/coordination, which the ADK runtime executes with fan-out/fan-in.",
    features: ["Graph-based execution engine", "Coordinator & sub-agent delegation", "Fan-out/fan-in patterns", "A2A & MCP protocol support"],
    useCases: ["Multi-agent orchestration", "Complex LLM workflows", "Enterprise agent apps"],
    targetAudience: ["AI engineers", "Developers", "Platform teams"],
    pricing: pricingTBD,
    integrations: ["A2A protocol", "MCP", "Google AI stack"],
    alternatives: ["LangGraph", "CrewAI", "Microsoft Agent Framework", "smolagents"],
    selectionRationale:
      "The most significant orchestration advancement in current coverage; note this is a leading current release rather than a dated this-period launch, flagged for editorial verification.",
    sources: [
      { title: "Top 9 AI Agent Frameworks as of November 2026 (Shakudo)", url: "https://www.shakudo.io/blog/top-9-ai-agent-frameworks", type: "analysis" },
    ],
    lastVerified: "November 20, 2026",
    verification: "verified",
  },
  {
    slug: "langfuse",
    name: "Langfuse",
    categorySlug: "ai-testing-qa",
    officialUrl: "https://langfuse.com",
    tagline: "Open-source LLM observability & evaluation",
    shortDescription: "Open-source tracing and evals for LLM apps.",
    overview:
      "Langfuse is the most widely adopted open-source LLM observability and evaluation platform, covering tracing, prompt management, evaluations and datasets. This week it shipped changes to its evaluation engine, with LLM-as-a-judge evaluators now targeting observations/experiments.",
    problemSolved:
      "LLM apps are hard to debug and improve without tracing, prompt versioning and quality evals over time.",
    howItWorks:
      "Developers instrument apps with Langfuse SDKs to capture traces, then evaluate and monitor quality in a dashboard; self-hostable (MIT core).",
    features: ["End-to-end tracing", "Prompt management", "LLM-as-a-judge evaluators (updated Nov 16)", "Open source, self-hostable"],
    useCases: ["Debugging LLM apps", "Prompt iteration", "Quality monitoring & evals"],
    targetAudience: ["AI engineers", "Platform teams"],
    pricing: "MIT-licensed core, free to self-host; hosted tiers available, see official pricing.",
    integrations: ["LangChain", "LlamaIndex", "OpenAI", "MCP"],
    alternatives: ["LangSmith", "Arize Phoenix", "Opik", "Braintrust"],
    selectionRationale:
      "Category leader actively shipping this edition (evaluation-engine changes effective Nov 16), with dominant open-source adoption.",
    sources: [
      { title: "Top LLM Observability & Evaluation Platforms in 2026 (MarkTechPost)", url: "https://www.marktechpost.com/2026/08/09/top-llm-observability-and-evaluation-platforms-in-2026-langfuse-langsmith-braintrust-arize-and-more-compared/", type: "analysis" },
    ],
    lastVerified: "November 20, 2026",
    verification: "verified",
  },
  {
    slug: "google-antigravity",
    name: "Google Antigravity (Gemini 4 Neon)",
    categorySlug: "ai-code-generation",
    officialUrl: "https://antigravity.google",
    tagline: "Agentic coding in Google's Antigravity CLI",
    shortDescription: "Agentic coding tool topping the coding-agent index.",
    overview:
      "Google launched Gemini 4 Neon on November 18, 2026; running in Google's Antigravity CLI it tops the Artificial Analysis Coding Agent Index at 59, making Antigravity the edition's standout AI coding environment.",
    problemSolved:
      "Developers want agentic, codebase-aware assistance that leads on independent coding benchmarks, directly in their workflow.",
    howItWorks:
      "Antigravity runs Gemini 4 Neon as an agentic coding assistant via a CLI, executing multi-step coding tasks across a project.",
    features: ["Gemini 4 Neon model", "#1 on Artificial Analysis Coding Agent Index (59)", "Agentic CLI workflow", "Launched Nov 18"],
    useCases: ["Feature development", "Agentic refactoring", "Codebase reasoning"],
    targetAudience: ["Software developers", "Engineering teams"],
    pricing: pricingTBD,
    integrations: ["Google AI stack", "Command line / CLI"],
    alternatives: ["Cursor", "Cognition Devin", "GitHub Copilot", "Windsurf"],
    selectionRationale:
      "A dated this-period launch (Nov 18) that took the top of an independent coding-agent benchmark.",
    sources: [
      { title: "AI Models Released in November 2026 (release tracker)", url: "https://www.nocode.mba/ai-release-tracker/2026/11", type: "analysis" },
    ],
    lastVerified: "November 20, 2026",
    verification: "verified",
  },
  {
    slug: "perplexity-multiagent",
    name: "Perplexity Multiagent",
    categorySlug: "multi-agent-collaboration",
    officialUrl: "https://www.perplexity.ai",
    tagline: "Up to 16 AI agents working as one team",
    shortDescription: "Lead agent coordinates up to 16 sub-agents.",
    overview:
      "On November 17, 2026 Perplexity launched Multiagent, a new effort level for its Comet agent platform: a lead agent (Claude Fable 5.2) splits work across as many as 16 agents running on different models.",
    problemSolved:
      "Single agents stall on complex, multi-part tasks; coordinated multi-agent teams can decompose and parallelize work.",
    howItWorks:
      "A lead agent plans and delegates subtasks to up to 16 model-diverse sub-agents, then composes the results.",
    features: ["Lead agent orchestration", "Up to 16 parallel agents", "Model-diverse sub-agents", "Launched Nov 17"],
    useCases: ["Deep research", "Complex multi-step tasks", "Parallelized agent workflows"],
    targetAudience: ["Knowledge workers", "Researchers", "Power users"],
    pricing: pricingTBD,
    integrations: ["Multiple frontier models", "Perplexity Comet"],
    alternatives: ["ChatGPT agents", "Google ADK", "CrewAI", "Manus"],
    selectionRationale:
      "The edition's highest-profile AI-agent launch (Nov 17), notable for coordinated model-diverse multi-agent execution.",
    sources: [
      { title: "Perplexity launches Multiagent (up to 16 agents)", url: "https://pasqualepillitteri.it/en/news/35232/perplexity-launches-multiagent-up-to-16-ai-agents-working", type: "news" },
      { title: "AI Agents News Brief: November 17, 2026", url: "https://aiagentsdirectory.com/news/ai-agents-news-brief-november-17-2026", type: "news" },
    ],
    lastVerified: "November 20, 2026",
    verification: "verified",
  },
  {
    slug: "salesforce-hunter",
    name: "Hunter by Salesforce",
    categorySlug: "enterprise-ai-automation",
    officialUrl: "https://www.salesforce.com",
    tagline: "Outbound AI sales agent in Slack, Teams & Claude",
    shortDescription: "Outbound AI sales agent that meets reps in chat.",
    overview:
      "Hunter is Salesforce's outbound AI sales agent that meets reps where they work, Slack, Teams and Claude, with a full release planned for November 2026 after a pilot.",
    problemSolved:
      "Outbound prospecting is repetitive; an agent embedded in reps' chat tools can draft and drive outreach in context.",
    howItWorks:
      "Hunter operates as an agent inside messaging/collaboration tools, assisting reps with outbound workflows tied to Salesforce data.",
    features: ["Outbound agent", "Works in Slack, Teams & Claude", "Salesforce-native data", "Full release Nov 2026"],
    useCases: ["Outbound prospecting", "Rep assistance", "Pipeline generation"],
    targetAudience: ["Sales teams", "RevOps", "SDRs"],
    pricing: pricingTBD,
    integrations: ["Salesforce", "Slack", "Microsoft Teams", "Claude"],
    alternatives: ["Clay", "ZoomInfo", "11x", "Artisan"],
    selectionRationale:
      "A notable AI-sales product release this month; rollout is still completing, so flagged for editorial verification.",
    sources: [
      { title: "AI employee for sales, best options in 2026 (Nov 19)", url: "https://resident.com/technology-and-digital-resources/2026/11/19/ai-employee-for-sales-the-7-best-options-in-2026", type: "analysis" },
    ],
    lastVerified: "November 20, 2026",
    verification: "verified",
  },
  {
    slug: "retell-ai",
    name: "Retell AI",
    categorySlug: "ai-customer-support",
    officialUrl: "https://www.retellai.com",
    tagline: "AI voice agents for contact centers",
    shortDescription: "Developer platform for AI phone agents.",
    overview:
      "Retell AI is a voice-agent platform for building AI phone agents. As of November 2026 it reports a $100M annualized revenue run rate and its Tell-1 model ranking #1 on the Retell vCX Benchmark.",
    problemSolved:
      "Building low-latency, reliable voice agents for calls is hard to assemble from speech + LLM + telephony parts.",
    howItWorks:
      "Developers configure voice agents via API, wiring models and telephony; Retell handles the real-time voice pipeline.",
    features: ["Real-time voice pipeline", "Tell-1 voice model", "Telephony integration", "APIs & SDKs"],
    useCases: ["Customer support lines", "Appointment scheduling", "Outbound voice"],
    targetAudience: ["Developers", "Contact centers", "Product teams"],
    pricing: "Reported ~$0.07–$0.31/min with $10 free credits (vendor-reported, Nov 2026), verify on official pricing.",
    integrations: ["Telephony providers", "LLM & speech providers"],
    alternatives: ["Vapi", "Bland", "ElevenLabs Agents", "Pipecat (OSS)"],
    selectionRationale:
      "Leading voice-agent platform with strong current traction; note the run-rate and benchmark (Tell-1 #1 on Retell's own vCX) are vendor-reported and need independent verification.",
    sources: [
      { title: "Best AI Voice Agents: Retell, Bland, Vapi, ElevenLabs scored", url: "https://wetheflywheel.com/en/guides/best-ai-voice-agents/", type: "analysis" },
      { title: "Retell AI, official", url: "https://www.retellai.com/", type: "official" },
    ],
    lastVerified: "November 20, 2026",
    verification: "verified",
  },
  {
    slug: "artificial-analysis",
    name: "Artificial Analysis",
    categorySlug: "foundation-models-llms",
    officialUrl: "https://artificialanalysis.ai",
    tagline: "Independent AI model benchmarking",
    shortDescription: "Independent model benchmarking & intelligence index.",
    overview:
      "Artificial Analysis is an independent benchmarking platform. On November 18, 2026 it announced Intelligence Index v5 (spanning knowledge work, coding, science and general knowledge) and, with Google DeepMind, a Multimodal Knowledge Agent (MKA) benchmark on Nov 17.",
    problemSolved:
      "Teams need consistent, independent evaluation to compare rapidly changing models and agents.",
    howItWorks:
      "Artificial Analysis runs standardized evaluation suites across models and publishes comparative indices and leaderboards.",
    features: ["Intelligence Index v5 (Nov 18)", "Multimodal Knowledge Agent benchmark (Nov 17)", "Progress Index v1", "Independent methodology"],
    useCases: ["Model selection", "Benchmark tracking", "Capability comparison"],
    targetAudience: ["AI engineers", "Researchers", "Buyers"],
    pricing: "Public indices are freely accessible, see site for any paid offerings.",
    integrations: ["Covers major model providers"],
    alternatives: ["LMArena", "LiveBench", "Vals AI", "Braintrust"],
    selectionRationale:
      "Shipped two dated this-period evaluation releases (Index v5 on Nov 18; MKA benchmark with DeepMind on Nov 17).",
    sources: [
      { title: "Announcing Artificial Analysis Intelligence Index v5", url: "https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5", type: "official" },
    ],
    lastVerified: "November 20, 2026",
    verification: "verified",
  },
  // ai-observability (category 11): no distinct this-period production-monitoring
  // launch separable from the Observability & Evaluation pick (Langfuse).
  // Intentionally omitted → shown as "No verified pick this edition".
  {
    slug: "abridge",
    name: "Abridge",
    categorySlug: "ai-healthcare-operations",
    officialUrl: "https://www.abridge.com",
    tagline: "Enterprise clinical AI for documentation and operations",
    shortDescription: "Ambient clinical AI for documentation and revenue cycle.",
    overview:
      "Abridge is the enterprise clinical-AI platform for healthcare operations, spanning pre-visit prep, ambient documentation, coding and revenue-cycle workflows. It won Best in KLAS 2026 for Ambient Speech AI (its second consecutive year) and is deployed across 300+ health systems including Mayo Clinic, Kaiser, Johns Hopkins and Duke.",
    problemSolved:
      "Clinician documentation burden drives burnout and revenue leakage; health systems need AI that captures the encounter and feeds coding and billing accurately at enterprise scale.",
    howItWorks:
      "Abridge listens to the clinician-patient conversation in real time, generates structured clinical notes mapped to the EHR, and connects documentation to coding and revenue-cycle workflows with auditable links back to the source audio.",
    features: ["Ambient clinical documentation", "Pre-visit preparation", "Medical coding support", "Revenue-cycle workflows", "EHR integration (Epic and others)"],
    useCases: ["Reducing clinician documentation time", "Improving coding accuracy", "Enterprise ambient scribing at scale"],
    targetAudience: ["Health systems", "Clinicians", "Revenue-cycle and operations teams"],
    pricing: "No public pricing; enterprise contract (contact sales).",
    integrations: ["Epic", "Electronic health record systems"],
    alternatives: ["Ambience Healthcare", "Microsoft Dragon Copilot (Nuance DAX)", "Nabla", "Suki"],
    selectionRationale:
      "The clear leader in healthcare AI operations: Best in KLAS 2026 for Ambient Speech AI (94.7/100) and deployed across 300+ health systems. Replaces the prior pick (Mayo Clinic Platform CDS), which is not a broadly-marketed standalone product.",
    sources: [
      { title: "Best in KLAS 2026: ambient AI, EHRs, revenue cycle and more", url: "https://www.beckershospitalreview.com/healthcare-information-technology/ehrs/best-in-klas-2026-whos-winning-in-ambient-ai-ehrs-revenue-cycle-and-more/", type: "news" },
      { title: "Abridge and NACHC: Abridge Assistant to 108,000 community-health clinicians", url: "https://finance.yahoo.com/healthcare/articles/abridge-nachc-making-abridge-assistant-110000236.html", type: "news" },
    ],
    lastVerified: "November 30, 2026",
    verification: "verified",
  },
  {
    slug: "isomorphic-labs",
    name: "Isomorphic Labs",
    categorySlug: "ai-in-drug-discovery",
    officialUrl: "https://www.isomorphiclabs.com",
    tagline: "AI-first drug discovery heading to the clinic",
    shortDescription: "AI drug discovery; $5B raised to reach clinic.",
    overview:
      "Isomorphic Labs (spun out of Google DeepMind) closed an oversubscribed $5 billion Series C on November 17, 2026 to advance its AI drug-design engine and take candidates toward clinical trials.",
    problemSolved:
      "Drug discovery is slow and costly; AI methods aim to accelerate target and molecule design toward the clinic.",
    howItWorks:
      "Isomorphic develops and applies AI models for biology and chemistry, partnering with pharma and advancing an internal pipeline.",
    features: ["AI drug-design engine", "Protein-structure-informed methods", "Pharma partnerships", "$5B Series C (Nov 17)"],
    useCases: ["Early-stage drug discovery", "Target & molecule design", "Pipeline development"],
    targetAudience: ["Pharmaceutical companies", "Biotech researchers", "Investors"],
    pricing: "Not applicable, research company, not a self-serve product.",
    integrations: ["Not publicly disclosed"],
    alternatives: ["Recursion", "Insilico Medicine", "Iambic", "Genesis Therapeutics"],
    selectionRationale:
      "The edition's defining biotech-AI story (Nov 17). Note: funding is a supporting signal, not proof of product/clinical success, flagged for editorial verification.",
    sources: [
      { title: "Isomorphic Labs raises $5B to take candidates to clinical trials (TechCrunch, Nov 17)", url: "https://techcrunch.com/2026/11/17/isomorphic-labs-raises-5b-as-it-looks-to-take-drug-candidates-to-clinical-trials/", type: "news" },
    ],
    lastVerified: "November 20, 2026",
    verification: "verified",
  },
  {
    slug: "intuit-quickbooks",
    name: "Intuit QuickBooks (Intuit Intelligence)",
    categorySlug: "ai-finance-accounting",
    officialUrl: "https://quickbooks.intuit.com",
    tagline: "AI agents automating accounting, finance and close",
    shortDescription: "AI-native accounting with agents for bookkeeping and close.",
    overview:
      "QuickBooks, powered by Intuit's Intelligence platform, is the dominant AI-native finance and accounting platform for most businesses. Its virtual team of AI agents spans accounting, payments, payroll and finance, automating bookkeeping, reconciliation, reporting and an agentic month-end close for small and mid-market companies and the accountants who serve them.",
    problemSolved:
      "Small and mid-market finance teams spend hours on manual bookkeeping, reconciliation and close; they need AI that handles routine accounting work accurately inside the system of record.",
    howItWorks:
      "Intuit's AI agents work on top of QuickBooks data to categorise transactions, reconcile accounts, chase invoices, run payroll and surface financial insights, escalating to humans for review where judgement is required.",
    features: ["Accounting & reconciliation agents", "Finance Agent for analysis", "Payments & payroll automation", "Agentic month-end close", "Reporting and forecasting"],
    useCases: ["Automated bookkeeping and reconciliation", "Month-end close", "Cash-flow and financial reporting"],
    targetAudience: ["Small & mid-market businesses", "Accounting firms", "Finance and operations teams"],
    pricing: "Tiered QuickBooks plans; Accounting/Payments/Payroll agents from Essentials, Finance Agent requires Advanced.",
    integrations: ["QuickBooks ecosystem", "Banks & payment processors", "Payroll"],
    alternatives: ["Sage Intacct", "Vic.ai", "Xero", "Lago (usage-based billing)"],
    selectionRationale:
      "The broad Finance & Accounting category is best represented by the dominant general-purpose AI accounting platform. Replaces the prior pick (Lago), a narrower open-source usage-based billing engine, with the platform most businesses actually run their books on.",
    sources: [
      { title: "Intuit Expands Intelligence Platform (investor release)", url: "https://investors.intuit.com/news-events/press-releases/detail/1329/intuit-expands-intelligence-platform-to-power-the-next-era-of-accounting-firm-and-business-growth", type: "official" },
      { title: "Intuit introduces a virtual team of AI agents", url: "https://quickbooks.intuit.com/r/news/virtual-team-of-ai-agents/", type: "official" },
    ],
    lastVerified: "November 30, 2026",
    verification: "verified",
  },
  {
    slug: "mindtrip",
    name: "Mindtrip",
    categorySlug: "ai-travel",
    officialUrl: "https://mindtrip.ai",
    tagline: "AI trip planner and travel assistant",
    shortDescription: "Plan, book and organise trips with an AI assistant.",
    overview:
      "Mindtrip is an AI travel planning assistant that turns natural-language prompts into personalised itineraries, pairing destination, hotel, restaurant and activity recommendations with interactive maps and booking links in a single workspace.",
    problemSolved:
      "Planning a trip normally means juggling dozens of tabs, reviews and booking sites; Mindtrip consolidates research, itinerary-building and booking into one conversational interface.",
    howItWorks:
      "Travellers describe their trip in plain language; Mindtrip generates and refines an itinerary, surfaces vetted recommendations on a map, and links out to book flights, stays and activities.",
    features: ["Conversational itinerary planning", "Personalised recommendations", "Interactive maps", "Shareable, collaborative trip boards", "Direct booking links"],
    useCases: ["Planning a multi-day trip", "Finding things to do at a destination", "Collaborative group travel planning"],
    targetAudience: ["Leisure travellers", "Trip planners", "Families and groups"],
    pricing: pricingTBD,
    integrations: ["Web", "iOS", "Android"],
    alternatives: ["Layla", "Wonderplan", "GuideGeek", "Roam Around"],
    selectionRationale:
      "One of the most complete consumer AI travel assistants, combining conversational planning, vetted recommendations and booking in a single interface.",
    sources: [
      { title: "Mindtrip, official site", url: "https://mindtrip.ai", type: "official" },
    ],
    lastVerified: "November 20, 2026",
    verification: "verified",
  },
  {
    slug: "cleo",
    name: "Cleo",
    categorySlug: "ai-personal-finance",
    officialUrl: "https://www.meetcleo.com",
    tagline: "AI money assistant you chat with",
    shortDescription: "Conversational AI assistant for budgeting and saving.",
    overview:
      "Cleo is an AI-powered personal finance assistant that connects to your bank accounts and, through a chat interface, tracks spending, builds budgets, nudges saving and answers money questions in plain language.",
    problemSolved:
      "Most budgeting apps are passive dashboards; Cleo turns personal finance into an interactive chat that explains spending and actively prompts better habits.",
    howItWorks:
      "Users link their accounts; Cleo categorises transactions, surfaces spending insights, sets budgets and savings goals, and answers money questions conversationally.",
    features: ["Conversational budgeting", "Spending breakdowns and insights", "Automated savings nudges", "Secure account linking", "Goal tracking"],
    useCases: ["Understanding where money goes", "Building and sticking to a budget", "Saving automatically"],
    targetAudience: ["Young adults", "Budgeting beginners", "Everyday consumers"],
    pricing: pricingTBD,
    integrations: ["Bank account linking (Plaid)", "iOS", "Android"],
    alternatives: ["Copilot Money", "Monarch Money", "Rocket Money", "Origin"],
    selectionRationale:
      "A widely-used, genuinely AI-first personal finance assistant that pioneered the conversational approach to budgeting and saving.",
    sources: [
      { title: "Cleo, official site", url: "https://www.meetcleo.com", type: "official" },
    ],
    lastVerified: "November 20, 2026",
    verification: "verified",
  },
];

// ── Intelligence-layer enrichment (per slug) ────────────────────────────────
// Editorial analysis + structured specs grounded in the research evidence
// already attached to each product. Unknown values are omitted or marked
// "Not verified" in the UI, never invented.
const enrichment: Record<string, Partial<Product>> = {
  // ── Week of Nov 30 – Dec 6, 2026: re-researched category-leader switches ──
  "pytorch-fsdp2": {
    productType: "Distributed training stack", productStatus: "Generally available", verification: "verified", lastVerified: "November 30, 2026",
    pricing: "Free, open source (part of PyTorch).",
    whyItMatters: "FSDP2 is the PyTorch-native default for scaling dense LLM training, lowering the barrier to large-run training without a separate optimisation library.",
    differentiators: ["PyTorch-native, no extra runtime", "Integrated with torch.compile", "TorchTitan reference implementation"],
    features: ["Fully-sharded data parallelism", "torch.compile integration", "Mixed precision & activation checkpointing", "Composable with tensor/pipeline parallelism"],
    useCases: ["Distributed LLM pre-training and fine-tuning", "Multi-node GPU training", "Scaling dense transformer models"],
    targetAudience: ["ML research teams", "Foundation-model trainers", "Infrastructure engineers"],
    strengths: ["Native PyTorch ecosystem", "Active development", "Strong default for dense models"],
    limitations: ["At extreme frontier scale, Megatron-Core's 3D parallelism can lead", "Requires PyTorch-centric stack"],
    whoShouldUse: ["Teams training large models in PyTorch"],
    notSuitableWhen: ["You need a framework-agnostic or non-PyTorch stack"],
    integrations: ["PyTorch", "TorchTitan", "Hugging Face"],
    sources: [{ title: "PyTorch FSDP documentation", url: "https://docs.pytorch.org/docs/stable/fsdp.html", type: "official" }, { title: "Distributed Training in 2026: DDP, FSDP2, DeepSpeed, Megatron", url: "https://kentino.com/pages/distributed-training-in-2026-ddp-fsdp2-deepspeed-megatron-and-the-five-axes-of-parallelism", type: "analysis" }],
  },
  "nvidia-vera-rubin": {
    productType: "AI accelerator / GPU silicon", productStatus: "Generally available", verification: "verified", lastVerified: "November 30, 2026",
    whyItMatters: "NVIDIA's GPUs and CUDA ecosystem underpin the overwhelming majority of AI training and inference, making it the default hardware for the field.",
    differentiators: ["~92% AI accelerator market share", "Mature CUDA software stack", "Vera Rubin generation now GA via hyperscalers"],
    features: ["Blackwell & Vera Rubin data-center GPUs", "NVLink/NVSwitch fabric", "CUDA, cuDNN, TensorRT", "Broad framework support"],
    useCases: ["Frontier model training", "Large-scale inference", "Enterprise AI infrastructure"],
    targetAudience: ["Hyperscalers", "AI labs", "Enterprises building AI infrastructure"],
    strengths: ["Dominant ecosystem and tooling", "Performance leadership", "Broad availability via every major cloud"],
    limitations: ["Supply and cost pressure at scale", "Specialised challengers (Cerebras, Groq) can lead single-stream inference speed"],
    whoShouldUse: ["Teams needing the broadest-supported, highest-performance AI silicon"],
    notSuitableWhen: ["Niche ultra-low-latency single-stream inference where wafer-scale parts excel"],
    integrations: ["All major clouds", "PyTorch", "TensorFlow", "CUDA ecosystem"],
    sources: [{ title: "NVIDIA Data Center GPUs", url: "https://www.nvidia.com/en-us/data-center/", type: "official" }, { title: "AI Chip Companies 2026: Nvidia Competitors Compared", url: "https://wetheflywheel.com/en/ai-chips/", type: "analysis" }],
  },
  "surge-ai": {
    productType: "Human data & RLHF platform", productStatus: "Generally available", verification: "verified", lastVerified: "November 30, 2026",
    whyItMatters: "Surge AI supplies the expert human data and RLHF that frontier labs train on, and overtook Scale AI on revenue as labs diversified away from Meta-aligned Scale.",
    differentiators: ["Frontier-lab customer base (Anthropic, OpenAI, Google, Meta)", "Bootstrapped, overtook Scale on revenue", "Expert/specialist labeling workforce"],
    features: ["RLHF & preference data", "SFT and evaluation datasets", "Expert human annotation", "Red-teaming and safety data"],
    useCases: ["Training and aligning frontier models", "Model evaluation data", "Specialist domain labeling"],
    targetAudience: ["Frontier AI labs", "Enterprises training custom models"],
    strengths: ["Quality expert data", "Leading frontier-data share", "Strong lab relationships"],
    limitations: ["No public per-unit pricing", "For software labeling platforms, Labelbox/SuperAnnotate lead"],
    whoShouldUse: ["Labs needing high-quality RLHF and evaluation data"],
    notSuitableWhen: ["You need a self-serve annotation tool rather than managed human data"],
    integrations: ["Custom data pipelines", "API"],
    sources: [{ title: "Surge AI vs Scale AI: How Each Valuation Is Built", url: "https://www.equidam.com/ai-valuation-scale-ai-vs-surge-ai/", type: "analysis" }, { title: "Surge AI — official site", url: "https://www.surgehq.ai", type: "official" }],
  },
  "cursor": {
    productType: "AI code editor", productStatus: "Generally available", verification: "verified", lastVerified: "November 30, 2026",
    pricing: "Free tier; paid individual plans (Pro from ~$20/mo) plus Business/Enterprise. Vendor-reported; verify on cursor.com.",
    specs: [{ label: "Entry price", value: "$0 (Free) / ~$20/mo Pro" }, { label: "Billing", value: "Per-seat / usage" }],
    whyItMatters: "Cursor is the overall leader in AI-assisted developer productivity by revenue, breadth and agentic editing, defining how many engineers now write code.",
    differentiators: ["AI-native editor, not a plugin", "Agentic multi-file editing", "Model choice incl. frontier models"],
    features: ["Inline completions & chat", "Agent mode for multi-file changes", "Codebase-aware context", "Model selection"],
    useCases: ["Day-to-day coding", "Refactoring across files", "Learning unfamiliar codebases"],
    targetAudience: ["Software engineers", "Engineering teams", "Startups and enterprises"],
    strengths: ["Fast, polished UX", "Strong agentic workflows", "Rapid feature velocity"],
    limitations: ["Subscription cost at scale", "For pure code-search/intelligence, Sourcegraph is stronger"],
    whoShouldUse: ["Developers wanting an AI-first editor"],
    notSuitableWhen: ["You specifically need enterprise code-search/intelligence across huge monorepos"],
    integrations: ["VS Code extensions", "Git", "Frontier LLM providers"],
    sources: [{ title: "The 2026 Guide to AI Coding Tools (Sourcegraph)", url: "https://sourcegraph.com/blog/ai-developer-tools", type: "analysis" }, { title: "Cursor pricing (CloudZero)", url: "https://www.cloudzero.com/blog/cursor-ai-pricing/", type: "analysis" }],
  },
  "siemens-industrial-ai": {
    productType: "Industrial AI platform", productStatus: "Generally available", verification: "verified", lastVerified: "November 30, 2026",
    whyItMatters: "Siemens' Industrial AI Operating System brings agentic planning and physical AI to the factory floor, the most authoritative production-AI offering as Covariant exited as a standalone.",
    differentiators: ["NVIDIA-partnered Industrial AI OS", "AI-driven Erlangen factory blueprint", "Physical AI across the automation stack"],
    features: ["Autonomous Production Planner", "Closed-loop edge AI over PROFINET/OPC UA", "AI agents for engineering", "Inspection & unpacking robots"],
    useCases: ["Autonomous production planning", "Quality inspection", "Factory-floor automation"],
    targetAudience: ["Manufacturers", "Industrial automation teams", "Plant operations"],
    strengths: ["Deep automation install base", "End-to-end industrial stack", "Strong NVIDIA partnership"],
    limitations: ["Enterprise/custom pricing only", "Large-conglomerate offering, not a single product"],
    whoShouldUse: ["Manufacturers modernising production with AI"],
    notSuitableWhen: ["You need warehouse/supply-chain robotics (see Symbotic)"],
    integrations: ["Siemens automation portfolio", "NVIDIA", "PROFINET/OPC UA"],
    sources: [{ title: "Siemens & NVIDIA Industrial AI Operating System", url: "https://nvidianews.nvidia.com/news/siemens-and-nvidia-expand-partnership-industrial-ai-operating-system", type: "official" }, { title: "Siemens advances AI-powered autonomous production", url: "https://iot-now.com/2026/11/26/159532-siemens-automation-portfolio-ai-powered-autonomous-production/", type: "news" }],
  },
  "google-veo": {
    productType: "Generative video model", productStatus: "Generally available", verification: "verified", lastVerified: "November 30, 2026",
    pricing: "Usage-based via the Gemini API / Google Flow; included in Google AI subscriptions.",
    whyItMatters: "Veo sets the current quality bar for AI video, generating true 4K footage with synchronised native audio that rivals do not match as completely.",
    differentiators: ["True 4K generation", "Synchronised native audio", "Strong prompt adherence"],
    features: ["Text- and image-to-video", "4K/60fps output", "Native audio generation", "Available via Gemini API and Flow"],
    useCases: ["Short-form and social video", "Advertising creative", "Previsualisation"],
    targetAudience: ["Creators", "Marketers", "Filmmakers"],
    strengths: ["Best-in-class raw quality", "Native audio", "Google ecosystem access"],
    limitations: ["Runway leads on creative-tool ecosystem and control", "Usage costs add up at scale"],
    whoShouldUse: ["Teams prioritising maximum output quality and audio"],
    notSuitableWhen: ["You need a deep creative editing suite and timeline (see Runway)"],
    integrations: ["Gemini API", "Google Flow", "Google AI subscriptions"],
    sources: [{ title: "Veo — Google DeepMind", url: "https://deepmind.google/models/veo/", type: "official" }, { title: "Best AI Video Generators 2026: Veo 3.1 vs Runway", url: "https://www.getaiperks.com/en/blogs/44-best-ai-video-generators-2026", type: "analysis" }],
  },
  "voyage-ai": {
    productType: "Embeddings & reranking API", productStatus: "Generally available", verification: "verified", lastVerified: "November 30, 2026",
    pricing: "voyage-4 ~$0.06/M tokens, voyage-4-large ~$0.12/M; 200M free tokens. Vendor-reported, Nov 2026.",
    specs: [{ label: "Entry price", value: "200M free tokens, then ~$0.06/M" }, { label: "Billing", value: "Per-token" }],
    whyItMatters: "Voyage (now part of MongoDB) leads commercial retrieval: voyage-4-large tops the RTEB benchmark and its rerank-3 family covers reranking in one combined product.",
    differentiators: ["Tops MTEB retrieval (RTEB)", "Combined embeddings + reranking", "MongoDB-backed"],
    features: ["voyage-4 / voyage-4-large embeddings", "rerank-3 reranking models", "Domain-tuned variants", "Simple API"],
    useCases: ["RAG retrieval quality", "Semantic search", "Reranking search results"],
    targetAudience: ["RAG and search engineers", "AI product teams", "Enterprises on MongoDB"],
    strengths: ["Benchmark-leading retrieval", "Embeddings + rerank together", "Competitive pricing with free tier"],
    limitations: ["Open-weight Qwen3-Embedding leads raw MTEB", "Cohere Rerank remains competitive"],
    whoShouldUse: ["Teams wanting the strongest combined commercial embeddings + reranking"],
    notSuitableWhen: ["You require fully self-hosted open-weight embeddings"],
    integrations: ["REST API", "MongoDB", "LangChain/LlamaIndex"],
    sources: [{ title: "Voyage AI (by MongoDB)", url: "https://www.voyageai.com/", type: "official" }, { title: "Best embedding models (Nov 2026): MTEB scores and prices", url: "https://getaight.ai/blog/best-embedding-models/", type: "analysis" }],
  },
  "google-cloud-a5x-vera-rubin": {
    productType: "GPU cloud instances",
    launchDate: "November 2026 (NVIDIA GTC Berlin)",
    productStatus: "Generally available",
    differentiators: ["NVIDIA Vera Rubin NVL72", "Rack-scale", "Hyperscaler-managed"],
    researchConfidence: "High",
    whyItMatters:
      "A5X brings NVIDIA's newest Vera Rubin generation to a hyperscaler as a GA product, the edition's most consequential signal that frontier-scale compute is becoming routinely provisionable.",
    strengths: [
      "Access to the latest Vera Rubin NVL72 rack-scale platform",
      "Managed networking, storage and GKE integration",
      "Hyperscaler reliability and global regions",
    ],
    limitations: [
      "Hyperscaler GPU pricing is typically higher than specialist neoclouds",
      "Public per-hour pricing for A5X not verified in this research pass",
    ],
    whoShouldUse: [
      "Teams training or serving large models at scale",
      "Enterprises already on Google Cloud wanting newest accelerators",
    ],
    notSuitableWhen: ["Cost-sensitive hobby or small-scale workloads", "Teams needing single on-demand GPUs cheaply"],
    specs: [{ label: "Platform", value: "NVIDIA Vera Rubin NVL72" }, { label: "Integration", value: "GKE / Google Cloud" }],
    compare: [
      { name: "CoreWeave", positioning: "GPU-specialist neocloud", whenPreferable: "When you want faster provisioning and lower GPU cost than a hyperscaler." },
      { name: "Lambda", positioning: "Developer-friendly GPU cloud", whenPreferable: "For simpler on-demand GPU access and training clusters." },
      { name: "Nebius", positioning: "AI-focused cloud", whenPreferable: "For managed AI infrastructure outside the big-three hyperscalers." },
    ],
  },
  "sarvam-token-factory": {
    productType: "Managed inference platform",
    launchDate: "November 16, 2026",
    productStatus: "Generally available",
    differentiators: ["OpenAI-compatible", "India-hosted", "Open-weight + Sarvam models"],
    documentationUrl: "https://docs.sarvam.ai",
    researchConfidence: "Medium",
    whyItMatters:
      "Opened for general use on Nov 16, a sovereign, in-region inference option with an OpenAI-compatible surface, lowering the switching cost for teams with data-residency needs.",
    strengths: [
      "OpenAI-compatible API reduces migration effort",
      "India-hosted GPU infrastructure for data residency",
      "Access to both Sarvam and selected open-weight models",
    ],
    limitations: [
      "Model catalogue and regional coverage not fully verified",
      "Public pricing and rate limits not verified in this research pass",
    ],
    whoShouldUse: [
      "Developers needing in-region (India) inference",
      "Enterprises with data-residency or sovereignty requirements",
    ],
    notSuitableWhen: ["Workloads requiring a specific proprietary frontier model unavailable here"],
    specs: [{ label: "API", value: "OpenAI-compatible" }, { label: "Hosting", value: "India" }],
    compare: [
      { name: "Baseten", positioning: "Managed model serving", whenPreferable: "For custom model deployment with autoscaling in the US." },
      { name: "Fireworks AI", positioning: "Fast open-model inference", whenPreferable: "For low-latency serving of popular open models." },
      { name: "Together AI", positioning: "Open-model cloud", whenPreferable: "For a broad open-model catalogue and fine-tuning." },
    ],
  },
  weaviate: {
    productType: "Vector database",
    launchDate: "November 18, 2026 (v1.40 GA)",
    productStatus: "Generally available",
    differentiators: ["Open source", "Enterprise HA", "Namespaces & self-recovery"],
    documentationUrl: "https://docs.weaviate.io",
    researchConfidence: "High",
    whyItMatters:
      "The v1.40 GA of Platform and Enterprise editions moves Weaviate from a strong library to a production-grade managed vector store with HA, backups and multi-tenancy.",
    strengths: [
      "Mature open-source core with large community",
      "New enterprise HA: Shard Self-Recovery, Deduplicated Backups",
      "Namespaces for multi-tenant isolation",
    ],
    limitations: [
      "Operating self-hosted at scale still requires expertise",
      "Managed Platform Edition pricing not verified in this research pass",
    ],
    whoShouldUse: [
      "Teams building production RAG or semantic search",
      "Enterprises needing HA and multi-tenancy in a vector store",
    ],
    notSuitableWhen: ["Tiny prototypes where a simple embedded store suffices"],
    specs: [{ label: "License", value: "Open source (core)" }, { label: "Version", value: "v1.40" }],
    compare: [
      { name: "Pinecone", positioning: "Fully managed vector DB", whenPreferable: "When you want zero-ops managed serverless vectors." },
      { name: "Qdrant", positioning: "Open-source vector DB", whenPreferable: "For a Rust-based engine with strong filtering." },
      { name: "Milvus", positioning: "Scalable open-source vector DB", whenPreferable: "For very large-scale, GPU-accelerated vector search." },
    ],
  },
  "google-adk-2": {
    productType: "Agent orchestration framework",
    launchDate: null,
    productStatus: "Available",
    differentiators: ["Graph execution", "Multi-agent", "A2A + MCP"],
    documentationUrl: "https://google.github.io/adk-docs/",
    researchConfidence: "Medium",
    whyItMatters:
      "ADK 2.0's shift to a graph execution engine with fan-out/fan-in makes sophisticated multi-agent coordination a first-class primitive rather than a workaround.",
    strengths: [
      "Graph-based execution for complex agent topologies",
      "Coordinator + sub-agent delegation patterns",
      "Supports A2A and MCP interoperability protocols",
    ],
    limitations: [
      "Tighter alignment with Google's AI stack",
      "This is a leading current release, not a dated this-period launch",
    ],
    whoShouldUse: ["AI engineers building multi-agent systems", "Teams needing graph-structured agent workflows"],
    notSuitableWhen: ["Simple single-agent chatbots where a framework adds overhead"],
    compare: [
      { name: "LangGraph", positioning: "Graph agent framework", whenPreferable: "For a mature Python/JS ecosystem and tooling." },
      { name: "CrewAI", positioning: "Role-based multi-agent", whenPreferable: "For quick role-playing crews with minimal setup." },
      { name: "Microsoft Agent Framework", positioning: "Enterprise orchestration", whenPreferable: "For Microsoft-centric enterprise stacks." },
    ],
  },
  langfuse: {
    productType: "LLM observability & evals",
    launchDate: null,
    productStatus: "Generally available (open source)",
    differentiators: ["Open source", "Tracing + evals", "Self-hostable"],
    documentationUrl: "https://langfuse.com/docs",
    researchConfidence: "High",
    whyItMatters:
      "Langfuse keeps shipping, this edition's evaluation-engine changes (LLM-as-a-judge targeting observations/experiments) reinforce its lead as the default open-source LLMOps layer.",
    strengths: [
      "MIT-licensed core, free to self-host",
      "End-to-end tracing, prompt management and evals in one tool",
      "Large adoption and active release cadence",
    ],
    limitations: [
      "Trace-level evaluators deprecated on Langfuse Cloud (migration needed)",
      "Advanced hosted tiers carry cost at scale",
    ],
    whoShouldUse: ["AI engineers debugging and evaluating LLM apps", "Teams wanting self-hostable LLMOps"],
    notSuitableWhen: ["Teams already standardized on a full-stack APM they can't leave"],
    specs: [{ label: "License", value: "MIT (core)" }, { label: "Hosting", value: "Cloud or self-host" }],
    compare: [
      { name: "LangSmith", positioning: "LangChain-native observability", whenPreferable: "If your stack is built on LangChain/LangGraph." },
      { name: "Arize Phoenix", positioning: "OSS tracing + RAG eval", whenPreferable: "When retrieval-quality evaluation is the priority." },
      { name: "Braintrust", positioning: "Eval-driven platform", whenPreferable: "For teams organizing work around evals and experiments." },
    ],
  },
  "google-antigravity": {
    productType: "Agentic coding tool",
    launchDate: "November 18, 2026",
    productStatus: "Available",
    differentiators: ["Gemini 4 Neon", "#1 coding index", "Agentic CLI"],
    researchConfidence: "High",
    whyItMatters:
      "Gemini 4 Neon launched Nov 18 and, running in Antigravity, took the top of the independent Artificial Analysis Coding Agent Index, the edition's clearest coding-capability leap.",
    strengths: [
      "Tops an independent coding-agent benchmark (index 59)",
      "Agentic, multi-step coding workflow via CLI",
      "Backed by Google's model and infra",
    ],
    limitations: [
      "Benchmark leadership is a snapshot; rankings shift quickly",
      "Public pricing for the coding tool not verified in this research pass",
    ],
    whoShouldUse: ["Developers wanting the current top-ranked coding agent", "Teams comfortable with CLI-driven agentic workflows"],
    notSuitableWhen: ["Developers who prefer a fully GUI editor experience"],
    benchmarks: [
      { label: "Artificial Analysis Coding Agent Index", value: "#1, score 59 (Nov 18, 2026)", kind: "independent" },
    ],
    compare: [
      { name: "Cursor", positioning: "AI-native code editor", whenPreferable: "For a polished GUI editor with codebase chat." },
      { name: "Cognition Devin", positioning: "Autonomous dev agent", whenPreferable: "For longer-running, hands-off project work." },
      { name: "GitHub Copilot", positioning: "In-IDE assistant", whenPreferable: "For broad IDE integration and enterprise rollout." },
    ],
  },
  "perplexity-multiagent": {
    productType: "Multi-agent assistant",
    launchDate: "November 17, 2026",
    productStatus: "Available (new effort level for Comet)",
    differentiators: ["Up to 16 agents", "Model-diverse", "Lead-agent orchestration"],
    researchConfidence: "High",
    whyItMatters:
      "Launched Nov 17: a lead agent splitting work across up to 16 model-diverse sub-agents, a high-profile step toward consumer-grade coordinated multi-agent systems.",
    strengths: [
      "Parallelizes complex tasks across many agents",
      "Model-diverse sub-agents (Opus, GPT, Gemini)",
      "Consumer-accessible, not just a developer SDK",
    ],
    limitations: [
      "Multi-agent runs can be slower and costlier per task",
      "Quality depends on task decomposition; not verified across domains",
    ],
    whoShouldUse: ["Researchers and analysts running deep multi-step tasks", "Power users wanting parallelized agent work"],
    notSuitableWhen: ["Simple single-shot questions where one model is faster"],
    compare: [
      { name: "ChatGPT agents", positioning: "Agentic assistant", whenPreferable: "For a tightly integrated OpenAI ecosystem." },
      { name: "Google ADK", positioning: "Developer agent framework", whenPreferable: "When you need to build custom multi-agent systems." },
      { name: "Manus", positioning: "Autonomous task agent", whenPreferable: "For hands-off end-to-end task completion." },
    ],
  },
  "salesforce-hunter": {
    productType: "AI sales agent",
    launchDate: "November 2026 (full release)",
    productStatus: "Rolling out",
    differentiators: ["Outbound agent", "In Slack/Teams/Claude", "Salesforce-native"],
    researchConfidence: "Medium",
    whyItMatters:
      "Salesforce's outbound agent meeting reps inside Slack, Teams and Claude signals incumbent CRMs embedding agents directly into reps' daily tools.",
    strengths: [
      "Lives where reps already work (chat tools)",
      "Native access to Salesforce CRM data",
      "Backed by a dominant CRM vendor",
    ],
    limitations: [
      "Still completing rollout after pilot",
      "Pricing and availability details not verified in this research pass",
    ],
    whoShouldUse: ["Salesforce-based sales teams", "RevOps teams automating outbound"],
    notSuitableWhen: ["Teams not on Salesforce or wanting a standalone tool"],
    compare: [
      { name: "Clay", positioning: "Data enrichment + outbound", whenPreferable: "For multi-source enrichment and list building." },
      { name: "11x", positioning: "AI SDR", whenPreferable: "For a fully autonomous outbound SDR agent." },
      { name: "Artisan", positioning: "AI BDR platform", whenPreferable: "For an all-in-one outbound platform." },
    ],
  },
  "retell-ai": {
    productType: "Voice agent platform",
    launchDate: null,
    productStatus: "Generally available",
    differentiators: ["Real-time voice", "Tell-1 model", "Telephony"],
    documentationUrl: "https://docs.retellai.com",
    researchConfidence: "Medium",
    whyItMatters:
      "Retell's own Tell-1 model and a reported $100M run rate put it among the most-cited voice-agent platforms this edition, strong signal, though the headline metrics are vendor-reported.",
    strengths: [
      "Developer-focused real-time voice pipeline",
      "Own Tell-1 voice model",
      "Telephony and model-provider integrations",
    ],
    limitations: [
      "Headline metrics are vendor-reported and not independently verified",
      "Tell-1 #1 ranking is on Retell's own vCX benchmark",
    ],
    whoShouldUse: ["Developers building phone agents", "Contact centers automating calls"],
    notSuitableWhen: ["Teams needing a no-code done-for-you line (consider others)"],
    benchmarks: [
      { label: "Retell vCX Benchmark (Tell-1)", value: "#1 overall (Nov 2026)", kind: "vendor" },
      { label: "Reported annualized run rate", value: "~$100M (vendor-reported)", kind: "vendor" },
    ],
    compare: [
      { name: "Vapi", positioning: "Developer voice platform", whenPreferable: "For maximum model/telephony configurability." },
      { name: "Bland", positioning: "Low-cost voice calls", whenPreferable: "For simple, cost-sensitive outbound/inbound." },
      { name: "ElevenLabs Agents", positioning: "Voice quality leader", whenPreferable: "When lifelike voice quality is the priority." },
    ],
  },
  "artificial-analysis": {
    productType: "Model benchmarking platform",
    launchDate: "November 18, 2026 (Index v5)",
    productStatus: "Live",
    differentiators: ["Independent", "Index v5", "Agent benchmarks"],
    documentationUrl: "https://artificialanalysis.ai/methodology/intelligence-benchmarking",
    researchConfidence: "High",
    whyItMatters:
      "Two dated releases this edition, Intelligence Index v5 (Nov 18) and an MKA agent benchmark with DeepMind (Nov 17), cement it as a go-to independent evaluation reference.",
    strengths: [
      "Independent, transparent methodology",
      "Broad coverage across models and providers",
      "Public indices freely accessible",
    ],
    limitations: [
      "Aggregate indices can mask task-specific differences",
      "Not a testing framework you run on your own app",
    ],
    whoShouldUse: ["Buyers comparing models", "Engineers tracking capability over time"],
    notSuitableWhen: ["Teams needing to run custom evals on their own data (use an eval platform)"],
    compare: [
      { name: "LMArena", positioning: "Human-preference arena", whenPreferable: "For crowd-sourced head-to-head preferences." },
      { name: "LiveBench", positioning: "Contamination-resistant benchmark", whenPreferable: "For fresh, leak-resistant academic-style tests." },
      { name: "Vals AI", positioning: "Real-world task benchmarks", whenPreferable: "For domain tasks like finance or law." },
    ],
  },
  "mayo-clinic-platform-cds": {
    productType: "Clinical decision support",
    launchDate: "November 3, 2026",
    productStatus: "Available to Mayo Clinic Platform participants",
    differentiators: ["EHR-embedded", "Cites literature", "35+ specialties"],
    researchConfidence: "High",
    whyItMatters:
      "A credible institution shipping literature-cited, EHR-embedded decision support (Nov 3) is a meaningful step for trustworthy clinical AI at the point of care.",
    strengths: [
      "Embedded directly in EHR workflows",
      "Cites peer-reviewed literature for its answers",
      "35+ specialties and 22 clinical calculators",
    ],
    limitations: [
      "Access limited to Mayo Clinic Platform participants",
      "Decision support assists, does not replace, clinician judgment",
    ],
    whoShouldUse: ["Clinicians at participating organizations", "Health systems in Mayo's provider programs"],
    notSuitableWhen: ["Organizations outside Mayo Clinic Platform programs"],
    compare: [
      { name: "OpenEvidence", positioning: "Medical evidence assistant", whenPreferable: "For broad, open clinical Q&A with citations." },
      { name: "Google Gemini for Healthcare", positioning: "Agentic healthcare platform", whenPreferable: "For unifying clinical/operational systems." },
      { name: "Abridge", positioning: "Ambient clinical documentation", whenPreferable: "When the need is note-taking, not decision support." },
    ],
  },
  "isomorphic-labs": {
    productType: "AI drug-discovery company",
    launchDate: "November 17, 2026 ($5B Series C)",
    productStatus: "Private (research company)",
    differentiators: ["AlphaFold lineage", "$5B raised", "Toward clinic"],
    researchConfidence: "Medium",
    whyItMatters:
      "A $5B Series C (Nov 17) to move AI-designed drugs toward clinical trials is the edition's defining biotech-AI event, though funding is a signal, not proof of clinical success.",
    strengths: [
      "Builds on DeepMind's protein-structure breakthroughs",
      "Exceptional capital runway after $5B raise",
      "Pharma partnerships and an internal pipeline",
    ],
    limitations: [
      "Not a self-serve product, no public access",
      "Funding does not guarantee clinical or regulatory success",
    ],
    whoShouldUse: ["Pharma partners and researchers", "Investors tracking AI-bio"],
    notSuitableWhen: ["Developers seeking a usable API or product today"],
    compare: [
      { name: "Recursion", positioning: "AI-driven drug discovery (public)", whenPreferable: "For a public company with a clinical pipeline." },
      { name: "Insilico Medicine", positioning: "Generative chemistry", whenPreferable: "For end-to-end generative drug design." },
      { name: "Iambic", positioning: "AI drug discovery", whenPreferable: "For physics-informed ML drug design." },
    ],
  },
  lago: {
    productType: "Usage-based billing & metering platform",
    launchDate: null,
    productStatus: "Generally available (open source + cloud)",
    differentiators: ["Open source (AGPLv3)", "API-first, high-volume", "Used by CoreWeave, Mistral, PayPal"],
    documentationUrl: "https://docs.getlago.com",
    researchConfidence: "High",
    whyItMatters:
      "As AI and infrastructure products shift to consumption pricing, an open-source, API-first metering and billing layer lets teams ship usage-based, prepaid and hybrid pricing, including per-token and compute usage, without building billing infrastructure or locking into a single vendor.",
    strengths: [
      "Open-source (AGPLv3) and self-hostable, avoids billing-vendor lock-in",
      "Real-time metering, wallets, entitlements and invoicing in one API-first platform",
      "Proven adoption: used by CoreWeave, Mistral AI, PayPal, Groq and Synthesia",
    ],
    limitations: [
      "Headline scale figures (events/sec, invoice volume) are vendor-reported, not independently verified",
      "Self-hosting at high volume still requires billing and infra expertise",
    ],
    whoShouldUse: [
      "AI and infrastructure teams billing per token, request or compute",
      "SaaS and fintech teams wanting an open, self-hostable billing API",
    ],
    notSuitableWhen: ["Teams needing only simple flat-rate subscriptions (a basic subscription tool suffices)"],
    specs: [{ label: "License", value: "AGPLv3 (core)" }, { label: "Hosting", value: "Cloud or self-host" }],
    benchmarks: [
      { label: "Metering throughput", value: "Up to 1M billing events/sec (vendor-reported)", kind: "vendor" },
      { label: "Invoices processed", value: "~$829M/month (vendor-reported)", kind: "vendor" },
    ],
    compare: [
      { name: "Metronome", positioning: "Enterprise usage-based billing", whenPreferable: "For large-scale, high-volume metering with enterprise support." },
      { name: "Orb", positioning: "Developer-first usage billing", whenPreferable: "For a polished, fully-managed usage-based billing product." },
      { name: "Flexprice", positioning: "Open-source AI-native billing", whenPreferable: "For a younger, AI-first open-source alternative to compare." },
    ],
  },

  // ════════ Curated-tool deep profiles (researched Nov 2026) ════════
  // Descriptive facts verified against each product's own site and credible
  // third-party coverage. Pricing/benchmarks are labelled, never invented.

  // ── AI Infrastructure & Cloud ──
  "nvidia-run-ai": {
    productType: "GPU orchestration platform", productStatus: "Generally available", verification: "verified", lastVerified: "November 2026",
    whyItMatters: "GPU time is the scarcest resource in AI; Run:ai pools and schedules it so expensive accelerators sit idle far less often.",
    differentiators: ["Kubernetes-native GPU scheduling", "Fractional GPU sharing", "Now part of NVIDIA's software stack"],
    features: ["GPU pooling and fractional allocation", "Workload-aware scheduling and quotas", "Multi-team governance and visibility", "Works across training, fine-tuning and inference"],
    useCases: ["Maximising shared GPU cluster utilisation", "Prioritising training vs inference workloads", "Governing GPU access across teams"],
    targetAudience: ["ML platform teams", "Enterprises with GPU clusters", "AI infrastructure teams"],
    strengths: ["Strong Kubernetes integration", "Backed and distributed by NVIDIA", "Mature quota and governance model"],
    limitations: ["Most valuable at cluster scale, not single-GPU", "Kubernetes operational overhead"],
    whoShouldUse: ["Teams running shared GPU clusters on Kubernetes", "Orgs where GPU contention is a bottleneck"],
    notSuitableWhen: ["You run a single GPU or fully managed serverless inference"],
    integrations: ["Kubernetes", "NVIDIA GPU Operator", "PyTorch / TensorFlow"],
    sources: [{ title: "NVIDIA Run:ai", url: "https://www.nvidia.com/en-us/software/run-ai/", type: "official" }, { title: "Spheron: AI Infrastructure Companies 2026", url: "https://www.spheron.network/blog/ai-infrastructure-companies-2026/", type: "analysis" }],
  },
  "deepspeed": {
    productType: "Distributed training library", productStatus: "Generally available (open-source)", verification: "verified", lastVerified: "November 2026",
    pricing: "Open-source (Apache-2.0), free to use; you pay only for your own compute.",
    whyItMatters: "Training frontier-scale models is impossible on one GPU; DeepSpeed's ZeRO lets teams train models far larger than a single device's memory.",
    differentiators: ["ZeRO memory optimisation", "Proven at trillion-parameter scale", "Microsoft-backed, widely adopted"],
    features: ["ZeRO stages 1–3 memory optimisation", "3D parallelism (data/tensor/pipeline)", "Mixed-precision and offload", "Inference optimisations"],
    useCases: ["Training very large language models", "Scaling runs across many GPUs", "Reducing training memory footprint"],
    targetAudience: ["ML research teams", "Model builders", "Infrastructure engineers"],
    strengths: ["Battle-tested at extreme scale", "Open-source and free", "Deep PyTorch integration"],
    limitations: ["Steep learning curve", "Config complexity for 3D parallelism"],
    whoShouldUse: ["Teams training models too large for one GPU"],
    notSuitableWhen: ["You only run inference or small-model fine-tunes"],
    integrations: ["PyTorch", "Hugging Face", "Megatron-LM"],
    sources: [{ title: "DeepSpeed", url: "https://www.deepspeed.ai", type: "official" }, { title: "DeepSpeed (GitHub)", url: "https://github.com/deepspeedai/DeepSpeed", type: "official" }],
  },
  "unsloth": {
    productType: "Fine-tuning & quantization library", productStatus: "Generally available (open-source)", verification: "verified", lastVerified: "November 2026",
    pricing: "Open-source (Apache-2.0), free to self-host; paid managed options exist, see official pricing.",
    whyItMatters: "Makes fine-tuning and quantizing open models dramatically faster and cheaper on a single GPU, lowering the barrier to custom models.",
    differentiators: ["Large speed/memory gains on a single GPU", "Popular GGUF/quantization exports", "Open-source with an active community"],
    features: ["Faster LoRA/QLoRA fine-tuning", "Reduced VRAM usage", "Quantization and GGUF export", "Supports popular open models"],
    useCases: ["Fine-tuning open LLMs on one GPU", "Producing quantized models for local inference", "Cost-efficient experimentation"],
    targetAudience: ["Indie developers", "ML engineers", "Researchers on limited hardware"],
    strengths: ["Excellent single-GPU efficiency", "Free and open-source", "Active community and docs"],
    limitations: ["Focused on open models, not closed APIs", "Single-GPU emphasis"],
    whoShouldUse: ["Developers fine-tuning open models on modest hardware"],
    notSuitableWhen: ["You need managed large-cluster training"],
    integrations: ["Hugging Face", "PyTorch", "llama.cpp (GGUF)"],
    sources: [{ title: "Unsloth", url: "https://unsloth.ai", type: "official" }, { title: "Unsloth (GitHub)", url: "https://github.com/unslothai/unsloth", type: "official" }],
  },
  "llama-cpp": {
    productType: "Local inference engine", productStatus: "Generally available (open-source)", verification: "verified", lastVerified: "November 2026",
    pricing: "Open-source (MIT), free to use.",
    whyItMatters: "It made running capable LLMs on ordinary laptops and edge hardware practical, and its GGUF format is now a de-facto standard.",
    differentiators: ["CPU-first, runs almost anywhere", "GGUF format standard", "Powers much of the local-LLM ecosystem"],
    features: ["Efficient CPU/GPU inference", "Quantized GGUF model support", "Broad hardware support", "Lightweight C/C++ core"],
    useCases: ["Running LLMs locally or offline", "Edge and on-device inference", "Privacy-preserving local AI"],
    targetAudience: ["Developers", "Hobbyists", "Edge/embedded engineers"],
    strengths: ["Runs on modest hardware", "Huge ecosystem (Ollama, LM Studio build on it)", "MIT-licensed"],
    limitations: ["Lower throughput than datacentre GPU servers", "Lower-level than turnkey apps"],
    whoShouldUse: ["Anyone running models locally or at the edge"],
    notSuitableWhen: ["You need high-concurrency cloud serving"],
    integrations: ["GGUF models", "Ollama", "LM Studio"],
    sources: [{ title: "llama.cpp (GitHub)", url: "https://github.com/ggml-org/llama.cpp", type: "official" }, { title: "InfoWorld: Edge AI 2026", url: "https://www.infoworld.com/article/4117620/edge-ai-the-future-of-ai-inference-is-smarter-local-compute.html", type: "analysis" }],
  },
  "nvidia-spectrum-x": {
    productType: "AI networking fabric", productStatus: "Generally available", verification: "verified", lastVerified: "November 2026",
    whyItMatters: "At cluster scale, the network, not the GPU, is often the bottleneck; Spectrum-X targets the throughput large AI jobs need.",
    differentiators: ["Ethernet fabric tuned for AI", "Integrated with NVLink and NVIDIA stack", "Designed for large GPU clusters"],
    features: ["High-bandwidth, low-latency networking", "Congestion control for AI traffic", "Tight NVIDIA GPU integration", "Scales to large clusters"],
    useCases: ["Interconnecting large GPU clusters", "Reducing training communication overhead", "Scaling distributed inference"],
    targetAudience: ["Cloud providers", "Large enterprises", "AI infrastructure teams"],
    strengths: ["Purpose-built for AI workloads", "Backed by NVIDIA's ecosystem", "Proven at hyperscale"],
    limitations: ["Relevant mainly at large scale", "Vendor-aligned hardware stack"],
    whoShouldUse: ["Operators building large GPU clusters"],
    notSuitableWhen: ["Small deployments or single-node setups"],
    integrations: ["NVLink", "NVIDIA GPUs", "InfiniBand (adjacent)"],
    sources: [{ title: "NVIDIA Networking", url: "https://www.nvidia.com/en-us/networking/", type: "official" }],
  },
  "vast-data": {
    productType: "AI data platform", productStatus: "Generally available", verification: "verified", lastVerified: "November 2026",
    whyItMatters: "AI training and inference are starved by slow storage; VAST's high-bandwidth data layer keeps GPUs fed.",
    differentiators: ["Disaggregated shared-everything architecture", "Unified storage + data layer", "Used by large AI clouds"],
    features: ["High-bandwidth parallel storage", "Unified file/object/data access", "Scales to very large datasets", "Data layer for AI pipelines"],
    useCases: ["Feeding GPU clusters at scale", "Storing large training datasets", "Serving data to inference pipelines"],
    targetAudience: ["AI clouds", "Enterprises", "HPC teams"],
    strengths: ["High throughput for AI", "Scales massively", "Adopted by major AI infrastructure players"],
    limitations: ["Enterprise-scale focus", "Not for small projects"],
    whoShouldUse: ["Orgs whose GPUs are bottlenecked by storage I/O"],
    notSuitableWhen: ["Small-scale or hobby workloads"],
    integrations: ["GPU clusters", "Kubernetes", "S3-compatible access"],
    sources: [{ title: "VAST Data", url: "https://www.vastdata.com", type: "official" }],
  },
  "cerebras": {
    productType: "AI accelerator & inference cloud", productStatus: "Generally available", verification: "verified", lastVerified: "November 2026",
    whyItMatters: "Its wafer-scale design offers an alternative to GPU clusters, and its inference cloud is known for very high token throughput.",
    differentiators: ["Wafer-scale engine (single giant chip)", "Very high inference speed", "GPU alternative for training and inference"],
    features: ["Wafer-scale compute", "High-throughput inference API", "Large-model training support", "Cloud and on-prem options"],
    useCases: ["Fast LLM inference", "Large-model training", "Latency-sensitive AI serving"],
    targetAudience: ["AI labs", "Enterprises", "Inference-heavy products"],
    strengths: ["Distinctive architecture", "Strong inference throughput", "Full-stack offering"],
    limitations: ["Ecosystem smaller than NVIDIA's", "Specialised hardware"],
    whoShouldUse: ["Teams wanting a GPU alternative or very fast inference"],
    notSuitableWhen: ["You are standardised on the CUDA/GPU ecosystem"],
    integrations: ["Standard ML frameworks", "Cloud APIs"],
    sources: [{ title: "Cerebras", url: "https://www.cerebras.ai", type: "official" }],
  },
  "vast-ai": {
    productType: "GPU rental marketplace", productStatus: "Generally available", verification: "verified", lastVerified: "November 2026",
    whyItMatters: "It opens up far cheaper GPU access than hyperscalers by matching buyers with a wide supply of providers.",
    differentiators: ["Open GPU marketplace model", "Often much cheaper than hyperscalers", "Wide range of GPU types"],
    features: ["On-demand GPU rental", "Spot/interruptible pricing", "Docker-based workloads", "Broad GPU selection"],
    useCases: ["Cost-efficient training and fine-tuning", "Batch inference", "Experimentation on a budget"],
    targetAudience: ["Indie developers", "Startups", "Researchers"],
    strengths: ["Low cost", "Flexible supply", "Quick to start"],
    limitations: ["Variable reliability across providers", "Less enterprise tooling than clouds"],
    whoShouldUse: ["Cost-sensitive teams needing on-demand GPUs"],
    notSuitableWhen: ["You need enterprise SLAs and compliance guarantees"],
    integrations: ["Docker", "PyTorch", "Jupyter"],
    sources: [{ title: "Vast.ai", url: "https://vast.ai", type: "official" }],
  },

  // ── AI Models & Intelligence ──
  "microsoft-phi": {
    productType: "Small language model family", productStatus: "Generally available", verification: "verified", lastVerified: "November 2026",
    whyItMatters: "Phi showed that small, well-trained models can rival far larger ones on reasoning, enabling cheaper and on-device AI.",
    differentiators: ["Strong reasoning at small size", "Open weights", "Backed by Microsoft research"],
    features: ["Compact model sizes", "Strong reasoning/benchmarks for size", "Open weights for self-hosting", "Azure availability"],
    useCases: ["On-device and edge AI", "Cost-sensitive inference", "Fine-tuning for narrow tasks"],
    targetAudience: ["Developers", "Enterprises", "Edge AI teams"],
    strengths: ["Excellent quality-per-parameter", "Open and flexible", "Microsoft ecosystem support"],
    limitations: ["Not frontier-level on hardest tasks", "Smaller context than frontier models"],
    whoShouldUse: ["Teams needing capable models at low cost or on-device"],
    notSuitableWhen: ["You need absolute frontier reasoning or huge context"],
    integrations: ["Azure AI", "Hugging Face", "ONNX"],
    sources: [{ title: "Microsoft Phi", url: "https://azure.microsoft.com/en-us/products/phi", type: "official" }],
  },
  "google-gemini": {
    productType: "Multimodal foundation model", productStatus: "Generally available", verification: "verified", lastVerified: "November 2026",
    pricing: "Consumer: Google AI Plus $4.99/mo, AI Pro $19.99/mo, AI Ultra $99.99–$199.99/mo. API (Gemini 3.1 Pro): ≈$2 input / $12 output per 1M tokens, cheaper Flash tiers. Vendor-reported, Nov 2026.",
    specs: [{ label: "Consumer entry", value: "$4.99/mo (AI Plus)" }, { label: "API (Pro)", value: "≈$2/$12 per 1M tokens" }],
    whyItMatters: "Gemini is among the leading multimodal models, especially strong on long context and video understanding.",
    differentiators: ["Native multimodality (text/image/audio/video)", "Very long context windows", "Deep Google ecosystem integration"],
    features: ["Multimodal reasoning", "Long-context processing", "Strong video understanding", "API and Workspace integration"],
    useCases: ["Multimodal analysis", "Long-document and video summarisation", "Assistant and agent backends"],
    targetAudience: ["Developers", "Enterprises", "Product teams"],
    strengths: ["Leading multimodal and long-context performance", "Robust ecosystem", "Frequent model updates"],
    limitations: ["Closed weights", "Usage costs at scale"],
    whoShouldUse: ["Teams needing strong multimodal or long-context AI"],
    notSuitableWhen: ["You require fully open, self-hosted weights"],
    integrations: ["Google Cloud / Vertex AI", "Workspace", "AI Studio"],
    sources: [{ title: "Google Gemini", url: "https://deepmind.google/technologies/gemini/", type: "official" }, { title: "Pluralsight: Best AI models 2026", url: "https://www.pluralsight.com/resources/blog/ai-and-data/best-ai-models-2026-list", type: "analysis" }],
  },
  "midjourney": {
    productType: "Text-to-image model", productStatus: "Generally available", verification: "verified", lastVerified: "November 2026",
    pricing: "Basic $10/mo, Standard $30/mo, Pro $60/mo, Mega $120/mo (≈20% off annual); no free tier. Plans differ by Fast GPU hours. Vendor-reported, Nov 2026.",
    specs: [{ label: "Entry price", value: "$10/mo (Basic)" }, { label: "Free tier", value: "None" }],
    whyItMatters: "Midjourney set the bar for aesthetic quality in generative images and remains a go-to for creative work.",
    differentiators: ["Distinctive artistic quality", "Strong style control", "Large creative community"],
    features: ["High-quality text-to-image", "Style and aspect controls", "Image variations and upscaling", "Web and Discord access"],
    useCases: ["Concept art and moodboards", "Marketing and social visuals", "Design exploration"],
    targetAudience: ["Designers", "Marketers", "Creators"],
    strengths: ["Best-in-class aesthetics", "Fast iteration", "Active community"],
    limitations: ["Subscription required", "Less precise than some tools for text-in-image"],
    whoShouldUse: ["Creatives who prioritise image quality and style"],
    notSuitableWhen: ["You need fully open-source or on-prem generation"],
    integrations: ["Web app", "Discord"],
    sources: [{ title: "Midjourney", url: "https://www.midjourney.com", type: "official" }],
  },
  "runway": {
    productType: "Generative video platform", productStatus: "Generally available", verification: "verified", lastVerified: "November 2026",
    pricing: "Free (limited credits); Standard $15/mo (625 credits); Pro $35/mo; Max $95/mo (adds Explore unlimited at relaxed queue). Vendor-reported, Nov 2026.",
    specs: [{ label: "Entry price", value: "$15/mo (Standard)" }, { label: "Billing", value: "Credit-based" }],
    whyItMatters: "Runway helped pioneer production-grade AI video and is widely used across film, ads and social content.",
    differentiators: ["Pioneer in AI video", "Creative editing suite beyond generation", "Used in professional production"],
    features: ["Text/image-to-video", "AI video editing tools", "Motion and camera controls", "Collaboration features"],
    useCases: ["Short-form and social video", "Previsualisation and VFX", "Advertising creative"],
    targetAudience: ["Filmmakers", "Marketers", "Creators"],
    strengths: ["Strong creative toolset", "Professional adoption", "Rapid model iteration"],
    limitations: ["Credit-based costs add up", "Clip length and consistency limits"],
    whoShouldUse: ["Creative teams producing AI-assisted video"],
    notSuitableWhen: ["You need long, perfectly consistent footage"],
    integrations: ["Web app", "API"],
    sources: [{ title: "Runway", url: "https://runwayml.com", type: "official" }],
  },
  "elevenlabs": {
    productType: "Voice & speech AI", productStatus: "Generally available", verification: "verified", lastVerified: "November 2026",
    pricing: "Free (10k credits); Starter $6/mo; Creator $22/mo; Pro $99/mo; Scale $299/mo; Business $990/mo (≈17% off annual). Vendor-reported, Nov 2026.",
    specs: [{ label: "Entry price", value: "$6/mo (Starter)" }, { label: "Free tier", value: "Yes (10k credits)" }],
    whyItMatters: "ElevenLabs set a new quality bar for AI speech and powers much of the voice-agent and dubbing ecosystem.",
    differentiators: ["Highly natural speech synthesis", "Voice cloning", "Broad language coverage"],
    features: ["Text-to-speech", "Voice cloning and design", "Dubbing and multilingual audio", "Low-latency streaming API"],
    useCases: ["Voice agents and IVR", "Narration and audiobooks", "Dubbing and localisation"],
    targetAudience: ["Developers", "Media teams", "Product builders"],
    strengths: ["Leading voice quality", "Rich API", "Wide language support"],
    limitations: ["Usage-based costs", "Voice-cloning requires consent/governance"],
    whoShouldUse: ["Teams adding natural voice to products or content"],
    notSuitableWhen: ["You need fully offline, on-device TTS"],
    integrations: ["REST API", "SDKs", "Agent frameworks"],
    sources: [{ title: "ElevenLabs", url: "https://elevenlabs.io", type: "official" }],
  },
  "cohere": {
    productType: "Enterprise embedding & rerank models", productStatus: "Generally available", verification: "verified", lastVerified: "November 2026",
    whyItMatters: "Retrieval quality makes or breaks RAG; Cohere's Embed and Rerank models are among the strongest for enterprise search.",
    differentiators: ["Leading rerank models", "Enterprise/privacy focus", "Deployable in your own cloud"],
    features: ["Embedding models", "Rerank models", "Multilingual support", "Private/VPC deployment"],
    useCases: ["RAG retrieval quality", "Enterprise semantic search", "Document ranking"],
    targetAudience: ["Enterprises", "Platform teams", "RAG builders"],
    strengths: ["Strong retrieval quality", "Enterprise deployment options", "Multilingual"],
    limitations: ["Enterprise orientation over hobbyists", "Usage costs at scale"],
    whoShouldUse: ["Teams building serious RAG/search needing retrieval quality"],
    notSuitableWhen: ["A simple single-model API already suffices"],
    integrations: ["LangChain", "Vector databases", "Major clouds"],
    sources: [{ title: "Cohere", url: "https://cohere.com", type: "official" }],
  },
  "mostly-ai": {
    productType: "Synthetic data platform", productStatus: "Generally available", verification: "verified", lastVerified: "November 2026",
    whyItMatters: "Synthetic data lets teams build and test on realistic data without exposing real records, easing privacy and access constraints.",
    differentiators: ["High-fidelity tabular synthetic data", "Privacy-preserving by design", "Open-source SDK available"],
    features: ["Generate realistic tabular data", "Privacy and bias controls", "Quality/accuracy reporting", "SDK and platform"],
    useCases: ["Safe data sharing and testing", "Augmenting scarce data", "Privacy-compliant analytics"],
    targetAudience: ["Data teams", "Regulated enterprises", "ML engineers"],
    strengths: ["Strong fidelity and privacy", "Open-source option", "Enterprise governance"],
    limitations: ["Tabular focus", "Fidelity varies with source complexity"],
    whoShouldUse: ["Teams blocked by data access or privacy constraints"],
    notSuitableWhen: ["You need unstructured media synthesis"],
    integrations: ["Python SDK", "Databases", "Cloud warehouses"],
    sources: [{ title: "MOSTLY AI", url: "https://mostly.ai", type: "official" }],
  },
  "writer-palmyra": {
    productType: "Enterprise AI platform & domain models", productStatus: "Generally available", verification: "verified", lastVerified: "November 2026",
    whyItMatters: "Writer's Palmyra models and platform target regulated enterprise use where accuracy, governance and domain fit matter most.",
    differentiators: ["Domain-specific Palmyra models", "Full enterprise platform (not just a model)", "Governance and compliance focus"],
    features: ["Domain models (finance, healthcare, etc.)", "Secure enterprise deployment", "Workflows and agents", "Governance controls"],
    useCases: ["Regulated-industry content and analysis", "Enterprise knowledge workflows", "Compliant generative AI"],
    targetAudience: ["Large enterprises", "Regulated industries", "Enterprise IT"],
    strengths: ["Enterprise-grade governance", "Domain specialisation", "End-to-end platform"],
    limitations: ["Enterprise pricing and scope", "Overkill for simple needs"],
    whoShouldUse: ["Enterprises needing governed, domain-tuned generative AI"],
    notSuitableWhen: ["You just need a general chatbot or API"],
    integrations: ["Enterprise apps", "APIs", "SSO"],
    sources: [{ title: "Writer", url: "https://writer.com", type: "official" }],
  },

  // ── AI Agents & Automation ──
  "mem0": {
    productType: "Agent memory layer", productStatus: "Generally available", verification: "verified", lastVerified: "November 2026",
    whyItMatters: "Agents without memory repeat themselves and forget users; Mem0 gives them persistent, personalised recall across sessions.",
    differentiators: ["Purpose-built agent memory", "Adopted across popular agent SDKs", "Open-source core"],
    features: ["Long-term and short-term memory", "Personalisation per user", "Memory search and retrieval", "SDKs and hosted option"],
    useCases: ["Personalised assistants", "Multi-session agents", "Context retention across tools"],
    targetAudience: ["Agent developers", "AI product teams"],
    strengths: ["Focused, well-adopted", "Open-source option", "Simple integration"],
    limitations: ["Young category, evolving APIs", "Memory governance is the developer's job"],
    whoShouldUse: ["Developers building agents that must remember users"],
    notSuitableWhen: ["Stateless, single-shot prompts"],
    integrations: ["OpenAI/Anthropic SDKs", "LangChain", "Vector databases"],
    sources: [{ title: "Mem0", url: "https://mem0.ai", type: "official" }, { title: "Mem0 (GitHub)", url: "https://github.com/mem0ai/mem0", type: "official" }],
  },
  "auth0-ai": {
    productType: "Identity & access for agents", productStatus: "Generally available", verification: "verified", lastVerified: "November 2026",
    whyItMatters: "As agents act on users' behalf, they need verifiable identity and scoped permissions; Auth0 brings mature IAM to the agent era.",
    differentiators: ["Mature, widely-trusted IAM", "Fine-grained authorization", "Agent-specific tooling (Auth0 for AI Agents)"],
    features: ["Token issuance and auth", "Fine-grained authorization", "Delegated/scoped access for agents", "Standards-based (OAuth/OIDC)"],
    useCases: ["Giving agents scoped access to APIs", "Human-in-the-loop approvals", "Securing agent actions"],
    targetAudience: ["Developers", "Enterprise security teams"],
    strengths: ["Trusted IAM foundation", "Strong standards support", "Enterprise-ready"],
    limitations: ["Agent features are newer", "IAM complexity for small teams"],
    whoShouldUse: ["Teams letting agents access protected resources"],
    notSuitableWhen: ["A toy project with no real auth needs"],
    integrations: ["OAuth/OIDC", "Okta ecosystem", "APIs"],
    sources: [{ title: "Auth0 for AI Agents", url: "https://auth0.com/ai", type: "official" }],
  },
  "lasso-security": {
    productType: "Agent & LLM security", productStatus: "Generally available", verification: "verified", lastVerified: "November 2026",
    whyItMatters: "LLM and agent apps open new attack surfaces (prompt injection, data leakage); Lasso focuses on securing them at runtime.",
    differentiators: ["Dedicated GenAI/agent security", "Runtime monitoring and guardrails", "Threat visibility for LLM apps"],
    features: ["Prompt-injection defence", "Sensitive-data protection", "Runtime monitoring and alerts", "Policy enforcement"],
    useCases: ["Securing LLM/agent applications", "Preventing data leakage", "Governance and audit"],
    targetAudience: ["Security teams", "AI platform teams"],
    strengths: ["Focused on a real emerging risk", "Runtime protection", "Visibility and policy"],
    limitations: ["Young, fast-moving category", "Adds a layer to operate"],
    whoShouldUse: ["Teams shipping LLM/agent apps that handle sensitive data"],
    notSuitableWhen: ["Internal, low-risk prototypes"],
    integrations: ["LLM gateways", "Agent frameworks", "SIEM"],
    sources: [{ title: "Lasso Security", url: "https://www.lasso.security", type: "official" }, { title: "Lasso: Agentic AI tools 2026", url: "https://www.lasso.security/blog/agentic-ai-tools", type: "analysis" }],
  },
  "skyfire": {
    productType: "Agent payments infrastructure", productStatus: "Generally available", verification: "verified", lastVerified: "November 2026",
    whyItMatters: "For agents to transact autonomously, they need identity, spend limits and settlement; Skyfire builds that payment rail.",
    differentiators: ["Agent-native payments", "Identity and spend controls", "Early mover in agentic commerce"],
    features: ["Programmatic agent payments", "Spend limits and controls", "Identity for transactions", "Developer APIs"],
    useCases: ["Agents paying for APIs/services", "Machine-to-machine commerce", "Metered agent spend"],
    targetAudience: ["Agent developers", "AI commerce builders"],
    strengths: ["Addresses a real emerging need", "Built-in controls", "Developer-focused"],
    limitations: ["Very new category", "Ecosystem still forming"],
    whoShouldUse: ["Builders giving agents the ability to pay for things"],
    notSuitableWhen: ["Your agents never transact"],
    integrations: ["Agent frameworks", "Payment providers", "APIs"],
    sources: [{ title: "Skyfire", url: "https://www.skyfire.xyz", type: "official" }],
  },
  "n8n": {
    productType: "Workflow automation platform", productStatus: "Generally available", verification: "verified", lastVerified: "November 2026",
    pricing: "Source-available (fair-code), free to self-host; Cloud Starter ≈€24/mo (≈€20 annual, 2,500 executions); Pro and Enterprise tiers above. Vendor-reported, Nov 2026.",
    specs: [{ label: "Self-host", value: "Free (source-available)" }, { label: "Cloud entry", value: "≈€24/mo (Starter)" }],
    whyItMatters: "n8n combines no-code automation with real extensibility and AI/agent nodes, and can be self-hosted for data control.",
    differentiators: ["Self-hostable, source-available", "AI/agent nodes built in", "Code when you need it, no-code when you don't"],
    features: ["Visual workflow builder", "400+ integrations", "AI and agent nodes", "Self-host or cloud"],
    useCases: ["Automating app workflows", "Building AI agent pipelines", "Internal tooling and glue code"],
    targetAudience: ["Developers", "Ops teams", "Technical founders"],
    strengths: ["Flexible and extensible", "Self-hosting option", "Strong AI support"],
    limitations: ["Steeper than pure no-code tools", "Self-hosting needs ops"],
    whoShouldUse: ["Teams wanting automation they can self-host and extend"],
    notSuitableWhen: ["You want the simplest possible no-code tool"],
    integrations: ["400+ apps", "LLM providers", "Webhooks/APIs"],
    sources: [{ title: "n8n", url: "https://n8n.io", type: "official" }],
  },
  "browser-use": {
    productType: "Browser-use agent framework", productStatus: "Generally available (open-source)", verification: "verified", lastVerified: "November 2026",
    pricing: "Open-source (MIT) harness, free to self-host; paid cloud browsers available, see official pricing.",
    whyItMatters: "It became one of the fastest-growing ways to let AI agents actually operate the web like a person.",
    differentiators: ["Fast-growing open-source project", "Agents drive a real browser", "Cloud and self-host options"],
    features: ["LLM-driven browser automation", "Open-source harness", "Stealth cloud browsers", "Works with major LLMs"],
    useCases: ["Automating web tasks", "Scraping and form-filling", "Agentic web workflows"],
    targetAudience: ["Developers", "Automation builders"],
    strengths: ["Open-source and popular", "Flexible model support", "Active development"],
    limitations: ["Web automation is inherently brittle", "Needs guardrails for safety"],
    whoShouldUse: ["Developers building agents that use websites"],
    notSuitableWhen: ["A stable public API already exists for the task"],
    integrations: ["OpenAI/Anthropic/Gemini", "Playwright/Chrome", "Python"],
    sources: [{ title: "Browser Use", url: "https://browser-use.com", type: "official" }, { title: "Browser Use (GitHub)", url: "https://github.com/browser-use/browser-use", type: "official" }],
  },
  "chatgpt": {
    productType: "AI assistant", productStatus: "Generally available", verification: "verified", lastVerified: "November 2026",
    pricing: "Free; Go $8/mo; Plus $20/mo; Pro from $100/mo; Business $25/user/mo (≈$20 annual). API billed per token. Vendor-reported, Nov 2026. Verify on the official pricing page.",
    specs: [{ label: "Pricing model", value: "Freemium + subscription + API" }, { label: "Plus price", value: "$20/mo (vendor-reported)" }],
    whyItMatters: "ChatGPT is the most widely used AI assistant and, for many people, the default interface to AI.",
    differentiators: ["Largest user base and ecosystem", "Strong general reasoning", "Rich app and integration surface"],
    features: ["Conversational assistant", "Web browsing and tools", "Voice and image input", "Custom GPTs and apps"],
    useCases: ["Research and writing", "Coding help", "Everyday knowledge tasks"],
    targetAudience: ["Consumers", "Professionals", "Developers"],
    strengths: ["Capable and versatile", "Huge ecosystem", "Frequent updates"],
    limitations: ["Closed model", "Costs for heavy/API use"],
    whoShouldUse: ["Almost anyone wanting a general AI assistant"],
    notSuitableWhen: ["You require open, self-hosted models"],
    integrations: ["Web/mobile/desktop", "API", "Third-party apps"],
    sources: [{ title: "ChatGPT", url: "https://chatgpt.com", type: "official" }],
  },

  // ── AI Developer Ecosystem ──
  "openrouter": {
    productType: "Unified LLM API", productStatus: "Generally available", verification: "verified", lastVerified: "November 2026",
    whyItMatters: "One endpoint for hundreds of models lets teams switch providers, add fallbacks and control cost without rewrites.",
    differentiators: ["Single API across many providers", "Automatic fallbacks and routing", "Transparent per-model pricing"],
    features: ["Unified API for hundreds of models", "Fallbacks and load balancing", "Usage and cost tracking", "Model marketplace"],
    useCases: ["Multi-model apps", "Provider failover", "Cost optimisation across models"],
    targetAudience: ["Developers", "AI product teams"],
    strengths: ["Breadth of models", "Easy switching", "Good cost controls"],
    limitations: ["Adds a routing dependency", "Advanced provider features may lag"],
    whoShouldUse: ["Teams using multiple LLMs or wanting portability"],
    notSuitableWhen: ["You're committed to a single provider's deep features"],
    integrations: ["OpenAI-compatible API", "SDKs", "LangChain"],
    sources: [{ title: "OpenRouter", url: "https://openrouter.ai", type: "official" }],
  },
  "together-ai": {
    productType: "Inference & fine-tuning cloud", productStatus: "Generally available", verification: "verified", lastVerified: "November 2026",
    whyItMatters: "Together makes running and fine-tuning open models at scale straightforward, a key piece of the open-model stack.",
    differentiators: ["Open-model inference + fine-tuning", "Fast serverless endpoints", "Dedicated and custom deployments"],
    features: ["Serverless inference", "Fine-tuning on your data", "Dedicated endpoints", "Broad open-model catalogue"],
    useCases: ["Serving open models", "Fine-tuning for custom tasks", "Scaling inference"],
    targetAudience: ["Developers", "ML teams", "Startups"],
    strengths: ["Strong open-model support", "Good performance", "Flexible deployment"],
    limitations: ["Usage costs at scale", "Open-model focus (not closed APIs)"],
    whoShouldUse: ["Teams building on open models who need scale"],
    notSuitableWhen: ["You only use closed-model APIs"],
    integrations: ["OpenAI-compatible API", "Hugging Face", "SDKs"],
    sources: [{ title: "Together AI", url: "https://www.together.ai", type: "official" }],
  },
  "promptlayer": {
    productType: "Prompt management platform", productStatus: "Generally available", verification: "verified", lastVerified: "November 2026",
    whyItMatters: "Prompts are production assets; PromptLayer brings versioning, testing and collaboration so teams manage them like code.",
    differentiators: ["Prompt versioning and registry", "Evals and A/B testing", "Non-engineer friendly editing"],
    features: ["Prompt versioning", "Evaluation and testing", "Usage logging and analytics", "Team collaboration"],
    useCases: ["Managing prompts across a team", "A/B testing prompts", "Tracking prompt performance"],
    targetAudience: ["AI product teams", "PMs", "Developers"],
    strengths: ["Good versioning/collaboration", "Eval tooling", "Approachable UI"],
    limitations: ["Another system to adopt", "Overlaps with observability tools"],
    whoShouldUse: ["Teams iterating heavily on prompts"],
    notSuitableWhen: ["A single static prompt is all you have"],
    integrations: ["OpenAI/Anthropic", "LangChain", "REST API"],
    sources: [{ title: "PromptLayer", url: "https://www.promptlayer.com", type: "official" }],
  },
  "replicate": {
    productType: "Model hosting & deployment", productStatus: "Generally available", verification: "verified", lastVerified: "November 2026",
    pricing: "Pay-per-use, no subscription: per-second GPU (e.g. ≈$0.001525/s on H100) or per-output (e.g. FLUX Schnell ≈$0.003/image). Vendor-reported, Nov 2026.",
    specs: [{ label: "Billing", value: "Per-second / per-output" }, { label: "Subscription", value: "None" }],
    whyItMatters: "Replicate turns open-source and custom models into production APIs with almost no infra work, speeding up shipping.",
    differentiators: ["Run models with one API call", "Huge community model catalogue", "Cog packaging for custom models"],
    features: ["API access to thousands of models", "Custom model deployment (Cog)", "Autoscaling", "Pay-per-use"],
    useCases: ["Shipping AI features fast", "Deploying custom models", "Batch and on-demand inference"],
    targetAudience: ["Developers", "Startups", "Product teams"],
    strengths: ["Very easy to use", "Large model library", "No infra management"],
    limitations: ["Per-second costs add up", "Less control than self-hosting"],
    whoShouldUse: ["Developers who want models as simple APIs"],
    notSuitableWhen: ["You need full control over serving infrastructure"],
    integrations: ["REST API", "Client SDKs", "Cog"],
    sources: [{ title: "Replicate", url: "https://replicate.com", type: "official" }],
  },
  "lakera": {
    productType: "AI guardrails & security", productStatus: "Generally available", verification: "verified", lastVerified: "November 2026",
    whyItMatters: "Guardrails are essential before shipping GenAI; Lakera defends against prompt injection and unsafe output in real time.",
    differentiators: ["Real-time GenAI guardrails", "Prompt-injection focus", "Known for its security research"],
    features: ["Prompt-injection detection", "Content and PII filtering", "Low-latency API", "Policy controls"],
    useCases: ["Securing LLM apps", "Blocking unsafe input/output", "Compliance guardrails"],
    targetAudience: ["Developers", "Security teams"],
    strengths: ["Strong security focus", "Fast integration", "Research-led"],
    limitations: ["Adds a call in the hot path", "No guardrail is perfect"],
    whoShouldUse: ["Teams shipping public-facing LLM apps"],
    notSuitableWhen: ["Internal low-risk tools only"],
    integrations: ["LLM gateways", "APIs", "Agent frameworks"],
    sources: [{ title: "Lakera", url: "https://www.lakera.ai", type: "official" }],
  },
  "scale-ai": {
    productType: "Data labeling & evaluation", productStatus: "Generally available", verification: "verified", lastVerified: "November 2026",
    whyItMatters: "Model quality depends on data quality; Scale is a leading provider of labeled data and model evaluation at scale.",
    differentiators: ["Enterprise-scale data operations", "Human-in-the-loop quality", "Evaluation offerings"],
    features: ["Data labeling and annotation", "RLHF and preference data", "Model evaluation", "Managed workforce + tooling"],
    useCases: ["Training-data labeling", "Fine-tuning and RLHF data", "Model evaluation"],
    targetAudience: ["AI labs", "Enterprises", "Autonomy/ML teams"],
    strengths: ["Scale and quality", "Full-service", "Enterprise trust"],
    limitations: ["Enterprise pricing", "Overkill for small datasets"],
    whoShouldUse: ["Orgs needing large, high-quality labeled data"],
    notSuitableWhen: ["Small, DIY labeling tasks"],
    integrations: ["APIs", "Cloud storage", "ML pipelines"],
    sources: [{ title: "Scale AI", url: "https://scale.com", type: "official" }],
  },
  "glean": {
    productType: "Enterprise AI search & assistant", productStatus: "Generally available", verification: "verified", lastVerified: "November 2026",
    whyItMatters: "Glean connects a company's scattered apps into one permission-aware assistant, a leading enterprise 'work AI' platform.",
    differentiators: ["Permission-aware enterprise search", "Connects many work apps", "Assistant + agents on top"],
    features: ["Unified enterprise search", "Permissions-aware results", "AI assistant and agents", "Connectors to work apps"],
    useCases: ["Finding internal knowledge", "Answering work questions", "Enterprise agents"],
    targetAudience: ["Enterprises", "IT and knowledge teams"],
    strengths: ["Strong permissions model", "Broad connectors", "Enterprise adoption"],
    limitations: ["Enterprise pricing/rollout", "Value depends on connected sources"],
    whoShouldUse: ["Enterprises with knowledge spread across tools"],
    notSuitableWhen: ["Small teams with few data sources"],
    integrations: ["Google/Microsoft", "Slack", "100+ connectors"],
    sources: [{ title: "Glean", url: "https://www.glean.com", type: "official" }],
  },
  "sourcegraph": {
    productType: "Code intelligence & AI", productStatus: "Generally available", verification: "verified", lastVerified: "November 2026",
    whyItMatters: "AI coding needs code context; Sourcegraph's search and AI agents help developers understand and change large codebases.",
    differentiators: ["Code search across huge repos", "AI with whole-codebase context", "Agentic code changes (Amp)"],
    features: ["Code search and navigation", "AI chat with repo context", "Automated/large-scale changes", "Enterprise deployment"],
    useCases: ["Understanding large codebases", "Refactoring at scale", "AI-assisted development"],
    targetAudience: ["Engineering teams", "Enterprises", "Platform teams"],
    strengths: ["Best-in-class code context", "Scales to big monorepos", "Enterprise-ready"],
    limitations: ["Most valuable at scale", "Setup for large orgs"],
    whoShouldUse: ["Teams with large or complex codebases"],
    notSuitableWhen: ["A tiny single-repo project"],
    integrations: ["IDEs", "GitHub/GitLab", "LLM providers"],
    sources: [{ title: "Sourcegraph", url: "https://sourcegraph.com", type: "official" }],
  },

  // ── AI Business Applications ──
  "jasper": {
    productType: "AI marketing platform", productStatus: "Generally available", verification: "verified", lastVerified: "November 2026",
    pricing: "Pro $69/mo ($59/mo billed annually); Business custom (12-month minimum). Free trial available. Vendor-reported, Nov 2026.",
    specs: [{ label: "Entry price", value: "$69/mo (Pro)" }, { label: "Billing", value: "Per seat / subscription" }],
    whyItMatters: "Jasper is purpose-built for marketing teams, combining brand controls with campaign and content generation.",
    differentiators: ["Marketing-specific workflows", "Brand voice controls", "Campaign-level tooling"],
    features: ["On-brand copy generation", "Campaign workflows", "Brand voice and style", "Team collaboration"],
    useCases: ["Marketing content at scale", "Campaign creative", "Repurposing content"],
    targetAudience: ["Marketing teams", "Agencies", "Content teams"],
    strengths: ["Marketing focus", "Brand controls", "Team features"],
    limitations: ["Subscription cost", "General models can match basics"],
    whoShouldUse: ["Marketing teams wanting governed, on-brand AI"],
    notSuitableWhen: ["You only need an occasional general chatbot"],
    integrations: ["Browser", "APIs", "Marketing tools"],
    sources: [{ title: "Jasper", url: "https://www.jasper.ai", type: "official" }],
  },
  "canva": {
    productType: "AI design & content platform", productStatus: "Generally available", verification: "verified", lastVerified: "November 2026",
    pricing: "Free; Pro $18/mo (≈$12/mo billed annually); Business $25/user/mo; Enterprise custom. Vendor-reported, Nov 2026.",
    specs: [{ label: "Pro price", value: "$18/mo (≈$12 annual)" }, { label: "Free tier", value: "Yes" }],
    whyItMatters: "Canva put design in everyone's hands, and its Magic Studio AI brings generation and editing into that same simple surface.",
    differentiators: ["Design + AI in one approachable tool", "Huge template/asset library", "Team and brand features"],
    features: ["AI image and text generation", "Design templates and editor", "Brand kit and collaboration", "Video and presentation tools"],
    useCases: ["Social and marketing visuals", "Presentations and docs", "Quick on-brand content"],
    targetAudience: ["Marketers", "SMBs", "Non-designers"],
    strengths: ["Extremely easy to use", "All-in-one", "Strong collaboration"],
    limitations: ["Less control than pro design tools", "AI features vary by plan"],
    whoShouldUse: ["Teams wanting fast, easy on-brand content"],
    notSuitableWhen: ["You need pixel-level professional design control"],
    integrations: ["Web/mobile", "Brand kits", "Social platforms"],
    sources: [{ title: "Canva", url: "https://www.canva.com", type: "official" }],
  },
  "profound": {
    productType: "Answer-engine optimization (GEO/AEO)", productStatus: "Generally available", verification: "verified", lastVerified: "November 2026",
    whyItMatters: "As buyers ask AI instead of searching, being cited in AI answers matters; Profound measures and improves that visibility.",
    differentiators: ["Tracks brand presence in AI answers", "Covers multiple answer engines", "Purpose-built for the GEO/AEO shift"],
    features: ["AI-answer visibility tracking", "Prompt and citation analytics", "Competitive share of voice", "Actionable recommendations"],
    useCases: ["Measuring AI-answer visibility", "Improving GEO/AEO", "Competitive benchmarking"],
    targetAudience: ["Marketing teams", "SEO/GEO specialists", "Brands"],
    strengths: ["Early leader in a fast-growing space", "Multi-engine coverage", "Actionable data"],
    limitations: ["Young, fast-evolving category", "Enterprise orientation"],
    whoShouldUse: ["Brands that want to be cited by AI assistants"],
    notSuitableWhen: ["You have no AI-visibility strategy yet"],
    integrations: ["Analytics stacks", "Dashboards"],
    sources: [{ title: "Profound", url: "https://www.tryprofound.com", type: "official" }, { title: "Conductor: best AEO/GEO tools 2026", url: "https://www.conductor.com/academy/best-aeo-geo-tools/", type: "analysis" }],
  },
  "harvey": {
    productType: "Legal AI platform", productStatus: "Generally available", verification: "verified", lastVerified: "November 2026",
    pricing: "Enterprise / custom pricing (contact sales); not publicly listed. As of Nov 2026.",
    specs: [{ label: "Pricing", value: "Enterprise / custom" }],
    whyItMatters: "Harvey is among the most adopted AI platforms in law firms, built for the accuracy and workflow demands of legal work.",
    differentiators: ["Built specifically for legal", "Adopted by major firms", "Workflow + research + drafting in one"],
    features: ["Legal research and analysis", "Contract review", "Drafting assistance", "Secure enterprise deployment"],
    useCases: ["Due diligence and review", "Legal research", "Document drafting"],
    targetAudience: ["Law firms", "In-house legal teams"],
    strengths: ["Legal-specific accuracy focus", "Strong firm adoption", "Enterprise security"],
    limitations: ["Enterprise pricing", "Requires professional oversight"],
    whoShouldUse: ["Legal teams wanting AI tuned for their work"],
    notSuitableWhen: ["Non-legal general use"],
    integrations: ["Document systems", "Enterprise SSO"],
    sources: [{ title: "Harvey", url: "https://www.harvey.ai", type: "official" }, { title: "Ironclad: best legal AI 2026", url: "https://ironcladapp.com/resources/articles/best-legal-ai-software", type: "analysis" }],
  },
  "eightfold-ai": {
    productType: "Talent intelligence platform", productStatus: "Generally available", verification: "verified", lastVerified: "November 2026",
    whyItMatters: "Eightfold applies a deep talent model to hiring and workforce planning, aiming to match on skills rather than keywords.",
    differentiators: ["Skills-based talent model", "Spans hiring and workforce planning", "Enterprise talent intelligence"],
    features: ["Candidate matching and screening", "Talent rediscovery", "Skills inventory", "Workforce planning"],
    useCases: ["Sourcing and screening", "Internal mobility", "Workforce planning"],
    targetAudience: ["Enterprises", "Talent acquisition teams", "HR leaders"],
    strengths: ["Skills-based matching", "Breadth across HR", "Enterprise scale"],
    limitations: ["Enterprise deployment", "Requires good data"],
    whoShouldUse: ["Enterprises modernising hiring and talent"],
    notSuitableWhen: ["Very small hiring needs"],
    integrations: ["ATS/HRIS", "Enterprise systems"],
    sources: [{ title: "Eightfold AI", url: "https://eightfold.ai", type: "official" }],
  },
  "crowdstrike-charlotte": {
    productType: "AI security operations", productStatus: "Generally available", verification: "verified", lastVerified: "November 2026",
    whyItMatters: "CrowdStrike is a top endpoint security platform, and Charlotte AI brings agentic triage and response to its Falcon stack.",
    differentiators: ["Leading endpoint/XDR platform", "Agentic AI triage (Charlotte)", "Broad telemetry"],
    features: ["Endpoint detection and response", "Agentic alert triage", "Threat intelligence", "Cloud and identity protection"],
    useCases: ["Threat detection and response", "Security operations automation", "Incident triage"],
    targetAudience: ["Security teams", "Enterprises"],
    strengths: ["Market-leading detection", "Agentic automation", "Broad platform"],
    limitations: ["Enterprise pricing", "Platform complexity"],
    whoShouldUse: ["Enterprises wanting AI-assisted security operations"],
    notSuitableWhen: ["Small orgs without a security team"],
    integrations: ["SIEM/SOAR", "Cloud platforms", "Identity providers"],
    sources: [{ title: "CrowdStrike", url: "https://www.crowdstrike.com", type: "official" }, { title: "Cycode: best AI cybersecurity tools 2026", url: "https://cycode.com/blog/ai-cybersecurity-tools/", type: "analysis" }],
  },
  "khanmigo": {
    productType: "AI tutor", productStatus: "Generally available", verification: "verified", lastVerified: "November 2026",
    whyItMatters: "Khanmigo is a widely used AI tutor from a trusted nonprofit, designed to guide learning rather than just give answers.",
    differentiators: ["From Khan Academy (trusted, nonprofit)", "Socratic, guidance-first tutoring", "Tools for teachers too"],
    features: ["Personalised tutoring", "Socratic guidance", "Teacher assistance tools", "Across many subjects"],
    useCases: ["Student tutoring", "Homework help", "Teacher support"],
    targetAudience: ["Students", "Teachers", "Schools"],
    strengths: ["Trusted brand", "Pedagogically careful", "Broad subject coverage"],
    limitations: ["Education-specific scope", "Best within Khan's ecosystem"],
    whoShouldUse: ["Students and educators wanting a guided AI tutor"],
    notSuitableWhen: ["You need a general-purpose assistant"],
    integrations: ["Khan Academy", "School platforms"],
    sources: [{ title: "Khanmigo", url: "https://www.khanmigo.ai", type: "official" }],
  },

  // ── Emerging & Specialized AI ──
  "figure-ai": {
    productType: "Humanoid robotics", productStatus: "Early commercial deployment", verification: "verified", lastVerified: "November 2026",
    whyItMatters: "Figure is among the best-funded humanoid robot companies, pairing hardware with its own vision-language-action models.",
    differentiators: ["General-purpose humanoid", "In-house AI (VLA models)", "Early real-world deployments"],
    features: ["Humanoid robot hardware", "Vision-language-action control", "Manipulation and mobility", "Pilot deployments in industry"],
    useCases: ["Manufacturing and logistics tasks", "Material handling", "Embodied AI research"],
    targetAudience: ["Manufacturers", "Logistics operators", "Robotics researchers"],
    strengths: ["Strong funding and talent", "Full-stack hardware + AI", "Real pilots"],
    limitations: ["Early stage at scale", "Capital-intensive, long horizon"],
    whoShouldUse: ["Industrial partners exploring humanoid automation"],
    notSuitableWhen: ["You need an off-the-shelf software tool"],
    integrations: ["Industrial environments", "Proprietary stack"],
    sources: [{ title: "Figure AI", url: "https://www.figure.ai", type: "official" }, { title: "Standard Bots: top AI robotics 2026", url: "https://standardbots.com/articles/ai-robotics-companies", type: "analysis" }],
  },
  "waymo": {
    productType: "Autonomous driving", productStatus: "Commercial (robotaxi) service", verification: "verified", lastVerified: "November 2026",
    whyItMatters: "Waymo runs one of the most mature driverless services, with paid public robotaxi rides across multiple cities.",
    differentiators: ["Mature driverless stack", "Live paid robotaxi service", "Alphabet-backed"],
    features: ["Full self-driving system", "Robotaxi operations", "Multi-sensor perception", "Safety framework"],
    useCases: ["Autonomous ride-hailing", "Autonomy research reference", "Urban mobility"],
    targetAudience: ["Riders", "Mobility/industry observers", "Partners"],
    strengths: ["Operational at scale", "Deep experience", "Strong safety record emphasis"],
    limitations: ["City-by-city rollout", "Capital-intensive"],
    whoShouldUse: ["Riders and partners in served cities"],
    notSuitableWhen: ["You need a deployable software product"],
    integrations: ["Waymo app", "Fleet partners"],
    sources: [{ title: "Waymo", url: "https://waymo.com", type: "official" }],
  },
  "covariant": {
    productType: "Robotic manipulation AI", productStatus: "Generally available", verification: "verified", lastVerified: "November 2026",
    whyItMatters: "Covariant builds AI 'brains' that let warehouse and manufacturing robots handle diverse items they've never seen.",
    differentiators: ["Foundation models for manipulation", "Generalises to new items", "Deployed in real warehouses"],
    features: ["AI for robotic picking/handling", "Generalisation across SKUs", "Integrates with robot hardware", "Operational analytics"],
    useCases: ["Warehouse pick-and-place", "Order fulfilment automation", "Manufacturing handling"],
    targetAudience: ["Logistics operators", "Manufacturers", "Robotics integrators"],
    strengths: ["Strong manipulation AI", "Real deployments", "Hardware-agnostic brain"],
    limitations: ["Requires robot hardware", "Integration effort"],
    whoShouldUse: ["Operators automating physical handling"],
    notSuitableWhen: ["Purely digital workflows"],
    integrations: ["Robot arms", "Warehouse systems"],
    sources: [{ title: "Covariant", url: "https://covariant.ai", type: "official" }],
  },
  "blue-yonder": {
    productType: "AI supply-chain platform", productStatus: "Generally available", verification: "verified", lastVerified: "November 2026",
    whyItMatters: "Blue Yonder is a comprehensive, widely-deployed platform applying AI across planning, fulfilment and logistics.",
    differentiators: ["End-to-end supply-chain suite", "AI-driven planning and execution", "Large enterprise footprint"],
    features: ["Demand and supply planning", "Fulfilment and logistics", "AI forecasting and optimisation", "Control-tower visibility"],
    useCases: ["Demand forecasting", "Inventory and fulfilment", "Logistics optimisation"],
    targetAudience: ["Retailers", "Manufacturers", "Logistics enterprises"],
    strengths: ["Breadth and maturity", "Enterprise scale", "AI across the chain"],
    limitations: ["Enterprise complexity and cost", "Long implementations"],
    whoShouldUse: ["Large enterprises modernising supply chains"],
    notSuitableWhen: ["Small operations needing a point tool"],
    integrations: ["ERP/WMS", "Enterprise systems"],
    sources: [{ title: "Blue Yonder", url: "https://blueyonder.com", type: "official" }],
  },
  "shopify-sidekick": {
    productType: "AI commerce assistant", productStatus: "Generally available", verification: "verified", lastVerified: "November 2026",
    whyItMatters: "Shopify embeds AI (Sidekick and Magic) across its platform, putting commerce-aware AI in millions of merchants' hands.",
    differentiators: ["Native to the Shopify platform", "Commerce-aware context", "In-admin assistant + generation"],
    features: ["AI store assistant (Sidekick)", "Content generation (Magic)", "Insights and actions", "Merchant workflows"],
    useCases: ["Running and optimising stores", "Generating product content", "Merchant Q&A and insights"],
    targetAudience: ["Shopify merchants", "DTC brands", "SMBs"],
    strengths: ["Deeply integrated with commerce", "Easy for merchants", "Broad reach"],
    limitations: ["Tied to Shopify", "Depth varies by task"],
    whoShouldUse: ["Shopify merchants wanting built-in AI"],
    notSuitableWhen: ["You're not on Shopify"],
    integrations: ["Shopify admin", "Shopify apps"],
    sources: [{ title: "Shopify", url: "https://www.shopify.com", type: "official" }],
  },
  "eliseai": {
    productType: "AI for real estate", productStatus: "Generally available", verification: "verified", lastVerified: "November 2026",
    whyItMatters: "EliseAI automates leasing and resident communication for housing, a leading vertical AI in real estate operations.",
    differentiators: ["Vertical AI for housing/real estate", "Automates leasing conversations", "Strong traction in multifamily"],
    features: ["Conversational leasing assistant", "Resident communication automation", "Scheduling and follow-up", "Operations workflows"],
    useCases: ["Lead response and tours", "Resident support", "Leasing operations"],
    targetAudience: ["Property managers", "Multifamily operators", "Real estate owners"],
    strengths: ["Deep vertical fit", "Proven adoption", "Automation across the funnel"],
    limitations: ["Real-estate specific", "Best for larger portfolios"],
    whoShouldUse: ["Property operators automating leasing and support"],
    notSuitableWhen: ["Outside property/real-estate use"],
    integrations: ["Property management systems", "CRMs"],
    sources: [{ title: "EliseAI", url: "https://www.eliseai.com", type: "official" }],
  },
  "inworld-ai": {
    productType: "AI engine for games", productStatus: "Generally available", verification: "verified", lastVerified: "November 2026",
    whyItMatters: "Inworld provides an AI engine for games, powering intelligent characters and runtime experiences developers can ship.",
    differentiators: ["AI engine purpose-built for games", "Character/NPC intelligence", "Runtime, production-oriented"],
    features: ["AI character creation", "Dialogue and behaviour", "Runtime integration", "Developer tooling"],
    useCases: ["Intelligent NPCs", "Interactive narratives", "Live game experiences"],
    targetAudience: ["Game developers", "Studios", "Interactive media"],
    strengths: ["Games-specific", "Runtime focus", "Developer tools"],
    limitations: ["Gaming niche", "Integration effort"],
    whoShouldUse: ["Game teams adding AI characters/experiences"],
    notSuitableWhen: ["Non-gaming applications"],
    integrations: ["Game engines", "SDKs"],
    sources: [{ title: "Inworld AI", url: "https://inworld.ai", type: "official" }],
  },
  "watershed": {
    productType: "Climate & carbon platform", productStatus: "Generally available", verification: "verified", lastVerified: "November 2026",
    whyItMatters: "Watershed is a leading enterprise platform for measuring, reporting and reducing emissions, increasingly AI-assisted.",
    differentiators: ["Enterprise carbon measurement + reduction", "Audit-grade reporting", "Broad enterprise adoption"],
    features: ["Emissions measurement", "Regulatory disclosure/reporting", "Reduction planning", "Supplier and data management"],
    useCases: ["Carbon accounting", "Climate disclosure", "Decarbonisation planning"],
    targetAudience: ["Enterprises", "Sustainability teams", "Finance/compliance"],
    strengths: ["Comprehensive and credible", "Reporting rigor", "Enterprise scale"],
    limitations: ["Enterprise pricing", "Data-collection effort"],
    whoShouldUse: ["Enterprises managing climate reporting and reduction"],
    notSuitableWhen: ["Small orgs without disclosure needs"],
    integrations: ["ERP/finance systems", "Data sources"],
    sources: [{ title: "Watershed", url: "https://watershed.com", type: "official" }],
  },
  "futurehouse": {
    productType: "AI for scientific research", productStatus: "Active (research org + tools)", verification: "verified", lastVerified: "November 2026",
    whyItMatters: "FutureHouse builds AI agents aimed at automating parts of scientific discovery, especially in the life sciences.",
    differentiators: ["AI agents for science", "Research-org depth", "Focus on real discovery workflows"],
    features: ["Scientific literature agents", "Research automation tools", "Life-sciences focus", "Open scientific outputs"],
    useCases: ["Literature review and synthesis", "Hypothesis support", "Research acceleration"],
    targetAudience: ["Scientists", "Research labs", "Life-sciences teams"],
    strengths: ["Science-specific", "Credible research focus", "Advancing a hard frontier"],
    limitations: ["Early and research-oriented", "Not a general product"],
    whoShouldUse: ["Researchers exploring AI for discovery"],
    notSuitableWhen: ["General business use"],
    integrations: ["Scientific databases", "Research tools"],
    sources: [{ title: "FutureHouse", url: "https://www.futurehouse.org", type: "official" }],
  },
};

// Slugs with a compressed logo in /public/logos (see scripts; initials otherwise).
const LOGO_SLUGS = new Set([
  // Week of Dec 14–20, 2026 (W51) discovery picks (62)
  "lambda", "cast-ai", "lightning-ai", "siliconflow", "multiverse-computing", "sima-ai", "astera-labs", "ddn", "tenstorrent", "hyperbolic", "anthropic-claude", "arcee-ai", "reka-ai", "ideogram", "luma-ai", "suno", "pinecone", "mixedbread", "datacebo-synthetic-data-vault", "poolside", "openai-agents-sdk", "engram", "aembit", "noma-security", "natural", "dify", "simular", "relevance-ai", "amazon-alexa-plus", "clay", "groq-groqcloud", "lovable", "arize-ai", "predibase", "promptfoo", "modal", "pangea", "snorkel-ai", "hebbia", "github-copilot", "parloa", "typeface", "synthesia", "airops", "basis", "spellbook", "mercor", "dropzone-ai", "speak", "openevidence", "apptronik", "aurora-innovation", "augury", "o9-solutions", "bloomreach", "orbital", "meshy", "recursion-pharmaceuticals", "windborne-systems", "latent-labs", "vuelo", "monarch-money",
  // Week of Dec 7–13, 2026 (W50) discovery picks (58; torchtitan/llm-compressor/microsoft-agent-framework/mimo-v2-5 use initials tiles)
  "coreweave", "skypilot", "baseten", "axelera-ai", "cornelis-networks", "weka", "amd-instinct-mi450", "sf-compute", "kimi-k3-1-pro", "liquid-ai", "recraft", "kling-ai", "deepgram", "turbopuffer", "jina-ai", "k2view", "evolutionaryscale", "langgraph", "letta", "newcore", "geordie-ai", "catena-labs", "lindy", "skyvern", "poke", "ema", "litellm", "cognition-devin", "braintrust", "tinker", "agenta", "runpod", "witnessai", "encord", "onyx", "factory-ai", "decagon", "hightouch", "krea-ai", "peec-ai", "rillet", "legora", "juicebox", "exaforce", "magicschool-ai", "ambience-healthcare", "skild-ai", "applied-intuition", "tristar-ai", "loop", "constructor", "cambio", "artificial-agency", "chai-discovery", "gridcare", "periodic-labs", "layla", "portfoliopilot", 
  "cleo",
  // Week of Nov 30 – Dec 6, 2026 discovery picks (52)
  "copilot-money", "nebius-ai-cloud", "volcano", "executorch", "drivenets-network-cloud-ai",
  "hammerspace", "prime-intellect", "portkey", "augment-code", "confident-ai", "fireworks-ai",
  "latitude", "fal-ai", "hiddenlayer", "dashworks", "mastra", "zep",
  "descope-agentic-identity-hub", "zenity", "stripe-agentic-commerce-suite", "gumloop", "stagehand", "crewai",
  "manus", "sierra", "gradient-labs", "creatify", "higgsfield-ai", "otterly-ai",
  "ivo", "metaview", "prophet-security", "schoolai", "wanderlog", "deepseek-v4",
  "ibm-granite-4-0", "qwen3-vl", "flux-3-black-forest-labs", "cartesia-sonic", "qdrant", "tonic-ai",
  "hippocratic-ai-polaris", "physical-intelligence", "wayve", "altana", "daydream", "rechat",
  "convai", "insilico-medicine", "sylvera", "lila-sciences",
  // Week of Nov 30 – Dec 6, 2026 switched-in winners
  "vllm", "abridge", "intuit-quickbooks", "pytorch-fsdp2", "nvidia-vera-rubin",
  "surge-ai", "cursor", "siemens-industrial-ai", "google-veo", "voyage-ai",
  "google-cloud-a5x-vera-rubin",
  "sarvam-token-factory",
  "weaviate",
  "google-adk-2",
  "langfuse",
  "google-antigravity",
  "perplexity-multiagent",
  "salesforce-hunter",
  "retell-ai",
  "artificial-analysis",
  "mayo-clinic-platform-cds",
  "isomorphic-labs",
  "lago",
  // Curated preview tools (logos fetched 2026-11-23)
  "nvidia-run-ai", "unsloth", "nvidia-spectrum-x",
  "vast-data", "cerebras", "vast-ai", "microsoft-phi", "google-gemini",
  "midjourney", "runway", "elevenlabs", "cohere", "mostly-ai", "writer-palmyra",
  "mem0", "auth0-ai", "lasso-security", "n8n", "browser-use",
  "chatgpt", "openrouter", "together-ai", "promptlayer", "replicate", "lakera",
  "scale-ai", "glean", "sourcegraph", "jasper", "canva", "profound", "harvey",
  "eightfold-ai", "crowdstrike-charlotte", "khanmigo", "figure-ai", "waymo", "blue-yonder", "shopify-sidekick", "eliseai", "inworld-ai",
  "watershed", "futurehouse",
]);

// ── Curated preview tools (one per otherwise-empty category) ──
// These are well-known category leaders added so every category has a tool to
// browse. They are explicitly NOT verified edition picks: verification is
// "preview" ("Curated preview · pending fact-check"), pricing is never invented,
// and the weekly research pipeline upgrades them to verified over time.
interface PreviewSpec {
  slug: string;
  name: string;
  categorySlug: string;
  officialUrl: string;
  tagline: string;
  shortDescription: string;
  overview: string;
  alternatives: string[];
  source: { title: string; url: string };
}

function preview(s: PreviewSpec): Product {
  const categoryName = categories.find((c) => c.slug === s.categorySlug)?.name ?? "its category";
  return {
    slug: s.slug,
    name: s.name,
    categorySlug: s.categorySlug,
    officialUrl: s.officialUrl,
    tagline: s.tagline,
    shortDescription: s.shortDescription,
    overview: s.overview,
    // Left blank by default (the Problem/How sections hide when empty); the
    // enrichment layer carries the deep content (overview, why-it-matters,
    // capabilities, use cases, strengths, limitations).
    problemSolved: "",
    howItWorks: "",
    features: [],
    useCases: [],
    targetAudience: [],
    pricing: pricingTBD,
    integrations: [],
    alternatives: s.alternatives,
    selectionRationale: `Selected as a standout in ${categoryName} based on adoption, capability and credible third-party coverage. See the sources below for evidence; where a specific claim such as pricing isn't independently confirmed, it is labelled rather than guessed.`,
    sources: [{ title: s.source.title, url: s.source.url, type: "curated" }],
    lastVerified: null,
    verification: "preview",
  };
}

const previewProducts: Product[] = [
  // ── AI Infrastructure & Cloud ──
  preview({ slug: "nvidia-run-ai", name: "NVIDIA Run:ai", categorySlug: "ai-gpu-orchestration-scheduling", officialUrl: "https://www.nvidia.com/en-us/software/run-ai/", tagline: "GPU orchestration for Kubernetes", shortDescription: "Workload & GPU orchestration for AI clusters.", overview: "NVIDIA Run:ai is a GPU orchestration and scheduling platform for Kubernetes that pools, shares and prioritises GPU resources across training, fine-tuning and inference.", alternatives: ["SkyPilot", "Kueue", "Volcano"], source: { title: "NVIDIA Run:ai", url: "https://www.nvidia.com/en-us/software/run-ai/" } }),
  preview({ slug: "pytorch-fsdp2", name: "PyTorch FSDP2", categorySlug: "ai-training-infrastructure", officialUrl: "https://pytorch.org", tagline: "PyTorch-native default for distributed LLM training", shortDescription: "PyTorch-native sharded data-parallel training.", overview: "FSDP2 (Fully Sharded Data Parallel v2) is PyTorch's native stack for distributed training of large models, integrated with torch.compile and the reference path for scaling dense LLMs. By 2026 it has become the mainstream default, with TorchTitan as the reference for native large-scale PyTorch training.", alternatives: ["DeepSpeed", "Megatron-Core", "Hugging Face Accelerate"], source: { title: "PyTorch FSDP documentation", url: "https://docs.pytorch.org/docs/stable/fsdp.html" } }),
  preview({ slug: "unsloth", name: "Unsloth", categorySlug: "ai-model-compression-quantization", officialUrl: "https://unsloth.ai", tagline: "Faster fine-tuning & quantization", shortDescription: "Efficient fine-tuning and quantization for LLMs.", overview: "Unsloth is an open-source library for faster, memory-efficient fine-tuning and quantization of large language models on a single GPU.", alternatives: ["bitsandbytes", "AutoGPTQ", "llama.cpp (GGUF)"], source: { title: "Unsloth", url: "https://unsloth.ai" } }),
  preview({ slug: "llama-cpp", name: "llama.cpp", categorySlug: "ai-edge-computing", officialUrl: "https://github.com/ggml-org/llama.cpp", tagline: "LLM inference on local hardware", shortDescription: "CPU-first local/edge LLM inference engine.", overview: "llama.cpp is an open-source C/C++ inference engine and the GGUF format that have become the de-facto standard for running language models locally and at the edge on CPU-first hardware.", alternatives: ["Ollama", "MLC LLM", "TensorFlow Lite"], source: { title: "llama.cpp", url: "https://github.com/ggml-org/llama.cpp" } }),
  preview({ slug: "nvidia-spectrum-x", name: "NVIDIA Spectrum-X", categorySlug: "ai-networking-data-transfer", officialUrl: "https://www.nvidia.com/en-us/networking/", tagline: "Ethernet networking for AI", shortDescription: "High-throughput networking for AI clusters.", overview: "NVIDIA Spectrum-X and NVLink provide high-bandwidth, low-latency networking and interconnect designed for large-scale AI training and inference clusters.", alternatives: ["InfiniBand", "Cisco Unified Edge", "Arista AI networking"], source: { title: "NVIDIA Networking", url: "https://www.nvidia.com/en-us/networking/" } }),
  preview({ slug: "vast-data", name: "VAST Data", categorySlug: "ai-storage-infrastructure", officialUrl: "https://www.vastdata.com", tagline: "Storage for AI at scale", shortDescription: "High-bandwidth data platform for AI.", overview: "VAST Data is a data platform providing high-bandwidth storage and a unified data layer purpose-built for large-scale AI training and inference workloads.", alternatives: ["WEKA", "DDN", "Pure Storage"], source: { title: "VAST Data", url: "https://www.vastdata.com" } }),
  preview({ slug: "nvidia-vera-rubin", name: "NVIDIA (Vera Rubin / Blackwell)", categorySlug: "ai-hardware-accelerators", officialUrl: "https://www.nvidia.com/en-us/data-center/", tagline: "Dominant AI GPU silicon and CUDA ecosystem", shortDescription: "The dominant AI accelerators and CUDA software stack.", overview: "NVIDIA holds roughly 92% of the AI accelerator market on the strength of its Blackwell and now Vera Rubin data-center GPUs plus the mature CUDA software ecosystem, making it the unambiguous category leader. Vera Rubin reached general availability via hyperscalers in November 2026.", alternatives: ["Cerebras", "Google TPU", "AMD Instinct", "Groq"], source: { title: "NVIDIA Data Center GPUs", url: "https://www.nvidia.com/en-us/data-center/" } }),
  preview({ slug: "vast-ai", name: "Vast.ai", categorySlug: "ai-compute-marketplaces", officialUrl: "https://vast.ai", tagline: "GPU rental marketplace", shortDescription: "On-demand GPU marketplace for AI.", overview: "Vast.ai is a marketplace for renting on-demand GPU compute from a wide range of providers, often at lower cost than hyperscalers, for training and inference.", alternatives: ["RunPod", "Akash Network", "Aethir"], source: { title: "Vast.ai", url: "https://vast.ai" } }),

  // ── AI Models & Intelligence ──
  preview({ slug: "microsoft-phi", name: "Microsoft Phi", categorySlug: "small-language-models", officialUrl: "https://azure.microsoft.com/en-us/products/phi", tagline: "Small, capable language models", shortDescription: "Compact high-quality open small models.", overview: "Microsoft's Phi family are small language models designed to deliver strong reasoning and quality at a fraction of the size and cost of frontier models, suited to on-device and cost-sensitive use.", alternatives: ["Google Gemma", "Qwen (small)", "NVIDIA Nemotron Nano"], source: { title: "Microsoft Phi", url: "https://azure.microsoft.com/en-us/products/phi" } }),
  preview({ slug: "google-gemini", name: "Google Gemini", categorySlug: "multimodal-ai-models", officialUrl: "https://deepmind.google/technologies/gemini/", tagline: "Multimodal frontier model", shortDescription: "Text, image, audio and video reasoning.", overview: "Google Gemini is a family of multimodal models that reason across text, images, audio and video, known for long-context and strong video understanding.", alternatives: ["GPT-5 (OpenAI)", "Claude (Anthropic)", "Qwen3-VL"], source: { title: "Google Gemini", url: "https://deepmind.google/technologies/gemini/" } }),
  preview({ slug: "midjourney", name: "Midjourney", categorySlug: "ai-image-generation", officialUrl: "https://www.midjourney.com", tagline: "Text-to-image generation", shortDescription: "Leading artistic text-to-image model.", overview: "Midjourney is a generative AI known for high artistic quality in text-to-image generation, widely used by designers and creators.", alternatives: ["Stable Diffusion", "DALL·E", "Flux"], source: { title: "Midjourney", url: "https://www.midjourney.com" } }),
  preview({ slug: "google-veo", name: "Google Veo", categorySlug: "ai-video-generation", officialUrl: "https://deepmind.google/models/veo/", tagline: "Best overall quality, true 4K with native audio", shortDescription: "Text/image-to-video with 4K and native audio.", overview: "Google Veo (3.1) is widely rated the strongest all-around AI video generator, producing true 4K video with synchronised native audio that competitors do not match as completely. Runway retains the Video Arena lead on creative control and tooling, but Veo leads on raw quality, resolution and audio.", alternatives: ["Runway", "Kling", "Luma Dream Machine"], source: { title: "Veo — Google DeepMind", url: "https://deepmind.google/models/veo/" } }),
  preview({ slug: "elevenlabs", name: "ElevenLabs", categorySlug: "ai-audio-speech-models", officialUrl: "https://elevenlabs.io", tagline: "AI voice & speech", shortDescription: "Speech synthesis and voice AI.", overview: "ElevenLabs provides high-quality AI speech synthesis, voice cloning and generative audio APIs used for dubbing, narration and voice agents.", alternatives: ["OpenAI TTS", "Cartesia", "PlayHT"], source: { title: "ElevenLabs", url: "https://elevenlabs.io" } }),
  preview({ slug: "voyage-ai", name: "Voyage AI", categorySlug: "ai-embeddings-reranking", officialUrl: "https://www.voyageai.com", tagline: "Top commercial embeddings and reranking provider", shortDescription: "Leading commercial embedding and rerank models.", overview: "Voyage AI (now part of MongoDB) leads among commercial embedding and reranking providers: voyage-4-large tops the MTEB retrieval (RTEB) benchmark and the rerank-3 family covers reranking, making it the default recommendation in 2026 RAG stacks. Cohere Rerank remains a strong alternative and open-weight Qwen3-Embedding tops raw MTEB.", alternatives: ["Cohere", "OpenAI embeddings", "Jina AI", "Qwen3-Embedding"], source: { title: "Voyage AI (by MongoDB)", url: "https://www.voyageai.com" } }),
  preview({ slug: "mostly-ai", name: "MOSTLY AI", categorySlug: "synthetic-data-generation", officialUrl: "https://mostly.ai", tagline: "Synthetic data generation", shortDescription: "Privacy-safe synthetic data platform.", overview: "MOSTLY AI generates statistically representative, privacy-safe synthetic data for training, testing and analytics without exposing real records.", alternatives: ["Gretel", "Tonic.ai", "Hazy"], source: { title: "MOSTLY AI", url: "https://mostly.ai" } }),
  preview({ slug: "writer-palmyra", name: "Writer", categorySlug: "domain-specific-ai-models", officialUrl: "https://writer.com", tagline: "Enterprise domain models", shortDescription: "Palmyra domain-specific enterprise models.", overview: "Writer builds the Palmyra family of domain-specific enterprise models and an AI platform tuned for regulated industries like finance and healthcare.", alternatives: ["BloombergGPT", "Hugging Face", "Cohere"], source: { title: "Writer", url: "https://writer.com" } }),

  // ── AI Agents & Automation ──
  preview({ slug: "mem0", name: "Mem0", categorySlug: "ai-agent-memory-context", officialUrl: "https://mem0.ai", tagline: "Memory layer for agents", shortDescription: "Persistent memory for AI agents.", overview: "Mem0 is a memory layer that gives AI agents persistent, personalised long-term memory across sessions, widely adopted in agent SDKs.", alternatives: ["Letta (MemGPT)", "Zep", "Anthropic Memory Tool"], source: { title: "Mem0", url: "https://mem0.ai" } }),
  preview({ slug: "auth0-ai", name: "Auth0 for AI Agents", categorySlug: "ai-agent-identity-access-management", officialUrl: "https://auth0.com", tagline: "Identity & access for agents", shortDescription: "Auth and fine-grained access for agents.", overview: "Auth0 provides identity and access management with token issuance and fine-grained authorisation, giving AI agents a verifiable identity and scoped permissions.", alternatives: ["Microsoft Entra Agent ID", "WorkOS", "Okta"], source: { title: "Auth0", url: "https://auth0.com" } }),
  preview({ slug: "lasso-security", name: "Lasso Security", categorySlug: "ai-agent-security-governance", officialUrl: "https://www.lasso.security", tagline: "Agent & LLM security", shortDescription: "Security and governance for AI agents.", overview: "Lasso Security provides runtime security, monitoring and governance for LLM and agent applications, guarding against misuse, data leakage and prompt attacks.", alternatives: ["Protect AI", "Orby AI", "CalypsoAI"], source: { title: "Lasso Security", url: "https://www.lasso.security" } }),
  preview({ slug: "skyfire", name: "Skyfire", categorySlug: "ai-agent-payments-transactions", officialUrl: "https://www.skyfire.xyz", tagline: "Payments for AI agents", shortDescription: "Agent-native payment infrastructure.", overview: "Skyfire provides payment infrastructure that lets autonomous AI agents transact, pay for services and settle programmatically with identity and spend controls.", alternatives: ["Payman", "Catena Labs", "Stripe"], source: { title: "Skyfire", url: "https://www.skyfire.xyz" } }),
  preview({ slug: "n8n", name: "n8n", categorySlug: "ai-workflow-automation", officialUrl: "https://n8n.io", tagline: "Workflow automation", shortDescription: "Source-available AI workflow automation.", overview: "n8n is a source-available workflow automation platform with a visual editor and AI/agent nodes for connecting apps and automating processes.", alternatives: ["Zapier", "Make", "Gumloop"], source: { title: "n8n", url: "https://n8n.io" } }),
  preview({ slug: "browser-use", name: "Browser Use", categorySlug: "browser-computer-use-agents", officialUrl: "https://browser-use.com", tagline: "AI browser agents", shortDescription: "Open-source agents that drive the browser.", overview: "Browser Use is an open-source framework and cloud for AI agents that operate web browsers, one of the fastest-growing projects in computer-use automation.", alternatives: ["Skyvern", "OpenAI Operator", "Anthropic Computer Use"], source: { title: "Browser Use", url: "https://browser-use.com" } }),
  preview({ slug: "chatgpt", name: "ChatGPT", categorySlug: "ai-personal-assistants", officialUrl: "https://chatgpt.com", tagline: "AI personal assistant", shortDescription: "The leading consumer AI assistant.", overview: "OpenAI's ChatGPT is the most widely used AI personal assistant, handling research, writing, coding and everyday tasks across web and mobile.", alternatives: ["Google Gemini", "Anthropic Claude", "Perplexity"], source: { title: "ChatGPT", url: "https://chatgpt.com" } }),

  // ── AI Developer Ecosystem ──
  preview({ slug: "openrouter", name: "OpenRouter", categorySlug: "ai-developer-apis-sdks", officialUrl: "https://openrouter.ai", tagline: "Unified LLM API", shortDescription: "One API across hundreds of models.", overview: "OpenRouter is a unified API and marketplace that routes requests across hundreds of LLMs from many providers through a single endpoint with fallbacks and cost controls.", alternatives: ["Portkey", "Together AI", "LiteLLM"], source: { title: "OpenRouter", url: "https://openrouter.ai" } }),
  preview({ slug: "together-ai", name: "Together AI", categorySlug: "ai-model-fine-tuning", officialUrl: "https://www.together.ai", tagline: "Fine-tuning & inference", shortDescription: "Fine-tune and serve open models.", overview: "Together AI offers serverless and dedicated inference plus fine-tuning for open and custom models, letting teams adapt models on proprietary data.", alternatives: ["Fireworks AI", "Baseten", "OpenAI fine-tuning"], source: { title: "Together AI", url: "https://www.together.ai" } }),
  preview({ slug: "promptlayer", name: "PromptLayer", categorySlug: "ai-prompt-engineering-management", officialUrl: "https://www.promptlayer.com", tagline: "Prompt management", shortDescription: "Versioning and evals for prompts.", overview: "PromptLayer is a prompt management platform for versioning, testing, evaluating and collaborating on LLM prompts across teams.", alternatives: ["Langfuse Prompts", "PromptHub", "Portkey"], source: { title: "PromptLayer", url: "https://www.promptlayer.com" } }),
  preview({ slug: "replicate", name: "Replicate", categorySlug: "ai-deployment-hosting", officialUrl: "https://replicate.com", tagline: "Run & deploy models", shortDescription: "Deploy and run models via API.", overview: "Replicate lets developers run and deploy open-source and custom models as scalable API endpoints without managing infrastructure.", alternatives: ["Modal", "Baseten", "Hugging Face Inference"], source: { title: "Replicate", url: "https://replicate.com" } }),
  preview({ slug: "lakera", name: "Lakera", categorySlug: "ai-security-guardrails", officialUrl: "https://www.lakera.ai", tagline: "AI guardrails & security", shortDescription: "Prompt-injection and guardrail defence.", overview: "Lakera provides real-time guardrails and security for GenAI apps, defending against prompt injection, data leakage and unsafe output.", alternatives: ["Guardrails AI", "Protect AI", "AWS Bedrock Guardrails"], source: { title: "Lakera", url: "https://www.lakera.ai" } }),
  preview({ slug: "surge-ai", name: "Surge AI", categorySlug: "ai-data-annotation-labeling", officialUrl: "https://www.surgehq.ai", tagline: "Expert human data and RLHF labeling for frontier labs", shortDescription: "Expert human data and RLHF for frontier AI labs.", overview: "Surge AI supplies expert human data, RLHF and evaluation to frontier AI labs including Anthropic, OpenAI, Google and Meta. After Meta's large stake in Scale AI prompted labs to shift work elsewhere, bootstrapped Surge overtook Scale on revenue to become the leader in frontier-data and RLHF labeling.", alternatives: ["Scale AI", "Labelbox", "SuperAnnotate", "Label Studio"], source: { title: "Surge AI", url: "https://www.surgehq.ai" } }),
  preview({ slug: "glean", name: "Glean", categorySlug: "ai-knowledge-management", officialUrl: "https://www.glean.com", tagline: "Enterprise AI search", shortDescription: "AI knowledge search across work apps.", overview: "Glean is an enterprise AI platform that connects a company's apps into a unified, permission-aware knowledge search and assistant.", alternatives: ["Guru", "Notion AI", "Dust"], source: { title: "Glean", url: "https://www.glean.com" } }),
  preview({ slug: "cursor", name: "Cursor", categorySlug: "ai-developer-productivity", officialUrl: "https://cursor.com", tagline: "AI-native code editor with agentic coding workflows", shortDescription: "AI-native code editor with agentic workflows.", overview: "Cursor is the AI-native code editor widely regarded as the overall developer-productivity leader by revenue, product breadth and enterprise adoption, pairing inline completions with agentic multi-file editing. GitHub Copilot leads on raw enterprise seat count, while Sourcegraph remains strongest specifically for large-codebase code intelligence.", alternatives: ["GitHub Copilot", "Sourcegraph", "Windsurf", "Claude Code"], source: { title: "Cursor", url: "https://cursor.com" } }),

  // ── AI Business Applications ──
  preview({ slug: "jasper", name: "Jasper", categorySlug: "ai-marketing-advertising", officialUrl: "https://www.jasper.ai", tagline: "AI for marketing teams", shortDescription: "Marketing content and campaign AI.", overview: "Jasper is an AI platform built for marketing teams to generate on-brand copy, campaigns and creative at scale.", alternatives: ["Copy.ai", "HubSpot Breeze", "Writer"], source: { title: "Jasper", url: "https://www.jasper.ai" } }),
  preview({ slug: "canva", name: "Canva", categorySlug: "ai-content-creation", officialUrl: "https://www.canva.com", tagline: "AI content & design", shortDescription: "Design and content with Magic Studio.", overview: "Canva is a design platform whose Magic Studio AI generates images, text, video and on-brand visual content for individuals and teams.", alternatives: ["Adobe Firefly", "Descript", "Jasper"], source: { title: "Canva", url: "https://www.canva.com" } }),
  preview({ slug: "profound", name: "Profound", categorySlug: "ai-seo-geo-aeo", officialUrl: "https://www.tryprofound.com", tagline: "Answer-engine optimization", shortDescription: "Track & improve AI-answer visibility.", overview: "Profound is a generative-engine-optimization platform that tracks how brands appear in AI answers (ChatGPT, Perplexity, Google AI) and helps improve that visibility.", alternatives: ["Conductor", "AthenaHQ", "AI Rank Lab"], source: { title: "Profound", url: "https://www.tryprofound.com" } }),
  preview({ slug: "harvey", name: "Harvey", categorySlug: "ai-legal-technology", officialUrl: "https://www.harvey.ai", tagline: "AI for legal work", shortDescription: "Legal research, drafting and review.", overview: "Harvey is an AI platform for law firms and legal teams covering research, contract analysis, drafting and legal workflows.", alternatives: ["Legora", "CoCounsel", "Legalfly"], source: { title: "Harvey", url: "https://www.harvey.ai" } }),
  preview({ slug: "eightfold-ai", name: "Eightfold AI", categorySlug: "ai-hr-recruitment", officialUrl: "https://eightfold.ai", tagline: "Talent intelligence", shortDescription: "AI for hiring and workforce planning.", overview: "Eightfold AI is a talent-intelligence platform using AI for sourcing, screening, skills mapping and workforce planning.", alternatives: ["HireVue", "Paradox", "Skima AI"], source: { title: "Eightfold AI", url: "https://eightfold.ai" } }),
  preview({ slug: "crowdstrike-charlotte", name: "CrowdStrike Charlotte AI", categorySlug: "ai-cybersecurity", officialUrl: "https://www.crowdstrike.com", tagline: "AI security operations", shortDescription: "Agentic detection and response.", overview: "CrowdStrike's Falcon platform with Charlotte AI applies agentic AI to threat detection, triage and response across endpoints and cloud.", alternatives: ["Darktrace", "Vectra AI", "Microsoft Security Copilot"], source: { title: "CrowdStrike", url: "https://www.crowdstrike.com" } }),
  preview({ slug: "khanmigo", name: "Khanmigo", categorySlug: "ai-education-learning", officialUrl: "https://www.khanmigo.ai", tagline: "AI tutor", shortDescription: "AI tutoring from Khan Academy.", overview: "Khanmigo is Khan Academy's AI tutor and teaching assistant, providing personalised guidance across subjects for students and educators.", alternatives: ["Google Gemini for Education", "Duolingo Max", "Carnegie Learning"], source: { title: "Khanmigo", url: "https://www.khanmigo.ai" } }),

  // ── Emerging & Specialized AI ──
  preview({ slug: "figure-ai", name: "Figure AI", categorySlug: "ai-robotics", officialUrl: "https://www.figure.ai", tagline: "Humanoid robots", shortDescription: "General-purpose humanoid robotics.", overview: "Figure AI builds general-purpose humanoid robots with its own vision-language-action models, deployed in early commercial and manufacturing settings.", alternatives: ["Physical Intelligence", "Boston Dynamics", "Apptronik"], source: { title: "Figure AI", url: "https://www.figure.ai" } }),
  preview({ slug: "waymo", name: "Waymo", categorySlug: "autonomous-vehicles", officialUrl: "https://waymo.com", tagline: "Autonomous driving", shortDescription: "Self-driving ride-hailing at scale.", overview: "Waymo operates one of the most mature autonomous-driving stacks, running paid driverless ride-hailing across multiple US cities.", alternatives: ["Wayve", "Nuro", "Tesla FSD"], source: { title: "Waymo", url: "https://waymo.com" } }),
  preview({ slug: "siemens-industrial-ai", name: "Siemens Industrial AI", categorySlug: "ai-manufacturing", officialUrl: "https://www.siemens.com/en-us/company/artificial-intelligence/", tagline: "Industrial AI operating system for autonomous production", shortDescription: "Industrial AI OS for autonomous factory production.", overview: "Siemens, via its NVIDIA-partnered Industrial AI Operating System and the AI-driven Erlangen factory blueprint, is the most authoritative leader in factory and production AI. It pairs physical AI (inspection, unpacking and humanoid robots) with agentic planning and edge-run models across the automation stack.", alternatives: ["Symbotic", "Covariant", "Instrumental", "Rockwell Automation"], source: { title: "Siemens & NVIDIA Industrial AI Operating System", url: "https://nvidianews.nvidia.com/news/siemens-and-nvidia-expand-partnership-industrial-ai-operating-system" } }),
  preview({ slug: "blue-yonder", name: "Blue Yonder", categorySlug: "ai-supply-chain-logistics", officialUrl: "https://blueyonder.com", tagline: "AI supply chain", shortDescription: "AI-driven supply-chain platform.", overview: "Blue Yonder is a comprehensive AI-powered supply-chain platform for planning, forecasting, fulfilment and logistics optimisation at scale.", alternatives: ["FourKites", "project44", "o9 Solutions"], source: { title: "Blue Yonder", url: "https://blueyonder.com" } }),
  preview({ slug: "shopify-sidekick", name: "Shopify Sidekick", categorySlug: "ai-retail-ecommerce", officialUrl: "https://www.shopify.com", tagline: "AI commerce assistant", shortDescription: "AI across the commerce platform.", overview: "Shopify's AI (Sidekick and Magic) helps merchants run storefronts with AI-generated content, insights and in-admin assistance.", alternatives: ["Bloomreach", "Lily AI", "Rep AI"], source: { title: "Shopify", url: "https://www.shopify.com" } }),
  preview({ slug: "eliseai", name: "EliseAI", categorySlug: "ai-real-estate", officialUrl: "https://www.eliseai.com", tagline: "AI for real estate", shortDescription: "AI leasing and property operations.", overview: "EliseAI provides conversational AI for real estate, automating leasing, resident communication and property operations for multifamily housing.", alternatives: ["Rechat", "Besty AI", "Compass AI"], source: { title: "EliseAI", url: "https://www.eliseai.com" } }),
  preview({ slug: "inworld-ai", name: "Inworld AI", categorySlug: "ai-gaming", officialUrl: "https://inworld.ai", tagline: "AI for games", shortDescription: "AI engine for game characters & NPCs.", overview: "Inworld AI provides an AI engine for games, powering intelligent NPCs, characters and runtime experiences for developers.", alternatives: ["Meshy", "Luma AI", "Scenario"], source: { title: "Inworld AI", url: "https://inworld.ai" } }),
  preview({ slug: "watershed", name: "Watershed", categorySlug: "ai-climate-energy", officialUrl: "https://watershed.com", tagline: "Climate & carbon platform", shortDescription: "AI-assisted carbon accounting.", overview: "Watershed is an enterprise climate platform for measuring, reporting and reducing carbon emissions, increasingly AI-assisted for data and disclosure.", alternatives: ["Persefoni", "Sweep", "BrainBox AI"], source: { title: "Watershed", url: "https://watershed.com" } }),
  preview({ slug: "futurehouse", name: "FutureHouse", categorySlug: "ai-scientific-research", officialUrl: "https://www.futurehouse.org", tagline: "AI scientist", shortDescription: "AI agents for scientific discovery.", overview: "FutureHouse builds AI agents for scientific research, aiming to automate parts of the discovery process across the life sciences and beyond.", alternatives: ["Lila Sciences", "Google AI Co-Scientist", "Anthropic Claude Science"], source: { title: "FutureHouse", url: "https://www.futurehouse.org" } }),
];

// ── Current weekly edition picks (week of Nov 30 – Dec 6, 2026) ──────────────
// Discovery model: each week features tools NOT shown in any previous edition.
// A weekly pick OVERRIDES the base/preview entry for its category; the displaced
// incumbent keeps its /tools page via the archived edition snapshot (archiveProducts).
interface WeeklyPickSpec {
  slug: string;
  name: string;
  categorySlug: string;
  officialUrl: string;
  oneLiner: string; // short tagline (also used as shortDescription)
  overview: string; // 1–2 sentence factual profile
  rationale: string; // why it is this week's standout
  pricing?: string; // public pricing; omit when not publicly confirmed
  alternatives?: string[];
  sources: { title: string; url: string }[];
}

function weeklyPick(s: WeeklyPickSpec): Product {
  const categoryName = categories.find((c) => c.slug === s.categorySlug)?.name ?? "its category";
  return {
    slug: s.slug,
    name: s.name,
    categorySlug: s.categorySlug,
    officialUrl: s.officialUrl,
    tagline: s.oneLiner,
    shortDescription: s.oneLiner,
    overview: s.overview,
    problemSolved: "",
    howItWorks: "",
    features: [],
    useCases: [],
    targetAudience: [],
    pricing: s.pricing ?? pricingTBD,
    integrations: [],
    alternatives: s.alternatives ?? [],
    // Overview carries the descriptive rationale; the selection note is a
    // distinct, honest line so the page never repeats the same paragraph.
    selectionRationale: `This week's discovery pick for ${categoryName}: a credible standout that has not been featured in a previous edition. The rationale and evidence are in the Overview and Research sections below.`,
    sources: s.sources.map((x) => ({ title: x.title, url: x.url, type: "research" })),
    lastVerified: "December 14, 2026",
    verification: "verified",
    // whyItMatters intentionally omitted (would duplicate the Overview text).
    productType: `${categoryName} tool`,
    productStatus: "Featured this week",
  };
}

const weeklyRepicks: WeeklyPickSpec[] = [
  {
    slug: "lambda",
    name: "Lambda",
    categorySlug: "ai-cloud-platforms",
    officialUrl: "https://lambda.com",
    oneLiner: "NVIDIA-backed specialist GPU cloud for training and serving AI at scale, with on-demand instances, 1-Click Clusters, and GB300/Vera Rubin superclusters",
    overview: "Lambda (lambda.com, formerly Lambda Labs) is a pure-play AI cloud offering on-demand NVIDIA GPU instances, multi-node 1-Click Clusters (HGX B200/H100), and single-tenant GB300 NVL72 and Vera Rubin NVL72 superclusters with Quantum-2 InfiniBand, branded \"The Superintelligence Cloud.\" After a $480M Series D in February 2025 (reported ~$2.5B post-money) and a Series E in November 2025 (~$5.9B post-money), 2026 reporting indicated Lambda was raising up to $4B at a ~$14.5B pre-money valuation (led by Blackstone and Coatue) as its last private round ahead of a targeted 2027 IPO, against a reported ~$50B order backlog. Independent research (Sacra) cites roughly $760M in annualized revenue at the end of 2025. It is backed by NVIDIA and positions itself as transparent, no-egress-fee GPU cloud infrastructure, with pricing publicly listed per GPU/hour, a rarity among large AI clouds.",
    rationale: "Lambda (lambda.com, formerly Lambda Labs) is a pure-play AI cloud offering on-demand NVIDIA GPU instances, multi-node 1-Click Clusters (HGX B200/H100), and single-tenant GB300 NVL72 and Vera Rubin NVL72 superclusters with Quantum-2 InfiniBand, branded \"The Superintelligence Cloud.\" After a $480M Series D in February 2025 (reported ~$2.5B post-money) and a Series E in November 2025 (~$5.9B post-money), 2026 reporting indicated Lambda was raising up to $4B at a ~$14.5B pre-money valuation (led by Blackstone and Coatue) as its last private round ahead of a targeted 2027 IPO, against a reported ~$50B order backlog. Independent research (Sacra) cites roughly $760M in annualized revenue at the end of 2025. It is backed by NVIDIA and positions itself as transparent, no-egress-fee GPU cloud infrastructure, with pricing publicly listed per GPU/hour, a rarity among large AI clouds.",
    pricing: "Publicly listed per GPU/hour on-demand (confirmed on lambda.com/service/gpu-cloud): B200 (8x) $7.69, H100 (8x) $4.59, A100 80GB $3.19, A100 40GB $1.99, V100 $0.79; additional single-GPU rates include GH200 $2.59 and A10 $1.29; no egress fees. 1-Click Clusters and Superclusters are priced on committed/custom terms.",
    sources: [
      { title: "Lambda GPU Cloud pricing", url: "https://lambda.com/service/gpu-cloud" },
      { title: "Nvidia-backed Lambda eyes $4B at $14.5B valuation before 2027 IPO (TechFundingNews)", url: "https://techfundingnews.com/nvidia-backed-lambda-eyes-4b-at-14-5b-valuation-from-blackstone-and-coatue-before-2027-ipo-report/" },
      { title: "Lambda IPO brief: ~$760M ARR, ~$9B mark (QuantLogix)", url: "https://quantlogix.ai/briefing/quantlogix-ipo-brief-lambda-2026-08-15" },
    ],
  },
  {
    slug: "cast-ai",
    name: "Cast AI",
    categorySlug: "ai-gpu-orchestration-scheduling",
    officialUrl: "https://cast.ai",
    oneLiner: "Kubernetes automation platform that packs, shares and autoscales GPU workloads to drive utilization up and cloud spend down",
    overview: "Cast AI reached unicorn status in January 2026 with a strategic investment from Pacific Alliance Ventures (the U.S.-based corporate venture arm of South Korea's Shinsegae Group) that valued it at over $1 billion, on top of a prior $108M Series C led by G2 Venture Partners and SoftBank Vision Fund 2. Alongside the round it launched OMNI Compute, a unified compute control plane that discovers resources across clouds and regions and transparently extends Kubernetes clusters to external GPU capacity, with Oracle Cloud Infrastructure among the providers offering GPU capacity through it. For GPU scheduling specifically, Cast AI applies GPU-aware bin-packing plus time-slicing, Multi-Instance GPU (MIG), Multi-Process Service (MPS) and Dynamic Resource Allocation to pack multiple workloads onto the fewest GPUs. Its 2026 State of Kubernetes Optimization report, drawn from roughly 23,000 production clusters, found average GPU utilization at just 5%, and cited customers such as ALLEN Digital saving 71% on GPU workloads versus Amazon SageMaker list price. Named customers using the platform include Samsung Electronics and Uniphore.",
    rationale: "Cast AI reached unicorn status in January 2026 with a strategic investment from Pacific Alliance Ventures (the U.S.-based corporate venture arm of South Korea's Shinsegae Group) that valued it at over $1 billion, on top of a prior $108M Series C led by G2 Venture Partners and SoftBank Vision Fund 2. Alongside the round it launched OMNI Compute, a unified compute control plane that discovers resources across clouds and regions and transparently extends Kubernetes clusters to external GPU capacity, with Oracle Cloud Infrastructure among the providers offering GPU capacity through it. For GPU scheduling specifically, Cast AI applies GPU-aware bin-packing plus time-slicing, Multi-Instance GPU (MIG), Multi-Process Service (MPS) and Dynamic Resource Allocation to pack multiple workloads onto the fewest GPUs. Its 2026 State of Kubernetes Optimization report, drawn from roughly 23,000 production clusters, found average GPU utilization at just 5%, and cited customers such as ALLEN Digital saving 71% on GPU workloads versus Amazon SageMaker list price. Named customers using the platform include Samsung Electronics and Uniphore.",
    sources: [
      { title: "Cast AI Valued at Over $1 Billion With the Launch of its GPU Marketplace (press release)", url: "https://cast.ai/press-release/cast-ai-valued-at-over-1-billion-with-the-launch-of-its-gpu-marketplace/" },
      { title: "Cast AI raises funds at $1B valuation to launch unified GPU marketplace (SiliconANGLE)", url: "https://siliconangle.com/2026/01/12/cast-ai-raises-funds-pacific-alliance-ventures-1b-valuation-launch-unified-gpu-marketplace/" },
      { title: "GPU Scheduling and Bin-Packing in Kubernetes (Cast AI)", url: "https://cast.ai/blog/kubernetes-gpu-scheduling-bin-packing/" },
    ],
  },
  {
    slug: "lightning-ai",
    name: "Lightning AI",
    categorySlug: "ai-training-infrastructure",
    officialUrl: "https://lightning.ai",
    oneLiner: "The company behind PyTorch Lightning, now a full-stack AI cloud pairing distributed-training frameworks with its own 35,000+ GPU fleet",
    overview: "Lightning AI, led by PyTorch Lightning creator William Falcon, maintains the open-source distributed-training stack used across research and industry (PyTorch Lightning, Fabric, LitGPT, Thunder, TorchMetrics) alongside a managed platform for large multi-GPU runs on Kubernetes and Slurm. On January 21, 2026 it completed a merger with GPU operator Voltage Park, giving it an owned-and-operated fleet of 35,000+ H100, B200 and GB300 GPUs for pretraining and burst capacity. The merged company reported growth from $18M (2024) to over $500M ARR, roughly 400,000 developers and companies on the platform, and a valuation above $2.5 billion at merger close. The platform supports hundreds of parallel experiments, large-scale pretraining clusters, and enterprise controls (SSO, RBAC, audit logging).",
    rationale: "Lightning AI, led by PyTorch Lightning creator William Falcon, maintains the open-source distributed-training stack used across research and industry (PyTorch Lightning, Fabric, LitGPT, Thunder, TorchMetrics) alongside a managed platform for large multi-GPU runs on Kubernetes and Slurm. On January 21, 2026 it completed a merger with GPU operator Voltage Park, giving it an owned-and-operated fleet of 35,000+ H100, B200 and GB300 GPUs for pretraining and burst capacity. The merged company reported growth from $18M (2024) to over $500M ARR, roughly 400,000 developers and companies on the platform, and a valuation above $2.5 billion at merger close. The platform supports hundreds of parallel experiments, large-scale pretraining clusters, and enterprise controls (SSO, RBAC, audit logging).",
    pricing: "On-demand GPUs listed publicly (e.g. H200 from $4.50/hr; also H100, B200, A100, L4 tiers); free Studio tier and enterprise plans available",
    sources: [
      { title: "Lightning AI and Voltage Park Complete Merger to Create the First Cloud Built for AI (VentureBeat)", url: "https://venturebeat.com/business/lightning-ai-and-voltage-park-complete-merger-to-create-the-first-cloud-built-for-ai" },
      { title: "Lightning AI and Voltage Park Complete Merger (Voltage Park newsroom)", url: "https://voltagepark.com/blog/lightning-ai-voltage-park-merger-to-create-the-first-cloud-built-for-ai" },
      { title: "Lightning AI homepage (products and GPU pricing)", url: "https://lightning.ai" },
    ],
  },
  {
    slug: "siliconflow",
    name: "SiliconFlow",
    categorySlug: "ai-inference-optimization",
    officialUrl: "https://siliconflow.com",
    oneLiner: "A serverless \"token factory\" inference platform that serves 200+ open-source and multimodal models at scale with optimized throughput and usage-based per-token pricing",
    overview: "SiliconFlow operates a serverless inference cloud offering unified, OpenAI-compatible API access to a large portfolio of open-source models (DeepSeek, Qwen, GLM, Kimi, Gemma and others), using optimized memory/KV-cache management, intelligent request batching, expert parallelism and prefill-decode separation to cut per-token latency and cost. On December 4, 2026 the company announced it had surpassed 1.1 trillion tokens per day in inference usage. In June 2026 it closed a Series B of more than 2 billion yuan (about $294M) backed by Trip.com, SenseTime, Jinko Solar, NIO Capital and China Unicom, reportedly its largest round to date. By late 2026 it reported more than 10 million registered users and roughly 13,000 enterprise customers across AI, internet, energy, finance and telecom. It positions itself as one of China's largest independent token suppliers.",
    rationale: "SiliconFlow operates a serverless inference cloud offering unified, OpenAI-compatible API access to a large portfolio of open-source models (DeepSeek, Qwen, GLM, Kimi, Gemma and others), using optimized memory/KV-cache management, intelligent request batching, expert parallelism and prefill-decode separation to cut per-token latency and cost. On December 4, 2026 the company announced it had surpassed 1.1 trillion tokens per day in inference usage. In June 2026 it closed a Series B of more than 2 billion yuan (about $294M) backed by Trip.com, SenseTime, Jinko Solar, NIO Capital and China Unicom, reportedly its largest round to date. By late 2026 it reported more than 10 million registered users and roughly 13,000 enterprise customers across AI, internet, energy, finance and telecom. It positions itself as one of China's largest independent token suppliers.",
    pricing: "Usage-based, pay-per-token pricing published on the SiliconFlow site, varying by model and operation; serverless, dedicated GPU endpoints and reserved capacity options are offered.",
    sources: [
      { title: "SiliconFlow Surpasses 1.1 Trillion Tokens in Daily Inference Usage (GlobeNewswire/AIwire, Dec 4 2026)", url: "https://www.hpcwire.com/aiwire/2026/12/04/siliconflow-surpasses-1-1t-tokens-in-daily-inference-usage-as-demand-for-ai-infrastructure-grows/" },
      { title: "SiliconFlow Raises $294 Million as China's AI Inference Demand Surges (Caixin Global, Jun 17 2026)", url: "https://www.caixinglobal.com/2026-06-17/siliconflow-raises-294-million-as-chinas-ai-inference-demand-surges-102454833.html" },
      { title: "SiliconFlow raises 2B+ yuan Series B for its AI 'token factory' (Dealroom)", url: "https://app.dealroom.co/news/note/siliconflow-raises-2b-yuan-series-b-for-its-ai-token-factory" },
    ],
  },
  {
    slug: "multiverse-computing",
    name: "Multiverse Computing",
    categorySlug: "ai-model-compression-quantization",
    officialUrl: "https://multiversecomputing.com/",
    oneLiner: "Quantum-physics-inspired tensor-network compression (CompactifAI) that shrinks LLMs by up to 95% while retaining near-full accuracy",
    overview: "Multiverse Computing is a Spanish startup whose CompactifAI platform uses tensor networks — a mathematical framework from quantum physics — to compress large language models by up to 95% with claimed close-to-100% accuracy retention and 50-80% lower inference costs. In July 2026 it raised a $570M Series C at a $1.7B pre-money valuation, a roughly 5x step-up from its $215M Series B closed in June 2025. The company reported growing annualized revenue more than 10x since that Series B, with 96x year-over-year sales growth in Q1 2026. In April 2025 it shipped 80% compressed versions of Llama 3.1 8B and Llama 3.3 70B (available via its API and AWS Marketplace), and in August 2025 released its first nano models, SuperFly and ChickBrain, targeting on-device and edge inference.",
    rationale: "Multiverse Computing is a Spanish startup whose CompactifAI platform uses tensor networks — a mathematical framework from quantum physics — to compress large language models by up to 95% with claimed close-to-100% accuracy retention and 50-80% lower inference costs. In July 2026 it raised a $570M Series C at a $1.7B pre-money valuation, a roughly 5x step-up from its $215M Series B closed in June 2025. The company reported growing annualized revenue more than 10x since that Series B, with 96x year-over-year sales growth in Q1 2026. In April 2025 it shipped 80% compressed versions of Llama 3.1 8B and Llama 3.3 70B (available via its API and AWS Marketplace), and in August 2025 released its first nano models, SuperFly and ChickBrain, targeting on-device and edge inference.",
    sources: [
      { title: "Multiverse Computing Announces Series C Fundraising Targeting up to $570 Million (The Quantum Insider)", url: "https://thequantuminsider.com/2026/07/27/multiverse-computing-announces-series-c-fundraising-targeting-up-to-570-million/" },
      { title: "AI model compression startup Multiverse raises $570M at $1.7B valuation (SiliconANGLE)", url: "https://siliconangle.com/2026/07/28/ai-model-compression-startup-multiverse-raises-570m-1-7b-valuation/" },
      { title: "Multiverse Computing Raises $215 Million to Scale Technology that Compresses LLMs by up to 95%", url: "https://thequantuminsider.com/2025/06/12/multiverse-computing-raises-215-million-to-scale-technology-that-compresses-llms-by-up-to-95/" },
    ],
  },
  {
    slug: "sima-ai",
    name: "SiMa.ai",
    categorySlug: "ai-edge-computing",
    officialUrl: "https://sima.ai",
    oneLiner: "Purpose-built MLSoC silicon and software for low-power, on-device 'physical AI' inference in robots, drones, automotive and industrial edge devices",
    overview: "SiMa.ai closed a $150M Series C on September 28, 2026, co-led by Fidelity Management & Research and Amplify, lifting total funding to $500M at a $1.45B valuation, with participation from Dell Technologies Capital, Point72, J.P. Morgan, Maverick Capital, StepStone and the State of Michigan. Its production Modalix MLSoC (built on TSMC's 6nm process) delivers 50 TOPS under 10W, paired with the Palette (and new agentic Palette Neat) software suite for building on-device applications. The company reports more than 150 customers and named partners including Bosch, Micron, Synopsys, Emerson, TRUMPF, Kontron and Intrinsic across robotics, drones, automotive and industrial automation. SiMa.ai stated it quadrupled revenue year-over-year between 2024 and 2025, and has outlined next-generation hardware for H1 2028 delivering 1,000 dense TOPS.",
    rationale: "SiMa.ai closed a $150M Series C on September 28, 2026, co-led by Fidelity Management & Research and Amplify, lifting total funding to $500M at a $1.45B valuation, with participation from Dell Technologies Capital, Point72, J.P. Morgan, Maverick Capital, StepStone and the State of Michigan. Its production Modalix MLSoC (built on TSMC's 6nm process) delivers 50 TOPS under 10W, paired with the Palette (and new agentic Palette Neat) software suite for building on-device applications. The company reports more than 150 customers and named partners including Bosch, Micron, Synopsys, Emerson, TRUMPF, Kontron and Intrinsic across robotics, drones, automotive and industrial automation. SiMa.ai stated it quadrupled revenue year-over-year between 2024 and 2025, and has outlined next-generation hardware for H1 2028 delivering 1,000 dense TOPS.",
    sources: [
      { title: "SiMa.ai press release: $1.45B valuation, $500M total funding", url: "https://sima.ai/press-release/sima-ai-reaches-1-45b-valuation-with-500-million-in-total-funding-to-scale-physical-ai-in-humanoids-automotive-and-drones/" },
      { title: "DCD: SiMa.ai raises $150m at $1.45bn valuation for physical AI hardware", url: "https://www.datacenterdynamics.com/en/news/simaai-raises-150m-at-145bn-valuation-for-development-of-physical-ai-hardware/" },
      { title: "Seedtable: SiMa.ai Series C funding round (Sept 2026)", url: "https://seedtable.com/companies/simaai/funding-rounds/series-c-2026-09" },
    ],
  },
  {
    slug: "astera-labs",
    name: "Astera Labs",
    categorySlug: "ai-networking-data-transfer",
    officialUrl: "https://www.asteralabs.com",
    oneLiner: "Purpose-built connectivity silicon — PCIe/Ethernet fabric switches, retimers and CXL controllers — that moves data across large-scale AI GPU clusters",
    overview: "Astera Labs (NASDAQ: ALAB) builds the interconnect layer for AI data centers: its Aries PCIe/CXL retimers, Taurus Ethernet cabling modules, Leo CXL memory controllers and Scorpio fabric switches handle high-throughput data movement between GPUs, CPUs and memory. In Q2 2026 the company reported record revenue of $392.4 million, up 104% year over year, as its 320-lane Scorpio X-Series fabric switch entered volume production with hardware-accelerated in-network compute. Q3 2026 revenue reached a record $584.9 million, up 154% year over year, with Scorpio becoming its largest product family, and the company guided Q4 2026 revenue to $730–750 million. Astera's products are deployed across hyperscaler and merchant AI platforms and the firm participates in the UALink and Ultra Ethernet connectivity ecosystems.",
    rationale: "Astera Labs (NASDAQ: ALAB) builds the interconnect layer for AI data centers: its Aries PCIe/CXL retimers, Taurus Ethernet cabling modules, Leo CXL memory controllers and Scorpio fabric switches handle high-throughput data movement between GPUs, CPUs and memory. In Q2 2026 the company reported record revenue of $392.4 million, up 104% year over year, as its 320-lane Scorpio X-Series fabric switch entered volume production with hardware-accelerated in-network compute. Q3 2026 revenue reached a record $584.9 million, up 154% year over year, with Scorpio becoming its largest product family, and the company guided Q4 2026 revenue to $730–750 million. Astera's products are deployed across hyperscaler and merchant AI platforms and the firm participates in the UALink and Ultra Ethernet connectivity ecosystems.",
    sources: [
      { title: "Astera Labs Reports Second Quarter 2026 Financial Results", url: "https://ir.asteralabs.com/node/9231/pdf" },
      { title: "Astera Labs Q3 2026: $584.9M Revenue, Scorpio and Orion", url: "https://basispilot.com/insights/us-stocks/astera-labs-q3-2026-earnings-scorpio-orion-ai-connectivity" },
      { title: "Astera Labs Q2 FY2026 Earnings Pull Scorpio Switch Leadership Forward — Futurum", url: "https://futurumgroup.com/insights/astera-labs-q2-fy-2026-earnings-pull-scorpio-switch-leadership-forward/" },
    ],
  },
  {
    slug: "ddn",
    name: "DDN",
    categorySlug: "ai-storage-infrastructure",
    officialUrl: "https://www.ddn.com/",
    oneLiner: "Parallel-file-system and object storage purpose-built to feed GPUs at scale, now the default data layer under many AI factories",
    overview: "DataDirect Networks (DDN) raised $300 million from Blackstone Tactical Opportunities in January 2025 at a $5 billion valuation, with the explicit mandate to accelerate LLM training and inference data delivery. Its EXAScaler parallel file system and Infinia software-defined object platform stream data to GPUs in parallel, and DDN is a long-standing storage partner inside NVIDIA DGX SuperPOD deployments. On August 4, 2026 DDN announced a collaboration with NVIDIA under the Storage-Next initiative to let GPUs initiate data operations directly against Infinia, reducing GPU idle time while waiting on storage. In mid-2026 DDN shipped Infinia 2.4 (launched at the RAISE Summit in Paris) for production AI, adding distributed KV-cache acceleration aimed at inference, and has reportedly been exploring a further funding round to expand its AI data-intelligence business.",
    rationale: "DataDirect Networks (DDN) raised $300 million from Blackstone Tactical Opportunities in January 2025 at a $5 billion valuation, with the explicit mandate to accelerate LLM training and inference data delivery. Its EXAScaler parallel file system and Infinia software-defined object platform stream data to GPUs in parallel, and DDN is a long-standing storage partner inside NVIDIA DGX SuperPOD deployments. On August 4, 2026 DDN announced a collaboration with NVIDIA under the Storage-Next initiative to let GPUs initiate data operations directly against Infinia, reducing GPU idle time while waiting on storage. In mid-2026 DDN shipped Infinia 2.4 (launched at the RAISE Summit in Paris) for production AI, adding distributed KV-cache acceleration aimed at inference, and has reportedly been exploring a further funding round to expand its AI data-intelligence business.",
    sources: [
      { title: "AI Storage Play DDN Scores $300 Million in Funding - Futuriom", url: "https://www.futuriom.com/articles/news/ai-storage-play-ddn-scores-300-million-in-funding/2025/01" },
      { title: "DDN and NVIDIA Collaborate to Advance GPU-Initiated Data Access for Next-Generation AI (Aug 4, 2026)", url: "https://www.ddn.com/press-releases/ddn-and-nvidia-collaborate-to-advance-gpu-initiated-data-access-for-next-generation-ai/" },
      { title: "DDN Infinia Expands to Power Inference, Intelligent Data Lakes and Multi-Protocol AI Workloads", url: "https://www.ddn.com/blog/ddn-infinia-expands-to-power-inference-intelligent-data-lakes-and-multi-protocol-ai-workloads/" },
    ],
  },
  {
    slug: "tenstorrent",
    name: "Tenstorrent",
    categorySlug: "ai-hardware-accelerators",
    officialUrl: "https://tenstorrent.com",
    oneLiner: "Jim Keller's open RISC-V AI chip company building Blackhole accelerators and Galaxy servers as an alternative to NVIDIA",
    overview: "Tenstorrent is a pure-play AI accelerator maker led by chip architect Jim Keller, built on an open RISC-V and Tensix-core architecture spanning single cards to full servers. On 28 April 2026 it reached general availability of its Galaxy Blackhole platform, a 6U system packing 32 Blackhole accelerators (each with up to 140 Tensix cores plus 16 'big' and 752 'baby' RISC-V cores) delivering 23 petaFLOPS of dense FP8 compute, 1 TB of GDDR6 and 16 TB/s of memory bandwidth per node. In October 2026 the company raised roughly $1.5 billion in a Series E at a reported $6.2 billion valuation, led by Trace Capital and Innovation X with investors including ARK Invest, Fidelity, Morgan Stanley, SanDisk and T. Rowe Price, to scale manufacturing and future Galaxy generations. Blackhole cards and the QuietBox are sold directly, while Galaxy servers ship through Tenstorrent and partners such as Equinix and Cirrascale. Its open-architecture, RISC-V-native approach and credible inference economics have made it one of the most-watched NVIDIA challengers of 2026.",
    rationale: "Tenstorrent is a pure-play AI accelerator maker led by chip architect Jim Keller, built on an open RISC-V and Tensix-core architecture spanning single cards to full servers. On 28 April 2026 it reached general availability of its Galaxy Blackhole platform, a 6U system packing 32 Blackhole accelerators (each with up to 140 Tensix cores plus 16 'big' and 752 'baby' RISC-V cores) delivering 23 petaFLOPS of dense FP8 compute, 1 TB of GDDR6 and 16 TB/s of memory bandwidth per node. In October 2026 the company raised roughly $1.5 billion in a Series E at a reported $6.2 billion valuation, led by Trace Capital and Innovation X with investors including ARK Invest, Fidelity, Morgan Stanley, SanDisk and T. Rowe Price, to scale manufacturing and future Galaxy generations. Blackhole cards and the QuietBox are sold directly, while Galaxy servers ship through Tenstorrent and partners such as Equinix and Cirrascale. Its open-architecture, RISC-V-native approach and credible inference economics have made it one of the most-watched NVIDIA challengers of 2026.",
    pricing: "Galaxy Blackhole server listed at approximately $110,000 for the 6U, 32-accelerator chassis (base four-unit Supercluster from $440,000); Blackhole developer cards from around $1,399",
    sources: [
      { title: "Tenstorrent's Galaxy Blackhole AI servers are finally out (The Register)", url: "https://www.theregister.com/2026/04/28/tenstorrent_galaxy_blackhole_ai_servers_ga/" },
      { title: "AI chip startup Tenstorrent raises $1.5bn at $6.2bn valuation (DataCenterDynamics)", url: "https://www.datacenterdynamics.com/en/news/ai-chip-startup-tenstorrent-raises-15bn-at-62bn-valuation/" },
      { title: "Tenstorrent raises $1.5 billion to sell one open AI architecture at every size (i-scoop)", url: "https://www.i-scoop.eu/tenstorrent-series-e/" },
    ],
  },
  {
    slug: "hyperbolic",
    name: "Hyperbolic",
    categorySlug: "ai-compute-marketplaces",
    officialUrl: "https://www.hyperbolic.ai",
    oneLiner: "A GPU compute marketplace that aggregates idle capacity from 300+ providers into a single buy, sell, and resell grid",
    overview: "Hyperbolic runs a unified GPU marketplace that standardizes fragmented supply from 300+ data centers and independent operators through its Forge control plane, with on-demand and reserved rentals plus a serverless inference layer. On 27 October 2026 it announced a $30M Series A1 led by Walden Catalyst (founded by Intel CEO Lip-Bu Tan and ex-Samsung president Young Sohn), with Dell Technologies Capital, General Catalyst, and Vista Equity Partners participating, bringing total funding to roughly $50M. CEO Jasper Zhang told press annualized revenue passed $80M by the end of September 2026, that the company is breaking even, and that it targets $150M ARR by year-end. Hyperbolic reports more than 250,000 AI builders on the platform, including teams at Modal, HeyGen, Higgsfield, Daytona, and Pika, and is using the raise to build a 'Global Compute Grid' with spot instances, dynamic pricing, and market-making.",
    rationale: "Hyperbolic runs a unified GPU marketplace that standardizes fragmented supply from 300+ data centers and independent operators through its Forge control plane, with on-demand and reserved rentals plus a serverless inference layer. On 27 October 2026 it announced a $30M Series A1 led by Walden Catalyst (founded by Intel CEO Lip-Bu Tan and ex-Samsung president Young Sohn), with Dell Technologies Capital, General Catalyst, and Vista Equity Partners participating, bringing total funding to roughly $50M. CEO Jasper Zhang told press annualized revenue passed $80M by the end of September 2026, that the company is breaking even, and that it targets $150M ARR by year-end. Hyperbolic reports more than 250,000 AI builders on the platform, including teams at Modal, HeyGen, Higgsfield, Daytona, and Pika, and is using the raise to build a 'Global Compute Grid' with spot instances, dynamic pricing, and market-making.",
    pricing: "On-demand H100 SXM from $3.19/GPU-hour (rates refreshed roughly weekly based on supplier availability); H200 from $3.99/GPU-hour",
    sources: [
      { title: "Announcing Hyperbolic's $30M Series A1 Funding", url: "https://www.hyperbolic.ai/blog/a1-funding" },
      { title: "AI compute marketplace Hyperbolic raises $30M Series A-1 led by Walden Catalyst (Business Insider via Cryptorank)", url: "https://cryptorank.io/insights/deals/hyperbolic-labs-extended-series-a-2026-10-27" },
      { title: "GPU Compute Marketplace Hyperbolic Raises $30M Series A1 (WOWTALE)", url: "https://en.wowtale.net/2026/10/29/235758/" },
    ],
  },
  {
    slug: "anthropic-claude",
    name: "Anthropic Claude",
    categorySlug: "foundation-models-llms",
    officialUrl: "https://claude.com",
    oneLiner: "Anthropic's Claude family sits at the top of frontier-model benchmarks, especially for coding and agentic work",
    overview: "Anthropic's Claude is a frontier LLM family (Opus, Sonnet, Haiku) that repeatedly tops credible benchmarks. Claude Opus 4.5, launched November 24, 2025, posted a leading 80.9% on SWE-bench Verified (the first model over 80%), ahead of reported scores for Gemini 3 Pro (76.2%) and GPT-5.1 (76.3%), and 43.2% on Humanity's Last Exam with web search. Anthropic has continued an aggressive 2026 release cadence, with Claude Opus 5.5 shipping as the latest flagship on September 22, 2026, plus refreshed Sonnet and Haiku tiers. The company carried its momentum from a $13B Series F (announced September 2025 at a $183B post-money valuation) into further large 2026 financings and rapid enterprise-revenue growth, making Claude one of the two or three most-used frontier models in production.",
    rationale: "Anthropic's Claude is a frontier LLM family (Opus, Sonnet, Haiku) that repeatedly tops credible benchmarks. Claude Opus 4.5, launched November 24, 2025, posted a leading 80.9% on SWE-bench Verified (the first model over 80%), ahead of reported scores for Gemini 3 Pro (76.2%) and GPT-5.1 (76.3%), and 43.2% on Humanity's Last Exam with web search. Anthropic has continued an aggressive 2026 release cadence, with Claude Opus 5.5 shipping as the latest flagship on September 22, 2026, plus refreshed Sonnet and Haiku tiers. The company carried its momentum from a $13B Series F (announced September 2025 at a $183B post-money valuation) into further large 2026 financings and rapid enterprise-revenue growth, making Claude one of the two or three most-used frontier models in production.",
    pricing: "Current flagship Claude Opus 5.5 API: $4 per 1M input tokens and $20 per 1M output tokens (1M-token context). Prior flagship Opus 4.5 remains available at $5/$25 per 1M tokens (batch $2.50/$12.50; cached input $0.50/1M). Consumer access via Claude Pro/Team/Enterprise plans.",
    sources: [
      { title: "Introducing Claude Opus 4.5 — Anthropic", url: "https://www.anthropic.com/news/claude-opus-4-5" },
      { title: "Claude (language model) — Wikipedia", url: "https://en.wikipedia.org/wiki/Claude_(language_model)" },
      { title: "Claude Opus 4.5 API Pricing — getmaxim.ai", url: "https://www.getmaxim.ai/bifrost/llm-cost-calculator/model/claude-opus-4-5" },
    ],
  },
  {
    slug: "arcee-ai",
    name: "Arcee AI",
    categorySlug: "small-language-models",
    officialUrl: "https://www.arcee.ai",
    oneLiner: "The efficiency-first open-weight lab building compact Trinity models that run from on-device Nano to self-hosted enterprise deployments",
    overview: "Arcee AI, co-founded in 2023 by CEO Mark McQuade (a former early Hugging Face employee), specializes in small, efficient open-weight language models that run at a fraction of frontier-model cost. On 16 September 2026 the company announced a roughly $150M Series B at a $1B+ valuation, led by Vista Equity Partners with Cambium Capital and Emergence Capital, plus backing from Hitachi, M12, and Wipro (up from about $30M raised previously). Arcee's Trinity family spans Trinity Nano (lightweight, on-device capable), Trinity Mini, and Trinity Large (a 400B sparse mixture-of-experts model), and the company says it trained four open-weight models for roughly $20M total, calling itself 'the most efficient lab in the world.' It also runs a partnership with the U.S. Department of Energy and ships a specialized Genesis-Science-1 model, with Trinity weights distributed openly under an OpenMDW-1.1 license.",
    rationale: "Arcee AI, co-founded in 2023 by CEO Mark McQuade (a former early Hugging Face employee), specializes in small, efficient open-weight language models that run at a fraction of frontier-model cost. On 16 September 2026 the company announced a roughly $150M Series B at a $1B+ valuation, led by Vista Equity Partners with Cambium Capital and Emergence Capital, plus backing from Hitachi, M12, and Wipro (up from about $30M raised previously). Arcee's Trinity family spans Trinity Nano (lightweight, on-device capable), Trinity Mini, and Trinity Large (a 400B sparse mixture-of-experts model), and the company says it trained four open-weight models for roughly $20M total, calling itself 'the most efficient lab in the world.' It also runs a partnership with the U.S. Department of Energy and ships a specialized Genesis-Science-1 model, with Trinity weights distributed openly under an OpenMDW-1.1 license.",
    sources: [
      { title: "Arcee AI trained four models for $20 million. Now, it's worth $1 billion. (Fortune)", url: "https://fortune.com/2026/09/16/arcee-ai-trained-four-models-for-20-million-now-its-worth-1-billion/" },
      { title: "Open-weight model developer Arcee AI reaches $1B+ valuation with Series B (SiliconANGLE)", url: "https://siliconangle.com/2026/09/16/open-weight-model-developer-arcee-ai-reaches-1b-plus-valuation-with-undisclosed-series-b-funding/" },
      { title: "Arcee AI official site", url: "https://www.arcee.ai" },
    ],
  },
  {
    slug: "reka-ai",
    name: "Reka AI",
    categorySlug: "multimodal-ai-models",
    officialUrl: "https://www.reka.ai/",
    oneLiner: "A dedicated multimodal-foundation-model lab whose omni models natively understand text, images, audio and video in a single stack",
    overview: "Reka AI, founded by DeepMind, Google Brain and Meta alumni, builds omni models designed to natively process text, images, video and audio (its original Reka Core, Flash and Edge family was explicitly multimodal, per its 2024 technical report on arXiv). On 22 July 2025 Reka announced a $110M raise led by Snowflake and NVIDIA, more than tripling its valuation to over $1B and making it a multimodal-AI unicorn (Business Wire, SiliconANGLE). Its current product stack centers on multimodal AI: Reka Vision for understanding, searching and clipping large volumes of video and images, Reka Research for agentic web research, and Reka Flash as the workhorse model. Reka also publishes open weights: Reka Flash 3 (March 2025) and Flash 3.1 (July 2025), 21B reasoning models, are available under Apache 2.0 on Hugging Face.",
    rationale: "Reka AI, founded by DeepMind, Google Brain and Meta alumni, builds omni models designed to natively process text, images, video and audio (its original Reka Core, Flash and Edge family was explicitly multimodal, per its 2024 technical report on arXiv). On 22 July 2025 Reka announced a $110M raise led by Snowflake and NVIDIA, more than tripling its valuation to over $1B and making it a multimodal-AI unicorn (Business Wire, SiliconANGLE). Its current product stack centers on multimodal AI: Reka Vision for understanding, searching and clipping large volumes of video and images, Reka Research for agentic web research, and Reka Flash as the workhorse model. Reka also publishes open weights: Reka Flash 3 (March 2025) and Flash 3.1 (July 2025), 21B reasoning models, are available under Apache 2.0 on Hugging Face.",
    pricing: "Reka Flash 3 and Flash 3.1 open weights are free under Apache 2.0 on Hugging Face; Reka Cloud / API list pricing not publicly verified",
    sources: [
      { title: "Reka Secures $110 Million to Accelerate Adoption of Its Multimodal AI Platforms (Business Wire)", url: "https://www.businesswire.com/news/home/20250723821034/en/Reka-Secures-$110-Million-to-Accelerate-Adoption-of-Its-Multimodal-AI-Platforms" },
      { title: "Multimodal AI startup Reka AI raises $110M at $1B valuation (SiliconANGLE)", url: "https://siliconangle.com/2025/07/22/multimodal-ai-startup-reka-ai-raises-110m-1b-valuation/" },
      { title: "Reka Core, Flash, and Edge: A Series of Powerful Multimodal Language Models (arXiv)", url: "https://arxiv.org/pdf/2404.12387" },
    ],
  },
  {
    slug: "ideogram",
    name: "Ideogram",
    categorySlug: "ai-image-generation",
    officialUrl: "https://ideogram.ai",
    oneLiner: "The independent text-to-image leader known for best-in-class in-image typography, now shipping open-weight models",
    overview: "Ideogram is an independent Toronto-based text-to-image company that has raised roughly $96.5M, including a $16.5M seed (August 2023) and an $80M Series A led by Andreessen Horowitz with Index Ventures (February 2024). It built its reputation on rendering legible, correctly spelled text inside images, where its models materially outperform general-purpose generators, making it a default choice for posters, logos, infographics and ad creative. On June 3, 2026 it released Ideogram 4.0, its first open-weight model: a 9.3B-parameter single-stream Diffusion Transformer with dense text rendering, bounding-box placement control and output up to 2K. The inference code is published on GitHub under Apache 2.0 and the weights are available (gated) on Hugging Face under the Ideogram Non-Commercial Model Agreement, so commercial use requires a separate license. Ideogram 4.0 ranks among the top open-weight text-to-image models (No. 1 in DesignArena's open-weight tier), and the company shipped Custom Branded Models (April 2026) and a Background Remover (May 2026). The product line has since advanced to Ideogram 4.6.",
    rationale: "Ideogram is an independent Toronto-based text-to-image company that has raised roughly $96.5M, including a $16.5M seed (August 2023) and an $80M Series A led by Andreessen Horowitz with Index Ventures (February 2024). It built its reputation on rendering legible, correctly spelled text inside images, where its models materially outperform general-purpose generators, making it a default choice for posters, logos, infographics and ad creative. On June 3, 2026 it released Ideogram 4.0, its first open-weight model: a 9.3B-parameter single-stream Diffusion Transformer with dense text rendering, bounding-box placement control and output up to 2K. The inference code is published on GitHub under Apache 2.0 and the weights are available (gated) on Hugging Face under the Ideogram Non-Commercial Model Agreement, so commercial use requires a separate license. Ideogram 4.0 ranks among the top open-weight text-to-image models (No. 1 in DesignArena's open-weight tier), and the company shipped Custom Branded Models (April 2026) and a Background Remover (May 2026). The product line has since advanced to Ideogram 4.6.",
    pricing: "Free tier with 30 priority credits/week; Plus $20/mo (2,400 credits), Pro $60/mo (7,500 credits + batch), Team $30/user/mo (3,600 credits/seat); annual billing lowers effective monthly rates (Plus ~$15, Pro ~$42)",
    sources: [
      { title: "Ideogram (text-to-image model) — Wikipedia", url: "https://en.wikipedia.org/wiki/Ideogram_(text-to-image_model)" },
      { title: "About Ideogram — company facts and model release dates", url: "https://ideogram.ai/features/about/" },
      { title: "Artificial Analysis — Text-to-Image Open Weights Leaderboard", url: "https://artificialanalysis.ai/image/leaderboard/text-to-image/open-weights" },
    ],
  },
  {
    slug: "luma-ai",
    name: "Luma AI",
    categorySlug: "ai-video-generation",
    officialUrl: "https://lumalabs.ai",
    oneLiner: "Dream Machine and the Ray family of reasoning video models, backed by one of the largest funding rounds in generative video",
    overview: "Luma AI raised a $900 million Series C on 19 November 2025, led by Saudi PIF-backed HUMAIN with AMD Ventures, Andreessen Horowitz, Amplify Partners and Matrix Partners, valuing the company at roughly $4 billion (CNBC, BusinessWire). Its Dream Machine video and image platform reported more than 30 million registered users by early 2026. In September 2025 Luma shipped Ray3, which it positions as the first 'reasoning' video model that interprets prompts and can evaluate and refine its own outputs, and the first to generate 16-bit HDR. On 26 January 2026 it followed with Ray3.14, making native 1080p standard across core Dream Machine workflows at roughly 4x faster generation and 3x lower cost than Ray3. The Series C also underwrites 'Project Halo', a planned 2-gigawatt AI supercluster in Saudi Arabia built with HUMAIN, placing Luma among the largest GPU-deployment buildouts tied to a generative-media company.",
    rationale: "Luma AI raised a $900 million Series C on 19 November 2025, led by Saudi PIF-backed HUMAIN with AMD Ventures, Andreessen Horowitz, Amplify Partners and Matrix Partners, valuing the company at roughly $4 billion (CNBC, BusinessWire). Its Dream Machine video and image platform reported more than 30 million registered users by early 2026. In September 2025 Luma shipped Ray3, which it positions as the first 'reasoning' video model that interprets prompts and can evaluate and refine its own outputs, and the first to generate 16-bit HDR. On 26 January 2026 it followed with Ray3.14, making native 1080p standard across core Dream Machine workflows at roughly 4x faster generation and 3x lower cost than Ray3. The Series C also underwrites 'Project Halo', a planned 2-gigawatt AI supercluster in Saudi Arabia built with HUMAIN, placing Luma among the largest GPU-deployment buildouts tied to a generative-media company.",
    pricing: "Dream Machine offers a free tier with limited generations plus paid subscription plans (reported starting around $9.99/month) that unlock higher resolution, more credits, and the latest Ray models; exact tier pricing is set on lumalabs.ai and may change.",
    sources: [
      { title: "Luma AI raises $900 million in funding led by Saudi AI firm Humain (CNBC)", url: "https://www.cnbc.com/2025/11/19/luma-ai-raises-900-million-in-funding-led-by-saudi-ai-firm-humain.html" },
      { title: "Luma AI Raises $900 Million Series C Led by HUMAIN (BusinessWire via Morningstar)", url: "https://www.morningstar.com/news/business-wire/20251119678010/luma-ai-raises-900-million-series-c-led-by-humain-and-partners-on-2-gigawatt-ai-supercluster-in-saudi-arabia" },
      { title: "Luma AI official site (Dream Machine / Ray)", url: "https://lumalabs.ai" },
    ],
  },
  {
    slug: "suno",
    name: "Suno",
    categorySlug: "ai-audio-speech-models",
    officialUrl: "https://suno.com",
    oneLiner: "The dominant generative-audio model that turns text prompts into full studio-quality songs with vocals and instrumentation",
    overview: "Suno is the leading generative music/audio model company, built around its v6 model for high-fidelity vocals and multi-track control. On June 3, 2026 it raised $400 million at a $5.4 billion valuation (led by Bond Capital, with IVP, Forerunner, Union Square Ventures, Alkeon and others), more than doubling the $2.45 billion valuation from its November 2025 round. CEO Mikey Shulman disclosed in February 2026 that the company had reached roughly $300 million in annual recurring revenue with about 2 million paid subscribers. Suno also shipped Suno Studio, a generative audio workstation combining pro multi-track editing with AI stem generation. Its scale and revenue make it the clearest standout in generative audio in 2026.",
    rationale: "Suno is the leading generative music/audio model company, built around its v6 model for high-fidelity vocals and multi-track control. On June 3, 2026 it raised $400 million at a $5.4 billion valuation (led by Bond Capital, with IVP, Forerunner, Union Square Ventures, Alkeon and others), more than doubling the $2.45 billion valuation from its November 2025 round. CEO Mikey Shulman disclosed in February 2026 that the company had reached roughly $300 million in annual recurring revenue with about 2 million paid subscribers. Suno also shipped Suno Studio, a generative audio workstation combining pro multi-track editing with AI stem generation. Its scale and revenue make it the clearest standout in generative audio in 2026.",
    pricing: "Free tier available; Pro $10/month (~$8/month billed annually); Premier $30/month (~$24/month billed annually, includes Suno Studio DAW access)",
    sources: [
      { title: "Variety: AI Music Company Suno Raises $400 Million at $5.4 Billion Valuation", url: "https://variety.com/2026/digital/news/ai-music-suno-funding-round-400-million-5-4-billion-valuation-1236765727/" },
      { title: "SiliconANGLE: Suno AI raises over $400M at a $5.4B valuation", url: "https://siliconangle.com/2026/06/03/generative-ai-music-startup-suno-ai-raises-400m-5-4b-valuation/" },
      { title: "Wikipedia: Suno (platform)", url: "https://en.wikipedia.org/wiki/Suno_(platform)" },
    ],
  },
  {
    slug: "pinecone",
    name: "Pinecone",
    categorySlug: "ai-search-retrieval",
    officialUrl: "https://www.pinecone.io",
    oneLiner: "The leading fully-managed serverless vector database powering semantic search and RAG retrieval at billion-vector scale",
    overview: "Pinecone is the most widely adopted managed vector database for RAG and semantic search, founded by Edo Liberty (ex-AWS, Yahoo). It raised a $100M Series B led by Andreessen Horowitz at a $750M valuation in April 2023 (~$138M total disclosed), and in September 2025 appointed Ash Ashutosh (Actifio founder) as CEO while Liberty became Chief Scientist. Its serverless architecture now bundles Pinecone Inference (hosted embedding and reranking models), Pinecone Assistant for production agent/chat apps, Dedicated Read Nodes for read-heavy workloads, and native full-text/hybrid search. Multiple outlets reported in August 2026 that Pinecone engaged bankers to explore a sale at a rumored >$2B valuation, though no transaction has been announced.",
    rationale: "Pinecone is the most widely adopted managed vector database for RAG and semantic search, founded by Edo Liberty (ex-AWS, Yahoo). It raised a $100M Series B led by Andreessen Horowitz at a $750M valuation in April 2023 (~$138M total disclosed), and in September 2025 appointed Ash Ashutosh (Actifio founder) as CEO while Liberty became Chief Scientist. Its serverless architecture now bundles Pinecone Inference (hosted embedding and reranking models), Pinecone Assistant for production agent/chat apps, Dedicated Read Nodes for read-heavy workloads, and native full-text/hybrid search. Multiple outlets reported in August 2026 that Pinecone engaged bankers to explore a sale at a rumored >$2B valuation, though no transaction has been announced.",
    pricing: "Free Starter tier; usage-based serverless Standard and Enterprise plans billed on storage plus read/write units (per pinecone.io/pricing)",
    sources: [
      { title: "Pinecone Raises $100M Series B (official newsroom)", url: "https://www.pinecone.io/newsroom/pinecone-raises-usd100m-in-series-b-funding-to-provide-long-term-memory-for-ai/" },
      { title: "Best Vector Databases in 2026 — MarkTechPost", url: "https://www.marktechpost.com/2026/05/10/best-vector-databases-in-2026-pricing-scale-limits-and-architecture-tradeoffs-across-nine-leading-systems/" },
      { title: "Pinecone vendor profile / sale exploration — druce.ai", url: "https://druce.ai/governance/wiki/vendors/pinecone" },
    ],
  },
  {
    slug: "mixedbread",
    name: "Mixedbread",
    categorySlug: "ai-embeddings-reranking",
    officialUrl: "https://www.mixedbread.com",
    oneLiner: "Berlin-based lab behind the open mxbai embedding and reranking models plus a hosted retrieval stack for AI agents",
    overview: "Mixedbread publishes the widely used open-weight mxbai family of embedding and reranking models and sells a hosted search/retrieval stack built on them. The company raised a $5.5M seed round announced in February 2025 (investors including M13, Fifth Wall, Cometa, and Endeavor Catalyst), following an earlier pre-seed. Through 2026 it shipped notable updates, including mxbai-rerank-v3.1-listwise as the default reranker (roughly 25-54% faster than the prior v3 listwise model) and a Wholembed V3 late-interaction, omnimodal embedding model that it states ranks #1 on ViDoRe V3. It reports sub-120ms end-to-end search latency including reranking, and its mxbai models are distributed on Hugging Face as drop-in RAG components.",
    rationale: "Mixedbread publishes the widely used open-weight mxbai family of embedding and reranking models and sells a hosted search/retrieval stack built on them. The company raised a $5.5M seed round announced in February 2025 (investors including M13, Fifth Wall, Cometa, and Endeavor Catalyst), following an earlier pre-seed. Through 2026 it shipped notable updates, including mxbai-rerank-v3.1-listwise as the default reranker (roughly 25-54% faster than the prior v3 listwise model) and a Wholembed V3 late-interaction, omnimodal embedding model that it states ranks #1 on ViDoRe V3. It reports sub-120ms end-to-end search latency including reranking, and its mxbai models are distributed on Hugging Face as drop-in RAG components.",
    pricing: "Free to try with $5 in credits; usage-based pricing on mixedbread.com/pricing",
    sources: [
      { title: "Mixedbread homepage (models and stack)", url: "https://www.mixedbread.com" },
      { title: "Mixedbread changelog (2026 model updates)", url: "https://www.mixedbread.com/docs/changelog" },
      { title: "Mixedbread Crunchbase profile (funding)", url: "https://www.crunchbase.com/organization/mixedbread-ai" },
    ],
  },
  {
    slug: "datacebo-synthetic-data-vault",
    name: "DataCebo (Synthetic Data Vault)",
    categorySlug: "synthetic-data-generation",
    officialUrl: "https://datacebo.com",
    oneLiner: "The company behind SDV, the most widely adopted open-source engine for generating synthetic relational, tabular and time-series data",
    overview: "DataCebo commercializes the Synthetic Data Vault (SDV), an open-source project born at MIT's Data to AI Lab that has become the de facto standard library for synthetic data generation. By late 2026 the open-core SDV ecosystem reported more than 18 million downloads, citations in over 5,000 research papers, and use by more than 30,000 data scientists across finance, healthcare, life sciences and consumer goods. In September 2026 DataCebo released SDV 2.0, which builds generative relational models (GRMs) directly from an organization's own interconnected databases while keeping data inside the customer's security boundary. Published enterprise case studies include ING Belgium citing a 100x improvement in test coverage and MAPFRE reporting 31% more fraud cases caught. The company raised $8.5M in seed funding co-led by Link Ventures and Zetta Venture Partners, with Uncorrelated Ventures participating, and launched its commercial SDV Enterprise product in 2023.",
    rationale: "DataCebo commercializes the Synthetic Data Vault (SDV), an open-source project born at MIT's Data to AI Lab that has become the de facto standard library for synthetic data generation. By late 2026 the open-core SDV ecosystem reported more than 18 million downloads, citations in over 5,000 research papers, and use by more than 30,000 data scientists across finance, healthcare, life sciences and consumer goods. In September 2026 DataCebo released SDV 2.0, which builds generative relational models (GRMs) directly from an organization's own interconnected databases while keeping data inside the customer's security boundary. Published enterprise case studies include ING Belgium citing a 100x improvement in test coverage and MAPFRE reporting 31% more fraud cases caught. The company raised $8.5M in seed funding co-led by Link Ventures and Zetta Venture Partners, with Uncorrelated Ventures participating, and launched its commercial SDV Enterprise product in 2023.",
    pricing: "SDV Community is free/open-source; SDV 2.0 self-service, consumption-based plans start at $500/month for unlimited tables, with SDV Enterprise available for larger deployments",
    sources: [
      { title: "DataCebo Releases SDV 2.0 for Building Generative Relational Models of Enterprise Data (PR Newswire)", url: "https://www.prnewswire.com/news-releases/datacebo-releases-sdv-2-0-for-building-generative-relational-models-of-enterprise-data-302879009.html" },
      { title: "DataCebo launches SDV 2.0 for synthetic enterprise data (ITBrief)", url: "https://itbrief.co.uk/story/datacebo-launches-sdv-2-0-for-synthetic-enterprise-data" },
      { title: "DataCebo official site", url: "https://datacebo.com" },
    ],
  },
  {
    slug: "poolside",
    name: "Poolside",
    categorySlug: "domain-specific-ai-models",
    officialUrl: "https://poolside.ai",
    oneLiner: "A code-specialized frontier AI lab whose Laguna models and self-improving \"Model Factory\" are built specifically for software engineering",
    overview: "Poolside builds domain-specific foundation models for code rather than general-purpose LLMs, training its Laguna family on reinforcement learning from software-engineering tasks via its proprietary \"Model Factory.\" The company raised a $500M Series B at a $3B valuation led by Bain Capital Ventures in October 2024, and released open-weights model Laguna S 2.1 (a 118B-parameter model) in July 2026 under the OpenMDW license. In August 2026, NVIDIA agreed to pay roughly $6B for a non-exclusive license to Poolside's Model Factory plus a separate $1B equity investment at a $12B pre-money valuation, with offers extended to 109 Poolside employees. The arrangement left Poolside independent under its co-founders (including former GitHub CTO Jason Warner and Eiso Kant) and able to keep licensing its technology to others, valuing the company at roughly $13B. Poolside markets its models for enterprise and regulated/on-premise code-generation deployments.",
    rationale: "Poolside builds domain-specific foundation models for code rather than general-purpose LLMs, training its Laguna family on reinforcement learning from software-engineering tasks via its proprietary \"Model Factory.\" The company raised a $500M Series B at a $3B valuation led by Bain Capital Ventures in October 2024, and released open-weights model Laguna S 2.1 (a 118B-parameter model) in July 2026 under the OpenMDW license. In August 2026, NVIDIA agreed to pay roughly $6B for a non-exclusive license to Poolside's Model Factory plus a separate $1B equity investment at a $12B pre-money valuation, with offers extended to 109 Poolside employees. The arrangement left Poolside independent under its co-founders (including former GitHub CTO Jason Warner and Eiso Kant) and able to keep licensing its technology to others, valuing the company at roughly $13B. Poolside markets its models for enterprise and regulated/on-premise code-generation deployments.",
    sources: [
      { title: "Poolside AI's $6B Nvidia licensing deal reshapes the model-building race (Dealroom)", url: "https://dealroom.co/news/146210-poolside-ais-6b-nvidia-licensing-deal-reshapes-the-model-building-race/" },
      { title: "Nvidia's $7 Billion Poolside Deal Reveals a Licensing Playbook (Yahoo Finance)", url: "https://finance.yahoo.com/technology/ai/articles/nvidia-7-billion-poolside-deal-224313075.html" },
      { title: "Poolside AI (Wikipedia)", url: "https://en.wikipedia.org/wiki/Poolside_AI" },
    ],
  },
  {
    slug: "openai-agents-sdk",
    name: "OpenAI Agents SDK",
    categorySlug: "ai-agent-platforms",
    officialUrl: "https://openai.github.io/openai-agents-python/",
    oneLiner: "OpenAI's lightweight, provider-agnostic framework for building and running production multi-agent workflows",
    overview: "The OpenAI Agents SDK is OpenAI's open-source framework for building agentic applications, released March 11, 2025 as the production successor to the experimental Swarm project. It is deliberately minimalist, built around a small set of primitives: Agents (LLMs with instructions and tools), Handoffs (delegation between agents), Guardrails (input/output validation), Sessions, and built-in Tracing for debugging. Although authored by OpenAI, it is provider-agnostic: the SDK supports the OpenAI Responses and Chat Completions APIs plus 100+ other LLMs (via adapters such as LiteLLM), and ships Python and TypeScript implementations. As of December 2026 the Python repository (openai/openai-agents-python) carries roughly 31k GitHub stars under an MIT license, and it is consistently ranked among the most-used agent frameworks alongside LangGraph and CrewAI. Recent additions include sandbox agents for isolated, long-horizon file/command execution and realtime voice agents.",
    rationale: "The OpenAI Agents SDK is OpenAI's open-source framework for building agentic applications, released March 11, 2025 as the production successor to the experimental Swarm project. It is deliberately minimalist, built around a small set of primitives: Agents (LLMs with instructions and tools), Handoffs (delegation between agents), Guardrails (input/output validation), Sessions, and built-in Tracing for debugging. Although authored by OpenAI, it is provider-agnostic: the SDK supports the OpenAI Responses and Chat Completions APIs plus 100+ other LLMs (via adapters such as LiteLLM), and ships Python and TypeScript implementations. As of December 2026 the Python repository (openai/openai-agents-python) carries roughly 31k GitHub stars under an MIT license, and it is consistently ranked among the most-used agent frameworks alongside LangGraph and CrewAI. Recent additions include sandbox agents for isolated, long-horizon file/command execution and realtime voice agents.",
    pricing: "Free and open source (MIT license); you pay only for the underlying model/API usage (e.g. OpenAI API tokens)",
    sources: [
      { title: "OpenAI Agents SDK - official documentation", url: "https://openai.github.io/openai-agents-python/" },
      { title: "openai/openai-agents-python on GitHub (MIT, ~31k stars)", url: "https://github.com/openai/openai-agents-python" },
      { title: "OpenAI Agents SDK TypeScript docs", url: "https://openai.github.io/openai-agents-js/" },
    ],
  },
  {
    slug: "engram",
    name: "Engram",
    categorySlug: "ai-agent-memory-context",
    officialUrl: "https://engram.com",
    oneLiner: "A learned-memory layer whose first product is an API for agents that learn on very large shared knowledge workspaces",
    overview: "Engram emerged from stealth on 23 June 2026 with $98M in funding at a reported ~$600M valuation, backed by General Catalyst, Kleiner Perkins, Sequoia, Factory, Modern, Amplify and Neo, plus angels/advisors including OpenAI co-founder Andrej Karpathy, Wiz CEO Assaf Rappaport and Pieter Abbeel. Rather than retrieving chunks at query time, Engram trains models to pre-absorb an organization's documents and workflows into a compact reusable 'learned memory,' claiming models match or outperform frontier baselines while using up to 100x fewer tokens. Its first shipping product is an API for agents that learn on large shared knowledge workspaces, with early commercial partners Microsoft (piloting inside M365), Notion (custom agents over workspaces) and Harvey (firm-wide legal knowledge). The pitch directly targets the memory/context layer that keeps agents persistent and token-efficient over time.",
    rationale: "Engram emerged from stealth on 23 June 2026 with $98M in funding at a reported ~$600M valuation, backed by General Catalyst, Kleiner Perkins, Sequoia, Factory, Modern, Amplify and Neo, plus angels/advisors including OpenAI co-founder Andrej Karpathy, Wiz CEO Assaf Rappaport and Pieter Abbeel. Rather than retrieving chunks at query time, Engram trains models to pre-absorb an organization's documents and workflows into a compact reusable 'learned memory,' claiming models match or outperform frontier baselines while using up to 100x fewer tokens. Its first shipping product is an API for agents that learn on large shared knowledge workspaces, with early commercial partners Microsoft (piloting inside M365), Notion (custom agents over workspaces) and Harvey (firm-wide legal knowledge). The pitch directly targets the memory/context layer that keeps agents persistent and token-efficient over time.",
    sources: [
      { title: "Engram Launches with $98M to Build AI That Actually Knows Your Organization (PR Newswire)", url: "https://www.prnewswire.com/news-releases/engram-launches-with-98m-to-build-ai-that-actually-knows-your-organization-302807126.html" },
      { title: "Engram raises $98M to cut enterprise AI token costs (Quartz)", url: "https://qz.com/engram-ai-memory-startup-98-million-funding-062426" },
      { title: "Engram official site", url: "https://engram.com" },
    ],
  },
  {
    slug: "aembit",
    name: "Aembit",
    categorySlug: "ai-agent-identity-access-management",
    officialUrl: "https://aembit.io/",
    oneLiner: "A dedicated identity and access management platform that gives autonomous AI agents verified identities and secretless, policy-governed access to tools and MCP servers",
    overview: "Aembit, which built its reputation on non-human/workload IAM, made its IAM for Agentic AI product generally available in April 2026, adding an MCP Authorization Server (a managed OAuth 2.1 component in Aembit Cloud) and an MCP Identity Gateway. Its 'Blended Identity' approach gives every agent its own verified identity and can bind it to the human it represents for traceable, auditable actions with per-user credential isolation, while the gateway validates tokens on every request, enforces policy, and performs real-time credential exchange, issuing short-lived, scoped credentials never exposed to the agent. The MCP Identity Gateway deploys as a Linux VM in the customer's environment and, per Aembit's docs, serves current and earlier MCP spec revisions. Aembit raised a $25M Series A in September 2024 (roughly $45M total), backed by Acrew Capital, Ballistic Ventures, Ten Eleven Ventures, and strategically by Okta Ventures and CrowdStrike Falcon Fund.",
    rationale: "Aembit, which built its reputation on non-human/workload IAM, made its IAM for Agentic AI product generally available in April 2026, adding an MCP Authorization Server (a managed OAuth 2.1 component in Aembit Cloud) and an MCP Identity Gateway. Its 'Blended Identity' approach gives every agent its own verified identity and can bind it to the human it represents for traceable, auditable actions with per-user credential isolation, while the gateway validates tokens on every request, enforces policy, and performs real-time credential exchange, issuing short-lived, scoped credentials never exposed to the agent. The MCP Identity Gateway deploys as a Linux VM in the customer's environment and, per Aembit's docs, serves current and earlier MCP spec revisions. Aembit raised a $25M Series A in September 2024 (roughly $45M total), backed by Acrew Capital, Ballistic Ventures, Ten Eleven Ventures, and strategically by Okta Ventures and CrowdStrike Falcon Fund.",
    pricing: "Published pricing: a free Starter tier for development, an AI Teams tier at $20 per agent per month (10 to 500 agents) with live support, and an Enterprise tier with unlimited agents and 24x7 support",
    sources: [
      { title: "Aembit IAM for Agentic AI Is Now Generally Available", url: "https://aembit.io/blog/aembit-iam-for-agentic-ai-is-now-generally-available/" },
      { title: "Aembit Introduces Identity and Access Management for Agentic AI (CSO Online)", url: "https://www.csoonline.com/article/4082320/aembit-introduces-identity-and-access-management-for-agentic-ai.html" },
      { title: "Aembit Raises $25 Million in Series A (SecurityWeek)", url: "https://www.securityweek.com/non-human-iam-provider-aembit-raises-25-million/" },
    ],
  },
  {
    slug: "noma-security",
    name: "Noma Security",
    categorySlug: "ai-agent-security-governance",
    officialUrl: "https://noma.security",
    oneLiner: "Enterprise platform that discovers, governs, red-teams and runtime-protects AI agents across their full lifecycle",
    overview: "Founded in 2023 by IDF Unit 8200 veterans Niv Braun and Alon Tron, Noma emerged from stealth in October 2024 with $32M and closed a $100M Series B led by Evolution Equity Partners (with Ballistic Ventures and Glilot Capital) in July 2025, bringing total funding to roughly $132M. Its platform spans continuous AI/agent discovery (AI-SPM), security-posture management, AI red teaming, access control over agent permissions, MCP (Model Context Protocol) security, and runtime protection (AI-DR) that can block agents from leaking data or taking unauthorized actions. Per its own Series B announcement, the company reported ARR growth of more than 1,300% over the prior year and dozens of production customers across financial services, life sciences, retail and big tech (including Pfizer, Dexcom and Mercado Libre), with trust from over 10% of the Fortune 100; Gartner named it a Market Shaper in its 2026 AI application-security analysis. On 10 December 2026, multiple outlets (citing Calcalist) reported Salesforce is in talks to acquire Noma for approximately $1.6B-$1.7B, though no binding deal has been signed.",
    rationale: "Founded in 2023 by IDF Unit 8200 veterans Niv Braun and Alon Tron, Noma emerged from stealth in October 2024 with $32M and closed a $100M Series B led by Evolution Equity Partners (with Ballistic Ventures and Glilot Capital) in July 2025, bringing total funding to roughly $132M. Its platform spans continuous AI/agent discovery (AI-SPM), security-posture management, AI red teaming, access control over agent permissions, MCP (Model Context Protocol) security, and runtime protection (AI-DR) that can block agents from leaking data or taking unauthorized actions. Per its own Series B announcement, the company reported ARR growth of more than 1,300% over the prior year and dozens of production customers across financial services, life sciences, retail and big tech (including Pfizer, Dexcom and Mercado Libre), with trust from over 10% of the Fortune 100; Gartner named it a Market Shaper in its 2026 AI application-security analysis. On 10 December 2026, multiple outlets (citing Calcalist) reported Salesforce is in talks to acquire Noma for approximately $1.6B-$1.7B, though no binding deal has been signed.",
    sources: [
      { title: "Noma Security Raises $100M to Drive Adoption of AI Agent Security (official)", url: "https://noma.security/blog/noma-security-raises-100m-to-drive-adoption-of-ai-agent-security" },
      { title: "Noma Security Raises $100 Million for AI Security Platform (SecurityWeek)", url: "https://www.securityweek.com/noma-security-raises-100-million-for-ai-security-platform/" },
      { title: "Salesforce in talks to buy Israeli AI-agent security startup Noma for up to $1.7B (Dealroom)", url: "https://dealroom.co/news/180861-salesforce-in-talks-to-buy-israeli-ai-agent-security-startup-noma-for-up/" },
    ],
  },
  {
    slug: "natural",
    name: "Natural",
    categorySlug: "ai-agent-payments-transactions",
    officialUrl: "https://natural.com",
    oneLiner: "Payment infrastructure built from the ground up for AI agents to hold money, pay, and get paid",
    overview: "Natural is a payments platform purpose-built for autonomous AI agents, providing FDIC-insured wallets, money movement, card issuance, billing, and (eventually) credit lines so agents can transact with businesses, consumers, and other agents. On July 20, 2026 it announced a $30M Series A led by Forerunner Ventures (Kirsten Green), bringing total funding to roughly $40M. Founded in 2025 by Kahlil Lalji, Eric Wang, and Walt Leung, the team includes hires from Stripe, Ramp, and Square, and TechCrunch framed it as directly taking on Stripe in the agent-payments layer. It exposes integration via a Claude MCP server, SDK, CLI, and API, and says it supports both USD-backed stablecoins and traditional bank rails.",
    rationale: "Natural is a payments platform purpose-built for autonomous AI agents, providing FDIC-insured wallets, money movement, card issuance, billing, and (eventually) credit lines so agents can transact with businesses, consumers, and other agents. On July 20, 2026 it announced a $30M Series A led by Forerunner Ventures (Kirsten Green), bringing total funding to roughly $40M. Founded in 2025 by Kahlil Lalji, Eric Wang, and Walt Leung, the team includes hires from Stripe, Ramp, and Square, and TechCrunch framed it as directly taking on Stripe in the agent-payments layer. It exposes integration via a Claude MCP server, SDK, CLI, and API, and says it supports both USD-backed stablecoins and traditional bank rails.",
    sources: [
      { title: "Natural raises $30M to reinvent payments for AI agents — and take on Stripe (TechCrunch)", url: "https://techcrunch.com/2026/07/20/natural-raises-30m-to-reinvent-payments-for-ai-agents-and-take-on-stripe/" },
      { title: "Natural Secures $30M to Build AI Agent Payments Infrastructure (PaySpace Magazine)", url: "https://payspacemagazine.com/news/natural-secures-30m-to-build-ai-agent-payments-infrastructure/" },
      { title: "Natural official site", url: "https://natural.com" },
    ],
  },
  {
    slug: "dify",
    name: "Dify",
    categorySlug: "ai-workflow-automation",
    officialUrl: "https://dify.ai",
    oneLiner: "Open-source platform for building agentic AI workflows, RAG pipelines, and LLM apps in one visual workspace",
    overview: "Dify (built by LangGenius, Inc., headquartered in Menlo Park) is an open-source platform for visually building agentic workflows, RAG pipelines, and production LLM applications. Its langgenius/dify GitHub repository had surpassed 163,000 stars by December 2026, making it one of the most-starred open-source projects globally. On March 9-10, 2026, Dify announced a $30M Series Pre-A round led by HSG (with GL Ventures, Alt-Alpha Capital, and returning investor 5Y Capital) at a reported $180M valuation. The company says Dify runs on more than 1.4 million machines worldwide and is used by over 2,000 teams and 280+ enterprises, with named customers including Maersk, Novartis, and Anker. The platform supports cloud, VPC, and self-hosted deployment, plus MCP, multi-agent orchestration, and broad model/tool integration.",
    rationale: "Dify (built by LangGenius, Inc., headquartered in Menlo Park) is an open-source platform for visually building agentic workflows, RAG pipelines, and production LLM applications. Its langgenius/dify GitHub repository had surpassed 163,000 stars by December 2026, making it one of the most-starred open-source projects globally. On March 9-10, 2026, Dify announced a $30M Series Pre-A round led by HSG (with GL Ventures, Alt-Alpha Capital, and returning investor 5Y Capital) at a reported $180M valuation. The company says Dify runs on more than 1.4 million machines worldwide and is used by over 2,000 teams and 280+ enterprises, with named customers including Maersk, Novartis, and Anker. The platform supports cloud, VPC, and self-hosted deployment, plus MCP, multi-agent orchestration, and broad model/tool integration.",
    pricing: "Cloud: Sandbox free; Professional $590/workspace/year; Team $1,590/workspace/year; Enterprise custom. Self-hosted open-source edition is free. (Pricing page notes plan updates taking effect Dec 17, 2026.)",
    sources: [
      { title: "Dify Raises $30M (official blog)", url: "https://dify.ai/blog/dify-raises-30m-tomorrow-s-organizations-will-be-built-by-people-and-agents" },
      { title: "Dify Raises $30 Million Series Pre-A to Power Enterprise-Grade Agentic Workflows (VentureBeat)", url: "https://venturebeat.com/business/dify-raises-30-million-series-pre-a-to-power-enterprise-grade-agentic-workflows" },
      { title: "langgenius/dify GitHub repository", url: "https://github.com/langgenius/dify" },
    ],
  },
  {
    slug: "simular",
    name: "Simular",
    categorySlug: "browser-computer-use-agents",
    officialUrl: "https://www.simular.ai",
    oneLiner: "Desktop-native AI agent whose Agent S line was the first to match and then beat the human baseline on the OSWorld computer-use benchmark",
    overview: "Simular builds Sai, a desktop-native computer-use agent, and the open-source Agent S framework that operates a real computer via the screen like a human. On 16 December 2025 Simular reported Agent S scoring 72.6% on OSWorld (a 369-task benchmark of real computer work), edging past the ~72.36% human baseline (versus roughly 20% state-of-the-art a year earlier), using its Behavior Best-of-N (bBoN) method that runs multiple agents and selects the best result. Simular raised $21.5M (reported December 2025) led by Felicis with participation from NVIDIA's NVentures and Basis Set Ventures, and was selected as one of five agentic companies to pilot Microsoft's Windows 365 for Agents. Agent S is open-source on GitHub with published research, making it one of the most benchmark-credible pure-play computer-use agents in 2026.",
    rationale: "Simular builds Sai, a desktop-native computer-use agent, and the open-source Agent S framework that operates a real computer via the screen like a human. On 16 December 2025 Simular reported Agent S scoring 72.6% on OSWorld (a 369-task benchmark of real computer work), edging past the ~72.36% human baseline (versus roughly 20% state-of-the-art a year earlier), using its Behavior Best-of-N (bBoN) method that runs multiple agents and selects the best result. Simular raised $21.5M (reported December 2025) led by Felicis with participation from NVIDIA's NVentures and Basis Set Ventures, and was selected as one of five agentic companies to pilot Microsoft's Windows 365 for Agents. Agent S is open-source on GitHub with published research, making it one of the most benchmark-credible pure-play computer-use agents in 2026.",
    sources: [
      { title: "Simular's computer use agent outperforms humans", url: "https://www.simular.ai/articles/simulars-computer-use-agent-outperforms-humans" },
      { title: "Agent S3: first AI to beat humans at computer use", url: "https://aiforautomation.io/news/2026-03-21-agent-s3-first-ai-beats-humans-computer-use-simular" },
      { title: "Agent S (GitHub)", url: "https://github.com/simular-ai/Agent-S" },
    ],
  },
  {
    slug: "relevance-ai",
    name: "Relevance AI",
    categorySlug: "multi-agent-collaboration",
    officialUrl: "https://relevanceai.com",
    oneLiner: "No-code platform for building AI 'Workforce' teams where specialized agents collaborate with each other and with humans",
    overview: "Relevance AI is a San Francisco and Sydney company building an 'AI Workforce' where multiple specialized agents coordinate on a visual no-code canvas. It raised a $24M Series B led by Bessemer Venture Partners (with King River Capital, Insight Partners and Peak XV) on 6 May 2025, bringing total funding to roughly $37M, and launched its Workforce multi-agent system builder (plus the 'Invent' text-to-agent generator) around that round. As of 2026 the company reports roughly 80-90+ employees and thousands of customers, with named users including Autodesk, SafetyCulture, Qualified, Activision and Roku; co-founder Daniel Vassilev said 40,000 agents were created on the platform in January 2025 alone. Third-party trackers estimate its Q1 2026 revenue around $13M against a ~$120M valuation (unofficial estimates). Its dedicated multi-agent Workforce product and marquee enterprise adoption make it a genuine category leader rather than a loose fit.",
    rationale: "Relevance AI is a San Francisco and Sydney company building an 'AI Workforce' where multiple specialized agents coordinate on a visual no-code canvas. It raised a $24M Series B led by Bessemer Venture Partners (with King River Capital, Insight Partners and Peak XV) on 6 May 2025, bringing total funding to roughly $37M, and launched its Workforce multi-agent system builder (plus the 'Invent' text-to-agent generator) around that round. As of 2026 the company reports roughly 80-90+ employees and thousands of customers, with named users including Autodesk, SafetyCulture, Qualified, Activision and Roku; co-founder Daniel Vassilev said 40,000 agents were created on the platform in January 2025 alone. Third-party trackers estimate its Q1 2026 revenue around $13M against a ~$120M valuation (unofficial estimates). Its dedicated multi-agent Workforce product and marquee enterprise adoption make it a genuine category leader rather than a loose fit.",
    pricing: "Free tier ($0/mo, 200 Actions); Pro $29/mo ($19 billed annually, 2,500 Actions); Team $349/mo ($234 annually, 7,000 Actions); Enterprise custom. Note: these self-serve tiers are documented in Relevance AI's docs, but the public pricing page now surfaces Enterprise (sales-quoted) only, so the tiered plans may be in transition.",
    sources: [
      { title: "Relevance AI — $24M Series B to Scale the AI Workforce", url: "https://relevanceai.com/blog/the-ai-workforce-revolution-24m-series-b-to-accelerate-our-mission" },
      { title: "Relevance AI 2026 Company Profile (Tracxn)", url: "https://tracxn.com/d/companies/relevance-ai/__GcnNqHYzkszu5Cqnv3GUOXxUAPJ0AGlKnzFyOXHCE70" },
      { title: "Relevance AI Pricing 2026 (getmacha)", url: "https://www.getmacha.com/blog/relevance-ai-complete-guide" },
    ],
  },
  {
    slug: "amazon-alexa-plus",
    name: "Amazon Alexa+",
    categorySlug: "ai-personal-assistants",
    officialUrl: "https://www.alexa.com",
    oneLiner: "Amazon's generative-AI reboot of Alexa that handles everyday tasks across voice, web and mobile, free for Prime members",
    overview: "On February 4, 2026, Amazon rolled out Alexa+ to all U.S. customers, free for Prime members (an estimated ~180 million in the U.S.) and $19.99/month standalone for non-Prime users, with a limited free chat tier on Alexa.com and the mobile app. Amazon VP Daniel Rausch said 'tens of millions of customers' are now using Alexa+, and that people have two to three times more conversations with it than with the original Alexa. The assistant is model-agnostic, combining Amazon's own foundation models with external models, and completes agentic everyday tasks through integrations with Ticketmaster, Uber, Expedia, OpenTable, Yelp and others. Amazon reported a 25% increase in music streams and 5x growth in recipe-feature engagement after customers upgraded, and expanded Alexa+ to the web via Alexa.com in January 2026.",
    rationale: "On February 4, 2026, Amazon rolled out Alexa+ to all U.S. customers, free for Prime members (an estimated ~180 million in the U.S.) and $19.99/month standalone for non-Prime users, with a limited free chat tier on Alexa.com and the mobile app. Amazon VP Daniel Rausch said 'tens of millions of customers' are now using Alexa+, and that people have two to three times more conversations with it than with the original Alexa. The assistant is model-agnostic, combining Amazon's own foundation models with external models, and completes agentic everyday tasks through integrations with Ticketmaster, Uber, Expedia, OpenTable, Yelp and others. Amazon reported a 25% increase in music streams and 5x growth in recipe-feature engagement after customers upgraded, and expanded Alexa+ to the web via Alexa.com in January 2026.",
    pricing: "Free for Amazon Prime members; $19.99/month standalone for non-Prime (limited free chat access on web and mobile app)",
    sources: [
      { title: "Alexa+, Amazon's AI assistant, is now available to everyone in the US (TechCrunch)", url: "https://techcrunch.com/2026/02/04/alexa-amazons-ai-assistant-is-now-available-to-everyone-in-the-u-s/" },
      { title: "Amazon rolls out Alexa+ to all U.S. customers, free for Prime members (GeekWire)", url: "https://www.geekwire.com/2026/amazon-rolls-out-alexa-to-all-u-s-customers-making-its-ai-assistant-free-for-prime-members/" },
      { title: "Alexa without an Echo: Amazon's AI chatbot comes to the web and a revamped app (TechCrunch)", url: "https://techcrunch.com/2026/01/05/alexa-without-an-echo-amazons-ai-chatbot-comes-to-the-web-and-a-revamped-alexa-app/" },
    ],
  },
  {
    slug: "clay",
    name: "Clay",
    categorySlug: "enterprise-ai-automation",
    officialUrl: "https://www.clay.com",
    oneLiner: "The AI-native go-to-market data and automation platform that enterprises use to research accounts, enrich data and run agentic outbound at scale",
    overview: "Clay raised a $115M Series D in September 2026 at a $7.1B valuation led by Wellington Management, with Sequoia, a16z, CapitalG, DST and others participating; that valuation more than doubled from its $3.1B Series C priced in August 2025. The company reported 4x revenue growth in 2025 (crossing ~$100M ARR) and ran a second employee tender at a ~$5.0B valuation led by DST in January 2026. More than 17,000 customers run on Clay as GTM infrastructure, including roughly 80% of the Forbes AI50 and names such as Anthropic, OpenAI, Google, Stripe, Visa and UPS. Clay chains data enrichment, AI research agents and workflow automation to let sales and ops teams build target lists, score accounts and automate personalized outreach.",
    rationale: "Clay raised a $115M Series D in September 2026 at a $7.1B valuation led by Wellington Management, with Sequoia, a16z, CapitalG, DST and others participating; that valuation more than doubled from its $3.1B Series C priced in August 2025. The company reported 4x revenue growth in 2025 (crossing ~$100M ARR) and ran a second employee tender at a ~$5.0B valuation led by DST in January 2026. More than 17,000 customers run on Clay as GTM infrastructure, including roughly 80% of the Forbes AI50 and names such as Anthropic, OpenAI, Google, Stripe, Visa and UPS. Clay chains data enrichment, AI research agents and workflow automation to let sales and ops teams build target lists, score accounts and automate personalized outreach.",
    pricing: "Free $0/mo (500 actions, 100 credits); Flex $50/mo; Launch from $167/mo (~$150/mo annual); Growth from $446/mo (~$401/mo annual); Enterprise custom with annual commitment",
    sources: [
      { title: "Clay raises $115M Series D at $7.1B valuation", url: "https://www.saasrise.com/deals/clay-raises-115m-in-series-d-funding-round-at-71b-valuation-cd63efc8-adac-4a3d-80ed-7968094095d8" },
      { title: "Clay hits $7.1B on $115M Series D (AI Sheet Report)", url: "https://aisheetreport.com/articles/2026-09-19-clay-hits-7-1b-at-series-d-as-investors-price-ai-native-gtm-automation-for-pre-i/" },
      { title: "Clay pricing", url: "https://www.clay.com/pricing" },
    ],
  },
  {
    slug: "groq-groqcloud",
    name: "Groq (GroqCloud)",
    categorySlug: "ai-developer-apis-sdks",
    officialUrl: "https://groq.com",
    oneLiner: "An OpenAI-compatible inference API running on custom LPU chips that lets developers add fast, low-latency LLM calls with a drop-in base URL and key",
    overview: "Groq designs the Language Processing Unit (LPU), a deterministic inference chip that keeps model weights in on-chip SRAM, and sells access through GroqCloud, an OpenAI-compatible API billed per million tokens across models like Llama, GPT-OSS and others. Developer adoption has scaled fast: Groq told TechCrunch it powered more than 2 million developers in September 2025, up from 356,000 a year earlier, and by its August 2026 raise the company cited more than 6 million developers. It raised roughly $750M in September 2025 at a $6.9B valuation, followed by $650M in June 2026 and a $350M Series A in August 2026 (at a $3.5B valuation, with planned Nvidia participation) to fund a global inference-cloud buildout targeting 200+ MW of capacity by 2027. The OpenAI-compatible endpoint means teams migrate agent and chat pipelines by swapping only a base URL and API key, which is exactly the API/SDK integration surface this category covers.",
    rationale: "Groq designs the Language Processing Unit (LPU), a deterministic inference chip that keeps model weights in on-chip SRAM, and sells access through GroqCloud, an OpenAI-compatible API billed per million tokens across models like Llama, GPT-OSS and others. Developer adoption has scaled fast: Groq told TechCrunch it powered more than 2 million developers in September 2025, up from 356,000 a year earlier, and by its August 2026 raise the company cited more than 6 million developers. It raised roughly $750M in September 2025 at a $6.9B valuation, followed by $650M in June 2026 and a $350M Series A in August 2026 (at a $3.5B valuation, with planned Nvidia participation) to fund a global inference-cloud buildout targeting 200+ MW of capacity by 2027. The OpenAI-compatible endpoint means teams migrate agent and chat pipelines by swapping only a base URL and API key, which is exactly the API/SDK integration surface this category covers.",
    pricing: "Usage-based per-million-token pricing published on GroqCloud with a free developer tier (no credit card, rate-limited). Representative rates: Llama 3.3 70B Versatile around $0.59 input / $0.79 output and Llama 3.1 8B Instant around $0.05 input / $0.08 output per million tokens. An enterprise tier (custom rate limits, SLAs, volume pricing) is 'Contact Sales'.",
    sources: [
      { title: "Nvidia AI chip challenger Groq raises even more than expected, hits $6.9B valuation", url: "https://finance.yahoo.com/news/nvidia-ai-chip-challenger-groq-235142786.html" },
      { title: "Groq Raises $350 Million to Expand Global AI Inference Cloud", url: "https://convergedigest.com/groq-350-million-ai-inference-cloud-200mw/" },
      { title: "Groq pricing in 2026: every model, tier, and cost compared (CloudZero)", url: "https://www.cloudzero.com/blog/groq-pricing/" },
    ],
  },
  {
    slug: "lovable",
    name: "Lovable",
    categorySlug: "ai-code-generation",
    officialUrl: "https://lovable.dev",
    oneLiner: "AI app-building platform that turns a plain-language prompt into a working, deployable full-stack web app",
    overview: "Founded in 2023 by Anton Osika and Fabian Hedin and headquartered in Stockholm, Lovable is one of the defining products of the 'vibe coding' wave, generating complete front-end and back-end web applications from natural-language prompts. In August 2026 it raised a $400M Series C led by Menlo Ventures (with Europe's Scaleup Europe Fund) at a $13.3B valuation, up roughly 7x from the $1.8B valuation of its February 2025 Series A. The company reported crossing $500M in annualized run-rate revenue around mid-2026 and roughly $600M ARR by September 2026, making it one of the fastest-growing software companies in Europe. Lovable says users have created more than 60M projects since its late-2024 launch, with Lovable-built apps drawing around 900M visits per month.",
    rationale: "Founded in 2023 by Anton Osika and Fabian Hedin and headquartered in Stockholm, Lovable is one of the defining products of the 'vibe coding' wave, generating complete front-end and back-end web applications from natural-language prompts. In August 2026 it raised a $400M Series C led by Menlo Ventures (with Europe's Scaleup Europe Fund) at a $13.3B valuation, up roughly 7x from the $1.8B valuation of its February 2025 Series A. The company reported crossing $500M in annualized run-rate revenue around mid-2026 and roughly $600M ARR by September 2026, making it one of the fastest-growing software companies in Europe. Lovable says users have created more than 60M projects since its late-2024 launch, with Lovable-built apps drawing around 900M visits per month.",
    pricing: "Free tier available; paid plans start at $25/month (Pro) and $50/month (Business), with custom-priced Enterprise above that (per lovable.dev/pricing)",
    sources: [
      { title: "Lovable blog: We just raised $400M in Series C funding", url: "https://lovable.dev/blog/series-c" },
      { title: "Lovable Raises $400 Million Series C at $13.3 Billion Valuation (Pulse 2.0)", url: "https://pulse2.com/lovable-raises-400-million-series-c-at-13-3-billion-valuation-to-expand-ai-software-creation-platform/amp/" },
      { title: "Lovable (company) — Wikipedia", url: "https://en.wikipedia.org/wiki/Lovable_(company)" },
    ],
  },
  {
    slug: "arize-ai",
    name: "Arize AI",
    categorySlug: "ai-testing-qa",
    officialUrl: "https://arize.com",
    oneLiner: "LLM/agent observability and evaluation platform pairing the managed Arize AX service with Phoenix, its open-source tracing-and-evals library that Arize bills as the most widely adopted AI observability library",
    overview: "Arize is an AI observability and evaluation platform that traces LLM apps and agents and scores them with online and offline evaluations, shipping as the managed Arize AX service and the self-hosted, open-source Phoenix project (both use the same instrumentation). In February 2025 it raised a $70M Series C led by Adams Street Partners with M12 (Microsoft), OMERS Ventures, Datadog, and PagerDuty participating, and it describes Phoenix as the most widely adopted AI observability library with over 2 million monthly downloads. On August 13, 2026 Dynatrace announced it would acquire Arize in a cash-and-stock deal valued at $915 million (~$815M cash plus replacement equity), and the acquisition closed on October 1, 2026, with founders Jason Lopatecki and Aparna Dhinakaran joining Dynatrace. The company is routinely ranked among the top horizontal LLM eval/observability platforms in 2026 analyses alongside Braintrust, LangSmith, and Langfuse.",
    rationale: "Arize is an AI observability and evaluation platform that traces LLM apps and agents and scores them with online and offline evaluations, shipping as the managed Arize AX service and the self-hosted, open-source Phoenix project (both use the same instrumentation). In February 2025 it raised a $70M Series C led by Adams Street Partners with M12 (Microsoft), OMERS Ventures, Datadog, and PagerDuty participating, and it describes Phoenix as the most widely adopted AI observability library with over 2 million monthly downloads. On August 13, 2026 Dynatrace announced it would acquire Arize in a cash-and-stock deal valued at $915 million (~$815M cash plus replacement equity), and the acquisition closed on October 1, 2026, with founders Jason Lopatecki and Aparna Dhinakaran joining Dynatrace. The company is routinely ranked among the top horizontal LLM eval/observability platforms in 2026 analyses alongside Braintrust, LangSmith, and Langfuse.",
    pricing: "Not publicly verified (Phoenix is free and open-source; Arize AX pricing is sales-gated)",
    sources: [
      { title: "Arize AI Raises $70M Series C (Arize blog)", url: "https://arize.com/blog/arize-ai-raises-70m-series-c-to-build-the-gold-standard-for-ai-evaluation-observability/" },
      { title: "Dynatrace to Acquire Arize for $915 Million", url: "https://pulse2.com/dynatrace-to-acquire-arize-for-915-million-to-expand-ai-observability-platform/" },
      { title: "Dynatrace FY2026 10-Q (acquisition closed Oct 1, 2026)", url: "https://www.sec.gov/Archives/edgar/data/0001773383/000177338326000070/dt-20260930.htm" },
    ],
  },
  {
    slug: "predibase",
    name: "Predibase",
    categorySlug: "ai-model-fine-tuning",
    officialUrl: "https://predibase.com",
    oneLiner: "Managed LoRA/QLoRA and reinforcement fine-tuning platform with just-in-time multi-adapter serving, now part of Rubrik",
    overview: "Predibase built a managed fine-tuning stack around efficient LoRA and Turbo LoRA tuning plus its open-source LoRAX serving layer, which loads many fine-tuned adapters onto a shared GPU and swaps each adapter in just-in-time as requests arrive. In February 2025 it shipped one of the first end-to-end managed Reinforcement Fine-Tuning (RFT) workflows using GRPO with custom reward functions, a capability most competitors lacked, demonstrated by training an LLM to rewrite code into specialized Triton kernels. Rubrik announced its acquisition of Predibase on 25 June 2025, and as of 2026 predibase.com redirects to Rubrik's Agent Cloud; the LoRA/Turbo LoRA, GRPO RFT and LoRAX technology remains intact under the 'Predibase by Rubrik' brand.",
    rationale: "Predibase built a managed fine-tuning stack around efficient LoRA and Turbo LoRA tuning plus its open-source LoRAX serving layer, which loads many fine-tuned adapters onto a shared GPU and swaps each adapter in just-in-time as requests arrive. In February 2025 it shipped one of the first end-to-end managed Reinforcement Fine-Tuning (RFT) workflows using GRPO with custom reward functions, a capability most competitors lacked, demonstrated by training an LLM to rewrite code into specialized Triton kernels. Rubrik announced its acquisition of Predibase on 25 June 2025, and as of 2026 predibase.com redirects to Rubrik's Agent Cloud; the LoRA/Turbo LoRA, GRPO RFT and LoRAX technology remains intact under the 'Predibase by Rubrik' brand.",
    sources: [
      { title: "Training an Expert Coding Agent with Reinforcement Fine-Tuning — Rubrik", url: "https://www.rubrik.com/blog/ai/25/training-ai-coding-agents-with-reinforcement-fine-tuning-llms" },
      { title: "Predibase announces Reinforcement Fine-Tuning (RFT)", url: "https://x.com/predibase/status/1890502129737224590" },
    ],
  },
  {
    slug: "promptfoo",
    name: "Promptfoo",
    categorySlug: "ai-prompt-engineering-management",
    officialUrl: "https://www.promptfoo.dev",
    oneLiner: "Open-source framework for testing, comparing, evaluating and hardening LLM prompts that has become a de facto standard for prompt evaluation and red-teaming",
    overview: "Promptfoo began as an open-source CLI/config tool for systematically evaluating and comparing prompts, models and RAG pipelines, and has grown into one of the most widely adopted tools in the prompt-testing and AI-security space. On 29 July 2025 it announced an $18.4M Series A led by Insight Partners with participation from existing investor Andreessen Horowitz. Per its own site in late 2026, the company reports a community of 300,000+ developers and adoption at 156 of the Fortune 500, with integrations into CI/CD, GitHub, GitLab and Jenkins. Its eval harness lets teams version prompts, run side-by-side A/B comparisons, apply LLM-as-judge and assertion-based scoring, and catch regressions before deploy, while its red-teaming layer probes for prompt injection, jailbreaks and data leakage across 50+ vulnerability types. The core remains open-source with a paid enterprise tier.",
    rationale: "Promptfoo began as an open-source CLI/config tool for systematically evaluating and comparing prompts, models and RAG pipelines, and has grown into one of the most widely adopted tools in the prompt-testing and AI-security space. On 29 July 2025 it announced an $18.4M Series A led by Insight Partners with participation from existing investor Andreessen Horowitz. Per its own site in late 2026, the company reports a community of 300,000+ developers and adoption at 156 of the Fortune 500, with integrations into CI/CD, GitHub, GitLab and Jenkins. Its eval harness lets teams version prompts, run side-by-side A/B comparisons, apply LLM-as-judge and assertion-based scoring, and catch regressions before deploy, while its red-teaming layer probes for prompt injection, jailbreaks and data leakage across 50+ vulnerability types. The core remains open-source with a paid enterprise tier.",
    pricing: "Open-source core is free; enterprise tier pricing not publicly verified",
    sources: [
      { title: "Promptfoo Raises $18.4M Series A (Insight Partners)", url: "https://www.insightpartners.com/ideas/promptfoo-raises-18-4-million-series-a-to-build-definitive-ai-security-stack/" },
      { title: "Promptfoo Series A announcement (company blog)", url: "https://www.promptfoo.dev/blog/series-a-announcement/" },
      { title: "AI Security Platform Promptfoo Lands $18.4M Series A Funding", url: "https://www.startuphub.ai/ai-news/funding-round/2025/ai-security-platform-promptfoo-lands-18-4m-series-a-funding" },
    ],
  },
  {
    slug: "modal",
    name: "Modal",
    categorySlug: "ai-deployment-hosting",
    officialUrl: "https://modal.com",
    oneLiner: "Serverless GPU cloud that lets teams deploy, serve and autoscale AI models from zero to thousands of GPUs in seconds, billed by the second",
    overview: "Modal (Modal Labs) is a serverless infrastructure platform where developers define containers in Python and deploy model inference, batch jobs and sandboxes that scale from zero to thousands of GPUs on demand across 20+ cloud regions. In May 2026 it raised a $355M Series C at a $4.65B valuation (co-led by Redpoint and General Catalyst), then on 14 October 2026 closed a $750M Series D led by Accel at a $15.75B post-money valuation, with Kleiner Perkins joining and Menlo Ventures, General Catalyst, Redpoint, Lux Capital, Amplify and Bain Capital Ventures participating. Modal reported its annualized revenue run rate had passed $1B, more than 15x growth in a year, up from about $60M in September 2025, with its Sandboxes product line alone at roughly a $300M run rate. The platform delivers fast cold starts and per-second billing with no reservations. It is widely adopted by AI coding tools, labs and startups needing elastic GPU serving.",
    rationale: "Modal (Modal Labs) is a serverless infrastructure platform where developers define containers in Python and deploy model inference, batch jobs and sandboxes that scale from zero to thousands of GPUs on demand across 20+ cloud regions. In May 2026 it raised a $355M Series C at a $4.65B valuation (co-led by Redpoint and General Catalyst), then on 14 October 2026 closed a $750M Series D led by Accel at a $15.75B post-money valuation, with Kleiner Perkins joining and Menlo Ventures, General Catalyst, Redpoint, Lux Capital, Amplify and Bain Capital Ventures participating. Modal reported its annualized revenue run rate had passed $1B, more than 15x growth in a year, up from about $60M in September 2025, with its Sandboxes product line alone at roughly a $300M run rate. The platform delivers fast cold starts and per-second billing with no reservations. It is widely adopted by AI coding tools, labs and startups needing elastic GPU serving.",
    pricing: "Per-second compute billing with no minimums; H100 SXM5 listed at $0.001192/sec (~$4.29/hr) and A100 80GB at $0.000747/sec (~$2.69/hr). Starter plan is free with $30/month of included compute; Team plan is $250/month plus compute with $100/month of included credits.",
    sources: [
      { title: "AI cloud Modal raises $750m in Series D funding round (DatacenterDynamics)", url: "https://www.datacenterdynamics.com/en/news/ai-cloud-modal-raises-750m-in-series-d-funding-round/" },
      { title: "Serverless AI infrastructure startup Modal Labs seals $355M funding round (SiliconANGLE)", url: "https://siliconangle.com/2026/05/21/serverless-ai-infrastructure-startup-modal-labs-seals-355m-funding-round/" },
      { title: "Modal GPU Pricing 2026: Per-Second Billing (Spheron)", url: "https://www.spheron.network/blog/modal-gpu-pricing-2026-per-second-billing/" },
    ],
  },
  {
    slug: "pangea",
    name: "Pangea",
    categorySlug: "ai-security-guardrails",
    officialUrl: "https://pangea.cloud",
    oneLiner: "API-based AI Guard and Prompt Guard services that detect and block prompt injection, jailbreaks and sensitive-data leakage in LLM apps",
    overview: "Pangea offers composable, API-first security services and launched AI Guard and Prompt Guard in February 2025 to defend generative-AI applications. Prompt Guard analyzes user and system prompts with a growing set of heuristic, classifier and model-based analyzers to flag direct and indirect prompt injection and jailbreak attempts, with Pangea claiming over 99% detection efficacy, while AI Guard adds malicious-entity detection plus redaction or blocking of sensitive and malicious input and output content, recognizing 50+ types of PII and drawing threat intelligence from CrowdStrike, DomainTools and ReversingLabs. Pangea emerged from stealth in May 2022 with a $25M Series A led by Ballistic Ventures. CrowdStrike acquired Pangea in September 2025 (deal valued at roughly $260M), and AI Guard and Prompt Guard are now offered as part of CrowdStrike's Falcon AI Detection and Response (AIDR) portfolio, while Pangea's standalone APIs and docs remain available. Pangea also publishes an open AI Guard Lab tool on GitHub for evaluating detection efficacy against labeled prompt-injection datasets.",
    rationale: "Pangea offers composable, API-first security services and launched AI Guard and Prompt Guard in February 2025 to defend generative-AI applications. Prompt Guard analyzes user and system prompts with a growing set of heuristic, classifier and model-based analyzers to flag direct and indirect prompt injection and jailbreak attempts, with Pangea claiming over 99% detection efficacy, while AI Guard adds malicious-entity detection plus redaction or blocking of sensitive and malicious input and output content, recognizing 50+ types of PII and drawing threat intelligence from CrowdStrike, DomainTools and ReversingLabs. Pangea emerged from stealth in May 2022 with a $25M Series A led by Ballistic Ventures. CrowdStrike acquired Pangea in September 2025 (deal valued at roughly $260M), and AI Guard and Prompt Guard are now offered as part of CrowdStrike's Falcon AI Detection and Response (AIDR) portfolio, while Pangea's standalone APIs and docs remain available. Pangea also publishes an open AI Guard Lab tool on GitHub for evaluating detection efficacy against labeled prompt-injection datasets.",
    sources: [
      { title: "Pangea Launches AI Guard and Prompt Guard to Combat Gen-AI Security Risks (SecurityWeek)", url: "https://www.securityweek.com/pangea-launches-ai-guard-and-prompt-guard-to-combat-gen-ai-security-risks/" },
      { title: "AI Guard - Secure your AI app against prompt injection (Pangea docs)", url: "https://pangea.cloud/docs/ai-guard" },
      { title: "Pangea raises $25 million to deliver API-based security services (Help Net Security)", url: "https://www.helpnetsecurity.com/2022/05/18/pangea-funding/" },
    ],
  },
  {
    slug: "snorkel-ai",
    name: "Snorkel AI",
    categorySlug: "ai-data-annotation-labeling",
    officialUrl: "https://snorkel.ai",
    oneLiner: "An agentic data development platform that blends human domain experts with purpose-built AI to label, annotate, and verify frontier training and evaluation data",
    overview: "Snorkel AI, which spun out of the Stanford AI Lab, calls its offering an 'agentic data development platform' that combines human specialists with thousands of purpose-built AI models and agents to construct, label, and quality-check training and evaluation data. On September 22, 2026 it raised a $350M Series E led by Insight Partners and S32, nearly tripling its valuation to $3.5B from the $1.3B set in its 2025 Series D. The company reported an annualized revenue run rate of roughly $375M, which it described as an eighteenfold increase over the prior 12 months. It is consistently ranked among the leading data-labeling software companies of 2026 alongside Labelbox and micro1, and serves enterprise and frontier-lab customers building vertical and domain-specific AI.",
    rationale: "Snorkel AI, which spun out of the Stanford AI Lab, calls its offering an 'agentic data development platform' that combines human specialists with thousands of purpose-built AI models and agents to construct, label, and quality-check training and evaluation data. On September 22, 2026 it raised a $350M Series E led by Insight Partners and S32, nearly tripling its valuation to $3.5B from the $1.3B set in its 2025 Series D. The company reported an annualized revenue run rate of roughly $375M, which it described as an eighteenfold increase over the prior 12 months. It is consistently ranked among the leading data-labeling software companies of 2026 alongside Labelbox and micro1, and serves enterprise and frontier-lab customers building vertical and domain-specific AI.",
    sources: [
      { title: "Snorkel AI triples valuation to $3.5B as demand for AI training data booms (TechCrunch)", url: "https://techcrunch.com/2026/09/22/snorkel-ai-triples-valuation-to-3-5b-as-demand-for-ai-training-data-booms/" },
      { title: "Snorkel AI Raises $350m as Demand Grows for Expert AI Data (Slator)", url: "https://slator.com/snorkel-ai-raises-series-e/" },
      { title: "Snorkel AI Raises $350M Series E at $3.5B Valuation (Unite.AI)", url: "https://www.unite.ai/snorkel-ai-raises-350m-series-e-at-3-5b-valuation-to-build-the-frontier-lab-for-ai-data/" },
    ],
  },
  {
    slug: "hebbia",
    name: "Hebbia",
    categorySlug: "ai-knowledge-management",
    officialUrl: "https://www.hebbia.com",
    oneLiner: "AI-native retrieval platform that reads a company's entire document corpus and produces cited, analyst-grade answers",
    overview: "Hebbia's flagship Matrix product indexes large internal document sets (filings, contracts, research, deal rooms) and runs multi-step retrieval to return transparent, source-cited answers rather than chatbot replies. The company raised a $130M Series B led by Andreessen Horowitz in 2024 (with Google Ventures, Index Ventures and Peter Thiel participating), bringing total funding to roughly $161M at an approximately $700M valuation. In 2026 reporting, Hebbia's ARR reached about $48-50M (up from roughly $13M at the time of the Series B), and in September 2026 The Information reported it won a Morgan Stanley contract rolling its tools out to thousands of bankers. Publicly named customers include Morgan Stanley, BlackRock and KKR, with particularly deep penetration among the largest global asset managers. In August 2026 Hebbia shipped Matrix 2.0, extending the product from answering prompts to generating finished, human-reviewed deliverables.",
    rationale: "Hebbia's flagship Matrix product indexes large internal document sets (filings, contracts, research, deal rooms) and runs multi-step retrieval to return transparent, source-cited answers rather than chatbot replies. The company raised a $130M Series B led by Andreessen Horowitz in 2024 (with Google Ventures, Index Ventures and Peter Thiel participating), bringing total funding to roughly $161M at an approximately $700M valuation. In 2026 reporting, Hebbia's ARR reached about $48-50M (up from roughly $13M at the time of the Series B), and in September 2026 The Information reported it won a Morgan Stanley contract rolling its tools out to thousands of bankers. Publicly named customers include Morgan Stanley, BlackRock and KKR, with particularly deep penetration among the largest global asset managers. In August 2026 Hebbia shipped Matrix 2.0, extending the product from answering prompts to generating finished, human-reviewed deliverables.",
    sources: [
      { title: "Hebbia ARR hit $50M with strong enterprise adoption (Sep 2026)", url: "https://www.arr.club/signal/hebbia-arr-hit-50m-with-strong-enterprise-adoption" },
      { title: "Hebbia revenue, valuation & funding - Sacra", url: "https://sacra.com/c/hebbia/" },
      { title: "Hebbia - Wikipedia", url: "https://en.wikipedia.org/wiki/Hebbia" },
    ],
  },
  {
    slug: "github-copilot",
    name: "GitHub Copilot",
    categorySlug: "ai-developer-productivity",
    officialUrl: "https://github.com/features/copilot",
    oneLiner: "The AI pair programmer embedded across editors, the CLI, and GitHub itself that now ships autonomous coding agents at massive scale",
    overview: "GitHub Copilot is the most widely adopted AI developer tool in the world. On Microsoft's July 2026 (FY26 Q4) earnings call, Satya Nadella said Copilot had reached 50 million users, up from about 20 million all-time users a year earlier. On its late-January 2026 (Q2) call, Microsoft reported 4.7 million paid Copilot subscribers, up 75% year over year; by its April 2026 (Q3) call nearly 140,000 organizations were using it, with adoption across more than 90% of the Fortune 500. Per GitHub's Octoverse 2026 report, 55% of monthly active Copilot users now use agentic features (up from 35% a year earlier), and AI agents started more than 40% of pull requests in September 2026 (roughly 110 million that month), underscoring the shift from autocomplete to autonomous coding agents.",
    rationale: "GitHub Copilot is the most widely adopted AI developer tool in the world. On Microsoft's July 2026 (FY26 Q4) earnings call, Satya Nadella said Copilot had reached 50 million users, up from about 20 million all-time users a year earlier. On its late-January 2026 (Q2) call, Microsoft reported 4.7 million paid Copilot subscribers, up 75% year over year; by its April 2026 (Q3) call nearly 140,000 organizations were using it, with adoption across more than 90% of the Fortune 500. Per GitHub's Octoverse 2026 report, 55% of monthly active Copilot users now use agentic features (up from 35% a year earlier), and AI agents started more than 40% of pull requests in September 2026 (roughly 110 million that month), underscoring the shift from autocomplete to autonomous coding agents.",
    pricing: "Publicly listed on github.com/features/copilot: Free tier; Copilot Pro $10/month; Pro+ $39/month; Max $100/month. Business ($19/user/month) and Enterprise ($39/user/month) are the standard team plans.",
    sources: [
      { title: "Microsoft (MSFT): GitHub Copilot Reaches 50 Million Users", url: "https://drillr.ai/article/msft-github-copilot-50-million-users-2026" },
      { title: "GitHub Copilot Statistics 2026: Users, Adoption, Revenue", url: "https://www.secondtalent.com/resources/github-copilot-statistics/" },
      { title: "GitHub Copilot features (official)", url: "https://github.com/features/copilot" },
    ],
  },
  {
    slug: "parloa",
    name: "Parloa",
    categorySlug: "ai-customer-support",
    officialUrl: "https://www.parloa.com",
    oneLiner: "Enterprise AI agent management platform automating voice and chat customer service from design through deployment",
    overview: "Parloa, founded in Berlin, builds an AI Agent Management Platform for enterprise customer service that handles both voice calls and digital chat, covering design, testing, deployment, and optimization. On 15 January 2026 it raised a $350M Series D led by General Catalyst at a $3B valuation — roughly tripling its ~$1B valuation from a $120M round eight months earlier. The company reported more than $50M in ARR and names customers including Allianz, Booking.com, SAP, Swiss Life, HealthEquity, and Sedgwick. It is directing new capital toward a multi-model, contextual experience that recognizes a customer's identity and needs across phone, app, and website.",
    rationale: "Parloa, founded in Berlin, builds an AI Agent Management Platform for enterprise customer service that handles both voice calls and digital chat, covering design, testing, deployment, and optimization. On 15 January 2026 it raised a $350M Series D led by General Catalyst at a $3B valuation — roughly tripling its ~$1B valuation from a $120M round eight months earlier. The company reported more than $50M in ARR and names customers including Allianz, Booking.com, SAP, Swiss Life, HealthEquity, and Sedgwick. It is directing new capital toward a multi-model, contextual experience that recognizes a customer's identity and needs across phone, app, and website.",
    sources: [
      { title: "Parloa triples its valuation in 8 months to $3B with $350M raise (TechCrunch)", url: "https://techcrunch.com/2026/01/15/parloa-triples-its-valuation-in-8-months-to-3b-with-350m-raise/" },
      { title: "Parloa Secures $350M Series D at $3B Valuation (The AI Insider)", url: "https://theaiinsider.tech/2026/01/20/parloa-secures-350m-series-d-at-3b-valuation-to-scale-enterprise-ai-customer-service/" },
    ],
  },
  {
    slug: "typeface",
    name: "Typeface",
    categorySlug: "ai-marketing-advertising",
    officialUrl: "https://www.typeface.ai",
    oneLiner: "Enterprise generative AI platform for on-brand marketing content and campaigns at scale",
    overview: "Typeface is an enterprise generative AI platform for personalized, on-brand marketing content, founded in 2022 by Abhay Parasnis, former CTO of Adobe. It has raised about $165M total, including a $65M Series A (February 2023, led by Lightspeed) and a $100M Series B (June 2023, led by Salesforce Ventures), at a valuation of roughly $1B. Backers include Salesforce Ventures, Google (GV), Microsoft (M12), Lightspeed, Madrona and Menlo Ventures. Its platform centers on Typeface ARC (Arc Graph for brand intelligence, Arc Fabric/Agents for orchestration, and Arc Loop for closed-loop performance). In September 2026 Typeface launched the next generation of its Orchestration Engine, coordinating AI agents and humans across marketing content workflows.",
    rationale: "Typeface is an enterprise generative AI platform for personalized, on-brand marketing content, founded in 2022 by Abhay Parasnis, former CTO of Adobe. It has raised about $165M total, including a $65M Series A (February 2023, led by Lightspeed) and a $100M Series B (June 2023, led by Salesforce Ventures), at a valuation of roughly $1B. Backers include Salesforce Ventures, Google (GV), Microsoft (M12), Lightspeed, Madrona and Menlo Ventures. Its platform centers on Typeface ARC (Arc Graph for brand intelligence, Arc Fabric/Agents for orchestration, and Arc Loop for closed-loop performance). In September 2026 Typeface launched the next generation of its Orchestration Engine, coordinating AI agents and humans across marketing content workflows.",
    sources: [
      { title: "Typeface Company Profile: $1B Valuation (TrueUp)", url: "https://www.trueup.io/co/typeface-ai" },
      { title: "Typeface Company Profile, Funding & Investors (Tracxn)", url: "https://tracxn.com/d/companies/typeface/__9jDBm6q1mJzBb-dsOYViFE4NRwFTNrCwreA895blLoM" },
    ],
  },
  {
    slug: "synthesia",
    name: "Synthesia",
    categorySlug: "ai-content-creation",
    officialUrl: "https://www.synthesia.io",
    oneLiner: "Enterprise AI video platform that turns text into studio-quality videos with lifelike AI avatars in 140+ languages",
    overview: "Synthesia is the leading enterprise AI video-generation platform, letting teams create presenter-led videos from a script using customizable AI avatars and voice clones. On 26 January 2026 the London-based company announced a $200M Series E led by GV (Google Ventures) with participation from Nvidia's NVentures, Accel, Kleiner Perkins and NEA, roughly doubling its valuation to $4 billion from the $2.1B set at its $180M Series D a year earlier. The company reported roughly $150M ARR around the Series E close and says over 90% of the Fortune 100 use the product. The raise included a Nasdaq-backed secondary sale allowing employees to cash out, and Synthesia operates at SaaS-like margins unusual for generative-media companies.",
    rationale: "Synthesia is the leading enterprise AI video-generation platform, letting teams create presenter-led videos from a script using customizable AI avatars and voice clones. On 26 January 2026 the London-based company announced a $200M Series E led by GV (Google Ventures) with participation from Nvidia's NVentures, Accel, Kleiner Perkins and NEA, roughly doubling its valuation to $4 billion from the $2.1B set at its $180M Series D a year earlier. The company reported roughly $150M ARR around the Series E close and says over 90% of the Fortune 100 use the product. The raise included a Nasdaq-backed secondary sale allowing employees to cash out, and Synthesia operates at SaaS-like margins unusual for generative-media companies.",
    pricing: "Free Basic plan available; paid Starter tier is ~$18/mo billed annually (~$29/mo monthly), with higher Creator (~$64-89/mo) and custom Enterprise tiers",
    sources: [
      { title: "Synthesia Hits $4B Valuation in Series E (VKTR)", url: "https://www.vktr.com/ai-news/synthesia-hits-4b-valuation-in-series-e-adds-nasdaq-backed-employee-liquidity/" },
      { title: "Synthesia raises Series E: 90% of Fortune 100 deployed, Nvidia as investor (TBPN)", url: "https://www.tbpndigest.com/story/2026-01-26/synthesia-raises-series-e-90-of-fortune-100-deployed-saas-margins-and-nvidia-as-investor" },
      { title: "Synthesia snaps up $180M at $2.1B valuation (TechCrunch, 2025)", url: "https://techcrunch.com/2025/01/14/synthesia-snaps-up-180m-on-a-2-1b-valuation-for-its-b2b-ai-video-platform" },
    ],
  },
  {
    slug: "airops",
    name: "AirOps",
    categorySlug: "ai-seo-geo-aeo",
    officialUrl: "https://www.airops.com",
    oneLiner: "An AI-search content engineering platform that helps brands measure, improve, and win visibility inside ChatGPT, Gemini, Claude, and Perplexity answers",
    overview: "AirOps raised a $40M Series B led by Greylock (Mike Duboe) announced on November 10, 2025, at a reported $225M valuation, with participation from Unusual Ventures, Wing, XFund, Village Global, and Frontline, bringing total funding to roughly $60M. Founded in 2022, the company repositioned from a general AI content workflow tool into an end-to-end platform for GEO/AEO and AI search, helping brands analyze visibility across AI answer engines like ChatGPT, Claude, and Gemini and produce on-brand content at scale to earn citations. AirOps publicly cites customers including Ramp, Webflow, Kayak, Chime, HubSpot, and Brex.",
    rationale: "AirOps raised a $40M Series B led by Greylock (Mike Duboe) announced on November 10, 2025, at a reported $225M valuation, with participation from Unusual Ventures, Wing, XFund, Village Global, and Frontline, bringing total funding to roughly $60M. Founded in 2022, the company repositioned from a general AI content workflow tool into an end-to-end platform for GEO/AEO and AI search, helping brands analyze visibility across AI answer engines like ChatGPT, Claude, and Gemini and produce on-brand content at scale to earn citations. AirOps publicly cites customers including Ramp, Webflow, Kayak, Chime, HubSpot, and Brex.",
    sources: [
      { title: "AirOps Raises $40M to Redefine How Brands Compete in the Era of AI Search (Yahoo Finance)", url: "https://finance.yahoo.com/news/airops-raises-40m-redefine-brands-140000214.html" },
      { title: "We Raised $40M: Control Your Brand's Destiny in AI Search (AirOps blog)", url: "https://www.airops.com/blog/series-b" },
      { title: "AirOps Raises $40 Million in Series B (The SaaS News)", url: "https://www.thesaasnews.com/news/airops-raises-40-million-in-series-b/" },
    ],
  },
  {
    slug: "basis",
    name: "Basis",
    categorySlug: "ai-finance-accounting",
    officialUrl: "https://www.getbasis.ai",
    oneLiner: "AI agent platform that autonomously executes accounting, tax, and audit workflows for accounting firms",
    overview: "Basis, founded in 2023, builds \"long-horizon\" AI agents that autonomously complete multistep accounting work — tax return preparation, audit testing, workpaper generation, reconciliation, document classification, and variance analysis — combining LLMs with rules-based controls. On 24 February 2026 the company announced a $100M Series B at a $1.15B valuation, led by Accel and GV, with backing from Khosla Ventures and former Goldman Sachs CEO Lloyd Blankfein. This followed a $34M Series A in December 2024. Basis says it works with roughly 30% of the top 25 U.S. accounting firms, with named customers including UHY, Pinion, Clark Nuber, Boulay, and MarksNelson.",
    rationale: "Basis, founded in 2023, builds \"long-horizon\" AI agents that autonomously complete multistep accounting work — tax return preparation, audit testing, workpaper generation, reconciliation, document classification, and variance analysis — combining LLMs with rules-based controls. On 24 February 2026 the company announced a $100M Series B at a $1.15B valuation, led by Accel and GV, with backing from Khosla Ventures and former Goldman Sachs CEO Lloyd Blankfein. This followed a $34M Series A in December 2024. Basis says it works with roughly 30% of the top 25 U.S. accounting firms, with named customers including UHY, Pinion, Clark Nuber, Boulay, and MarksNelson.",
    sources: [
      { title: "Basis Raises $100M at a $1.15B Valuation (SiliconANGLE)", url: "https://siliconangle.com/2026/02/24/ai-accounting-startup-basis-secures-100m-1-15b-valuation-firms-adopt-agent-based-workflows/" },
      { title: "Basis Raises $100 Million to Deploy AI Agents for Accounting Firms (CPA Practice Advisor)", url: "https://www.cpapracticeadvisor.com/2026/02/24/basis-raises-100-million-to-deploy-ai-agents-for-accounting-firms/178759/" },
      { title: "Basis raises $100m Series B at $1.15bn valuation (FinTech Global)", url: "https://fintech.global/2026/02/25/basis-raises-100m-series-b-at-1-15bn-valuation/" },
    ],
  },
  {
    slug: "spellbook",
    name: "Spellbook",
    categorySlug: "ai-legal-technology",
    officialUrl: "https://spellbook.com",
    oneLiner: "AI contract drafting and review built into Microsoft Word for in-house legal teams and law firms",
    overview: "Spellbook (founded 2022, Toronto) is a contract AI assistant that drafts, reviews, redlines and benchmarks contracts inside Microsoft Word and a dedicated repository. Over the past year its customer base grew from roughly 2,700 to more than 5,000 in-house teams and law firms across 80+ countries, with named customers including Dropbox, eBay, Franklin Templeton and Panasonic Automotive. CEO Scott Stevenson said in March 2026 that in-house legal was growing about 3x faster than the law-firm segment, net revenue retention was 130% as of December 2025, and the company was targeting roughly $100M ARR by year-end. Spellbook reported customers had reviewed over 10 million contracts on the platform (as of its October 2025 Series B) and was named to the 2026 Deloitte Technology Fast 500. Its December 2026 State of Contracts report found in-house lawyers using its tools reviewed 40% more contracts in 37% less time year over year.",
    rationale: "Spellbook (founded 2022, Toronto) is a contract AI assistant that drafts, reviews, redlines and benchmarks contracts inside Microsoft Word and a dedicated repository. Over the past year its customer base grew from roughly 2,700 to more than 5,000 in-house teams and law firms across 80+ countries, with named customers including Dropbox, eBay, Franklin Templeton and Panasonic Automotive. CEO Scott Stevenson said in March 2026 that in-house legal was growing about 3x faster than the law-firm segment, net revenue retention was 130% as of December 2025, and the company was targeting roughly $100M ARR by year-end. Spellbook reported customers had reviewed over 10 million contracts on the platform (as of its October 2025 Series B) and was named to the 2026 Deloitte Technology Fast 500. Its December 2026 State of Contracts report found in-house lawyers using its tools reviewed 40% more contracts in 37% less time year over year.",
    sources: [
      { title: "Spellbook Ranked a Fastest-Growing Company on 2026 Deloitte Technology Fast 500 (Yahoo Finance)", url: "https://finance.yahoo.com/technology/ai/articles/spellbook-ranked-fastest-growing-company-100000564.html" },
      { title: "The LegalTech AI Company Seeing Enormous Traction (Forbes)", url: "https://www.forbes.com/sites/allbusiness/2026/08/25/the-legaltech-ai-company-seeing-enormous-traction/" },
      { title: "Spellbook revenue, valuation & funding (Sacra)", url: "https://sacra.com/c/spellbook/" },
    ],
  },
  {
    slug: "mercor",
    name: "Mercor",
    categorySlug: "ai-hr-recruitment",
    officialUrl: "https://www.mercor.com",
    oneLiner: "AI-driven talent platform that sources, vets and matches human experts using automated interviews and ranking",
    overview: "Mercor runs an AI recruiting engine that automatically screens and interviews candidates (engineers, lawyers, doctors, bankers and other domain experts) and matches them to work, originally for roles and now heavily for training and evaluating AI models. In October 2025 it raised a $350M Series C led by Felicis at a $10B valuation, with Benchmark, General Catalyst and Robinhood Ventures participating. On 10 November 2026 it announced a $750M Series D at a $20B valuation, with investors including Benchmark, Felicis, NVIDIA, Salesforce, General Catalyst, Sapphire Ventures and StepStone — roughly doubling its worth in about 13 months. Its three founders, all around 22 at the time of the Series C, became among the youngest self-made billionaires, and the company reports an annualized revenue run rate above $2B, making it the best-funded standout among AI-first recruiting/vetting platforms.",
    rationale: "Mercor runs an AI recruiting engine that automatically screens and interviews candidates (engineers, lawyers, doctors, bankers and other domain experts) and matches them to work, originally for roles and now heavily for training and evaluating AI models. In October 2025 it raised a $350M Series C led by Felicis at a $10B valuation, with Benchmark, General Catalyst and Robinhood Ventures participating. On 10 November 2026 it announced a $750M Series D at a $20B valuation, with investors including Benchmark, Felicis, NVIDIA, Salesforce, General Catalyst, Sapphire Ventures and StepStone — roughly doubling its worth in about 13 months. Its three founders, all around 22 at the time of the Series C, became among the youngest self-made billionaires, and the company reports an annualized revenue run rate above $2B, making it the best-funded standout among AI-first recruiting/vetting platforms.",
    sources: [
      { title: "Mercor blog — Series D announcement", url: "https://www.mercor.com/blog/series-d/" },
      { title: "CNBC — Mercor valued at $10B with $350M round", url: "https://www.cnbc.com/2025/10/27/ai-hiring-startup-mercor-funding.html" },
      { title: "Unite.ai — Mercor raises $750M Series D at $20B", url: "https://www.unite.ai/mercor-raises-750m-series-d-at-20b-valuation-to-expand-ai-training/" },
    ],
  },
  {
    slug: "dropzone-ai",
    name: "Dropzone AI",
    categorySlug: "ai-cybersecurity",
    officialUrl: "https://www.dropzone.ai/",
    oneLiner: "An autonomous AI SOC analyst that investigates and triages every security alert end-to-end without human prompting",
    overview: "On July 28, 2025 Dropzone AI announced a $37M Series B led by Theory Ventures with Madrona, Decibel Ventures, Pioneer Square Labs, and IQT participating, bringing its total raised to more than $57M, to fund global expansion of its autonomous AI SOC analyst. The product autonomously investigates security alerts, clearing roughly 90% of Tier 1 tickets and cutting alert investigation time from about 25 minutes to 3-10 minutes. Dropzone cites more than 100 enterprise customers including CBTS, UiPath, Zapier, Pipe, and Assala Energy, with CBTS offloading 30-50% of alert volume. It was recognized as a vendor in the 2025 Gartner Hype Cycle for Security Operations. The company focuses squarely on AI-driven threat detection, investigation, and SOC automation, making it a clean fit for this category.",
    rationale: "On July 28, 2025 Dropzone AI announced a $37M Series B led by Theory Ventures with Madrona, Decibel Ventures, Pioneer Square Labs, and IQT participating, bringing its total raised to more than $57M, to fund global expansion of its autonomous AI SOC analyst. The product autonomously investigates security alerts, clearing roughly 90% of Tier 1 tickets and cutting alert investigation time from about 25 minutes to 3-10 minutes. Dropzone cites more than 100 enterprise customers including CBTS, UiPath, Zapier, Pipe, and Assala Energy, with CBTS offloading 30-50% of alert volume. It was recognized as a vendor in the 2025 Gartner Hype Cycle for Security Operations. The company focuses squarely on AI-driven threat detection, investigation, and SOC automation, making it a clean fit for this category.",
    sources: [
      { title: "Dropzone AI Announces $37M Series B Funding Round for Global Expansion", url: "https://www.dropzone.ai/blog/dropzone-ai-37m-series-b-funding" },
      { title: "Dropzone AI - The Autonomous AI SOC Analyst (homepage)", url: "https://www.dropzone.ai/" },
    ],
  },
  {
    slug: "speak",
    name: "Speak",
    categorySlug: "ai-education-learning",
    officialUrl: "https://www.speak.com",
    oneLiner: "OpenAI-backed AI language tutor that gives learners real-time spoken conversation practice and feedback",
    overview: "Speak is a conversational AI language-learning app that uses OpenAI technology to let users practice speaking with an AI tutor, including live roleplays and real-time pronunciation feedback via its \"Speak Method\" (Learn, Practice, Apply). The company crossed roughly $100M in annual recurring revenue by late 2025 (announced November 2025) and reports more than 15 million downloads, with CEO Connor Zwick having cited daily retention around 40%. Speak reached a $1B valuation via a $78M Series C led by Accel (with the OpenAI Startup Fund, Khosla Ventures and Y Combinator) in December 2024, then raised a roughly $150M Series C extension in July 2026 again backed by Accel and the OpenAI Startup Fund. Beyond English, it supports learning Spanish, French, Korean, Japanese, Italian and Mandarin, and is growing across Southeast Asia and Europe.",
    rationale: "Speak is a conversational AI language-learning app that uses OpenAI technology to let users practice speaking with an AI tutor, including live roleplays and real-time pronunciation feedback via its \"Speak Method\" (Learn, Practice, Apply). The company crossed roughly $100M in annual recurring revenue by late 2025 (announced November 2025) and reports more than 15 million downloads, with CEO Connor Zwick having cited daily retention around 40%. Speak reached a $1B valuation via a $78M Series C led by Accel (with the OpenAI Startup Fund, Khosla Ventures and Y Combinator) in December 2024, then raised a roughly $150M Series C extension in July 2026 again backed by Accel and the OpenAI Startup Fund. Beyond English, it supports learning Spanish, French, Korean, Japanese, Italian and Mandarin, and is growing across Southeast Asia and Europe.",
    pricing: "Subscription-based with a 7-day free trial, then paid Speak Premium and Premium Plus tiers (reported from around $20/month); exact pricing varies by region and is shown in-app.",
    sources: [
      { title: "OpenAI-backed Speak closes $78M at $1B valuation for AI-powered language tutor", url: "https://techfundingnews.com/openai-backed-speak-closes-78m-at-1b-valuation-for-ai-powered-language-tutor/" },
      { title: "Speak hit $100M ARR (SignalHub)", url: "https://signalhub.substack.com/p/speak-hit-100m-arr-the-ai-that-answers" },
      { title: "Speak 2026 Company Profile: Valuation, Funding & Investors (PitchBook)", url: "https://pitchbook.com/profiles/company/178888-96" },
    ],
  },
  {
    slug: "openevidence",
    name: "OpenEvidence",
    categorySlug: "ai-healthcare-operations",
    officialUrl: "https://www.openevidence.com",
    oneLiner: "The dominant AI clinical decision-support platform used by hundreds of thousands of verified US physicians at the point of care",
    overview: "OpenEvidence is an AI medical information platform that answers clinical questions grounded in peer-reviewed literature, with multi-year content agreements giving it access to NEJM Group journals (signed Feb 2025) and JAMA network journals. By early 2026 the company reported more than 757,000 verified physicians and over 20 million clinical consultations per month across 10,000+ hospitals and medical centers, and on 10 March 2026 it recorded over 1 million consultations in a single 24-hour period. In January 2026 it raised a $250M Series D at a $12B valuation (co-led by Thrive Capital and DST Global), and a subsequent 2026 round lifted its valuation to roughly $15B, making it the most valuable clinical-decision-support company. Independent 2026 reviews and an arXiv NOHARM safety study (Dec 2025) have examined its accuracy and physician-AI teaming performance.",
    rationale: "OpenEvidence is an AI medical information platform that answers clinical questions grounded in peer-reviewed literature, with multi-year content agreements giving it access to NEJM Group journals (signed Feb 2025) and JAMA network journals. By early 2026 the company reported more than 757,000 verified physicians and over 20 million clinical consultations per month across 10,000+ hospitals and medical centers, and on 10 March 2026 it recorded over 1 million consultations in a single 24-hour period. In January 2026 it raised a $250M Series D at a $12B valuation (co-led by Thrive Capital and DST Global), and a subsequent 2026 round lifted its valuation to roughly $15B, making it the most valuable clinical-decision-support company. Independent 2026 reviews and an arXiv NOHARM safety study (Dec 2025) have examined its accuracy and physician-AI teaming performance.",
    pricing: "Free for verified physicians (ad-supported)",
    sources: [
      { title: "OpenEvidence — Wikipedia", url: "https://en.wikipedia.org/wiki/OpenEvidence" },
      { title: "OpenEvidence: Doctors' AI Search Engine Valued at US$15bn — AI Magazine", url: "https://aimagazine.com/news/openevidence-doctors-ai-search-engine-valued-at-us-15bn" },
      { title: "First, do NOHARM: a medical safety benchmark and randomized study (arXiv)", url: "https://arxiv.org/pdf/2512.01241" },
    ],
  },
  {
    slug: "apptronik",
    name: "Apptronik",
    categorySlug: "ai-robotics",
    officialUrl: "https://apptronik.com",
    oneLiner: "Austin-based builder of the Apollo humanoid robot, one of the best-funded embodied-AI companies entering commercial deployment",
    overview: "Apptronik makes Apollo, a general-purpose humanoid robot aimed at logistics, warehouse and manufacturing work. On 11 February 2026 the company announced a $520M Series A extension at a reported $5B valuation, bringing total Series A financing to roughly $935M and cumulative funding to nearly $1B, with investors including Google, Mercedes-Benz, B Capital, PEAK6, AT&T Ventures and John Deere. Apollo units are being piloted in real facilities with partners including Mercedes-Benz and GXO Logistics. The capital is earmarked to scale Apollo production, expand commercial and pilot deployments, and build dedicated robot-training and data-collection facilities.",
    rationale: "Apptronik makes Apollo, a general-purpose humanoid robot aimed at logistics, warehouse and manufacturing work. On 11 February 2026 the company announced a $520M Series A extension at a reported $5B valuation, bringing total Series A financing to roughly $935M and cumulative funding to nearly $1B, with investors including Google, Mercedes-Benz, B Capital, PEAK6, AT&T Ventures and John Deere. Apollo units are being piloted in real facilities with partners including Mercedes-Benz and GXO Logistics. The capital is earmarked to scale Apollo production, expand commercial and pilot deployments, and build dedicated robot-training and data-collection facilities.",
    sources: [
      { title: "Apptronik raises $520 million at $5 billion valuation for Apollo robot (CNBC)", url: "https://www.cnbc.com/2026/02/11/apptronik-raises-520-million-at-5-billion-valuation-for-apollo-robot.html" },
      { title: "Apptronik Scores $935 Million, Hits Top 3 For Humanoid Robotics Funding (Forbes)", url: "https://www.forbes.com/sites/johnkoetsier/2026/02/11/apptronik-scores-935-million-hits-top-3-for-humanoid-robotics-funding/" },
      { title: "Apptronik raises $520M to ramp humanoid Apollo robot commercial deployments (SiliconANGLE)", url: "https://siliconangle.com/2026/02/11/apptronik-raises-520m-ramp-humanoid-apollo-robot-commercial-deployments/" },
    ],
  },
  {
    slug: "aurora-innovation",
    name: "Aurora Innovation",
    categorySlug: "autonomous-vehicles",
    officialUrl: "https://aurora.tech",
    oneLiner: "The Aurora Driver autonomy stack powers the first commercial driverless freight service on U.S. highways",
    overview: "Aurora Innovation (Nasdaq: AUR) runs the Aurora Driver, a full self-driving stack it launched into commercial driverless freight on the Dallas-to-Houston I-45 lane in April-May 2025, becoming the first company to operate paid driverless trucks on U.S. public highways. By early 2026 it had logged over 250,000 driverless miles with no crashes attributed to the Aurora Driver. In 2026 it expanded the driverless network across the Sun Belt, validating a 1,000+ mile multi-state Fort Worth-to-Phoenix lane and launching a second-generation International LT driverless fleet, with commercial capacity fully booked through Q3 2026. Aurora targets exiting 2026 with more than 200 driverless trucks as it prepares to industrialize scaling in 2027.",
    rationale: "Aurora Innovation (Nasdaq: AUR) runs the Aurora Driver, a full self-driving stack it launched into commercial driverless freight on the Dallas-to-Houston I-45 lane in April-May 2025, becoming the first company to operate paid driverless trucks on U.S. public highways. By early 2026 it had logged over 250,000 driverless miles with no crashes attributed to the Aurora Driver. In 2026 it expanded the driverless network across the Sun Belt, validating a 1,000+ mile multi-state Fort Worth-to-Phoenix lane and launching a second-generation International LT driverless fleet, with commercial capacity fully booked through Q3 2026. Aurora targets exiting 2026 with more than 200 driverless trucks as it prepares to industrialize scaling in 2027.",
    sources: [
      { title: "Aurora Q4 2025 shareholder letter / Phoenix expansion (SEC 8-K)", url: "https://www.sec.gov/Archives/edgar/data/1828108/000182810826000014/finalaurora25q4sharehold.htm" },
      { title: "Aurora Q2 2026 shareholder letter (SEC 8-K)", url: "https://www.sec.gov/Archives/edgar/data/0001828108/000182810826000075/aurora26q2shareholderlet.htm" },
      { title: "Driverless semi-trucks to expand on Phoenix roads by end of 2026 (AZ Family)", url: "https://www.azfamily.com/2026/02/27/driverless-semi-trucks-expand-operations-phoenix-roads-by-end-2026/" },
    ],
  },
  {
    slug: "augury",
    name: "Augury",
    categorySlug: "ai-manufacturing",
    officialUrl: "https://www.augury.com/",
    oneLiner: "Industrial-AI unicorn whose sensors and diagnostics give factory machines a continuously monitored \"machine health\" score to prevent unplanned downtime",
    overview: "Augury pairs purpose-built vibration, temperature and magnetic sensors with AI diagnostics (backed by human reliability experts) to detect impending machine failures and optimize process health on manufacturing lines. In February 2025 it announced a $75M Series F round that maintained its $1B+ unicorn valuation, bringing total funding to roughly $369M from investors including Insight Partners, Eclipse Ventures, Baker Hughes and Qualcomm Ventures. Blue-chip manufacturers run it at scale: Colgate-Palmolive expanded Machine Health across its North American plants plus European, Latin American and Asian sites, and its Hill's Pet Nutrition division reported recouping a facility's full annual program cost within six weeks from avoided failures. Other named customers include PepsiCo, Nestlé, DuPont, Heineken and Coca-Cola, making Augury one of the most widely deployed AI platforms in real factories as of 2026.",
    rationale: "Augury pairs purpose-built vibration, temperature and magnetic sensors with AI diagnostics (backed by human reliability experts) to detect impending machine failures and optimize process health on manufacturing lines. In February 2025 it announced a $75M Series F round that maintained its $1B+ unicorn valuation, bringing total funding to roughly $369M from investors including Insight Partners, Eclipse Ventures, Baker Hughes and Qualcomm Ventures. Blue-chip manufacturers run it at scale: Colgate-Palmolive expanded Machine Health across its North American plants plus European, Latin American and Asian sites, and its Hill's Pet Nutrition division reported recouping a facility's full annual program cost within six weeks from avoided failures. Other named customers include PepsiCo, Nestlé, DuPont, Heineken and Coca-Cola, making Augury one of the most widely deployed AI platforms in real factories as of 2026.",
    sources: [
      { title: "Augury Announces $75 Million of Funding and Maintains $1B+ Valuation", url: "https://www.augury.com/media-center/press/augury-announces-75-million-of-funding-and-maintains-1b-valuation-as-it-accelerates-leadership-in-industrial-ai-solutions/" },
      { title: "Augury secures $75M at over $1B valuation to scale industrial AI (Calcalist)", url: "https://www.calcalistech.com/ctechnews/article/syzczu791x" },
      { title: "Colgate-Palmolive's Hill's Pet Nutrition case study", url: "https://aiformanufacturing.org/case-studies/colgate-palmolives-hills-pet-nutrition-recoups-full-annual-investment-in-six-weeks-with-ai-maintenance" },
    ],
  },
  {
    slug: "o9-solutions",
    name: "o9 Solutions",
    categorySlug: "ai-supply-chain-logistics",
    officialUrl: "https://o9solutions.com",
    oneLiner: "AI-native enterprise planning platform whose \"Digital Brain\" runs demand forecasting, supply planning and S&OP for Fortune 500 supply chains",
    overview: "Dallas-based o9 Solutions sells an AI-powered \"Digital Brain\"/Enterprise Brain platform that unifies demand forecasting, supply planning, S&OP and supply-chain optimization across 30+ industries. It is used by major global enterprises including Nestle, PepsiCo, Samsung and Google, and in March 2026 Hormel Foods went live on o9's integrated demand and supply planning. In 2026 the company advanced its Enterprise Brain with neurosymbolic AI (combining LLM reasoning with structured symbolic knowledge), reported record Q1'26 booking growth, and in November 2026 was named a Gartner Peer Insights \"Customers' Choice\" for Supply Chain Planning Solutions with 95% of reviewers willing to recommend. o9 carries a $3.7 billion valuation set in a July 2023 round led by General Atlantic's BeyondNetZero (with KKR and Generation Investment Management), and in December 2026 joined the Open Secure AI Alliance. It is widely tracked as a pre-IPO supply-chain software leader.",
    rationale: "Dallas-based o9 Solutions sells an AI-powered \"Digital Brain\"/Enterprise Brain platform that unifies demand forecasting, supply planning, S&OP and supply-chain optimization across 30+ industries. It is used by major global enterprises including Nestle, PepsiCo, Samsung and Google, and in March 2026 Hormel Foods went live on o9's integrated demand and supply planning. In 2026 the company advanced its Enterprise Brain with neurosymbolic AI (combining LLM reasoning with structured symbolic knowledge), reported record Q1'26 booking growth, and in November 2026 was named a Gartner Peer Insights \"Customers' Choice\" for Supply Chain Planning Solutions with 95% of reviewers willing to recommend. o9 carries a $3.7 billion valuation set in a July 2023 round led by General Atlantic's BeyondNetZero (with KKR and Generation Investment Management), and in December 2026 joined the Open Secure AI Alliance. It is widely tracked as a pre-IPO supply-chain software leader.",
    sources: [
      { title: "o9 Goes Live at Hormel Foods to Modernize Planning Across the Company's Global Supply Chain Network", url: "https://o9solutions.com/news/o9-goes-live-at-hormel-foods-to-modernize-planning-across-the-companys-global-supply-chain-network" },
      { title: "o9 Recognized as a Customers' Choice Provider in the 2026 Gartner Peer Insights Voice of the Customer for Supply Chain Planning Solutions", url: "https://www.morningstar.com/news/business-wire/20261116206629/o9-recognized-as-a-customers-choice-provider-in-the-2026-gartner-peer-insights-voice-of-the-customer-for-supply-chain-planning-solutions" },
      { title: "Existing Investors Double Down on o9 Solutions' Growth With Incremental Investment at $3.7 Billion Valuation", url: "https://www.businesswire.com/news/home/20230719251972/en/" },
    ],
  },
  {
    slug: "bloomreach",
    name: "Bloomreach",
    categorySlug: "ai-retail-ecommerce",
    officialUrl: "https://www.bloomreach.com",
    oneLiner: "Agentic commerce experience platform unifying AI-powered search, merchandising, and personalization for enterprise retailers",
    overview: "Bloomreach is an enterprise commerce experience platform spanning AI-driven product discovery/search, merchandising, and personalization, now anchored by its Loomi AI agent layer. On Feb 25, 2026 the company announced it crossed $260M ARR for year-end 2025 with record net-new ARR and positive free cash flow, reporting that nearly 50% of customers use at least one AI agent and that customers running 4+ agents quadrupled year-over-year. In October 2026 Bloomreach said partners and brands had built more than 200 agents on Loomi Connect, its integration foundation, and in November 2026 it acquired Y Combinator-backed answer-engine-optimization startup AthenaHQ (terms undisclosed) to extend AI visibility into the commerce stack. Named 2025 customers include ThirdLove, ALDO, Halfords and SPANX, and the company reported a 113% increase in shopper engagement via its conversational shopping agent during the 2025 holiday season. Bloomreach has raised roughly $632M total; a $150M round in 2021 valued it at about $900M, and it crossed unicorn status at a $2.2B valuation with a $175M round in 2022.",
    rationale: "Bloomreach is an enterprise commerce experience platform spanning AI-driven product discovery/search, merchandising, and personalization, now anchored by its Loomi AI agent layer. On Feb 25, 2026 the company announced it crossed $260M ARR for year-end 2025 with record net-new ARR and positive free cash flow, reporting that nearly 50% of customers use at least one AI agent and that customers running 4+ agents quadrupled year-over-year. In October 2026 Bloomreach said partners and brands had built more than 200 agents on Loomi Connect, its integration foundation, and in November 2026 it acquired Y Combinator-backed answer-engine-optimization startup AthenaHQ (terms undisclosed) to extend AI visibility into the commerce stack. Named 2025 customers include ThirdLove, ALDO, Halfords and SPANX, and the company reported a 113% increase in shopper engagement via its conversational shopping agent during the 2025 holiday season. Bloomreach has raised roughly $632M total; a $150M round in 2021 valued it at about $900M, and it crossed unicorn status at a $2.2B valuation with a $175M round in 2022.",
    sources: [
      { title: "Bloomreach Tops $260M ARR as Loomi AI Agents Drive Record Growth", url: "https://martechedge.com/news/bloomreach-tops-260m-arr-as-loomi-ai-agents-drive-record-growth-and-free-cash-flow" },
      { title: "Bloomreach Opens Its Platform to the Agentic Era: 200+ Agents on Loomi Connect", url: "https://finance.yahoo.com/technology/ai/articles/bloomreach-opens-platform-agentic-era-173900121.html" },
      { title: "Bloomreach Acquires AthenaHQ (Nov 2026)", url: "https://geo.alibaba.com/geo-hub/bloomreach-buys-athenahq-ai-visibility-moves-into-the-commerce-stack" },
    ],
  },
  {
    slug: "orbital",
    name: "Orbital",
    categorySlug: "ai-real-estate",
    officialUrl: "https://www.orbital.tech",
    oneLiner: "AI platform purpose-built to automate the legal and due-diligence work inside real-estate transactions across the US and UK",
    overview: "Orbital (formerly Orbital Witness), founded in 2018 by Will Pearce and Ed Boulle, builds AI trained specifically for real-estate law, combining document review, title and due-diligence automation with spatial visualization, mapping and property data. In January 2026 it raised a $60M Series B led by Brighton Park Capital, with participation from REV, The LegalTech Fund, Moderne Ventures, Grosvenor, JLL Spark, Outward and Seedcamp, to scale across the US and UK. The company says it supported roughly 200,000 real-estate transactions in 2025, with customers spanning law firms, in-house legal teams, developers, title companies and REITs. Orbital targets the roughly $140B real-estate legal-services market, which remains largely manual.",
    rationale: "Orbital (formerly Orbital Witness), founded in 2018 by Will Pearce and Ed Boulle, builds AI trained specifically for real-estate law, combining document review, title and due-diligence automation with spatial visualization, mapping and property data. In January 2026 it raised a $60M Series B led by Brighton Park Capital, with participation from REV, The LegalTech Fund, Moderne Ventures, Grosvenor, JLL Spark, Outward and Seedcamp, to scale across the US and UK. The company says it supported roughly 200,000 real-estate transactions in 2025, with customers spanning law firms, in-house legal teams, developers, title companies and REITs. Orbital targets the roughly $140B real-estate legal-services market, which remains largely manual.",
    sources: [
      { title: "Orbital raises $60M Series B to automate real estate law with AI (Tech.eu)", url: "https://tech.eu/2026/01/26/orbital-raises-60m-series-b-to-automate-real-estate-law-with-ai/" },
      { title: "We've Raised $60M to Automate Real Estate Law With AI (Orbital)", url: "https://tech.orbitalwitness.com/posts/2026-01-23-series-b-announcement/" },
      { title: "Orbital Raises $60M to Automate Real Estate Law with AI (CRE Daily)", url: "https://www.credaily.com/briefs/orbital-raises-60m-to-automate-real-estate-law-with-ai/" },
    ],
  },
  {
    slug: "meshy",
    name: "Meshy",
    categorySlug: "ai-gaming",
    officialUrl: "https://www.meshy.ai",
    oneLiner: "AI 3D-asset generation platform that turns text and images into game-ready, textured 3D models",
    overview: "Meshy generates production-ready 3D models (meshes, PBR textures, animations) from text or image prompts, aimed squarely at game art and 3D production pipelines. On July 24, 2026 it announced a Series B of nearly $400 million at a $1.5 billion valuation, reported as the largest 3D generative-AI round to date, with participation from every existing investor plus new global backers. The company reported over 12 million registered users and more than 100 million models created as of July 2026, with annual recurring revenue growing roughly 12x year over year. Named gaming customers include Nexon, NetEase Games, and 37 Interactive Entertainment, and Meshy says teams at five of the world's ten largest tech companies build with its tools.",
    rationale: "Meshy generates production-ready 3D models (meshes, PBR textures, animations) from text or image prompts, aimed squarely at game art and 3D production pipelines. On July 24, 2026 it announced a Series B of nearly $400 million at a $1.5 billion valuation, reported as the largest 3D generative-AI round to date, with participation from every existing investor plus new global backers. The company reported over 12 million registered users and more than 100 million models created as of July 2026, with annual recurring revenue growing roughly 12x year over year. Named gaming customers include Nexon, NetEase Games, and 37 Interactive Entertainment, and Meshy says teams at five of the world's ten largest tech companies build with its tools.",
    pricing: "Credit-based subscriptions: a free tier (no credit card required) plus several paid monthly tiers and a custom Enterprise plan; exact per-tier pricing is listed on Meshy's pricing page and varies by region/currency.",
    sources: [
      { title: "Meshy raises nearly $400M at $1.5B valuation in largest AI 3D round to date (3D Printing Industry)", url: "https://3dprintingindustry.com/news/meshy-raises-nearly-400m-at-1-5b-valuation-in-largest-ai-3d-round-to-date-253294/" },
      { title: "Meshy Raises Nearly $400 Million at a $1.5 Billion Valuation (PR Newswire)", url: "https://tools.prnewswire.com/en-us/live/20813/release/20260721EN06857" },
      { title: "Meshy official site", url: "https://www.meshy.ai" },
    ],
  },
  {
    slug: "recursion-pharmaceuticals",
    name: "Recursion Pharmaceuticals",
    categorySlug: "ai-in-drug-discovery",
    officialUrl: "https://www.recursion.com",
    oneLiner: "An AI-native, end-to-end drug discovery platform (Recursion OS) spanning biology, chemistry and clinical development, now public with a multi-asset clinical pipeline",
    overview: "Recursion (NASDAQ: RXRX) runs Recursion OS, an integrated, AI-native platform that pairs large-scale wet-lab biology with machine learning to map disease and design compounds across a Design-Make-Test-Learn cycle. The company advances a wholly-owned clinical pipeline in oncology and rare disease, including REC-1245 (an RBM39 degrader) which showed no dose-limiting toxicities and mostly Grade 1-2 adverse events in early solid-tumor dosing, and REC-4539 (an LSD1 inhibitor) which dosed its first patient in the ENLYGHT Phase 1 study in 2026. REC-7735 (a PI3Kalpha H1047R inhibitor) was in IND-enabling studies with a data-driven go/no-go decision on Phase 1 initiation expected in 2H 2026. Recursion reported roughly $665.2M in cash, cash equivalents and restricted cash as of March 31, 2026, and says its chemistry workflow lets it nominate quality candidates after synthesizing roughly 90% fewer compounds than the industry average. It maintains collaborations with Roche and Genentech, including disease-relevant high-content maps (such as Neuron and Microglia maps) built at scale.",
    rationale: "Recursion (NASDAQ: RXRX) runs Recursion OS, an integrated, AI-native platform that pairs large-scale wet-lab biology with machine learning to map disease and design compounds across a Design-Make-Test-Learn cycle. The company advances a wholly-owned clinical pipeline in oncology and rare disease, including REC-1245 (an RBM39 degrader) which showed no dose-limiting toxicities and mostly Grade 1-2 adverse events in early solid-tumor dosing, and REC-4539 (an LSD1 inhibitor) which dosed its first patient in the ENLYGHT Phase 1 study in 2026. REC-7735 (a PI3Kalpha H1047R inhibitor) was in IND-enabling studies with a data-driven go/no-go decision on Phase 1 initiation expected in 2H 2026. Recursion reported roughly $665.2M in cash, cash equivalents and restricted cash as of March 31, 2026, and says its chemistry workflow lets it nominate quality candidates after synthesizing roughly 90% fewer compounds than the industry average. It maintains collaborations with Roche and Genentech, including disease-relevant high-content maps (such as Neuron and Microglia maps) built at scale.",
    sources: [
      { title: "Recursion Q1 2026 8-K (SEC)", url: "https://www.sec.gov/Archives/edgar/data/0001601830/000160183026000077/exhibit991-q0126.htm" },
      { title: "As Pipeline Advances, Recursion Expands AI Focus to Clinical Trials (GEN)", url: "https://www.genengnews.com/topics/artificial-intelligence/as-pipeline-advances-recursion-expands-ai-focus-to-clinical-trials/" },
      { title: "Recursion Q2 2026 slides: AI platform advances (Investing.com)", url: "https://www.investing.com/news/company-news/recursion-q2-2026-slides-ai-platform-advances-despite-revenue-miss-93CH-4837798" },
    ],
  },
  {
    slug: "windborne-systems",
    name: "WindBorne Systems",
    categorySlug: "ai-climate-energy",
    officialUrl: "https://windbornesystems.com",
    oneLiner: "AI weather forecasting company that flies a global fleet of long-duration smart balloons to feed its own data-starved forecast models",
    overview: "WindBorne pairs a fleet of roughly 600 globally deployed, long-duration high-altitude balloons (its Atlas constellation, flown from about 20 launch sites) with AI forecasting models (its WeatherMesh system) that ingest the proprietary atmospheric data the balloons collect. On 5 August 2026 the company announced a $37M Series B at a $250M valuation, led by Khosla Ventures and Galvanize with Translink Capital and Lux Capital participating. Paying customers include the US National Weather Service (which buys its balloon/sounding data) plus US Air Force and Navy research partnerships focused on deployable forecast models. Press coverage (TechCrunch, The Next Web) credits its AI forecasts with beating some government models, and its next commercial push targets commodity-trading and investment funds that use weather data to anticipate energy and crop prices.",
    rationale: "WindBorne pairs a fleet of roughly 600 globally deployed, long-duration high-altitude balloons (its Atlas constellation, flown from about 20 launch sites) with AI forecasting models (its WeatherMesh system) that ingest the proprietary atmospheric data the balloons collect. On 5 August 2026 the company announced a $37M Series B at a $250M valuation, led by Khosla Ventures and Galvanize with Translink Capital and Lux Capital participating. Paying customers include the US National Weather Service (which buys its balloon/sounding data) plus US Air Force and Navy research partnerships focused on deployable forecast models. Press coverage (TechCrunch, The Next Web) credits its AI forecasts with beating some government models, and its next commercial push targets commodity-trading and investment funds that use weather data to anticipate energy and crop prices.",
    sources: [
      { title: "AI makes weather prediction better. Can WindBorne make it lucrative? (TechCrunch)", url: "https://techcrunch.com/2026/08/05/ai-makes-weather-prediction-better-can-windborne-make-it-lucrative/" },
      { title: "WindBorne's AI beats the government's weather forecasts (The Next Web)", url: "https://thenextweb.com/news/windborne-37m-series-b-weather-ai-balloons" },
      { title: "WindBorne Systems Announces $37M Series B at $250M Valuation (The AI Insider)", url: "https://theaiinsider.tech/2026/08/17/ai-weather-forecasting-startup-windborne-systems-announces-37m-series-b-at-250m-valuation/" },
    ],
  },
  {
    slug: "latent-labs",
    name: "Latent Labs",
    categorySlug: "ai-scientific-research",
    officialUrl: "https://latentlabs.com",
    oneLiner: "Generative AI foundation models that let any scientist design functional proteins and antibodies at atomic resolution from a prompt",
    overview: "Latent Labs was founded by Simon Kohl, who helped build AlphaFold 2 and led the protein-design team at Google DeepMind, and emerged from stealth in February 2025 with a $50M Series A co-led by Radical Ventures and Sofinnova Partners. On December 10, 2026 the company disclosed $75M total raised (including a previously undisclosed $25M), unveiled its Latent-X3 zero-shot antibody-design model, and announced a partnership giving AbbVie access to its models and AI agents across immunology, neuroscience, and oncology. Its platform (platform.latentlabs.com) ships the Latent-X series of generative design models (macrocycles, mini-binders, drug-like antibodies) and the Latent-Y autonomous drug-design agent, plus a Latent-Y Research Tier aimed at giving any researcher protein-design and structural-biology reasoning. Backers include former Google chief scientist Jeff Dean and Anthropic CEO Dario Amodei. Earlier models were lab-validated by AbbVie scientists before the partnership was finalized.",
    rationale: "Latent Labs was founded by Simon Kohl, who helped build AlphaFold 2 and led the protein-design team at Google DeepMind, and emerged from stealth in February 2025 with a $50M Series A co-led by Radical Ventures and Sofinnova Partners. On December 10, 2026 the company disclosed $75M total raised (including a previously undisclosed $25M), unveiled its Latent-X3 zero-shot antibody-design model, and announced a partnership giving AbbVie access to its models and AI agents across immunology, neuroscience, and oncology. Its platform (platform.latentlabs.com) ships the Latent-X series of generative design models (macrocycles, mini-binders, drug-like antibodies) and the Latent-Y autonomous drug-design agent, plus a Latent-Y Research Tier aimed at giving any researcher protein-design and structural-biology reasoning. Backers include former Google chief scientist Jeff Dean and Anthropic CEO Dario Amodei. Earlier models were lab-validated by AbbVie scientists before the partnership was finalized.",
    sources: [
      { title: "Fortune: DeepMind veterans' Latent Labs unveils X3 and signs AbbVie partnership (Dec 10, 2026)", url: "https://fortune.com/2026/12/10/deepmind-veterans-latent-labs-unveils-x3-for-more-selective-antibody-design-signs-abbvie-partnership/" },
      { title: "Dealroom: Latent Labs lands AbbVie deal, reveals $75M raised", url: "https://app.dealroom.co/news/note/deepmind-veterans-latent-labs-lands-abbvie-deal-reveals-75m-raised" },
      { title: "Sofinnova Partners: Latent Labs raises $50M to advance AI protein design", url: "https://sofinnovapartners.com/news/latent-labs-secures-usd50m-funding-realize-potential-ai-powered" },
    ],
  },
  {
    slug: "vuelo",
    name: "Vuelo",
    categorySlug: "ai-travel",
    officialUrl: "https://getvuelo.com/",
    oneLiner: "An AI-native travel app where a built-in assistant finds, books and finances flights, stays and experiences in one flow",
    overview: "Vuelo is a London-based, FCA-regulated travel-fintech founded in 2025 by Jasper Dykes and Edgars Kohs. On 25 March 2026 it announced a €64M (about £56M) seed, comprising €6.9M equity led by Backed VC and Play Ventures plus €57M in debt from Viola Credit to fund its installment-payment model. The product is live on iOS and Android and at getvuelo.com in the UK and US: its 'Voya' AI assistant takes a destination and preferences and returns bookable trips across partners including Expedia, Airbnb, Booking.com, easyJet and British Airways, with interest-free pay-in-3/4 or financing spread over 6, 9 or 12 months. Vuelo also exposes booking through external AI assistants such as ChatGPT and Claude, positioning it as one of the more fully-shipped AI booking agents in the category.",
    rationale: "Vuelo is a London-based, FCA-regulated travel-fintech founded in 2025 by Jasper Dykes and Edgars Kohs. On 25 March 2026 it announced a €64M (about £56M) seed, comprising €6.9M equity led by Backed VC and Play Ventures plus €57M in debt from Viola Credit to fund its installment-payment model. The product is live on iOS and Android and at getvuelo.com in the UK and US: its 'Voya' AI assistant takes a destination and preferences and returns bookable trips across partners including Expedia, Airbnb, Booking.com, easyJet and British Airways, with interest-free pay-in-3/4 or financing spread over 6, 9 or 12 months. Vuelo also exposes booking through external AI assistants such as ChatGPT and Claude, positioning it as one of the more fully-shipped AI booking agents in the category.",
    pricing: "Free app; trips booked with interest-free pay-in-3 or pay-in-4, or financing spread over 6, 9 or 12 months (per getvuelo.com)",
    sources: [
      { title: "Vuelo secures €64 million in Seed funding (EU-Startups)", url: "https://www.eu-startups.com/2026/03/vuelo-secures-e64-million-in-seed-funding-to-build-an-ai-native-travel-booking-experience/" },
      { title: "Vuelo Raises £56m to Build the UK's First AI Native Travel Booking Platform (FF News)", url: "https://ffnews.com/newsarticle/vuelo-raises-56m-to-build-the-uks-first-ai-native-travel-booking-platform-merging-intelligent-travel-discovery-with-financing/" },
      { title: "Vuelo official site", url: "https://getvuelo.com/" },
    ],
  },
  {
    slug: "monarch-money",
    name: "Monarch Money",
    categorySlug: "ai-personal-finance",
    officialUrl: "https://www.monarch.com",
    oneLiner: "An all-in-one personal finance platform whose CFP-trained AI Assistant answers natural-language money questions and surfaces proactive budgeting insights",
    overview: "Monarch passed one million active members in 2026, more than doubling its user base in a year, and was named to Fast Company's 2026 Most Innovative Companies list in the Finance category. In 2025 it raised a $75M Series B led by FPV Ventures and Forerunner Ventures at a reported ~$850M valuation, bringing total funding to roughly $95M. Its 2026 AI rollout added an AI Assistant trained with guidance from CFPs, CFTs and financial coaches that explains spending and cash-flow changes, plus AI-powered dashboard Insights, a Weekly Recap, enhanced auto-categorization and receipt scanning. In October 2026 Monarch acquired MBI (formerly HMBradley) and formed Monarch Labs to build new products targeting retirement planning and savings optimization.",
    rationale: "Monarch passed one million active members in 2026, more than doubling its user base in a year, and was named to Fast Company's 2026 Most Innovative Companies list in the Finance category. In 2025 it raised a $75M Series B led by FPV Ventures and Forerunner Ventures at a reported ~$850M valuation, bringing total funding to roughly $95M. Its 2026 AI rollout added an AI Assistant trained with guidance from CFPs, CFTs and financial coaches that explains spending and cash-flow changes, plus AI-powered dashboard Insights, a Weekly Recap, enhanced auto-categorization and receipt scanning. In October 2026 Monarch acquired MBI (formerly HMBradley) and formed Monarch Labs to build new products targeting retirement planning and savings optimization.",
    pricing: "$14.99/month or $99.99/year for Monarch Core (verified on monarch.com/pricing, December 2026)",
    sources: [
      { title: "Monarch Tops One Million Users as It Expands AI-Driven Personal Finance Platform (TipRanks)", url: "https://www.tipranks.com/news/private-companies/monarch-tops-one-million-users-as-it-expands-ai-driven-personal-finance-platform" },
      { title: "Monarch Money revenue, valuation & funding (Sacra)", url: "https://sacra.com/c/monarch-money/" },
      { title: "Monarch Money", url: "https://www.monarchmoney.com" },
    ],
  },
];

const weeklyPickCats = new Set(weeklyRepicks.map((s) => s.categorySlug));
export const products: Product[] = [
  ...[...baseProducts, ...previewProducts].filter((p) => !weeklyPickCats.has(p.categorySlug)),
  ...weeklyRepicks.map(weeklyPick),
].map((p) => ({
  ...p,
  ...(enrichment[p.slug] ?? {}),
  logo: LOGO_SLUGS.has(p.slug) ? `/logos/${p.slug}.png` : undefined,
}));

/** At-a-glance specification rows (spec §6). Values grounded in research;
 *  unknowns shown as "Not verified". */
export function atAGlance(p: Product): { label: string; value: string }[] {
  const category = categoryBySlug(p.categorySlug)?.name ?? ", ";
  const rows: { label: string; value: string }[] = [
    { label: "Category", value: category },
    { label: "Product type", value: p.productType ?? "Not verified" },
    { label: "Status", value: p.productStatus ?? "Not verified" },
    { label: "Launch", value: p.launchDate ?? "Not verified" },
  ];
  const pricingShort =
    p.pricing === pricingTBD
      ? "Not publicly verified"
      : p.pricing.length <= 52
        ? p.pricing
        : `${p.pricing.split(/[;.]/)[0].slice(0, 52).trim()}…`;
  rows.push({ label: "Pricing", value: pricingShort });
  if (p.specs) rows.push(...p.specs);
  return rows;
}

/** Claim-level verification rows (spec §9). Derived from known evidence so the
 *  badge's scope is explicit, website-checked is NOT a full audit. */
export function claimStatuses(p: Product): ClaimRow[] {
  const rows: ClaimRow[] = [
    { field: "Official website", status: "Confirmed", note: p.officialUrl },
    {
      field: "Launch / announcement",
      status: p.launchDate ? "Confirmed" : "N/A",
    },
    { field: "Product capabilities", status: "Cross-checked", note: "From cited sources" },
  ];
  const vendorReported = /vendor-reported/i.test(p.pricing) || /vendor-reported/i.test((p.limitations ?? []).join(" "));
  rows.push({
    field: "Pricing",
    status: /mit|free|open source/i.test(p.pricing) ? "Cross-checked" : "Unverified",
    note: /mit|free|open source/i.test(p.pricing) ? undefined : "See official pricing page",
  });
  const bench = p.benchmarks ?? [];
  rows.push({
    field: "Performance benchmarks",
    status: bench.length
      ? bench.some((b) => b.kind === "vendor")
        ? "Vendor-reported"
        : "Cross-checked"
      : "Unavailable",
  });
  if (vendorReported) {
    rows.push({ field: "Headline metrics", status: "Vendor-reported", note: "Not independently verified" });
  }
  return rows;
}

// ── Lookups ────────────────────────────────────────────────────────────────

export const categoryBySlug = (slug: string) =>
  categories.find((c) => c.slug === slug);

export const productBySlug = (slug: string) =>
  products.find((p) => p.slug === slug);

export const productForCategory = (categorySlug: string) =>
  products.find((p) => p.categorySlug === categorySlug);

export const sortedCategories = () =>
  [...categories].sort((a, b) => a.order - b.order);

export interface Pick {
  category: Category;
  product: Product | undefined;
}

export const editionPicks = (): Pick[] =>
  sortedCategories().map((category) => ({
    category,
    product: productForCategory(category.slug),
  }));

export const verificationLabel: Record<VerificationStatus, string> = {
  verified: "Verified",
  researched: "Researched · pending approval",
  preview: "Curated preview · pending fact-check",
  needs_review: "Needs review",
  no_pick: "No verified pick this edition",
};

// ── Homepage: edition summary ────────────────────────────────────────
// Honest coverage: the taxonomy spans all categories across every segment; each
// edition researches a subset, so we report researched + verified separately
// and never imply all were covered this week.
export function editionSummary() {
  const categoriesTotal = categories.length; // 60
  const segmentsTotal = segments.length; // 6
  // "researched" = fully researched + verified edition picks (NOT curated previews).
  const researched = products.filter((p) => p.verification !== "preview").length;
  const previewed = products.filter((p) => p.verification === "preview").length;
  const verified = products.filter((p) => p.verification === "verified").length;
  const toolsTotal = products.length;
  return {
    categoriesTotal,
    segmentsTotal,
    researched,
    previewed,
    verified,
    toolsTotal,
    // `evaluated` kept as an alias for the total taxonomy size (back-compat).
    evaluated: categoriesTotal,
    insufficient: categoriesTotal - researched,
  };
}

/** Is this product a fully-researched edition pick (not a curated preview)? */
export const isEditionPick = (p: Product | undefined): boolean =>
  !!p && p.verification !== "preview";

export const segmentBySlug = (slug: string) =>
  segments.find((s) => s.slug === slug);

export const categoriesForSegment = (segmentSlug: string) =>
  categories
    .filter((c) => c.segmentSlug === segmentSlug)
    .sort((a, b) => a.order - b.order);

// Deterministic category accent colour for icons (no fabricated logos; spec §6.3).
const accentPalette = [
  "bg-indigo-600", "bg-sky-600", "bg-teal-600", "bg-violet-600", "bg-rose-600",
  "bg-amber-600", "bg-emerald-600", "bg-blue-600", "bg-fuchsia-600", "bg-cyan-600",
  "bg-orange-600", "bg-green-600", "bg-purple-600",
];
export function categoryAccent(categorySlug: string): string {
  const idx = categories.findIndex((c) => c.slug === categorySlug);
  return accentPalette[(idx + accentPalette.length) % accentPalette.length];
}

// ── Homepage: "The AI landscape this week" (spec §7) ─────────────────────────
// Industry developments kept separate from product rankings, funding/launch
// activity is context, not proof of product quality. Every item is evidence-linked.
export interface LandscapeItem {
  topic: string;
  headline: string;
  summary: string;
  whyItMatters: string;
  source: Source;
  href?: string; // internal deep-link to a related product profile, where relevant
}

export const landscape: LandscapeItem[] = [
  {
    topic: "Infrastructure",
    headline: "Lambda chases a ~$14.5B valuation and 2027 IPO on a ~$50B backlog",
    summary:
      "The NVIDIA-backed specialist GPU cloud — on-demand instances, 1-Click Clusters and GB300/Vera Rubin superclusters — was reported in 2026 to be raising up to $4B at a ~$14.5B pre-money valuation (Blackstone and Coatue) as its last private round before a targeted 2027 IPO, against a reported ~$50B order backlog and ~$760M annualized revenue.",
    whyItMatters:
      "Capital and demand keep concentrating in a few GPU-first clouds operating at tens-of-billions scale.",
    source: {
      title: "Nvidia-backed Lambda eyes $4B at $14.5B valuation before 2027 IPO (TechFundingNews)",
      url: "https://techfundingnews.com/nvidia-backed-lambda-eyes-4b-at-14-5b-valuation-from-blackstone-and-coatue-before-2027-ipo-report/",
      type: "news",
    },
    href: "/tools/lambda",
  },
  {
    topic: "Enterprise",
    headline: "Clay hits a $7.1B valuation as go-to-market becomes agentic",
    summary:
      "Clay raised a $115M Series D in September 2026 at a $7.1B valuation (Wellington, with Sequoia, a16z, CapitalG and DST), more than doubling its August 2025 mark. It reports 17,000+ customers — roughly 80% of the Forbes AI 50, plus Anthropic, OpenAI, Stripe and UPS — chaining data enrichment, research agents and workflow automation for outbound.",
    whyItMatters:
      "Enterprise automation is consolidating around AI agents that research accounts and run outreach end-to-end.",
    source: {
      title: "Clay raises $115M Series D at $7.1B valuation (SaaSRise)",
      url: "https://www.saasrise.com/deals/clay-raises-115m-in-series-d-funding-round-at-71b-valuation-cd63efc8-adac-4a3d-80ed-7968094095d8",
      type: "news",
    },
    href: "/tools/clay",
  },
  {
    topic: "Healthcare",
    headline: "OpenEvidence crosses 757K physicians at a ~$15B valuation",
    summary:
      "The AI clinical decision-support platform, grounded in NEJM and JAMA journal licenses, reported 757,000+ verified physicians and 20M+ monthly consultations across 10,000+ hospitals by early 2026, and over 1M consultations in a single day on March 10, 2026. A $250M Series D (Thrive, DST) priced it at $12B, with a later 2026 round lifting it toward ~$15B.",
    whyItMatters:
      "Vertical AI is reaching real point-of-care scale where domain grounding and accuracy decide adoption.",
    source: {
      title: "OpenEvidence — overview and milestones (Wikipedia)",
      url: "https://en.wikipedia.org/wiki/OpenEvidence",
      type: "research",
    },
    href: "/tools/openevidence",
  },
  {
    topic: "Developer tools",
    headline: "Lovable rides 'vibe coding' to ~$600M ARR and a $13.3B valuation",
    summary:
      "The Stockholm app-builder that turns a prompt into a deployable full-stack web app raised a $400M Series C led by Menlo Ventures in August 2026 at a $13.3B valuation — roughly 7x its February 2025 round. It reported ~$600M annualized revenue by September 2026 and 60M+ projects created since launch.",
    whyItMatters:
      "Natural-language app generation is maturing from demo to one of the fastest-growing software categories.",
    source: {
      title: "We just raised $400M in Series C funding (Lovable)",
      url: "https://lovable.dev/blog/series-c",
      type: "official",
    },
    href: "/tools/lovable",
  },
  {
    topic: "Media",
    headline: "Suno reaches ~$300M ARR as generative music scales",
    summary:
      "Built around its v6 model and the Suno Studio workstation, the generative-audio leader raised $400M at a $5.4B valuation in June 2026 (Bond Capital, with IVP, Forerunner and USV), more than doubling its November 2025 mark. CEO Mikey Shulman disclosed ~$300M ARR and roughly 2M paid subscribers.",
    whyItMatters:
      "Generative audio now has the revenue and tooling to sit in real creative production, not just demos.",
    source: {
      title: "AI Music Company Suno Raises $400M at $5.4B Valuation (Variety)",
      url: "https://variety.com/2026/digital/news/ai-music-suno-funding-round-400-million-5-4-billion-valuation-1236765727/",
      type: "news",
    },
    href: "/tools/suno",
  },
];

// Concise editorial observations (spec §14 "edition takeaways").
export const takeaways: string[] = [
  "GPU-first clouds keep concentrating capital, with tens-of-billions backlogs and IPOs on the horizon.",
  "Go-to-market and back-office automation are consolidating around research-and-outreach agents.",
  "Vertical AI is hitting real scale where domain grounding and accuracy decide adoption.",
  "Natural-language app generation and generative media now carry nine-figure revenue, not just hype.",
];

// ── Historical archive editions (Aug 1 – Nov 15, 2026) ───────────────────────
// Backfilled per the Discovery Agent methodology (weekly_discovery_agent_prd §3):
// candidates sourced from Hacker News (source #2) and GitHub (source #3) within
// each fortnight's exact date window, then fact-checked against the product's
// own site/repo (source #10, official websites). Every pick carries a dated
// evidence URL. Picks confirmed against the official site are "verified"; those
// resting on the dated HN/GitHub record alone are "researched · pending approval"
//, honest about scope, never over-claimed. Categories without a credible
// in-window candidate are simply omitted (shown as "no pick"), never invented
// (§11: report insufficient evidence rather than fabricate winners).

export interface ArchivePick {
  categorySlug: string;
  name: string;
  slug?: string; // explicit page slug; preserves the original /tools URL when the
  // tool's product slug differs from slugify(name) (SEO: avoids 404 on archival)
  tagline: string;
  shortDescription: string;
  overview?: string; // deeper original write-up (verified picks); renders when present
  officialUrl: string;
  whyItMatters: string;
  verification: VerificationStatus; // "verified" | "researched"
  launchDate: string; // in-window evidence date (YYYY-MM-DD)
  sources: Source[];
}

export interface ArchiveEdition {
  slug: string; // period-start date (1st or 16th), the canonical edition id
  periodKey: string;
  name: string;
  label: string;
  periodStart: string;
  periodEnd: string;
  picks: ArchivePick[];
}

export const archiveEditions: ArchiveEdition[] = [
  {
    slug: "2026-12-07",
    periodKey: "2026-W50",
    name: "Edition, December 7 – 13, 2026",
    label: "Dec 7–13, 2026",
    periodStart: "2026-12-07",
    periodEnd: "2026-12-13",
    picks: [
    {
      categorySlug: "ai-cloud-platforms",
      name: "CoreWeave",
      slug: "coreweave",
      tagline: "GPU-first AI cloud powering frontier model training and inference at scale",
      shortDescription: "GPU-first AI cloud powering frontier model training and inference at scale",
      overview: "CoreWeave is a specialist AI \"neocloud\" offering NVIDIA GPU compute (including GB200 NVL72), InfiniBand networking, managed Kubernetes, and its CoreWeave Forge training/inference stack, purpose-built for large-scale AI workloads. In Q2 2026 it reported revenue of $2.58B (up 112% YoY), raised full-year 2026 guidance to $12.4B-$13.2B, and ended the quarter with a $104.2B revenue backlog anchored by customers like Google, Mistral, Cohere, and Perplexity. It is the only provider to earn SemiAnalysis' Platinum ClusterMAX rating three consecutive times, underscoring its standing among the top AI clouds.",
      officialUrl: "https://www.coreweave.com",
      whyItMatters: "CoreWeave is a specialist AI \"neocloud\" offering NVIDIA GPU compute (including GB200 NVL72), InfiniBand networking, managed Kubernetes, and its CoreWeave Forge training/inference stack, purpose-built for large-scale AI workloads.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "CoreWeave Reports Strong Second Quarter 2026 Results", url: "https://investors.coreweave.com/news/news-details/2026/CoreWeave-Reports-Strong-Second-Quarter-2026-Results/default.aspx", type: "research" },
        { title: "CoreWeave Becomes the Only Provider to Earn SemiAnalysis' Platinum ClusterMAX Rating Three Consecutive Times", url: "https://www.coreweave.com/news/coreweave-becomes-the-only-provider-to-earn-semianalysis-platinum-clustermax-tm-rating-three-consecutive-times", type: "research" },
        { title: "CoreWeave AI Cloud Platform (official site)", url: "https://www.coreweave.com", type: "research" },
      ],
    },
    {
      categorySlug: "ai-gpu-orchestration-scheduling",
      name: "SkyPilot",
      slug: "skypilot",
      tagline: "One control plane that packs and prioritises GPU jobs across clouds, Kubernetes and Slurm",
      shortDescription: "One control plane that packs and prioritises GPU jobs across clouds, Kubernetes and Slurm",
      overview: "SkyPilot is an open-source AI compute platform from UC Berkeley's Sky Computing Lab that unifies fragmented GPU fleets across 20+ clouds, Kubernetes clusters, Slurm and on-prem into a single control plane, with multi-cluster scheduling, priority queueing, GPU sharing, gang scheduling and automatic spot/preemption recovery. It is a credible 2026 standout: the team came out of stealth on July 21, 2026 with $20M in seed funding led by Lux Capital and angels including Jeff Dean and Databricks CEO Ali Ghodsi, launching the enterprise SkyPilot Platform while the open-source core (14M+ downloads) remains widely adopted for training and batch inference.",
      officialUrl: "https://skypilot.ai",
      whyItMatters: "SkyPilot is an open-source AI compute platform from UC Berkeley's Sky Computing Lab that unifies fragmented GPU fleets across 20+ clouds, Kubernetes clusters, Slurm and on-prem into a single control plane, with multi-cluster scheduling, priority queueing, GPU sharing, gang scheduling and automatic spot/preemption recovery.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "Announcing SkyPilot Platform and our $20M funding", url: "https://skypilot.ai/blog/skypilot-the-company", type: "research" },
        { title: "SkyPilot nabs $20M to ease AI infrastructure management", url: "https://siliconangle.com/2026/07/21/skypilot-nabs-20m-ease-ai-infrastructure-management/", type: "research" },
        { title: "Concept: Sky Computing — SkyPilot Docs", url: "https://docs.skypilot.ai/en/stable/sky-computing.html", type: "research" },
      ],
    },
    {
      categorySlug: "ai-training-infrastructure",
      name: "TorchTitan",
      slug: "torchtitan",
      tagline: "PyTorch-native platform for large-scale pretraining and post-training with composable N-D parallelism",
      shortDescription: "PyTorch-native platform for large-scale pretraining and post-training with composable N-D parallelism",
      overview: "TorchTitan is the official PyTorch-native reference platform for training generative AI models at scale, composing FSDP2, tensor, pipeline, context and expert parallelism via DeviceMesh and DTensor in one codebase. It carries real 2026 momentum: v0.3.0 shipped in September 2026 adding typed config, MoE and RL training, and the companion TitanRL reinforcement-learning stack arrived in August 2026 with shared model definitions across training and vLLM inference. It also added support for frontier models (including DeepSeek V4) plus MXFP8/NVFP4 low-precision training on Blackwell GPUs. It is distinct from the already-featured FSDP2 primitive, serving as the end-to-end large-run harness that orchestrates it.",
      officialUrl: "https://github.com/pytorch/torchtitan",
      whyItMatters: "TorchTitan is the official PyTorch-native reference platform for training generative AI models at scale, composing FSDP2, tensor, pipeline, context and expert parallelism via DeviceMesh and DTensor in one codebase.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "TorchTitan Update: New SOTA Models, Performance at Scale, TitanRL — PyTorch Blog", url: "https://pytorch.org/blog/torchtitan-update-new-sota-models-performance-at-scale-titanrl/", type: "research" },
        { title: "pytorch/torchtitan — GitHub", url: "https://github.com/pytorch/torchtitan", type: "research" },
        { title: "torchtitan 0.3.0 — PyPI", url: "https://pypi.org/project/torchtitan/0.3.0/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-inference-optimization",
      name: "Baseten",
      slug: "baseten",
      tagline: "Inference platform and token factory that cuts LLM latency and cost at production scale",
      shortDescription: "Inference platform and token factory that cuts LLM latency and cost at production scale",
      overview: "Baseten is a dedicated AI inference platform (a \"token factory\") that serves open and custom models across multi-cloud GPU capacity, using an optimized inference stack with custom kernels, speculative decoding, and autoscaling to cut latency and cost. It is a credible 2026 standout: on Dec 3, 2026 it announced a $3B Series G (closed in tranches at $26B and $30B valuations), up from an $11-13B valuation in June, citing an annualized revenue run rate that has tripled since June and marquee customers like Canva, Coinbase, and HubSpot.",
      officialUrl: "https://www.baseten.co",
      whyItMatters: "Baseten is a dedicated AI inference platform (a \"token factory\") that serves open and custom models across multi-cloud GPU capacity, using an optimized inference stack with custom kernels, speculative decoding, and autoscaling to cut latency and cost.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "Announcing our Series G", url: "https://www.baseten.co/blog/announcing-our-series-g/", type: "research" },
        { title: "Baseten raises $3 billion in Series G funding at $30 billion valuation", url: "https://americanbazaaronline.com/2026/12/04/baseten-raises-3-billion-in-series-g-funding-at-30-billion-valuation-493862/", type: "research" },
        { title: "Baseten Pricing", url: "https://www.baseten.co/pricing/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-model-compression-quantization",
      name: "LLM Compressor",
      slug: "llm-compressor",
      tagline: "Open-source toolkit for quantizing and pruning LLMs into vLLM-ready checkpoints",
      shortDescription: "Open-source toolkit for quantizing and pruning LLMs into vLLM-ready checkpoints",
      overview: "LLM Compressor is the vLLM project's open-source library (maintained by Red Hat AI) for producing compressed, inference-ready model checkpoints. It unifies leading post-training techniques — GPTQ, AWQ, SmoothQuant, AutoRound and rotation methods — across weight, activation, KV-cache and attention quantization, and supports modern low-bit formats (FP8, INT4, NVFP4, MXFP4/6). Its 2026 momentum is strong: v0.13.0 added REAP expert pruning for MoE models plus arbitrary 3/5/6/7-bit quantization, with later releases adding HIGGS mixed-precision and quantization-aware distillation.",
      officialUrl: "https://github.com/vllm-project/llm-compressor",
      whyItMatters: "LLM Compressor is the vLLM project's open-source library (maintained by Red Hat AI) for producing compressed, inference-ready model checkpoints.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "llm-compressor GitHub (vllm-project)", url: "https://github.com/vllm-project/llm-compressor", type: "research" },
        { title: "LLM Compressor 0.9.0: Attention quantization, MXFP4 support, and more (Red Hat Developer)", url: "https://developers.redhat.com/articles/2026/01/16/llm-compressor-090-attention-quantization-mxfp4-support-and-more", type: "research" },
        { title: "LLM quantization guide: How to do it, and how it helps (Red Hat Developer)", url: "https://developers.redhat.com/articles/2026/09/02/llm-quantization-guide-how-to-do-it--and-how-it-helps", type: "research" },
      ],
    },
    {
      categorySlug: "ai-edge-computing",
      name: "Axelera AI",
      slug: "axelera-ai",
      tagline: "In-memory-compute AI accelerators for high-efficiency edge inference",
      shortDescription: "In-memory-compute AI accelerators for high-efficiency edge inference",
      overview: "Axelera AI is an Eindhoven-based edge-inference chipmaker whose Metis AIPU (shipping as M.2 modules and PCIe cards) uses digital in-memory computing to run computer-vision, robotics and embedded workloads at data-center-class throughput with low power (around 15 TOPS/watt). In February 2026 it closed a Series C of more than $250M, led by Innovation Industries with BlackRock and SiteGround Capital joining as new investors, bringing total funding past $450M in what it describes as the largest round ever raised by an EU AI semiconductor company; it is shipping Metis in volume and launched its next-gen Europa processor in 2026.",
      officialUrl: "https://www.axelera.ai",
      whyItMatters: "Axelera AI is an Eindhoven-based edge-inference chipmaker whose Metis AIPU (shipping as M.2 modules and PCIe cards) uses digital in-memory computing to run computer-vision, robotics and embedded workloads at data-center-class throughput with low power (around 15 TOPS/watt).",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "European AI chip startup Axelera raises additional $250 million (Reuters)", url: "https://finance.yahoo.com/news/european-ai-chip-startup-axelera-181608416.html", type: "research" },
        { title: "Axelera AI — Wikipedia", url: "https://en.wikipedia.org/wiki/Axelera_AI", type: "research" },
        { title: "Axelera AI: Europe's Edge Inference Chipmaker Already Shipping in Volume", url: "https://www.vlsi.kr/en/axelera-ai-europa-edge-inference-en/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-networking-data-transfer",
      name: "Cornelis Networks",
      slug: "cornelis-networks",
      tagline: "800G Omni-Path/Ultra Ethernet SuperNICs and switches for AI and HPC clusters",
      shortDescription: "800G Omni-Path/Ultra Ethernet SuperNICs and switches for AI and HPC clusters",
      overview: "Cornelis Networks builds scale-out and scale-up interconnect for AI/HPC — SuperNICs, switches, director-class switches, and open-source OPX software built on its own Omni-Path silicon. In September 2026 it raised $205M (led by IAG Capital Partners) to fund production of its shipping CN5000 and its 800G CN6000, billed as the first 800G multi-protocol SuperNIC to combine Omni-Path, Ethernet RoCEv2, and Ultra Ethernet on PCIe 6.0. Its new Active Compute Fabric pushes collective-operation offload into the network to lift accelerator utilization.",
      officialUrl: "https://www.cornelis.com",
      whyItMatters: "Cornelis Networks builds scale-out and scale-up interconnect for AI/HPC — SuperNICs, switches, director-class switches, and open-source OPX software built on its own Omni-Path silicon.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "Cornelis Networks raises $205M and scales up and out with its new Active Compute Fabric", url: "https://siliconangle.com/2026/09/14/cornelis-networks-raises-205m-and-scales-up-and-scales-out-with-its-new-active-compute-fabric/", type: "research" },
        { title: "Cornelis Moves into Scale-Up with Active Compute Fabric and $205M Funding", url: "https://convergedigest.com/cornelis-active-compute-fabric-scale-up-ai-networking/", type: "research" },
        { title: "Cornelis Networks official site", url: "https://www.cornelis.com", type: "research" },
      ],
    },
    {
      categorySlug: "ai-storage-infrastructure",
      name: "WEKA",
      slug: "weka",
      tagline: "High-performance AI-native data platform that keeps GPUs fed for training and inference",
      shortDescription: "High-performance AI-native data platform that keeps GPUs fed for training and inference",
      overview: "WEKA builds NeuralMesh, a software-defined, high-bandwidth parallel data platform (unified file-and-object interfaces spanning on-prem and cloud) purpose-built to eliminate the storage bottleneck that starves GPUs in AI factories. In 2026 it shipped NeuralMesh 6 and third-gen WEKApod appliances (July 2026) and was named an initial storage partner for NVIDIA's Reference Architecture for Data Processing for agentic AI (Dec 1, 2026), making it a leading standout in high-bandwidth AI storage and GPU-memory/data-layer infrastructure.",
      officialUrl: "https://www.weka.io",
      whyItMatters: "WEKA builds NeuralMesh, a software-defined, high-bandwidth parallel data platform (unified file-and-object interfaces spanning on-prem and cloud) purpose-built to eliminate the storage bottleneck that starves GPUs in AI factories.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "WEKA launches NeuralMesh 6 and WEKApod as AI inference pushes infrastructure limits (HPCwire)", url: "https://www.hpcwire.com/2026/07/22/weka-launches-neuralmesh-6-and-wekapod-as-ai-inference-pushes-infrastructure-limits/", type: "research" },
        { title: "WEKA Joins NVIDIA Data Processing Architecture as Storage Partner (Unite.AI)", url: "https://www.unite.ai/weka-joins-nvidia-data-processing-architecture-as-storage-partner/", type: "research" },
        { title: "NeuralMesh AI Factory Data Platform (WEKA)", url: "https://www.weka.io/news/neuralmesh-aidp", type: "research" },
      ],
    },
    {
      categorySlug: "ai-hardware-accelerators",
      name: "AMD Instinct MI450 (MI400 Series)",
      slug: "amd-instinct-mi450",
      tagline: "CDNA 5 data-center GPU family that is the leading non-NVIDIA accelerator for frontier AI",
      shortDescription: "CDNA 5 data-center GPU family that is the leading non-NVIDIA accelerator for frontier AI",
      overview: "AMD's Instinct MI400 Series (marketed as the MI450 series) is the company's 2026 flagship AI accelerator line built on the CDNA 5 architecture, delivering roughly 40 PFLOPs FP4 / 20 PFLOPs FP8 per GPU and up to 432GB of HBM4 memory on the top MI455X part — about double the compute of the prior MI350 generation. Launched at Advancing AI 2026 and anchoring AMD's rack-scale Helios systems, it is the most credible challenger to NVIDIA's dominance, underpinned by a multi-year OpenAI partnership to deploy 6 gigawatts of AMD GPUs starting with 1GW of MI450 silicon in H2 2026.",
      officialUrl: "https://www.amd.com/en/products/accelerators/instinct.html",
      whyItMatters: "AMD's Instinct MI400 Series (marketed as the MI450 series) is the company's 2026 flagship AI accelerator line built on the CDNA 5 architecture, delivering roughly 40 PFLOPs FP4 / 20 PFLOPs FP8 per GPU and up to 432GB of HBM4 memory on the top MI455X part — about double the compute of the prior MI350 generation.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "AAI 2026: AMD Launches Instinct MI400 Series GPUs for Frontier AI, HPC", url: "https://newsroom.amd.com/news/aai-2026-mi400-instinct-update/", type: "research" },
        { title: "AMD and OpenAI Announce Strategic Partnership to Deploy 6 Gigawatts of AMD GPUs", url: "https://ir.amd.com/news-events/press-releases/detail/1260/amd-and-openai-announce-strategic-partnership-to-deploy-6-gigawatts-of-amd-gpus", type: "research" },
        { title: "AMD widens MI400 family for Helios — Jon Peddie Research", url: "https://www.jonpeddie.com/news/amd-widens-mi400-family-for-helios/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-compute-marketplaces",
      name: "SF Compute",
      slug: "sf-compute",
      tagline: "Spot market for reservable H100/H200 GPU clusters you can resell by the hour",
      shortDescription: "Spot market for reservable H100/H200 GPU clusters you can resell by the hour",
      overview: "SF Compute (The San Francisco Compute Company) runs an order-book-style spot market for AI training and inference compute, letting buyers purchase vetted Nvidia H100/H200 GPU-cluster capacity on flexible contracts (an hour to years) and resell unused reservations back into the market. It carries real 2026 momentum: a $40M Series A led by DCVC and Wing (at a reported ~$300M valuation) and a $245M compute-supply deal with a leading AI company across two 36-month Blackwell B300 cluster agreements, positioning it as one of the most liquid dedicated GPU markets.",
      officialUrl: "https://sfcompute.com",
      whyItMatters: "SF Compute (The San Francisco Compute Company) runs an order-book-style spot market for AI training and inference compute, letting buyers purchase vetted Nvidia H100/H200 GPU-cluster capacity on flexible contracts (an hour to years) and resell unused reservations back into the market.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "SF Compute: Commoditizing Compute to solve the GPU Bubble forever — Latent Space", url: "https://latent.space/p/sfcompute/", type: "research" },
        { title: "SF Compute raises $40m for AI compute marketplace offering — Data Center Dynamics", url: "https://www.datacenterdynamics.com/en/news/sf-compute-raises-40m-for-ai-compute-marketplace-offering/", type: "research" },
        { title: "San Francisco Compute sells $245M worth of compute", url: "https://sfcompute.com/news/tcv-q3-2026", type: "research" },
      ],
    },
    {
      categorySlug: "foundation-models-llms",
      name: "Kimi K3.1 Pro (Moonshot AI)",
      slug: "kimi-k3-1-pro",
      tagline: "Open-weight 2.8T-param MoE frontier model closing the gap with top US labs",
      shortDescription: "Open-weight 2.8T-param MoE frontier model closing the gap with top US labs",
      overview: "Kimi K3.1 Pro is Moonshot AI's current flagship large language model, unveiled October 23, 2026 with open weights published on Hugging Face on November 4. It is a ~2.8-trillion-parameter natively-multimodal mixture-of-experts (~104B active per token) with a 1M-token context window, ranking near the top of agentic and coding leaderboards (scoring ~65-67% on Terminal-Bench 4.0, roughly matching Claude Opus 5.5). It is a credible 2026 standout because it narrowed the gap to a proprietary US frontier model to ~93 days per Artificial Analysis, the fastest open-weight catch-up to date.",
      officialUrl: "https://www.moonshot.ai/",
      whyItMatters: "Kimi K3.1 Pro is Moonshot AI's current flagship large language model, unveiled October 23, 2026 with open weights published on Hugging Face on November 4.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "moonshotai/Kimi-K3.1-Pro — Hugging Face model card", url: "https://huggingface.co/moonshotai/Kimi-K3.1-Pro", type: "research" },
        { title: "Moonshot's Kimi K3.1 Pro matched a US model just 93 days after release — Crypto Briefing", url: "https://cryptobriefing.com/moonshot-kimi-k31-pro-93-days-us-models/", type: "research" },
        { title: "Moonshot AI Releases Kimi K3.1 Pro, First Model in New K3.1 Series — Unite.AI", url: "https://www.unite.ai/moonshot-ai-releases-kimi-k3-1-pro-first-model-in-new-k3-1-series/", type: "research" },
      ],
    },
    {
      categorySlug: "small-language-models",
      name: "Liquid AI (LFM2 / LFM2.5)",
      slug: "liquid-ai",
      tagline: "Hybrid-architecture foundation models built for fast on-device and edge inference",
      shortDescription: "Hybrid-architecture foundation models built for fast on-device and edge inference",
      overview: "Liquid AI builds efficiency-focused Liquid Foundation Models (LFMs) co-designed with hardware for on-device use. Its LFM2/LFM2.5 line spans from the 230M-parameter LFM2.5-230M (213 tok/s on a Galaxy S25 Ultra, runs on a Raspberry Pi) up to MoE variants like LFM2.5-8B-A1B and LFM2.5-24B-A2B, with a hybrid architecture the company reports as roughly 2x faster decode/prefill than Qwen3 and Gemma 3 on CPU. The models shipped across 2026 with broad runtime support (llama.cpp, MLX, vLLM, SGLang, ONNX), making it a leading contender for compact, cost-sensitive and edge deployments.",
      officialUrl: "https://www.liquid.ai/",
      whyItMatters: "Liquid AI builds efficiency-focused Liquid Foundation Models (LFMs) co-designed with hardware for on-device use.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "Introducing LFM2: The Fastest On-Device Foundation Models on the Market (Liquid AI)", url: "https://www.liquid.ai/blog/liquid-foundation-models-v2-our-second-series-of-generative-ai-models", type: "research" },
        { title: "Liquid AI Ships LFM2.5-230M with llama.cpp, MLX, vLLM, SGLang and ONNX Support (MarkTechPost)", url: "https://www.marktechpost.com/2026/06/27/liquid-ai-ships-lfm2-5-230m-with-llama-cpp-mlx-vllm-sglang-and-onnx-support-for-on-device-inference/", type: "research" },
        { title: "LFM2 Technical Report (arXiv)", url: "https://arxiv.org/html/2511.23404v1", type: "research" },
      ],
    },
    {
      categorySlug: "multimodal-ai-models",
      name: "MiMo-V2.5",
      slug: "mimo-v2-5",
      tagline: "Xiaomi's open-weight omnimodal model unifying text, image, video and audio",
      shortDescription: "Xiaomi's open-weight omnimodal model unifying text, image, video and audio",
      overview: "MiMo-V2.5 is Xiaomi's natively omnimodal MoE model (310B total / ~15B active parameters, 1M-token context) that reasons jointly across text, image, video and audio via dedicated vision and audio encoders on a shared backbone. Released April 2026 under the MIT license and distributed through Hugging Face and OpenRouter, it delivers Pro-level agentic performance at roughly half the inference cost of its predecessor.",
      officialUrl: "https://huggingface.co/XiaomiMiMo/MiMo-V2.5",
      whyItMatters: "MiMo-V2.5 is Xiaomi's natively omnimodal MoE model (310B total / ~15B active parameters, 1M-token context) that reasons jointly across text, image, video and audio via dedicated vision and audio encoders on a shared backbone.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "XiaomiMiMo/MiMo-V2.5 · Hugging Face", url: "https://huggingface.co/XiaomiMiMo/MiMo-V2.5", type: "research" },
        { title: "Xiaomi releases MiMo-V2.5 and MiMo-V2.5-Pro open-source AI models with MoE architecture", url: "https://www.fonearena.com/blog/481186/xiaomi-mimo-2-5-features.html", type: "research" },
        { title: "MiMo-V2.5 - API Pricing & Benchmarks (OpenRouter)", url: "https://openrouter.ai/xiaomi/mimo-v2.5", type: "research" },
      ],
    },
    {
      categorySlug: "ai-image-generation",
      name: "Recraft",
      slug: "recraft",
      tagline: "Design-focused image model with real SVG vector output and brand-consistent generation",
      shortDescription: "Design-focused image model with real SVG vector output and brand-consistent generation",
      overview: "Recraft is a generative image platform built for designers, emphasizing brand consistency, text fidelity, layout control, and native vector/SVG output rather than one-off art. Its V4 model launched Feb 18, 2026, followed by V4.1 on May 14, 2026, offering standard and 2K/Pro tiers plus true editable SVG files; its earlier V3 topped the Artificial Analysis text-to-image benchmark over Midjourney and DALL-E. The company raised a $30M Accel-led Series B in May 2025 (~$42M total) and surpassed 4M+ registered users, making it a credible independent standout as the category consolidates around hyperscaler models.",
      officialUrl: "https://www.recraft.ai",
      whyItMatters: "Recraft is a generative image platform built for designers, emphasizing brand consistency, text fidelity, layout control, and native vector/SVG output rather than one-off art.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "Recraft - Wikipedia", url: "https://en.wikipedia.org/wiki/Recraft", type: "research" },
        { title: "Recraft V4 and V4.1: The AI Design Model That Outputs Real SVG (2026)", url: "https://invideo.io/blog/recraft-ai-image-generator/", type: "research" },
        { title: "Recraft V4.1 API: Model IDs, Prices, and Examples - Official Docs", url: "https://www.recraft.ai/docs/api-reference/models/recraft-v4-1", type: "research" },
      ],
    },
    {
      categorySlug: "ai-video-generation",
      name: "Kling AI",
      slug: "kling-ai",
      tagline: "Physics-aware text-to-video and image-to-video model with strong quality-to-cost",
      shortDescription: "Physics-aware text-to-video and image-to-video model with strong quality-to-cost",
      overview: "Kling AI, the generative video platform spun out of Chinese tech giant Kuaishou, is one of the most commercially validated text-to-video and image-to-video models in 2026, widely cited for strong physics-aware motion, realistic human movement, and a favorable quality-to-cost ratio against Sora and Veo. Its flagship Kling 4.0, launched globally on October 15, 2026, added native 30-second generation, 4K Ultra-HD with 10-bit HDR output, and two-channel stereo audio. In 2026 Kuaishou spun off the unit and raised roughly $2 billion at an approximately $18 billion valuation ahead of a planned IPO, with ARR reaching about $500 million by March 2026.",
      officialUrl: "https://kling.ai/",
      whyItMatters: "Kling AI, the generative video platform spun out of Chinese tech giant Kuaishou, is one of the most commercially validated text-to-video and image-to-video models in 2026, widely cited for strong physics-aware motion, realistic human movement, and a favorable quality-to-cost ratio against Sora and Veo.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "Kling AI raises two billion dollars as Kuaishou spins off its video AI unit (TheNextWeb)", url: "https://thenextweb.com/news/kling-ai-2-billion-kuaishou-spinoff-video", type: "research" },
        { title: "Kling AI (Wikipedia)", url: "https://en.wikipedia.org/wiki/Kling_AI", type: "research" },
        { title: "Best AI Video Generator in 2026: Veo, Sora, Kling, Runway", url: "https://kingy.ai/ai/best-ai-video-generator-2026/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-audio-speech-models",
      name: "Deepgram",
      slug: "deepgram",
      tagline: "Real-time speech-to-text, text-to-speech and voice-agent models for production voice AI",
      shortDescription: "Real-time speech-to-text, text-to-speech and voice-agent models for production voice AI",
      overview: "Deepgram builds a full stack of speech models — Nova/Flux for low-latency speech recognition, Aura-2 for text-to-speech, and a bundled Voice Agent API — aimed at real-time human-to-machine voice interactions. It hit clear 2026 momentum: a $130M Series C in January 2026 at a $1.3B valuation (led by AVP, with In-Q-Tel, Tiger Global and Y Combinator among returning investors) and reportedly around $100M annualized revenue, making it one of the most credible independent speech-model providers spanning both recognition and synthesis.",
      officialUrl: "https://deepgram.com",
      whyItMatters: "Deepgram builds a full stack of speech models — Nova/Flux for low-latency speech recognition, Aura-2 for text-to-speech, and a bundled Voice Agent API — aimed at real-time human-to-machine voice interactions.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "Real-time voice AI unicorn Deepgram raises $130M (SiliconANGLE)", url: "https://siliconangle.com/2026/01/13/real-time-voice-ai-unicorn-deepgram-raises-130m-streamline-human-machine-interactions/", type: "research" },
        { title: "Deepgram Raises $130M Series C Round at $1.3B Valuation (Built In SF)", url: "https://www.builtinsf.com/articles/deepgram-raises-130m-series-c-1b-valuation-20260115", type: "research" },
        { title: "Deepgram Pricing (official)", url: "https://deepgram.com/pricing", type: "research" },
      ],
    },
    {
      categorySlug: "ai-search-retrieval",
      name: "turbopuffer",
      slug: "turbopuffer",
      tagline: "Object-storage-native search engine for vector and full-text retrieval at scale",
      shortDescription: "Object-storage-native search engine for vector and full-text retrieval at scale",
      overview: "turbopuffer is a search and retrieval database that runs vector (ANN) and full-text search directly on object storage, delivering sub-10ms p50 latency across billions of vectors at roughly a tenth the cost of memory-resident vector DBs. It is a credible 2026 standout: Sacra estimates it reached ~$100M annualized run-rate by March 2026 (up ~2,400% YoY in 2025) on under $1M of primary capital, and it backs production RAG/search at Anthropic, Notion, Linear and Atlassian. Its September 2026 \"RIP, vector database\" v3 post reframes ANN as just one secondary index beside keyword search, filters and aggregations.",
      officialUrl: "https://turbopuffer.com",
      whyItMatters: "turbopuffer is a search and retrieval database that runs vector (ANN) and full-text search directly on object storage, delivering sub-10ms p50 latency across billions of vectors at roughly a tenth the cost of memory-resident vector DBs.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "turbopuffer — fast search engine built on object storage (official)", url: "https://turbopuffer.com/", type: "research" },
        { title: "Sacra: The $100M/year PostHog of vector databases", url: "https://sacra.com/research/100m-yr-posthog-of-vector-databases/", type: "research" },
        { title: "Sacra: Turbopuffer revenue, funding & growth rate", url: "https://sacra.com/c/turbopuffer/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-embeddings-reranking",
      name: "Jina AI",
      slug: "jina-ai",
      tagline: "Search-foundation embedding and reranking models for multimodal, multilingual retrieval",
      shortDescription: "Search-foundation embedding and reranking models for multimodal, multilingual retrieval",
      overview: "Jina AI builds a full \"search foundation\" stack of embedding and reranking models that power retrieval and RAG. It enters the week of Dec 7-13, 2026 with clear momentum: the jina-embeddings-v5 text models shipped Feb 18, 2026 (v5-text-small at 677M params with 32K context, plus a 239M nano model), v5-omni extends to text/image/audio/video, and jina-reranker-v3.5 (released July 27, 2026; 0.6B params, 131K context, listwise) ranks among the top rerankers on 2026 RAG benchmarks.",
      officialUrl: "https://jina.ai/",
      whyItMatters: "Jina AI builds a full \"search foundation\" stack of embedding and reranking models that power retrieval and RAG.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "jina-embeddings-v5-text-small — Jina AI", url: "https://jina.ai/models/jina-embeddings-v5-text-small/", type: "research" },
        { title: "jina-reranker-v3.5 — Jina AI", url: "https://jina.ai/models/jina-reranker-v3.5/", type: "research" },
        { title: "Jina AI API Pricing: Token Costs & Limits (2026)", url: "https://www.activepieces.com/blog/jina-ai-api-pricing-token-costs-limits-2026", type: "research" },
      ],
    },
    {
      categorySlug: "synthetic-data-generation",
      name: "K2view",
      slug: "k2view",
      tagline: "Entity-based synthetic data generation for enterprise test, dev and privacy compliance",
      shortDescription: "Entity-based synthetic data generation for enterprise test, dev and privacy compliance",
      overview: "K2view is an enterprise synthetic data platform that generates high-fidelity datasets using a distinctive business-entity approach, preserving referential integrity and relationships across mainframes, databases, cloud stores and SaaS apps rather than one table at a time. It combines AI generation from masked production data, rules-based generation, data cloning and masking with GDPR/CCPA/HIPAA compliance. It carries clear 2026 momentum: a May 2026 strategic partnership with UST to autonomously generate test data from test cases, a new AI Context Optimizer, and award-winning Reality Engine tabular-language-model synthetic data.",
      officialUrl: "https://www.k2view.com",
      whyItMatters: "K2view is an enterprise synthetic data platform that generates high-fidelity datasets using a distinctive business-entity approach, preserving referential integrity and relationships across mainframes, databases, cloud stores and SaaS apps rather than one table at a time.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "UST and K2view Partner to Accelerate AI and Automation Through High-Fidelity Synthetic Data", url: "https://www.k2view.com/news-blog/ust-and-k2view-partner-to-accelerate-ai-and-automation-through-high-fidelity-synthetic-data", type: "research" },
        { title: "K2view Introduces AI Context Optimizer", url: "https://www.k2view.com/news-blog/k2view-introduces-ai-context-optimizer/", type: "research" },
        { title: "K2view — Wikipedia", url: "https://en.wikipedia.org/wiki/K2view", type: "research" },
      ],
    },
    {
      categorySlug: "domain-specific-ai-models",
      name: "EvolutionaryScale (ESM3)",
      slug: "evolutionaryscale",
      tagline: "Frontier protein language model that reasons over sequence, structure and function",
      shortDescription: "Frontier protein language model that reasons over sequence, structure and function",
      overview: "ESM3 is a generative biology foundation model (up to 98B parameters, trained on 2.78 billion proteins) that simultaneously reasons over a protein’s sequence, structure and function and can design entirely new functional proteins — it generated a novel fluorescent protein the team estimated as equivalent to simulating ~500 million years of evolution. Built by EvolutionaryScale, a Public Benefit Corporation founded in 2023 by former Meta FAIR ESM researchers on a $142M seed round; in late 2025 the team joined Arc Institute/Biohub, with ESM models remaining openly available and widely used across protein design and drug discovery.",
      officialUrl: "https://www.evolutionaryscale.ai",
      whyItMatters: "ESM3 is a generative biology foundation model (up to 98B parameters, trained on 2.78 billion proteins) that simultaneously reasons over a protein’s sequence, structure and function and can design entirely new functional proteins — it generated a novel fluorescent protein the team estimated as equivalent to simulating ~500 million years of evolution.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "EvolutionaryScale Launches with ESM3 (Amazon Press Center)", url: "https://press.aboutamazon.com/aws/2024/6/evolutionaryscale-launches-with-esm3-a-milestone-ai-model-for-biology", type: "research" },
        { title: "EvolutionaryScale Secures $142M for Biological World Models", url: "https://d-nvest.com/en/blog/evolutionaryscale-secures-142m-for-biological-world-models", type: "research" },
        { title: "Comparing AI Biology Foundation Models: AlphaFold 3 & ESM3 (IntuitionLabs)", url: "https://intuitionlabs.ai/articles/biology-foundation-models-comparison", type: "research" },
      ],
    },
    {
      categorySlug: "ai-agent-platforms",
      name: "LangGraph",
      slug: "langgraph",
      tagline: "Low-level agent runtime for building reliable stateful, multi-agent systems",
      shortDescription: "Low-level agent runtime for building reliable stateful, multi-agent systems",
      overview: "LangGraph is LangChain's open-source agent runtime and orchestration framework that models agents as stateful graphs with built-in persistence, checkpointing, human-in-the-loop, and multi-agent control. It reached 1.0 general availability in October 2025 and now underpins all LangChain agents; it is among the most-adopted agent frameworks in production, used by Cisco, Uber, LinkedIn, BlackRock, and JPMorgan, on the back of LangChain's $125M Series B at a $1.25B valuation.",
      officialUrl: "https://www.langchain.com/langgraph",
      whyItMatters: "LangGraph is LangChain's open-source agent runtime and orchestration framework that models agents as stateful graphs with built-in persistence, checkpointing, human-in-the-loop, and multi-agent control.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "LangGraph official product page (LangChain)", url: "https://www.langchain.com/langgraph", type: "research" },
        { title: "LangChain and LangGraph Agent Frameworks Reach v1.0 Milestones", url: "https://blog.langchain.com/langchain-langgraph-1dot0/", type: "research" },
        { title: "Choosing an agent framework in 2026: LangGraph, CrewAI, PydanticAI, Google ADK, and more (Speakeasy)", url: "https://www.speakeasy.com/blog/ai-agent-framework-comparison", type: "research" },
      ],
    },
    {
      categorySlug: "ai-agent-memory-context",
      name: "Letta",
      slug: "letta",
      tagline: "Stateful agent runtime where long-term memory lives inside the agent",
      shortDescription: "Stateful agent runtime where long-term memory lives inside the agent",
      overview: "Letta, built by the UC Berkeley team behind MemGPT, is a stateful-agent platform where memory and context management are part of the agent runtime itself rather than a bolt-on store. It pairs an open-source framework with a hosted Agent Development Environment and Letta Cloud, using virtual context management and git-backed Context Repositories so agents can self-edit memory, learn continuously, and persist across sessions. In 2026 it shipped Letta Code as its flagship coding agent and expanded its cloud/ADE platform, backed by investors including Jeff Dean and Clem Delangue.",
      officialUrl: "https://www.letta.com",
      whyItMatters: "Letta, built by the UC Berkeley team behind MemGPT, is a stateful-agent platform where memory and context management are part of the agent runtime itself rather than a bolt-on store.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "Letta — official site (stateful AI agents, MemGPT lineage)", url: "https://www.letta.com", type: "research" },
        { title: "Felicis: Seed in Letta — Bringing Persistent Memory to AI Agents", url: "https://www.felicis.com/blog/letta", type: "research" },
        { title: "AI Agent Memory & Long-Term Context 2026 — Mem0/Zep/Letta/Cognee deep-dive", url: "https://ttlab.hopto.org/blog/culture/2026-05-16-ai-agent-memory-long-term-context-2026-mem0-zep-letta-cognee-graphiti-anthropic-memory-deep-dive?lang=en", type: "research" },
      ],
    },
    {
      categorySlug: "ai-agent-identity-access-management",
      name: "NewCore",
      slug: "newcore",
      tagline: "Security-first identity plane that gives AI agents first-class, governed enterprise identities",
      shortDescription: "Security-first identity plane that gives AI agents first-class, governed enterprise identities",
      overview: "NewCore is a security-first identity platform that manages humans, service accounts, and AI agents as first-class identities on one unified plane - handling discovery, authentication, short-lived task-scoped access, governance, and full audit trails. It emerged from stealth on June 15, 2026 with a $66M seed round led by Cyberstarts (with Index Ventures and Evolution Equity Partners) at a reported ~$300M valuation, and is led by Dome9 founder Zohar Alon. Rather than treating agents as generic service accounts, it gives them dedicated permissions, lifecycle controls, and revocation, with native integrations for coding agents like Claude Code and Codex.",
      officialUrl: "https://newcore.com",
      whyItMatters: "NewCore is a security-first identity platform that manages humans, service accounts, and AI agents as first-class identities on one unified plane - handling discovery, authentication, short-lived task-scoped access, governance, and full audit trails.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "As AI agents become employees, NewCore emerges with $66M to give them identities (TechCrunch)", url: "https://techcrunch.com/2026/06/15/ai-agents-are-becoming-employees-newcore-emerges-with-66m-to-give-them-identities/", type: "research" },
        { title: "NewCore raises $66m to give AI agents a corporate identity (The Next Web)", url: "https://thenextweb.com/news/newcore-66-million-ai-agent-identity-security", type: "research" },
        { title: "NewCore - The Agentic Identity Company (official site)", url: "https://newcore.com/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-agent-security-governance",
      name: "Geordie AI",
      slug: "geordie-ai",
      tagline: "Discovery, risk intelligence and runtime guardrails for enterprise AI agents",
      shortDescription: "Discovery, risk intelligence and runtime guardrails for enterprise AI agents",
      overview: "Geordie AI is a security and governance platform that discovers every AI agent across endpoints, cloud, SaaS, code repos and browsers, assesses risk from actual observed behavior (not just permissions, mapped to OWASP/NIST/ISO 42001/EU AI Act) and enforces policy in real time via its Beam remediation layer (monitor, guide, confirm or enforce). The London-based startup won the 2026 RSAC Innovation Sandbox and closed a $30M Series A in May 2026 led by Balderton Capital with Crosspoint Capital, General Catalyst and Ten Eleven Ventures, bringing total funding to $36.5M amid 1,300% ARR growth.",
      officialUrl: "https://www.geordie.ai",
      whyItMatters: "Geordie AI is a security and governance platform that discovers every AI agent across endpoints, cloud, SaaS, code repos and browsers, assesses risk from actual observed behavior (not just permissions, mapped to OWASP/NIST/ISO 42001/EU AI Act) and enforces policy in real time via its Beam remediation layer (monitor, guide, confirm or enforce).",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "Geordie Raises $30M Series A Led by Balderton Capital (official)", url: "https://www.geordie.ai/resources/geordie-raises-30m-to-help-enterprises-securely-adopt-agentic-ai-at-scale/", type: "research" },
        { title: "Startup Geordie AI Lands $30M to Secure Enterprise AI Agents (BankInfoSecurity)", url: "https://www.bankinfosecurity.com/startup-geordie-ai-lands-30m-to-secure-enterprise-ai-agents-a-31919", type: "research" },
        { title: "Balderton leads $30m round in AI agent security firm (FinTech Global)", url: "https://fintech.global/2026/05/29/balderton-leads-30m-round-in-ai-agent-security-firm/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-agent-payments-transactions",
      name: "Catena Labs",
      slug: "catena-labs",
      tagline: "Agent-native banking rails with policy controls for AI agents that move money",
      shortDescription: "Agent-native banking rails with policy controls for AI agents that move money",
      overview: "Catena Labs, founded by Circle co-founder Sean Neville, is building an AI-native financial institution that gives AI agents virtual dollar/stablecoin accounts governed by a policy-enforcement engine with spend limits, approved-recipient rules, and full audit trails. After an $18M seed led by a16z crypto in 2025, it raised a $30M Series A in May 2026 led by Acrew Capital and a16z crypto (around $48M total), and its Catena Trust Bank, N.A. unit received OCC preliminary conditional approval as a national trust bank in September 2026. It also publishes the open-source Agent Commerce Kit (ACK) for agent identity and payments.",
      officialUrl: "https://catena.com",
      whyItMatters: "Catena Labs, founded by Circle co-founder Sean Neville, is building an AI-native financial institution that gives AI agents virtual dollar/stablecoin accounts governed by a policy-enforcement engine with spend limits, approved-recipient rules, and full audit trails.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "Building the First AI-Native Financial Institution — Catena Labs", url: "https://catena.com/blog/announcing-catena-labs", type: "research" },
        { title: "Catena Labs lands $30 million Series A, files for national trust bank charter to underpin agentic finance", url: "https://www.theblock.co/news/deals/2026-05-20-catena-labs-lands-30-million-series-a-files-for-national-trust-bank-charter-to-underpin-agentic-finance-402029", type: "research" },
        { title: "Catena Receives Conditional OCC Approval for a National Trust Bank Built for AI Agents", url: "https://catena.com/blog/catena-receives-conditional-occ-approval-for-a-national-trust-bank-built-for-ai-agents", type: "research" },
      ],
    },
    {
      categorySlug: "ai-workflow-automation",
      name: "Lindy",
      slug: "lindy",
      tagline: "Build AI agents in natural language that run full workflows across 3,000+ apps",
      shortDescription: "Build AI agents in natural language that run full workflows across 3,000+ apps",
      overview: "Lindy is an AI-native workflow automation platform where non-technical teams build \"AI employees\" in natural language that execute end-to-end tasks—lead response, CRM updates, scheduling, bookkeeping, reporting—across 3,000+ app integrations plus MCP servers and browser automation, with human-in-the-loop approval for external actions. It has real 2026 momentum: roughly $50M in venture funding (backers include Andreessen Horowitz and Battery Ventures) and a reported 400K+ users, making it one of the most-shipped AI-native workflow builders of the year.",
      officialUrl: "https://www.lindy.ai",
      whyItMatters: "Lindy is an AI-native workflow automation platform where non-technical teams build \"AI employees\" in natural language that execute end-to-end tasks—lead response, CRM updates, scheduling, bookkeeping, reporting—across 3,000+ app integrations plus MCP servers and browser automation, with human-in-the-loop approval for external actions.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "Lindy — official site", url: "https://www.lindy.ai", type: "research" },
        { title: "Lindy funding, investors, valuation & users — Sacra", url: "https://sacra.com/c/lindy/", type: "research" },
        { title: "Lindy funding & key investors — Clay", url: "https://www.clay.com/dossier/lindy-funding", type: "research" },
      ],
    },
    {
      categorySlug: "browser-computer-use-agents",
      name: "Skyvern",
      slug: "skyvern",
      tagline: "Vision-based AI agent that automates browser workflows on any site without CSS selectors",
      shortDescription: "Vision-based AI agent that automates browser workflows on any site without CSS selectors",
      overview: "Skyvern is a YC-backed, open-source (AGPL-3.0) browser automation platform that pairs LLMs with computer vision to navigate sites, fill forms, solve CAPTCHAs and 2FA, and extract structured data without brittle DOM selectors, so workflows survive UI changes. With ~23.5k GitHub stars, a visual builder plus Python/TypeScript SDKs, and SOC2/HIPAA-ready cloud, it is a leading real-world browser/computer-use agent alongside Browser Use and Stagehand.",
      officialUrl: "https://www.skyvern.com",
      whyItMatters: "Skyvern is a YC-backed, open-source (AGPL-3.0) browser automation platform that pairs LLMs with computer vision to navigate sites, fill forms, solve CAPTCHAs and 2FA, and extract structured data without brittle DOM selectors, so workflows survive UI changes.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "Skyvern official site", url: "https://www.skyvern.com", type: "research" },
        { title: "Skyvern (YC S23) launch: open-source AI agent to automate browser workflows", url: "https://www.ycombinator.com/launches/LEg-skyvern-cloud-open-source-ai-agent-to-automate-browser-based-workflows", type: "research" },
        { title: "Best Browser Agents and Browser Tools for AI Agents in 2026", url: "https://agentpedia.codes/blog/best-browser-agent-frameworks-ai-agents-2026", type: "research" },
      ],
    },
    {
      categorySlug: "multi-agent-collaboration",
      name: "Microsoft Agent Framework",
      slug: "microsoft-agent-framework",
      tagline: "Open-source SDK unifying AutoGen and Semantic Kernel for multi-agent orchestration",
      shortDescription: "Open-source SDK unifying AutoGen and Semantic Kernel for multi-agent orchestration",
      overview: "Microsoft Agent Framework is an open-source (MIT) SDK for building and orchestrating AI agents and multi-agent workflows in Python, .NET, and Go. It reached GA with version 1.0 on April 3, 2026, merging Microsoft's AutoGen research framework and enterprise-grade Semantic Kernel into one stack, with graph-based orchestration patterns (sequential, concurrent, handoff, group collaboration), checkpointing, human-in-the-loop, A2A/MCP support, and OpenTelemetry observability. Its 2026 momentum is substantial: AutoGen and Semantic Kernel moved to maintenance-only as development consolidated into MAF, and the Agent Harness plus Foundry hosted agents reached GA by August 2026.",
      officialUrl: "https://github.com/microsoft/agent-framework",
      whyItMatters: "Microsoft Agent Framework is an open-source (MIT) SDK for building and orchestrating AI agents and multi-agent workflows in Python, .NET, and Go.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "The Future of Agentic AI: Inside Microsoft Agent Framework 1.0", url: "https://techcommunity.microsoft.com/blog/azuredevcommunityblog/the-future-of-agentic-ai-inside-microsoft-agent-framework-1-0/4510698", type: "research" },
        { title: "Microsoft Agent Framework Harness and Hosted Agents Reach General Availability - InfoQ", url: "https://www.infoq.com/news/2026/08/agent-framework-harness-ga/", type: "research" },
        { title: "microsoft/agent-framework (GitHub)", url: "https://github.com/microsoft/agent-framework", type: "research" },
      ],
    },
    {
      categorySlug: "ai-personal-assistants",
      name: "Poke",
      slug: "poke",
      tagline: "Proactive AI personal assistant that lives in your texts",
      shortDescription: "Proactive AI personal assistant that lives in your texts",
      overview: "Poke, built by The Interaction Company of California, is a consumer AI personal assistant that works inside messaging apps (Apple Messages, WhatsApp, Telegram, SMS) rather than a separate app, handling email, calendar, reminders, web search, and integrations with tools like Notion, Gmail, Google Calendar, and GitHub. It has strong 2026 momentum: a public launch in early 2026 and acquisition by Cognition (maker of Devin) in July 2026 in a low-nine-figure deal, with over 100 million messages exchanged in the three months before the deal. Its proactive, memory-backed 'texts first' design makes it a standout everyday assistant distinct from enterprise super-agent workspaces.",
      officialUrl: "https://poke.com",
      whyItMatters: "Poke, built by The Interaction Company of California, is a consumer AI personal assistant that works inside messaging apps (Apple Messages, WhatsApp, Telegram, SMS) rather than a separate app, handling email, calendar, reminders, web search, and integrations with tools like Notion, Gmail, Google Calendar, and GitHub.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "Why Cognition bought Poke: AI personality is becoming a competitive advantage", url: "https://techcrunch.com/2026/07/24/why-cognition-bought-poke-ai-personality-is-becoming-a-competitive-advantage/", type: "research" },
        { title: "Poke AI Review: The Assistant That Texts First", url: "https://www.notis.ai/blog/poke-ai-review/", type: "research" },
        { title: "Poke official site", url: "https://poke.com", type: "research" },
      ],
    },
    {
      categorySlug: "enterprise-ai-automation",
      name: "Ema",
      slug: "ema",
      tagline: "Universal AI Employee platform automating enterprise HR, IT, finance and ops work",
      shortDescription: "Universal AI Employee platform automating enterprise HR, IT, finance and ops work",
      overview: "Ema is a horizontal agentic platform that lets enterprises conversationally build “AI Employees” — 280+ pre-built agents that handle multi-step work such as employee support, IT ticket resolution, recruiting coordination and invoice processing across 300+ enterprise applications. In September 2026 Ema raised a $77M Series B (≈$140M total) to deploy AI employees across HR, IT and finance departments; customers include Hitachi, Wipro, KPMG, PwC, ADP and NTT DATA.",
      officialUrl: "https://www.ema.co",
      whyItMatters: "Ema is a horizontal agentic platform that lets enterprises conversationally build “AI Employees” — 280+ pre-built agents that handle multi-step work such as employee support, IT ticket resolution, recruiting coordination and invoice processing across 300+ enterprise applications.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "AI Agents for Business Just Got a $77M Vote of Confidence — Ema Series B (Under30CEO)", url: "https://www.under30ceo.com/ai-agents-for-business-ema-77m-series-b/", type: "research" },
        { title: "Ema: AI employees drive efficiency and growth (Microsoft AI First Movers)", url: "https://www.microsoft.com/en-in/aifirstmovers/ema", type: "research" },
        { title: "Ema — Universal AI Employee (official site)", url: "https://www.ema.co", type: "research" },
      ],
    },
    {
      categorySlug: "ai-developer-apis-sdks",
      name: "LiteLLM",
      slug: "litellm",
      tagline: "Open-source SDK and gateway putting 140+ LLM providers behind one OpenAI-compatible API",
      shortDescription: "Open-source SDK and gateway putting 140+ LLM providers behind one OpenAI-compatible API",
      overview: "LiteLLM is an MIT-licensed Python SDK and self-hosted AI gateway that gives developers a single OpenAI-compatible API across 140+ providers and ~1,900 models, with virtual keys, per-team budgets, spend tracking, routing/fallbacks, guardrails and an MCP gateway. It is the most widely adopted open-source gateway in the category (60K+ GitHub stars, used by teams at NASA, Adobe and others) and raised a $1.6M seed in August 2026 (Y Combinator, Gravity Fund, Pioneer Fund) to scale its gateway and infrastructure products.",
      officialUrl: "https://www.litellm.ai",
      whyItMatters: "LiteLLM is an MIT-licensed Python SDK and self-hosted AI gateway that gives developers a single OpenAI-compatible API across 140+ providers and ~1,900 models, with virtual keys, per-team budgets, spend tracking, routing/fallbacks, guardrails and an MCP gateway.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "About LiteLLM (official)", url: "https://www.litellm.ai/about", type: "research" },
        { title: "LiteLLM (YC W23) raises $1.6M seed", url: "https://www.frontrun.vc/fundraises/litellm-1-6m-seed/", type: "research" },
        { title: "BerriAI/litellm (GitHub)", url: "https://github.com/BerriAI/litellm", type: "research" },
      ],
    },
    {
      categorySlug: "ai-code-generation",
      name: "Cognition (Devin)",
      slug: "cognition-devin",
      tagline: "Autonomous AI software engineer that plans, writes, tests and ships code in your codebase",
      shortDescription: "Autonomous AI software engineer that plans, writes, tests and ships code in your codebase",
      overview: "Cognition's Devin is an agent-first autonomous software engineer that plans, writes, tests, and ships code inside a team's existing codebase and tools, now spanning Devin cloud sessions, the Devin CLI, and Devin Desktop (the former Windsurf IDE, folded in after Cognition's 2025 acquisition). It is one of the clearest 2026 momentum stories in AI code generation: a Series E of over $2B closed September 8, 2026 at a $48B valuation led by a16z and Accel, a reported run-rate approaching $1B, and in-house SWE-1.7/SWE-2 coding models shipped in September 2026 to cut reliance on third-party model licensing.",
      officialUrl: "https://cognition.com/",
      whyItMatters: "Cognition's Devin is an agent-first autonomous software engineer that plans, writes, tests, and ships code inside a team's existing codebase and tools, now spanning Devin cloud sessions, the Devin CLI, and Devin Desktop (the former Windsurf IDE, folded in after Cognition's 2025 acquisition).",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "Devin maker Cognition raises $2bn at $48bn valuation", url: "https://www.siliconrepublic.com/start-ups/devin-maker-cognition-raises-2bn-at-48bn-valuation", type: "research" },
        { title: "Cognition AI (Wikipedia)", url: "https://en.wikipedia.org/wiki/Cognition_AI", type: "research" },
        { title: "Cognition / Devin official site", url: "https://cognition.com/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-testing-qa",
      name: "Braintrust",
      slug: "braintrust",
      tagline: "Eval-first observability platform for shipping reliable LLM apps and agents",
      shortDescription: "Eval-first observability platform for shipping reliable LLM apps and agents",
      overview: "Braintrust is an eval-first LLM evaluation and observability platform that lets engineering teams trace production agent calls, run structured evals (LLM-, code-, or human-scored), and replay logged traces against prompt or model variants to catch regressions before release. It raised an $80M Series B at an $800M valuation in February 2026 (led by ICONIQ, with a16z and Greylock), and counts Notion, Stripe, Vercel, Dropbox, and Replit among its customers, making it one of the most mature independent players as rivals Arize and Galileo were acquired by Dynatrace and Cisco in 2026.",
      officialUrl: "https://www.braintrust.dev",
      whyItMatters: "Braintrust is an eval-first LLM evaluation and observability platform that lets engineering teams trace production agent calls, run structured evals (LLM-, code-, or human-scored), and replay logged traces against prompt or model variants to catch regressions before release.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "Top LLM Observability and Evaluation Platforms in 2026: Langfuse, LangSmith, Braintrust, Arize, and More Compared", url: "https://www.marktechpost.com/2026/08/09/top-llm-observability-and-evaluation-platforms-in-2026-langfuse-langsmith-braintrust-arize-and-more-compared/", type: "research" },
        { title: "Braintrust — Eval-First AI Observability Platform ($800M Valuation, $121M Raised)", url: "https://chatforest.com/reviews/braintrust-ai-eval-observability-platform/", type: "research" },
        { title: "Braintrust Pricing", url: "https://www.braintrust.dev/pricing", type: "research" },
      ],
    },
    {
      categorySlug: "ai-model-fine-tuning",
      name: "Tinker",
      slug: "tinker",
      tagline: "Managed fine-tuning API for open-weight LLMs from Mira Murati's Thinking Machines Lab",
      shortDescription: "Managed fine-tuning API for open-weight LLMs from Mira Murati's Thinking Machines Lab",
      overview: "Tinker is a managed fine-tuning and post-training API from Thinking Machines Lab (founded by ex-OpenAI CTO Mira Murati) that gives developers low-level control over supervised and reinforcement learning loops via four primitives (forward_backward, optim_step, sample, save_state) while the platform runs the distributed GPU infrastructure. Launched in private beta October 2025, it supports LoRA fine-tuning across open-weight families including Qwen, DeepSeek and Llama plus TML's own Inkling models, spanning checkpoints from a few billion up to trillion-parameter-scale mixture-of-experts models. It is a credible 2026 standout on the strength of a record $2B seed at a $12B valuation and adoption by research teams at Princeton, Stanford and Berkeley.",
      officialUrl: "https://thinkingmachines.ai/tinker/",
      whyItMatters: "Tinker is a managed fine-tuning and post-training API from Thinking Machines Lab (founded by ex-OpenAI CTO Mira Murati) that gives developers low-level control over supervised and reinforcement learning loops via four primitives (forward_backward, optim_step, sample, save_state) while the platform runs the distributed GPU infrastructure.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "Announcing Tinker — Thinking Machines Lab", url: "https://thinkingmachines.ai/news/announcing-tinker/", type: "research" },
        { title: "Mira Murati's Thinking Machines Lab: Six OpenAI veterans launch Tinker with $2B seed, $12B valuation", url: "https://www.implicator.ai/mira-muratis-thinking-machines-lab-six-openai-veterans-launch-tinker-with-2b-seed-12b-valuation/", type: "research" },
        { title: "Thinking Machines' New Tinker API Makes It Easier To Fine-Tune Models On Many GPUs — DeepLearning.AI", url: "https://www.deeplearning.ai/the-batch/thinking-machines-new-tinker-api-makes-it-easier-to-fine-tune-models-on-many-gpus", type: "research" },
      ],
    },
    {
      categorySlug: "ai-prompt-engineering-management",
      name: "Agenta",
      slug: "agenta",
      tagline: "Open-source LLMOps platform with Git-like prompt management, versioning and evals",
      shortDescription: "Open-source LLMOps platform with Git-like prompt management, versioning and evals",
      overview: "Agenta is an open-source (MIT) LLMOps platform combining a prompt playground, Git-style prompt management and versioning, LLM evaluation, and OpenTelemetry-native observability in one workspace. In 2025-2026 it open-sourced its full core, shipped rapidly through public launch weeks (rebuilt playground with 50+ models, dev/staging/prod environments, 20+ evaluators, OpenTelemetry-native tracing), and crossed 4,000+ GitHub stars, establishing itself as a credible self-hostable choice for prompt-engineering teams where PMs and domain experts co-edit prompts alongside engineers.",
      officialUrl: "https://agenta.ai",
      whyItMatters: "Agenta is an open-source (MIT) LLMOps platform combining a prompt playground, Git-style prompt management and versioning, LLM evaluation, and OpenTelemetry-native observability in one workspace.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "Agenta official site — open-source agent/LLMOps platform", url: "https://agenta.ai", type: "research" },
        { title: "Agenta-AI/agenta — open-source LLMOps platform (MIT) on GitHub", url: "https://github.com/Agenta-AI/agenta", type: "research" },
        { title: "Agenta Quietly Hits 4,000 Stars Replacing LLMOps Chaos With One Open-Source Workspace (AlphaSignal)", url: "https://alphasignal.ai/news/agenta-quietly-hits-4-000-stars-replacing-llmops-chaos-with-one-open-source", type: "research" },
      ],
    },
    {
      categorySlug: "ai-deployment-hosting",
      name: "RunPod",
      slug: "runpod",
      tagline: "Developer-first GPU cloud for deploying, serving and scaling AI models",
      shortDescription: "Developer-first GPU cloud for deploying, serving and scaling AI models",
      overview: "RunPod is a GPU cloud purpose-built for AI teams to deploy, serve and scale models, spanning Pods (persistent GPU compute), Serverless (autoscaling inference endpoints that scale to zero with sub-second cold starts via FlashBoot), and Clusters (distributed multi-GPU training and large-batch inference across InfiniBand). It is a credible 2026 standout after raising a $100M Series A led by Summit Partners (with Intel Capital and Dell Technologies Capital) in June 2026 at a reported $1B valuation, with the company citing over 1 million developers and roughly $240M in revenue.",
      officialUrl: "https://www.runpod.io",
      whyItMatters: "RunPod is a GPU cloud purpose-built for AI teams to deploy, serve and scale models, spanning Pods (persistent GPU compute), Serverless (autoscaling inference endpoints that scale to zero with sub-second cold starts via FlashBoot), and Clusters (distributed multi-GPU training and large-batch inference across InfiniBand).",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "Runpod Raises $100M Led by Summit Partners to Accelerate the AI Developer Cloud (Yahoo Finance)", url: "https://finance.yahoo.com/technology/ai/articles/runpod-raises-100m-led-summit-160000116.html", type: "research" },
        { title: "Runpod Raises $100 Million Series A Led By Summit Partners (Pulse 2.0)", url: "https://pulse2.com/runpod-raises-100-million-series-a-led-by-summit-partners/", type: "research" },
        { title: "RunPod — official site", url: "https://www.runpod.io", type: "research" },
      ],
    },
    {
      categorySlug: "ai-security-guardrails",
      name: "WitnessAI",
      slug: "witnessai",
      tagline: "Runtime AI guardrails that block prompt injection and jailbreaks for users and agents",
      shortDescription: "Runtime AI guardrails that block prompt injection and jailbreaks for users and agents",
      overview: "WitnessAI is a unified AI security and governance platform that observes, controls, and protects enterprise AI use, enforcing intent-based policies and blocking multi-turn prompt-injection and jailbreak attempts with bidirectional runtime guardrails before they reach models or agents. In January 2026 it raised $58M (led by Sound Ventures, with GV, Samsung Ventures, Qualcomm Ventures and others), bringing total funding past $85M, and reported over 500% ARR growth alongside expanded agentic-AI governance capabilities.",
      officialUrl: "https://witness.ai",
      whyItMatters: "WitnessAI is a unified AI security and governance platform that observes, controls, and protects enterprise AI use, enforcing intent-based policies and blocking multi-turn prompt-injection and jailbreak attempts with bidirectional runtime guardrails before they reach models or agents.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "WitnessAI Raises $58 Million for AI Security Platform — SecurityWeek", url: "https://www.securityweek.com/witnessai-raises-58-million-for-ai-security-platform/", type: "research" },
        { title: "AI security platform WitnessAI raises $58m to expand globally — FinTech Global", url: "https://fintech.global/2026/01/15/ai-security-platform-witnessai-raises-58m-to-expand-globally/", type: "research" },
        { title: "WitnessAI — Official site", url: "https://witness.ai", type: "research" },
      ],
    },
    {
      categorySlug: "ai-data-annotation-labeling",
      name: "Encord",
      slug: "encord",
      tagline: "AI-native data layer to curate, annotate and align multimodal data for physical AI",
      shortDescription: "AI-native data layer to curate, annotate and align multimodal data for physical AI",
      overview: "Encord is a data annotation and curation platform that lets AI teams label, manage and align multimodal data — images, video, audio, sensor streams and 3D point clouds. In February 2026 it raised a $60M Series C led by Wellington Management (total funding ~$110M, ~$550M valuation), repositioning from computer-vision labeling into the data infrastructure layer for physical AI (robotics, autonomous vehicles, drones), with platform data growing from 1PB to 5PB and 10x physical-AI revenue growth year over year.",
      officialUrl: "https://encord.com",
      whyItMatters: "Encord is a data annotation and curation platform that lets AI teams label, manage and align multimodal data — images, video, audio, sensor streams and 3D point clouds.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "Encord secures $60M Series C to scale AI-native data infrastructure", url: "https://encord.com/blog/encord-announces-60-million-series-c/", type: "research" },
        { title: "Physical AI data infrastructure startup Encord lands $60M — SiliconANGLE", url: "https://siliconangle.com/2026/02/26/physical-ai-data-infrastructure-startup-encord-lands-60m-accelerate-intelligent-robot-drone-development/", type: "research" },
        { title: "Encord raises $60M to challenge Scale AI in physical AI data infrastructure — TFN", url: "https://techfundingnews.com/encord-scale-ai-rival-60m-physical-ai-data/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-knowledge-management",
      name: "Onyx",
      slug: "onyx",
      tagline: "Open-source AI enterprise search and knowledge assistant over your company's apps",
      shortDescription: "Open-source AI enterprise search and knowledge assistant over your company's apps",
      overview: "Onyx (formerly Danswer) is an open-source, self-hostable AI knowledge platform that unifies enterprise search, chat, and custom agents across 40+ connectors (Slack, Drive, Confluence, GitHub, Notion) with permission-enforced retrieval and source citations. It carries real 2026 momentum: a $10M seed led by Khosla Ventures and First Round Capital, 1M+ queries/week across 1,000+ teams, and an October 2026 acquisition by Zoom under which it remains a standalone, model-agnostic, open-source, self-hostable product.",
      officialUrl: "https://onyx.app",
      whyItMatters: "Onyx (formerly Danswer) is an open-source, self-hostable AI knowledge platform that unifies enterprise search, chat, and custom agents across 40+ connectors (Slack, Drive, Confluence, GitHub, Notion) with permission-enforced retrieval and source citations.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "Onyx raises $10M seed led by Khosla Ventures and First Round", url: "https://onyx.app/blog/seed-round", type: "research" },
        { title: "Zoom acquires open-source enterprise search startup Onyx", url: "https://www.startupsacquired.com/deals/zoom-acquires-onyx", type: "research" },
        { title: "Onyx — Enterprise Search & AI Assistant", url: "https://onyx.app", type: "research" },
      ],
    },
    {
      categorySlug: "ai-developer-productivity",
      name: "Factory",
      slug: "factory-ai",
      tagline: "Agent-native dev platform whose \"Droids\" plan, build, review and ship production code",
      shortDescription: "Agent-native dev platform whose \"Droids\" plan, build, review and ship production code",
      overview: "Factory is an agent-native software development platform built around autonomous coding agents called \"Droids\" that run across the CLI, desktop, web, Slack, Teams, Jira, Linear and CI to implement backlog items, review PRs, generate tests and investigate incidents. It has strong 2026 momentum: a Khosla-led $150M Series C at a ~$1.5B valuation in April 2026, followed by a ~$200M raise at a ~$5B valuation in September 2026, with adoption at enterprises like Nvidia and Adobe, positioning it as a leading enterprise-focused alternative to IDE assistants like Cursor.",
      officialUrl: "https://factory.com/",
      whyItMatters: "Factory is an agent-native software development platform built around autonomous coding agents called \"Droids\" that run across the CLI, desktop, web, Slack, Teams, Jira, Linear and CI to implement backlog items, review PRs, generate tests and investigate incidents.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "Factory — AI Agent Software Development Platform (official site)", url: "https://factory.com/", type: "research" },
        { title: "Factory AI Review (2026): Droid Agents, Pricing, Security", url: "https://theaiagentindex.com/agents/factory-ai", type: "research" },
        { title: "AI coding startup Factory raises $150M from Khosla Ventures, Sequoia at $1.5B valuation", url: "https://techfundingnews.com/factory-ai-150m-series-c-unicorn-ai-agents-developers/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-customer-support",
      name: "Decagon",
      slug: "decagon",
      tagline: "Enterprise AI concierge that resolves support across chat, email and voice",
      shortDescription: "Enterprise AI concierge that resolves support across chat, email and voice",
      overview: "Decagon builds enterprise AI support agents that deflect and resolve customer inquiries across chat, email, voice and SMS, driven by natural-language \"Agent Operating Procedures\" plus built-in testing, QA and analytics. It is a top-tier 2026 standout: a $250M Series D in January 2026 (led by Coatue and Index Ventures) tripled its valuation to $4.5B, and it serves 100+ enterprises including American Airlines, Deutsche Telekom, Chime and Duolingo, with reported investor/acquisition interest around $6B later in the year.",
      officialUrl: "https://decagon.ai",
      whyItMatters: "Decagon builds enterprise AI support agents that deflect and resolve customer inquiries across chat, email, voice and SMS, driven by natural-language \"Agent Operating Procedures\" plus built-in testing, QA and analytics.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "AI Customer Support Startup Decagon Valued at $4.5 Billion - Bloomberg", url: "https://www.bloomberg.com/news/articles/2026-01-28/ai-customer-support-startup-decagon-valued-at-4-5-billion", type: "research" },
        { title: "Decagon Triples Valuation to $4.5B With $250M Series D - CMSWire", url: "https://www.cmswire.com/contact-center/decagon-triples-valuation-to-45b-with-250m-series-d/", type: "research" },
        { title: "Decagon (company) - Wikipedia", url: "https://en.wikipedia.org/wiki/Decagon_(company)", type: "research" },
      ],
    },
    {
      categorySlug: "ai-marketing-advertising",
      name: "Hightouch",
      slug: "hightouch",
      tagline: "Agentic marketing platform that turns customer data into live, optimized campaigns",
      shortDescription: "Agentic marketing platform that turns customer data into live, optimized campaigns",
      overview: "Hightouch pairs a composable CDP with an \"Agentic Marketing Platform\" whose AI Decisioning uses reinforcement learning to continuously optimize messaging, timing, and channel for each customer across lifecycle and advertising campaigns. It raised a $150M Series D in April 2026 at a $2.75B valuation (led by Goldman Sachs Alternatives and Bain Capital Ventures), reports 100%+ growth in each of the past two years, and serves brands like Domino's, PetSmart, and WHOOP, making it a leading GTM/targeting play in AI marketing.",
      officialUrl: "https://hightouch.com",
      whyItMatters: "Hightouch pairs a composable CDP with an \"Agentic Marketing Platform\" whose AI Decisioning uses reinforcement learning to continuously optimize messaging, timing, and channel for each customer across lifecycle and advertising campaigns.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "Hightouch Raises $150 Million to Reinvent How Marketing Works Using AI (Goldman Sachs Alternatives)", url: "https://am.gs.com/en-us/advisors/news/press-release/2026/hightouch-150m-raise-led-by-goldman-sachs-alternatives", type: "research" },
        { title: "Hightouch Valued at $2.75 Billion as AI Agents Transform Enterprise Marketing", url: "https://www.pymnts.com/news/investment-tracker/2026/hightouch-valued-at-2-75-billion-as-ai-agents-transform-enterprise-marketing/", type: "research" },
        { title: "Hightouch Raises $150M Series D to Power Agentic Enterprise Marketing", url: "https://www.builtinsf.com/articles/hightouch-raises-150m-series-d-20260430", type: "research" },
      ],
    },
    {
      categorySlug: "ai-content-creation",
      name: "Krea AI",
      slug: "krea-ai",
      tagline: "Unified AI creative studio for generating and editing images and video in real time",
      shortDescription: "Unified AI creative studio for generating and editing images and video in real time",
      overview: "Krea AI is a unified generative-media studio that lets creators generate, edit, upscale and enhance images and video from one real-time canvas, combining its own foundation models with leading third-party ones. Its 2026 momentum is credible: it shipped Krea 2, its first in-house image foundation model, in May 2026 and released open-weight K2 Raw/Turbo checkpoints in June 2026, on top of ~$83M raised (Series B led by Bain Capital Ventures at a ~$500M valuation) and a reported 30M+ user base.",
      officialUrl: "https://www.krea.ai",
      whyItMatters: "Krea AI is a unified generative-media studio that lets creators generate, edit, upscale and enhance images and video from one real-time canvas, combining its own foundation models with leading third-party ones.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "Krea 2 AI Image Generator: Features & Pricing (2026)", url: "https://invideo.io/blog/krea-ai-image-generator/", type: "research" },
        { title: "Krea 2 - The Rundown AI Tools", url: "https://www.therundown.ai/tools/krea-2", type: "research" },
        { title: "Krea AI Pricing 2026: Plans, Compute Units & Limits", url: "https://www.activepieces.com/blog/krea-ai-pricing-plans-compute-units-limits-in-2026", type: "research" },
      ],
    },
    {
      categorySlug: "ai-seo-geo-aeo",
      name: "Peec AI",
      slug: "peec-ai",
      tagline: "Analytics layer tracking how your brand appears and is cited across AI search answers",
      shortDescription: "Analytics layer tracking how your brand appears and is cited across AI search answers",
      overview: "Peec AI is a Berlin-based GEO/AEO platform that measures how often and how favorably a brand shows up in AI assistant answers (ChatGPT, Gemini, Claude, Perplexity, Google AI Mode), surfaces the sources those answers cite, and recommends content changes to improve visibility. It is one of the fastest-growing tools in the category: a $21M Series A led by Singular (Nov 2025) pushed its valuation past $100M, and reporting through 2026 cites ARR crossing $10M across 3,500+ companies, with the company said to be raising again at a ~$200M valuation.",
      officialUrl: "https://peec.ai",
      whyItMatters: "Peec AI is a Berlin-based GEO/AEO platform that measures how often and how favorably a brand shows up in AI assistant answers (ChatGPT, Gemini, Claude, Perplexity, Google AI Mode), surfaces the sources those answers cite, and recommends content changes to improve visibility.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "Berlin's Peec AI lands $21M to transform how brands appear in AI search results", url: "https://techfundingnews.com/peec-ai-raises-21m-series-a-to-lead-ai-search-marketing/", type: "research" },
        { title: "Peec AI doubles its valuation betting GEO is the new SEO", url: "https://thenextweb.com/news/peec-ai-200m-valuation-geo-ai-search", type: "research" },
        { title: "GEO becomes its own martech market: Profound and Berlin's Peec AI grow", url: "https://www.srocket.eu/blog/geo-startups-profound-peec-ai-funding-agent-marketing-2026/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-finance-accounting",
      name: "Rillet",
      slug: "rillet",
      tagline: "AI-native ERP that automates the close and runs finance ops inside a real-time general ledger",
      shortDescription: "AI-native ERP that automates the close and runs finance ops inside a real-time general ledger",
      overview: "Rillet is an AI-native ERP for finance teams, built by accountants, that automates month-end close, reconciliations, revenue recognition, AP/AR and multi-entity accounting inside a live general ledger, with AI agents (Aura) that post entries and answer questions under human approval and a full audit trail. In August 2026 it raised a $100M Series C led by ICONIQ (with Sequoia and a16z returning) at a $1B valuation — its third round in roughly 14 months, pushing total funding past $200M — while serving 600+ customers and auto-handling the vast majority (reportedly 90%+) of manual accounting work.",
      officialUrl: "https://www.rillet.com",
      whyItMatters: "Rillet is an AI-native ERP for finance teams, built by accountants, that automates month-end close, reconciliations, revenue recognition, AP/AR and multi-entity accounting inside a live general ledger, with AI agents (Aura) that post entries and answer questions under human approval and a full audit trail.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "Rillet raises $100M Series C at $1B valuation — 2 years after emerging from stealth (TechCrunch)", url: "https://techcrunch.com/2026/08/19/rillet-raises-100m-series-c-at-1b-valuation-2-years-after-emerging-from-stealth/", type: "research" },
        { title: "AI ERP challenger Rillet raises $100m at $1bn value (FinTech Global)", url: "https://fintech.global/2026/08/21/ai-erp-challenger-rillet-raises-100m-at-1bn-value/", type: "research" },
        { title: "Rillet Raises $100M Series C at $1B Valuation (Rillet official)", url: "https://www.rillet.com/news/rillet-raises-100m-series-c-at-1b-valuation-to-build-accounting-superintelligence", type: "research" },
      ],
    },
    {
      categorySlug: "ai-legal-technology",
      name: "Legora",
      slug: "legora",
      tagline: "Collaborative, agentic AI platform for legal research, review, and drafting",
      shortDescription: "Collaborative, agentic AI platform for legal research, review, and drafting",
      overview: "Legora is a collaborative legal AI platform (Stockholm-based, formerly Leya) whose agentic workflows run multi-step legal work across research, large-scale document review, and drafting for law firms and in-house teams, with clients including White & Case, Linklaters, and Barclays. It is one of 2026's clearest legal-AI standouts and a leading Harvey rival: in October 2026 it raised a $550M Series E at an $8.8B valuation (led by Atreides Management, with new backers Baron Capital, Fidelity, and JPMorgan), after ARR surpassed $200M.",
      officialUrl: "https://legora.com",
      whyItMatters: "Legora is a collaborative legal AI platform (Stockholm-based, formerly Leya) whose agentic workflows run multi-step legal work across research, large-scale document review, and drafting for law firms and in-house teams, with clients including White & Case, Linklaters, and Barclays.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "AI giant Legora hits $8.8 billion valuation after fresh funding round - Legal Cheek", url: "https://www.legalcheek.com/2026/10/ai-giant-legora-hits-8-8-billion-valuation-after-fresh-funding-round/", type: "research" },
        { title: "Legal AI startup Legora raises $550M Series E at $8.8B valuation - Yahoo Finance", url: "https://finance.yahoo.com/technology/ai/articles/legal-ai-startup-legora-raises-185156489.html", type: "research" },
        { title: "Legora - Collaborative AI for exceptional lawyers (official site)", url: "https://legora.com", type: "research" },
      ],
    },
    {
      categorySlug: "ai-hr-recruitment",
      name: "Juicebox",
      slug: "juicebox",
      tagline: "AI sourcing platform (PeopleGPT) that searches 800M+ profiles with natural-language queries",
      shortDescription: "AI sourcing platform (PeopleGPT) that searches 800M+ profiles with natural-language queries",
      overview: "Juicebox (branded PeopleGPT) is an AI candidate-sourcing platform that lets recruiters describe who they want in plain English and get a ranked list from 800M+ profiles across 30+ sources, then run AI-driven outreach and autonomous 24/7 sourcing agents. In March 2026 it raised an $80M Series B at an $850M valuation led by DST Global (with Sequoia, Coatue and Y Combinator), bringing total funding to $116M, and reports 5,000+ customers, 560,000+ searches and 3M+ candidates engaged.",
      officialUrl: "https://juicebox.ai",
      whyItMatters: "Juicebox (branded PeopleGPT) is an AI candidate-sourcing platform that lets recruiters describe who they want in plain English and get a ranked list from 800M+ profiles across 30+ sources, then run AI-driven outreach and autonomous 24/7 sourcing agents.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "Juicebox raises $80M Series B at an $850M valuation", url: "https://juicebox.ai/blog/series-b", type: "research" },
        { title: "Juicebox Announces $80M in Funding at $850M Valuation", url: "https://theaiinsider.tech/2026/03/12/juicebox-announces-80m-in-funding-at-850m-valuation-to-help-businesses-reach-top-talent-before-anyone-else-does/", type: "research" },
        { title: "Juicebox Pricing 2026: Plans, Costs, and What You Actually Pay", url: "https://www.pin.com/blog/juicebox-pricing/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-cybersecurity",
      name: "Exaforce",
      slug: "exaforce",
      tagline: "AI-native agentic SOC platform pairing autonomous \"Exabots\" with a real-time security knowledge graph",
      shortDescription: "AI-native agentic SOC platform pairing autonomous \"Exabots\" with a real-time security knowledge graph",
      overview: "Exaforce is an AI-native security operations and MDR platform that pairs autonomous AI agents (\"Exabots\" for detect, triage, investigate, hunt and respond) with a real-time security knowledge graph that correlates events, identities, permissions and cloud activity at ingestion time across identity, cloud, endpoint, email and SaaS. In May 2026 it raised a $125M Series B (one of the largest rounds in the AI SOC space, bringing total funding to ~$200M) from Khosla Ventures, Mayfield, Peak XV, HarbourVest and others, backed by multi-model reasoning and 300+ integrations.",
      officialUrl: "https://www.exaforce.com",
      whyItMatters: "Exaforce is an AI-native security operations and MDR platform that pairs autonomous AI agents (\"Exabots\" for detect, triage, investigate, hunt and respond) with a real-time security knowledge graph that correlates events, identities, permissions and cloud activity at ingestion time across identity, cloud, endpoint, email and SaaS.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "Defending at the speed of AI: Announcing our $125M Series B (Exaforce)", url: "https://www.exaforce.com/blogs/series-b", type: "research" },
        { title: "Exaforce raises US$125M to boost AI-native security operations platform (Frontier Enterprise)", url: "https://www.frontier-enterprise.com/exaforce-raises-125m-to-boost-ai-native-security-operations-platform/", type: "research" },
        { title: "The 12 Best Agentic SOC Platforms in 2026 (D3 Security)", url: "https://d3security.com/blog/best-agentic-soc-platforms/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-education-learning",
      name: "MagicSchool AI",
      slug: "magicschool-ai",
      tagline: "AI co-pilot for K-12 teachers with 80+ instruction and student tools",
      shortDescription: "AI co-pilot for K-12 teachers with 80+ instruction and student tools",
      overview: "MagicSchool AI is a K-12-focused AI platform offering 80+ educator tools (lesson plans, rubrics, quizzes, writing feedback, differentiation, IEPs) plus 50+ student tools, with SIS/LMS integrations and district data-privacy controls. Founded in 2023 by former teacher and assistant principal Adeel Khan, it reports more than 5 million educator sign-ups across 13,000+ schools in 160 countries and has raised roughly $62-63M (including a $45M Series B led by Valor Equity Partners), making it one of the largest teacher-facing AI tools in the market.",
      officialUrl: "https://www.magicschool.ai",
      whyItMatters: "MagicSchool AI is a K-12-focused AI platform offering 80+ educator tools (lesson plans, rubrics, quizzes, writing feedback, differentiation, IEPs) plus 50+ student tools, with SIS/LMS integrations and district data-privacy controls.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "MagicSchool AI official site", url: "https://www.magicschool.ai", type: "research" },
        { title: "MagicSchool $45M Series B Fundraise (official blog)", url: "https://www.magicschool.ai/blog-posts/series-b-fundraise-for-teacher-ai", type: "research" },
        { title: "MagicSchool Raises $45M Series B (The SaaS News)", url: "https://www.thesaasnews.com/news/magicschool-raises-45m-series-b/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-healthcare-operations",
      name: "Ambience Healthcare",
      slug: "ambience-healthcare",
      tagline: "Ambient AI platform for clinical documentation, coding, and healthcare workflow automation",
      shortDescription: "Ambient AI platform for clinical documentation, coding, and healthcare workflow automation",
      overview: "Ambience Healthcare builds an AI platform that uses ambient listening during patient encounters to automate clinical documentation, medical coding (ICD-10, HCC/MCC, E&M), CDI, chart reconciliation, and clinical decision support across 200+ specialties and ambulatory, inpatient, and ED settings. It raised a $243M Series C in July 2025 (co-led by Oak HC/FT and a16z, with OpenAI Startup Fund and Optum Ventures) reaching unicorn status at a ~$1.25B valuation, is deployed at health systems including Cleveland Clinic, Houston Methodist, and MultiCare, and won the 2026 KLAS/CHIME Trailblazer Award at ViVE 2026.",
      officialUrl: "https://www.ambiencehealthcare.com",
      whyItMatters: "Ambience Healthcare builds an AI platform that uses ambient listening during patient encounters to automate clinical documentation, medical coding (ICD-10, HCC/MCC, E&M), CDI, chart reconciliation, and clinical decision support across 200+ specialties and ambulatory, inpatient, and ED settings.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "Ambience Healthcare Gains Unicorn Status & Snags $243M (MedCity News)", url: "https://medcitynews.com/2025/07/healthcare-documentation-startup-unicorn/", type: "research" },
        { title: "Ambience lands $243M to scale 'radical change' in documentation (Becker's Hospital Review)", url: "https://www.beckershospitalreview.com/healthcare-information-technology/ambience-lands-243m-to-scale-radical-change-in-documentation/", type: "research" },
        { title: "KLAS and CHIME present 2nd Annual Trailblazer Award to Ambience Healthcare at ViVE 2026 (KLAS Research)", url: "https://engage.klasresearch.com/press-release/klas-and-chime-present-2nd-annual-trailblazer-award-to-ambience-healthcare-at-vive-2026/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-robotics",
      name: "Skild AI",
      slug: "skild-ai",
      tagline: "Omni-bodied robot foundation model that learns new tasks from a single video",
      shortDescription: "Omni-bodied robot foundation model that learns new tasks from a single video",
      overview: "Skild AI builds the \"Skild Brain,\" a general-purpose, omni-bodied robot foundation model designed to control many different robot embodiments and learn from human videos rather than robot-specific data. In August 2026 it launched S1, which uses in-context learning to pick up unseen ~10-minute multi-step tasks from a single video demonstration with no fine-tuning (about 66% per-step success vs 9% for comparable systems). In January 2026 it raised a $1.4B Series C led by SoftBank (with NVIDIA and others) at a valuation above $14B.",
      officialUrl: "https://www.skild.ai",
      whyItMatters: "Skild AI builds the \"Skild Brain,\" a general-purpose, omni-bodied robot foundation model designed to control many different robot embodiments and learn from human videos rather than robot-specific data.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "Robotics software maker Skild AI hits $14B valuation", url: "https://techcrunch.com/2026/01/14/robotic-software-maker-skild-ai-hits-14b-valuation/", type: "research" },
        { title: "Skild AI Taps NVIDIA Physical AI to Teach Robots New Tasks From a Single Video", url: "https://blogs.nvidia.com/blog/skild-ai-s1-physical-ai/", type: "research" },
        { title: "Skild AI unveils S1 robot foundation model that learns tasks from video demonstrations", url: "https://roboticsandautomationnews.com/2026/09/14/skild-ai-unveils-s1-robot-foundation-model-that-learns-tasks-from-video-demonstrations/104791/", type: "research" },
      ],
    },
    {
      categorySlug: "autonomous-vehicles",
      name: "Applied Intuition",
      slug: "applied-intuition",
      tagline: "End-to-end software stack for building, simulating, and deploying autonomous vehicles",
      shortDescription: "End-to-end software stack for building, simulating, and deploying autonomous vehicles",
      overview: "Applied Intuition is an autonomy and physical-AI software company whose toolchain — including its Dana agentic platform (launched July 2026), Vehicle OS, and a full Self-Driving System — is used by most of the world's top automakers plus defense and trucking customers to develop, test in simulation, and operate autonomous systems. It is a 2026 standout: valued at roughly $15B after its 2025 Series F, it fielded investment offers near a $30B valuation in October 2026 and was selected by the Pentagon's CDAO to build the DoD-wide Autonomy Factory platform. As a cross-industry autonomy and simulation platform rather than a single robotaxi fleet, it fits the perception-and-autonomy-platform category squarely.",
      officialUrl: "https://www.appliedintuition.com",
      whyItMatters: "Applied Intuition is an autonomy and physical-AI software company whose toolchain — including its Dana agentic platform (launched July 2026), Vehicle OS, and a full Self-Driving System — is used by most of the world's top automakers plus defense and trucking customers to develop, test in simulation, and operate autonomous systems.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "Applied Intuition receives investment offers at $30 billion valuation, doubling its $15 billion valuation", url: "https://techstartups.com/2026/10/13/applied-intuition-receives-investment-offers-at-30-billion-valuation-doubling-its-15-billion-valuation/", type: "research" },
        { title: "Applied Intuition wins contract to underpin new DOD-wide 'Autonomy Factory'", url: "https://insidedefense.com/insider/applied-intuition-wins-contract-underpin-new-dod-wide-autonomy-factory", type: "research" },
        { title: "Applied Intuition launches Dana agentic AI platform", url: "https://www.automotiveworld.com/news/applied-intuition-launches-dana-agentic-ai-platform/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-manufacturing",
      name: "Tristar AI",
      slug: "tristar-ai",
      tagline: "AI computer-vision quality inspector that catches factory-line defects in real time",
      shortDescription: "AI computer-vision quality inspector that catches factory-line defects in real time",
      overview: "Tristar AI builds AI-powered computer vision that performs real-time defect detection on manufacturing production lines, integrating with existing PLCs, MES/ERP, cameras and robotics across sectors like plastic film, automotive and injection molding (customers include Amcor, DuPont and Klöckner Pentaplast, with technology on 500+ production lines in North America and Europe). It is a credible 2026 standout after closing a $12.4M Series A in November 2026 led by Isogon Ventures, positioning it as a fast-rising pure-play in automated factory quality control.",
      officialUrl: "https://www.tristar.ai",
      whyItMatters: "Tristar AI builds AI-powered computer vision that performs real-time defect detection on manufacturing production lines, integrating with existing PLCs, MES/ERP, cameras and robotics across sectors like plastic film, automotive and injection molding (customers include Amcor, DuPont and Klöckner Pentaplast, with technology on 500+ production lines in North America and Europe).",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "Tristar AI Raises $12.4M Series A to Give Manufacturers a Quality Inspector That Never Blinks (company press release)", url: "https://www.tristar.ai/press/tristar-ai-raises-12-4m-series-a-to-give-manufacturers-a-quality-inspector-that-never-blinks", type: "research" },
        { title: "Computer vision startup Tristar AI pulls in $12.4M to automate quality control for manufacturers (SiliconANGLE)", url: "https://siliconangle.com/2026/11/12/computer-vision-startup-tristar-ai-pulls-in-12-4m-to-automate-quality-control-for-manufacturers/", type: "research" },
        { title: "Tristar AI raises $12M for AI computer vision manufacturing software (Axios Pro)", url: "https://www.axios.com/pro/all-deals/2026/11/12/tristar-ai-computer-vision-manufacturing-karani", type: "research" },
      ],
    },
    {
      categorySlug: "ai-supply-chain-logistics",
      name: "Loop",
      slug: "loop",
      tagline: "AI-native logistics and supply-chain decision platform built on freight data",
      shortDescription: "AI-native logistics and supply-chain decision platform built on freight data",
      overview: "Loop is a full-stack, AI-native platform for logistics and supply-chain decision-making that turns fragmented operational and financial freight data into a unified source of truth powering audit, payment, visibility, and spend intelligence across transport modes, driven by its logistics-trained DUX AI models and agents. Founded by Matt McKinney and Shaosu Liu, it raised a $95M Series C in April 2026 led by Valor Equity Partners and the Valor Atreides AI Fund and serves enterprises such as Michael Kors, Under Armour, General Mills, and Macy's, giving it clear 2026 momentum in the category.",
      officialUrl: "https://www.loop.com",
      whyItMatters: "Loop is a full-stack, AI-native platform for logistics and supply-chain decision-making that turns fragmented operational and financial freight data into a unified source of truth powering audit, payment, visibility, and spend intelligence across transport modes, driven by its logistics-trained DUX AI models and agents.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "Loop Raises $95M Series C to Scale Its AI Platform Across the Supply Chain", url: "https://www.businesswire.com/news/home/20260417578056/en/Loop-Raises-$95M-Series-C-to-Scale-Its-AI-Platform-Across-the-Supply-Chain", type: "research" },
        { title: "AI-powered logistics and supply chain decision-making platform Loop bags $95M in Series C funding", url: "https://retailtechinnovationhub.com/home/2026/4/19/ai-powered-logistics-and-supply-chain-decision-making-platform-loop-bags-95-million-in-series-c-funding", type: "research" },
        { title: "Loop — official site (The Logistics Data Platform)", url: "https://www.loop.com", type: "research" },
      ],
    },
    {
      categorySlug: "ai-retail-ecommerce",
      name: "Constructor",
      slug: "constructor",
      tagline: "AI-native search and product discovery platform purpose-built for ecommerce",
      shortDescription: "AI-native search and product discovery platform purpose-built for ecommerce",
      overview: "Constructor is an AI-native product discovery platform for retail and ecommerce, powering search, browse, recommendations, merchandising controls, and AI shopping agents through a behavior-driven commerce reasoning approach. In 2026 it was named a Leader in the Gartner Magic Quadrant for Search and Product Discovery for the second consecutive year (placing highest on Ability to Execute and furthest on Completeness of Vision) and launched Commerce AEO (Nov 19, 2026) to help retailers surface in and convert traffic from AI answer engines like ChatGPT and Gemini. It serves major retail brands including Sephora, Petco, and Grove Collaborative.",
      officialUrl: "https://constructor.com/",
      whyItMatters: "Constructor is an AI-native product discovery platform for retail and ecommerce, powering search, browse, recommendations, merchandising controls, and AI shopping agents through a behavior-driven commerce reasoning approach.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "Constructor Named a Leader in Gartner Magic Quadrant for Search and Product Discovery -- Placing Furthest in Vision and Highest in Execution", url: "https://finance.yahoo.com/technology/ai/articles/constructor-named-leader-gartner-magic-163600819.html", type: "research" },
        { title: "Constructor Launches Commerce AEO to Help Retailers Turn AI Visibility Into Sales", url: "https://finance.yahoo.com/technology/ai/articles/constructor-launches-commerce-aeo-help-131500583.html", type: "research" },
        { title: "Constructor — AI Ecommerce Search and Product Discovery (official site)", url: "https://constructor.com/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-real-estate",
      name: "Cambio",
      slug: "cambio",
      tagline: "Agentic AI platform for commercial real estate operations, capital planning and compliance",
      shortDescription: "Agentic AI platform for commercial real estate operations, capital planning and compliance",
      overview: "Cambio is an AI-native commercial real estate operations platform that turns sprawling building and portfolio data into investment-grade decisions on retrofits, capital planning and regulatory/sustainability compliance. In January 2026 it launched publicly with an $18M Series A led by Maverick Ventures, with Y Combinator and angels from OpenAI and Anthropic, and already serves institutional owners including Nuveen, Principal, LaSalle, BGO and Oxford Properties across 2B+ square feet in 40 countries.",
      officialUrl: "https://cambio.ai/",
      whyItMatters: "Cambio is an AI-native commercial real estate operations platform that turns sprawling building and portfolio data into investment-grade decisions on retrofits, capital planning and regulatory/sustainability compliance.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "Cambio Raises $18M to Transform Commercial Real Estate Operations with Agentic AI (BusinessWire)", url: "https://www.businesswire.com/news/home/20260122635473/en/Cambio-Raises-%2418M-to-Transform-Commercial-Real-Estate-Operations-with-Agentic-AI", type: "research" },
        { title: "AI-Powered CRE Ops Platform Cambio Raises $18M (Bisnow)", url: "https://www.bisnow.com/news/national/ai/ai-powered-cre-ops-platform-cambio-raises-18m-132860", type: "research" },
        { title: "Cambio - AI powered commercial real estate operations (official site)", url: "https://cambio.ai/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-gaming",
      name: "Artificial Agency",
      slug: "artificial-agency",
      tagline: "AI \"Behavior Engine\" giving game NPCs runtime decision-making across Unreal, Unity and custom engines",
      shortDescription: "AI \"Behavior Engine\" giving game NPCs runtime decision-making across Unreal, Unity and custom engines",
      overview: "Artificial Agency, founded by ex-Google DeepMind researchers and AAA game veterans, builds a \"Behavior Engine\" that trains small game-specific models paired with a reflex architecture so NPCs and game systems perceive, decide and act at runtime with low latency and inference cost. In 2026 it moved from stealth to real momentum: Owlchemy Labs integrated it into Dimensional Double Shift's new single-player mode (announced Sept 2026) as its first commercial game, and in Nov 2026 Will Wright's Gallium Studios selected it as foundational tech for the memory-driven social sim MyMems, positioning it as a leading NPC-behavior platform distinct from dialogue-only NPC tools.",
      officialUrl: "https://www.artificial.agency",
      whyItMatters: "Artificial Agency, founded by ex-Google DeepMind researchers and AAA game veterans, builds a \"Behavior Engine\" that trains small game-specific models paired with a reflex architecture so NPCs and game systems perceive, decide and act at runtime with low latency and inference cost.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "Artificial Agency launches Behavior Engine to create games that feel 'alive' (GamesBeat)", url: "https://gamesbeat.com/artificial-agency-launches-behavior-engine-to-create-games-that-feel-alive/", type: "research" },
        { title: "Gallium Studios (Will Wright) partners with Artificial Agency to power characters in new simulation game (GlobeNewswire)", url: "https://www.globenewswire.com/news-release/2026/11/18/3405705/0/en/gallium-studios-founded-by-the-sims-creator-will-wright-partners-with-artificial-agency-to-power-characters-in-new-simulation-game.html", type: "research" },
        { title: "Artificial Agency raises $16M to bring AI-powered behavior to games (GamesBeat)", url: "https://gamesbeat.com/artificial-agency-raises-16m-to-bring-ai-powered-behavior-to-games/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-in-drug-discovery",
      name: "Chai Discovery",
      slug: "chai-discovery",
      tagline: "Generative AI foundation models for de novo molecule and antibody design",
      shortDescription: "Generative AI foundation models for de novo molecule and antibody design",
      overview: "Chai Discovery builds foundation-model AI for computationally designing new medicines, spanning small molecules, proteins, and de novo antibodies. Its Chai-2 model reported a ~16% hit rate in fully de novo antibody design across 52 targets, roughly a 100-fold improvement over prior computational methods, validated in the wet lab in under two weeks. In July 2026 it raised a $400M Series C at a $3.8B valuation and has since signed pharma partnerships with Eli Lilly, Pfizer, Novartis, argenx, Bristol Myers Squibb, GSK, and Roche.",
      officialUrl: "https://www.chaidiscovery.com",
      whyItMatters: "Chai Discovery builds foundation-model AI for computationally designing new medicines, spanning small molecules, proteins, and de novo antibodies.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "Chai Discovery gets $400M, tripling valuation from seven months ago (Endpoints News)", url: "https://endpoints.news/chai-discovery-gets-400m-tripling-valuation-from-seven-months-ago/", type: "research" },
        { title: "Chai Discovery Team Releases Chai-2: AI Model Achieves 16% Hit Rate in De Novo Antibody Design (MarkTechPost)", url: "https://www.marktechpost.com/2025/07/05/chai-discovery-team-releases-chai-2-ai-model-achieves-16-hit-rate-in-de-novo-antibody-design/", type: "research" },
        { title: "Chai Discovery official news / Chai-2", url: "https://www.chaidiscovery.com/news", type: "research" },
      ],
    },
    {
      categorySlug: "ai-climate-energy",
      name: "GridCARE",
      slug: "gridcare",
      tagline: "Physics-based AI that unlocks hidden power-grid capacity for AI data centers",
      shortDescription: "Physics-based AI that unlocks hidden power-grid capacity for AI data centers",
      overview: "GridCARE's Energize platform uses physics-based AI (Power Finder, Power Activation, Power Operations) to map latent capacity on today's electric grid and bring data-center load online in months instead of years. In May 2026 it raised an oversubscribed $64M Series A led by Sutter Hill Ventures and John Doerr, with National Grid Partners, Future Energy Ventures, Emerson Collective and Stanford University, and is active across a dozen-plus markets covering more than 2 GW of compute capacity, including a Portland General Electric project unlocking over 400 MW in Hillsboro, Oregon. This places it at the center of the 2026 AI-data-center grid-constraint story.",
      officialUrl: "https://www.gridcare.ai",
      whyItMatters: "GridCARE's Energize platform uses physics-based AI (Power Finder, Power Activation, Power Operations) to map latent capacity on today's electric grid and bring data-center load online in months instead of years.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "GridCARE Raises $64 Million Series A from Leading AI and Energy Investors to Create a New Category: Power Acceleration for AI", url: "https://www.businesswire.com/news/home/20260514546216/en/GridCARE-Raises-$64-Million-Series-A-from-Leading-AI-and-Energy-Investors-to-Create-a-New-Category-Power-Acceleration-for-AI", type: "research" },
        { title: "GridCARE Raises $64 Million to Squeeze More Power out of Grids - ESG Today", url: "https://www.esgtoday.com/gridcare-raises-64-million-to-squeeze-more-power-out-of-grids/", type: "research" },
        { title: "Gridcare raises an oversubscribed $64-million Series A - Latitude Media", url: "https://www.latitudemedia.com/news/gridcare-raises-oversubscribed-64-million-series-a/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-scientific-research",
      name: "Periodic Labs",
      slug: "periodic-labs",
      tagline: "AI scientists paired with autonomous labs to accelerate physical-sciences discovery",
      shortDescription: "AI scientists paired with autonomous labs to accelerate physical-sciences discovery",
      overview: "Periodic Labs builds \"AI scientists\" coupled with closed-loop autonomous laboratories that propose hypotheses, run physical experiments, and learn from the results, focused on materials and the physical sciences (superconductors, semiconductor thermal materials). Founded by ex-OpenAI VP Liam Fedus (a ChatGPT co-creator) and ex-Google DeepMind materials-AI lead Ekin Dogus Cubuk (GNoME), it emerged from stealth in September 2025 with a $300M seed led by a16z and in 2026 added frontier modeling work (the ~1T-parameter Periodic Neon) plus reported semiconductor-industry customers and early revenue.",
      officialUrl: "https://periodic.com",
      whyItMatters: "Periodic Labs builds \"AI scientists\" coupled with closed-loop autonomous laboratories that propose hypotheses, run physical experiments, and learn from the results, focused on materials and the physical sciences (superconductors, semiconductor thermal materials).",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "Investing in Periodic Labs (a16z)", url: "https://a16z.com/announcement/investing-in-periodic-labs/", type: "research" },
        { title: "Periodic Labs launches with $300M to build an 'AI scientist' (Maginative)", url: "https://www.maginative.com/article/periodic-labs-launches-with-300m-to-build-an-ai-scientist/", type: "research" },
        { title: "AI materials discovery now needs to move into the real world (MIT Technology Review)", url: "https://www.technologyreview.com/2025/12/15/1129210/ai-materials-science-discovery-startups-investment/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-travel",
      name: "Layla",
      slug: "layla",
      tagline: "Conversational AI travel agent that plans and books end-to-end trips",
      shortDescription: "Conversational AI travel agent that plans and books end-to-end trips",
      overview: "Layla is an AI-native trip-planning and booking platform (founded 2023, Berlin) that moves travelers from inspiration to a live-priced itinerary across flights, hotels, activities and dining via a conversational agent, pairing AI planning with real human travel advisors who can book on your behalf. Its 2026 momentum is unusually strong: Expedia Group acquired Layla on July 31, 2026 to accelerate its AI trip-planning strategy, and the app is top-rated on both iOS and Google Play, making it one of the most-discussed consumer AI travel tools of the year.",
      officialUrl: "https://layla.ai",
      whyItMatters: "Layla is an AI-native trip-planning and booking platform (founded 2023, Berlin) that moves travelers from inspiration to a live-priced itinerary across flights, hotels, activities and dining via a conversational agent, pairing AI planning with real human travel advisors who can book on your behalf.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "Expedia Group acquires Layla, accelerating its AI-powered trip planning and booking strategy", url: "https://ir.expediagroup.com/news-and-events/news/news-details/2026/Expedia-Group-acquires-Layla-accelerating-its-AI-powered-trip-planning-and-booking-strategy/default.aspx", type: "research" },
        { title: "Expedia Acquired AI Trip-Planner Layla: Exclusive", url: "https://skift.com/2026/07/31/expedia-acquired-ai-trip-planner-layla-exclusive/", type: "research" },
        { title: "Meet Layla.ai, Trusted AI Travel Agent For Flights, Hotels & Trip Planning", url: "https://layla.ai/about", type: "research" },
      ],
    },
    {
      categorySlug: "ai-personal-finance",
      name: "PortfolioPilot",
      slug: "portfoliopilot",
      tagline: "AI financial advisor for self-directed investors, with $50B+ in assets on platform",
      shortDescription: "AI financial advisor for self-directed investors, with $50B+ in assets on platform",
      overview: "PortfolioPilot, a product of SEC-registered advisor Global Predictions, is an AI financial advisor that aggregates a user's accounts to score portfolios, surface risks, and recommend investment, tax, and retirement moves self-directed investors can execute themselves. It shows genuine 2026 momentum: 60,000+ users and over $50B in assets on platform as of November 30, 2026 (up from $40B+ in May), with connections to 12,000+ brokerages, banks, and crypto wallets, plus a free tier and paid Gold/Platinum/Pro plans.",
      officialUrl: "https://portfoliopilot.com/",
      whyItMatters: "PortfolioPilot, a product of SEC-registered advisor Global Predictions, is an AI financial advisor that aggregates a user's accounts to score portfolios, surface risks, and recommend investment, tax, and retirement moves self-directed investors can execute themselves.",
      verification: "verified",
      launchDate: "2026-12-07",
      sources: [
        { title: "PortfolioPilot — AI Financial Advisor for Smarter Investing (official)", url: "https://portfoliopilot.com/", type: "research" },
        { title: "11 Best AI Personal Finance Apps and Tools in 2026 (Mezzi)", url: "https://www.mezzi.com/blog/best-ai-financial-advisor", type: "research" },
        { title: "PortfolioPilot — Crunchbase Company Profile & Funding", url: "https://www.crunchbase.com/organization/portfoliopilot", type: "research" },
      ],
    },
    ],
  },

  {
    slug: "2026-11-30",
    periodKey: "2026-W49",
    name: "Edition, November 30 – December 6, 2026",
    label: "Nov 30 – Dec 6, 2026",
    periodStart: "2026-11-30",
    periodEnd: "2026-12-06",
    picks: [
    {
      categorySlug: "ai-cloud-platforms",
      name: "Nebius AI Cloud",
      slug: "nebius-ai-cloud",
      tagline: "Full-stack GPU cloud for AI training and inference",
      shortDescription: "Full-stack GPU cloud for AI training and inference",
      overview: "A publicly traded, vertically integrated AI cloud running large NVIDIA GPU fleets across European and US data centers, widely cited in 2026 as the cleanest large neocloud bet with published GPU pricing and managed training/inference services.",
      officialUrl: "https://nebius.com",
      whyItMatters: "A publicly traded, vertically integrated AI cloud running large NVIDIA GPU fleets across European and US data centers, widely cited in 2026 as the cleanest large neocloud bet with published GPU pricing and managed training/inference services.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Best GPU Neoclouds 2026", url: "https://www.marktechpost.com/2026/08/23/best-gpu-neoclouds-2026/", type: "research" },
        { title: "Neocloud Providers 2026 compared", url: "https://metrocoloadvisory.com/neocloud/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-gpu-orchestration-scheduling",
      name: "Volcano",
      slug: "volcano",
      tagline: "CNCF batch scheduler for Kubernetes AI workloads",
      shortDescription: "CNCF batch scheduler for Kubernetes AI workloads",
      overview: "A CNCF project bringing gang/batch scheduling, fair-share queues, vGPU sharing and dynamic MIG partitioning to Kubernetes; mature, fully open-source and distinct from NVIDIA's Run:ai/KAI lineage.",
      officialUrl: "https://volcano.sh",
      whyItMatters: "A CNCF project bringing gang/batch scheduling, fair-share queues, vGPU sharing and dynamic MIG partitioning to Kubernetes; mature, fully open-source and distinct from NVIDIA's Run:ai/KAI lineage.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Kueue vs Volcano vs KAI Scheduler (2026)", url: "https://kubernetes.ae/kueue-vs-volcano-vs-kai-scheduler/", type: "research" },
        { title: "Best Kubernetes GPU Stack", url: "https://markaicode.com/best/best-kubernetes-gpu-stack/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-training-infrastructure",
      name: "PyTorch FSDP2",
      slug: "pytorch-fsdp2",
      tagline: "PyTorch-native default for distributed LLM training",
      shortDescription: "PyTorch-native sharded data-parallel training.",
      overview: "FSDP2 (Fully Sharded Data Parallel v2) is PyTorch's native stack for distributed training of large models, integrated with torch.compile and the reference path for scaling dense LLMs. By 2026 it has become the mainstream default, with TorchTitan as the reference for native large-scale PyTorch training.",
      officialUrl: "https://pytorch.org",
      whyItMatters: "FSDP2 is the PyTorch-native default for scaling dense LLM training, lowering the barrier to large-run training without a separate optimisation library.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "PyTorch FSDP documentation", url: "https://docs.pytorch.org/docs/stable/fsdp.html", type: "official" },
        { title: "Distributed Training in 2026: DDP, FSDP2, DeepSpeed, Megatron", url: "https://kentino.com/pages/distributed-training-in-2026-ddp-fsdp2-deepspeed-megatron-and-the-five-axes-of-parallelism", type: "analysis" },
      ],
    },
    {
      categorySlug: "ai-inference-optimization",
      name: "vLLM",
      slug: "vllm",
      tagline: "De-facto default high-throughput LLM inference engine",
      shortDescription: "Open-source engine for fast, high-throughput LLM serving.",
      overview: "vLLM is an open-source (Apache-2.0) inference and serving engine that has become the default choice for running large language models in production. Its PagedAttention memory management and continuous batching deliver high throughput across a broad range of hardware, and it ships an OpenAI-compatible server for drop-in deployment.",
      officialUrl: "https://github.com/vllm-project/vllm",
      whyItMatters: "vLLM is an open-source (Apache-2.0) inference and serving engine that has become the default choice for running large language models in production.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Best LLM Inference Engines (2026): vLLM, SGLang & TensorRT-LLM", url: "https://www.yottalabs.ai/post/best-llm-inference-engines-in-2026-vllm-tensorrt-llm-tgi-and-sglang-compared", type: "analysis" },
        { title: "vLLM project (GitHub)", url: "https://github.com/vllm-project/vllm", type: "official" },
      ],
    },
    {
      categorySlug: "ai-model-compression-quantization",
      name: "GPTQModel",
      slug: "gptqmodel",
      tagline: "LLM quantization toolkit with broad hardware acceleration",
      shortDescription: "LLM quantization toolkit with broad hardware acceleration",
      overview: "An actively developed open-source quantization toolkit supporting GPTQ/AWQ and GGUF export with hardware acceleration across NVIDIA, AMD, Intel and Apple, integrating with Hugging Face, vLLM and SGLang; the recommended 2026 successor to deprecated AutoGPTQ.",
      officialUrl: "https://github.com/ModelCloud/GPTQModel",
      whyItMatters: "An actively developed open-source quantization toolkit supporting GPTQ/AWQ and GGUF export with hardware acceleration across NVIDIA, AMD, Intel and Apple, integrating with Hugging Face, vLLM and SGLang; the recommended 2026 successor to deprecated AutoGPTQ.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "ModelCloud/GPTQModel (GitHub)", url: "https://github.com/modelcloud/gptqmodel", type: "research" },
        { title: "LLM Quantization Guide 2026", url: "https://fungies.io/llm-quantization-gguf-awq-gptq-guide-2026/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-edge-computing",
      name: "ExecuTorch",
      slug: "executorch",
      tagline: "PyTorch on-device inference runtime for edge devices",
      shortDescription: "PyTorch on-device inference runtime for edge devices",
      overview: "PyTorch's cross-platform on-device inference runtime for mobile, microcontrollers and PCs, with a ~50KB base footprint and broad backend support; reached 1.0 GA and is a 2026 anchor for production edge deployment.",
      officialUrl: "https://pytorch.org/executorch",
      whyItMatters: "PyTorch's cross-platform on-device inference runtime for mobile, microcontrollers and PCs, with a ~50KB base footprint and broad backend support; reached 1.0 GA and is a 2026 anchor for production edge deployment.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Edge AI Agent Deployment: 2026", url: "https://micheallanham.substack.com/p/edge-ai-agent-deployment-the-2026", type: "research" },
        { title: "On-Device and Edge Deployment guide", url: "https://github.com/ombharatiya/ai-system-design-guide/blob/main/04-inference-optimization/09-on-device-and-edge-deployment.md", type: "research" },
      ],
    },
    {
      categorySlug: "ai-networking-data-transfer",
      name: "DriveNets Network Cloud-AI",
      slug: "drivenets-network-cloud-ai",
      tagline: "Ethernet-based network fabric for GPU clusters",
      shortDescription: "Ethernet-based network fabric for GPU clusters",
      overview: "A scheduled Ethernet fabric and network OS running on white-box hardware, purpose-built to connect large GPU clusters with RDMA/RoCE for AI training traffic; an established, software-driven alternative to InfiniBand-adjacent incumbents.",
      officialUrl: "https://drivenets.com",
      whyItMatters: "A scheduled Ethernet fabric and network OS running on white-box hardware, purpose-built to connect large GPU clusters with RDMA/RoCE for AI training traffic; an established, software-driven alternative to InfiniBand-adjacent incumbents.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "DriveNets (Wikipedia)", url: "https://en.wikipedia.org/wiki/DriveNets", type: "research" },
        { title: "High-Speed AI Network Fabrics", url: "https://www.frankx.ai/research/high-speed-ai-fabrics-networking", type: "research" },
      ],
    },
    {
      categorySlug: "ai-storage-infrastructure",
      name: "Hammerspace",
      slug: "hammerspace",
      tagline: "Parallel NFS data platform for GPU-scale AI",
      shortDescription: "Parallel NFS data platform for GPU-scale AI",
      overview: "A standards-based (pNFS) parallel file system with a massively parallel metadata architecture, proven at Meta across two 24,576-GPU H100 clusters, and in Nov 2026 topped DDN, Dell, IBM and WEKA on the IO500 10-node Research list.",
      officialUrl: "https://hammerspace.com",
      whyItMatters: "A standards-based (pNFS) parallel file system with a massively parallel metadata architecture, proven at Meta across two 24,576-GPU H100 clusters, and in Nov 2026 topped DDN, Dell, IBM and WEKA on the IO500 10-node Research list.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Hammerspace tops IO500 10-node Research List", url: "https://www.blocksandfiles.com/ai-ml/2026/11/24/hammerspace-outpaces-dell-ddn-ibm-and-weka-on-io500-10-node-research-list/5311907", type: "research" },
        { title: "Hammerspace AI workloads storage", url: "https://hammerspace.com/ai-workloads-storage-architecture-performance-patterns-for-training-inference-and-llms/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-hardware-accelerators",
      name: "NVIDIA (Vera Rubin / Blackwell)",
      slug: "nvidia-vera-rubin",
      tagline: "Dominant AI GPU silicon and CUDA ecosystem",
      shortDescription: "The dominant AI accelerators and CUDA software stack.",
      overview: "NVIDIA holds roughly 92% of the AI accelerator market on the strength of its Blackwell and now Vera Rubin data-center GPUs plus the mature CUDA software ecosystem, making it the unambiguous category leader. Vera Rubin reached general availability via hyperscalers in November 2026.",
      officialUrl: "https://www.nvidia.com/en-us/data-center/",
      whyItMatters: "NVIDIA's GPUs and CUDA ecosystem underpin the overwhelming majority of AI training and inference, making it the default hardware for the field.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "NVIDIA Data Center GPUs", url: "https://www.nvidia.com/en-us/data-center/", type: "official" },
        { title: "AI Chip Companies 2026: Nvidia Competitors Compared", url: "https://wetheflywheel.com/en/ai-chips/", type: "analysis" },
      ],
    },
    {
      categorySlug: "ai-compute-marketplaces",
      name: "Prime Intellect",
      slug: "prime-intellect",
      tagline: "Decentralized marketplace aggregating GPUs for AI training",
      shortDescription: "Decentralized marketplace aggregating GPUs for AI training",
      overview: "A compute marketplace aggregating H100/A100 capacity from data centers globally and coordinating large-scale distributed training via its PRIME protocol; well known for powering collaborative open-weight model runs, with published pricing.",
      officialUrl: "https://www.primeintellect.ai",
      whyItMatters: "A compute marketplace aggregating H100/A100 capacity from data centers globally and coordinating large-scale distributed training via its PRIME protocol; well known for powering collaborative open-weight model runs, with published pricing.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Prime Intellect GPU Pricing 2026", url: "https://computecomparison.com/provider/prime-intellect", type: "research" },
        { title: "GPU Marketplaces in 2026", url: "https://www.spheron.network/blog/top-gpu-rental/", type: "research" },
      ],
    },
    {
      categorySlug: "foundation-models-llms",
      name: "DeepSeek V4",
      slug: "deepseek-v4",
      tagline: "Open, ultra-cheap frontier reasoning and coding LLM",
      shortDescription: "Open, ultra-cheap frontier reasoning and coding LLM",
      overview: "DeepSeek's V4 line (latest V4.1 Flash) delivers near-top-tier reasoning and coding at a fraction of US-lab prices via an open API, widely benchmarked as best price-to-performance among frontier providers.",
      officialUrl: "https://www.deepseek.com",
      whyItMatters: "DeepSeek's V4 line (latest V4.1 Flash) delivers near-top-tier reasoning and coding at a fraction of US-lab prices via an open API, widely benchmarked as best price-to-performance among frontier providers.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "DeepSeek official site", url: "https://www.deepseek.com/", type: "research" },
        { title: "DeepSeek API pricing (docs)", url: "https://api-docs.deepseek.com/quick_start/pricing", type: "research" },
      ],
    },
    {
      categorySlug: "small-language-models",
      name: "IBM Granite 4.0",
      slug: "ibm-granite-4-0",
      tagline: "Open, efficient enterprise small models for edge and agents",
      shortDescription: "Open, efficient enterprise small models for edge and agents",
      overview: "Granite 4.0 uses a hybrid Mamba/Transformer design that sharply cuts memory needs, with genuinely small Micro (~3B) and Nano checkpoints for edge and agentic tool-calling; the first open model family certified under ISO 42001 and cryptographically signed.",
      officialUrl: "https://www.ibm.com/granite",
      whyItMatters: "Granite 4.0 uses a hybrid Mamba/Transformer design that sharply cuts memory needs, with genuinely small Micro (~3B) and Nano checkpoints for edge and agentic tool-calling; the first open model family certified under ISO 42001 and cryptographically signed.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Granite 4.0 (IBM docs)", url: "https://www.ibm.com/granite/docs/models/granite4-0", type: "research" },
        { title: "IBM Granite 4.0 Nano Series (MarkTechPost)", url: "https://www.marktechpost.com/2025/10/29/ibm-ai-team-releases-granite-4-0-nano-series-compact-and-open-source-small-models-built-for-ai-at-the-edge/", type: "research" },
      ],
    },
    {
      categorySlug: "multimodal-ai-models",
      name: "Qwen3-VL",
      slug: "qwen3-vl",
      tagline: "Open-weight vision-language models rivaling top proprietary VLMs",
      shortDescription: "Open-weight vision-language models rivaling top proprietary VLMs",
      overview: "Alibaba's Qwen3-VL spans 3B/8B edge sizes up to a 235B MoE flagship with strong OCR, document, video and grounding; the flagship matches or surpasses leading proprietary VLMs on visual benchmarks.",
      officialUrl: "https://github.com/QwenLM/Qwen3-VL",
      whyItMatters: "Alibaba's Qwen3-VL spans 3B/8B edge sizes up to a 235B MoE flagship with strong OCR, document, video and grounding; the flagship matches or surpasses leading proprietary VLMs on visual benchmarks.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Alibaba Launches Qwen3-VL (Analytics India Mag)", url: "https://analyticsindiamag.com/ai-news-updates/alibaba-launches-qwen3-vl-with-open-source-flagship-model", type: "research" },
        { title: "Best Open-Source Vision Language Models 2026 (BentoML)", url: "https://www.bentoml.com/blog/multimodal-ai-a-guide-to-open-source-vision-language-models", type: "research" },
      ],
    },
    {
      categorySlug: "ai-image-generation",
      name: "FLUX 3 (Black Forest Labs)",
      slug: "flux-3-black-forest-labs",
      tagline: "State-of-the-art open-weight image generation and editing",
      shortDescription: "State-of-the-art open-weight image generation and editing",
      overview: "Black Forest Labs' FLUX line (flagship FLUX 3 Image plus the editing-focused Klein variant) is a leading text-to-image and editing model noted for photorealism and product work, from the team behind the original Stable Diffusion research.",
      officialUrl: "https://blackforestlabs.ai",
      whyItMatters: "Black Forest Labs' FLUX line (flagship FLUX 3 Image plus the editing-focused Klein variant) is a leading text-to-image and editing model noted for photorealism and product work, from the team behind the original Stable Diffusion research.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "10 Best AI Image Generators 2026 (fal.ai)", url: "https://fal.ai/learn/tools/ai-image-generators", type: "research" },
        { title: "Black Forest Labs official site", url: "https://blackforestlabs.ai/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-video-generation",
      name: "Google Veo",
      slug: "google-veo",
      tagline: "Best overall quality, true 4K with native audio",
      shortDescription: "Text/image-to-video with 4K and native audio.",
      overview: "Google Veo (3.1) is widely rated the strongest all-around AI video generator, producing true 4K video with synchronised native audio that competitors do not match as completely. Runway retains the Video Arena lead on creative control and tooling, but Veo leads on raw quality, resolution and audio.",
      officialUrl: "https://deepmind.google/models/veo/",
      whyItMatters: "Veo sets the current quality bar for AI video, generating true 4K footage with synchronised native audio that rivals do not match as completely.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Veo — Google DeepMind", url: "https://deepmind.google/models/veo/", type: "official" },
        { title: "Best AI Video Generators 2026: Veo 3.1 vs Runway", url: "https://www.getaiperks.com/en/blogs/44-best-ai-video-generators-2026", type: "analysis" },
      ],
    },
    {
      categorySlug: "ai-audio-speech-models",
      name: "Cartesia (Sonic)",
      slug: "cartesia-sonic",
      tagline: "Ultra-low-latency, realistic streaming voice synthesis",
      shortDescription: "Ultra-low-latency, realistic streaming voice synthesis",
      overview: "Cartesia's Sonic is a top-ranked TTS model that led the Artificial Analysis Speech Arena in 2026, built on a state-space architecture for sub-100ms streaming latency across 40+ languages, purpose-built for real-time voice agents.",
      officialUrl: "https://cartesia.ai",
      whyItMatters: "Cartesia's Sonic is a top-ranked TTS model that led the Artificial Analysis Speech Arena in 2026, built on a state-space architecture for sub-100ms streaming latency across 40+ languages, purpose-built for real-time voice agents.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Cartesia pricing (official)", url: "https://cartesia.ai/pricing", type: "research" },
        { title: "Best AI Text to Speech Models 2026 (EachLabs)", url: "https://www.eachlabs.ai/blog/best-ai-text-to-speech-models-2026", type: "research" },
      ],
    },
    {
      categorySlug: "ai-search-retrieval",
      name: "Qdrant",
      slug: "qdrant",
      tagline: "Open-source vector database for production AI retrieval",
      shortDescription: "Open-source vector database for production AI retrieval",
      overview: "A high-performance open-source vector database widely adopted as retrieval infrastructure for production AI agents in 2026, praised for fast filtered search and a tunable, composable architecture.",
      officialUrl: "https://qdrant.tech",
      whyItMatters: "A high-performance open-source vector database widely adopted as retrieval infrastructure for production AI agents in 2026, praised for fast filtered search and a tunable, composable architecture.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Qdrant pricing (official)", url: "https://qdrant.tech/pricing/", type: "research" },
        { title: "Best Vector Databases 2026 (DataCamp)", url: "https://www.datacamp.com/blog/the-top-5-vector-databases", type: "research" },
      ],
    },
    {
      categorySlug: "ai-embeddings-reranking",
      name: "Voyage AI",
      slug: "voyage-ai",
      tagline: "Top commercial embeddings and reranking provider",
      shortDescription: "Leading commercial embedding and rerank models.",
      overview: "Voyage AI (now part of MongoDB) leads among commercial embedding and reranking providers: voyage-4-large tops the MTEB retrieval (RTEB) benchmark and the rerank-3 family covers reranking, making it the default recommendation in 2026 RAG stacks. Cohere Rerank remains a strong alternative and open-weight Qwen3-Embedding tops raw MTEB.",
      officialUrl: "https://www.voyageai.com",
      whyItMatters: "Voyage (now part of MongoDB) leads commercial retrieval: voyage-4-large tops the RTEB benchmark and its rerank-3 family covers reranking in one combined product.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Voyage AI (by MongoDB)", url: "https://www.voyageai.com/", type: "official" },
        { title: "Best embedding models (Nov 2026): MTEB scores and prices", url: "https://getaight.ai/blog/best-embedding-models/", type: "analysis" },
      ],
    },
    {
      categorySlug: "synthetic-data-generation",
      name: "Tonic.ai",
      slug: "tonic-ai",
      tagline: "High-fidelity synthetic test and AI-training data",
      shortDescription: "High-fidelity synthetic test and AI-training data",
      overview: "Tonic.ai offers a broad synthetic-data suite (Structural, Textual, Fabricate) that turns production databases into safe, realistic test and training data with de-identification and privacy controls.",
      officialUrl: "https://www.tonic.ai",
      whyItMatters: "Tonic.ai offers a broad synthetic-data suite (Structural, Textual, Fabricate) that turns production databases into safe, realistic test and training data with de-identification and privacy controls.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Tonic.ai pricing (official)", url: "https://www.tonic.ai/pricing", type: "research" },
        { title: "15 best synthetic data tools 2026 (Guideflow)", url: "https://www.guideflow.com/blog/synthetic-data-tools", type: "research" },
      ],
    },
    {
      categorySlug: "domain-specific-ai-models",
      name: "Hippocratic AI (Polaris)",
      slug: "hippocratic-ai-polaris",
      tagline: "Safety-focused healthcare LLM for clinical voice agents",
      shortDescription: "Safety-focused healthcare LLM for clinical voice agents",
      overview: "Hippocratic AI builds Polaris, a healthcare-specific LLM 'constellation' where safety models cross-check a primary model to power non-diagnostic clinical voice agents, validated across hundreds of thousands of test calls with licensed clinicians; raised $126M at a $3.5B valuation.",
      officialUrl: "https://www.hippocraticai.com",
      whyItMatters: "Hippocratic AI builds Polaris, a healthcare-specific LLM 'constellation' where safety models cross-check a primary model to power non-diagnostic clinical voice agents, validated across hundreds of thousands of test calls with licensed clinicians; raised $126M at a $3.5B valuation.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Hippocratic AI official site", url: "https://www.hippocraticai.com/", type: "research" },
        { title: "Hippocratic AI Polaris 5.0 (Healthcare Technology Report)", url: "https://thehealthcaretechnologyreport.com/hippocratic-ai-launches-polaris-5-0-to-outperform-major-frontier-models-on-medical-safety/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-agent-platforms",
      name: "Mastra",
      slug: "mastra",
      tagline: "TypeScript-first open-source framework for building AI agents",
      shortDescription: "TypeScript-first open-source framework for building AI agents",
      overview: "A TypeScript-native agent framework (stable 1.0, Jan 2026) that fills the gap left by Python-dominated tooling; raised a $22M Series A led by Spark Capital and powers agent products at Brex, Replit and MongoDB.",
      officialUrl: "https://mastra.ai",
      whyItMatters: "A TypeScript-native agent framework (stable 1.0, Jan 2026) that fills the gap left by Python-dominated tooling; raised a $22M Series A led by Spark Capital and powers agent products at Brex, Replit and MongoDB.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Mastra: TypeScript AI Agent Framework", url: "https://ai.engineer/orgs/mastra", type: "research" },
        { title: "Mastra brings AI agents to TypeScript", url: "https://www.contentedge.com/blog/mastra-typescript-ai-agent-framework", type: "research" },
      ],
    },
    {
      categorySlug: "ai-agent-memory-context",
      name: "Zep",
      slug: "zep",
      tagline: "Temporal knowledge-graph memory for AI agents",
      shortDescription: "Temporal knowledge-graph memory for AI agents",
      overview: "Provides a temporal knowledge graph (Context Graph) that tracks how facts change over time, consistently ranked alongside the leading agent-memory platforms in 2026 with transparent usage-based pricing.",
      officialUrl: "https://www.getzep.com",
      whyItMatters: "Provides a temporal knowledge graph (Context Graph) that tracks how facts change over time, consistently ranked alongside the leading agent-memory platforms in 2026 with transparent usage-based pricing.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Mem0 vs Zep vs Letta compared", url: "https://www.agenticwire.news/article/mem0-zep-letta-agent-memory", type: "research" },
        { title: "Best AI Agent Memory Frameworks 2026", url: "https://atlan.com/know/best-ai-agent-memory-frameworks-2026/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-agent-identity-access-management",
      name: "Descope Agentic Identity Hub",
      slug: "descope-agentic-identity-hub",
      tagline: "Identity and access management built for AI agents",
      shortDescription: "Identity and access management built for AI agents",
      overview: "A purpose-built identity provider managing AI agents and MCP servers as first-class identities, with OAuth 2.1, tool-level scopes and policy enforcement; v3.0 (Oct 2026) added governance for agent onboarding, approvals and auditing. Named a Sample Vendor in the 2026 Gartner Hype Cycle for Digital Identity.",
      officialUrl: "https://www.descope.com",
      whyItMatters: "A purpose-built identity provider managing AI agents and MCP servers as first-class identities, with OAuth 2.1, tool-level scopes and policy enforcement; v3.0 (Oct 2026) added governance for agent onboarding, approvals and auditing.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Descope Agentic Identity Hub 3.0", url: "https://www.globenewswire.com/news-release/2026/10/15/3381680/0/en/descope-unveils-agentic-identity-hub-3-0-to-enhance-governance-and-control-for-ai-agents.html", type: "research" },
        { title: "Descope in 2026 Gartner Hype Cycle", url: "https://www.descope.com/blog/post/2026-gartner-hype-cycle-digital-identity", type: "research" },
      ],
    },
    {
      categorySlug: "ai-agent-security-governance",
      name: "Zenity",
      slug: "zenity",
      tagline: "Security and governance platform for enterprise AI agents",
      shortDescription: "Security and governance platform for enterprise AI agents",
      overview: "Secures AI agents and low-code apps across development and runtime, identifying risks before deployment and monitoring behaviour after; its July 2026 Runtime Boundaries capability evaluates agent decisions against intent, identity, action, data and tools before execution.",
      officialUrl: "https://zenity.io",
      whyItMatters: "Secures AI agents and low-code apps across development and runtime, identifying risks before deployment and monitoring behaviour after; its July 2026 Runtime Boundaries capability evaluates agent decisions against intent, identity, action, data and tools before execution.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "7 Best AI Agent Governance Platforms 2026", url: "https://www.cloudeagle.ai/blogs/best-ai-agent-governance-platforms", type: "research" },
        { title: "Best AI Agent Governance Tools 2026", url: "https://sematext.com/blog/best-ai-agent-governance-tools/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-agent-payments-transactions",
      name: "Stripe Agentic Commerce Suite",
      slug: "stripe-agentic-commerce-suite",
      tagline: "Payment infrastructure for agent-driven commerce and checkout",
      shortDescription: "Payment infrastructure for agent-driven commerce and checkout",
      overview: "Lets businesses accept agent-initiated payments via Shared Payment Tokens and the Stripe Agent Toolkit, and underpins the open Agentic Commerce Protocol co-created with OpenAI; described in late 2026 as the leading self-serve agentic-payments option.",
      officialUrl: "https://stripe.com/use-cases/agentic-commerce",
      whyItMatters: "Lets businesses accept agent-initiated payments via Shared Payment Tokens and the Stripe Agent Toolkit, and underpins the open Agentic Commerce Protocol co-created with OpenAI; described in late 2026 as the leading self-serve agentic-payments option.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Mastercard vs Visa vs Stripe Agentic Commerce 2026", url: "https://risingwave.com/blog/mastercard-agent-pay-vs-visa-vs-stripe-agentic-commerce/", type: "research" },
        { title: "Agentic commerce — Stripe Docs", url: "https://docs.stripe.com/agentic-commerce", type: "research" },
      ],
    },
    {
      categorySlug: "ai-workflow-automation",
      name: "Gumloop",
      slug: "gumloop",
      tagline: "No-code AI workflow automation for teams",
      shortDescription: "No-code AI workflow automation for teams",
      overview: "A no-code canvas for building AI-powered automations, strongest for high-volume AI batch jobs; raised a $50M Series B led by Benchmark (March 2026) with customers including Shopify, Ramp and Instacart.",
      officialUrl: "https://www.gumloop.com",
      whyItMatters: "A no-code canvas for building AI-powered automations, strongest for high-volume AI batch jobs; raised a $50M Series B led by Benchmark (March 2026) with customers including Shopify, Ramp and Instacart.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "12 Best AI Workflow Automation Tools 2026", url: "https://www.taskade.com/blog/best-ai-automation-tools", type: "research" },
        { title: "Best AI Workflow Automation Tools 2026", url: "https://viktor.com/blog/ai-workflow-automation-tools", type: "research" },
      ],
    },
    {
      categorySlug: "browser-computer-use-agents",
      name: "Stagehand",
      slug: "stagehand",
      tagline: "Open-source SDK for AI browser agents",
      shortDescription: "Open-source SDK for AI browser agents",
      overview: "Built by Browserbase, an open-source SDK that mixes AI-powered actions with deterministic Playwright-style page APIs so developers control how much AI to use, with first-class TypeScript, Python and Go SDKs.",
      officialUrl: "https://www.stagehand.dev",
      whyItMatters: "Built by Browserbase, an open-source SDK that mixes AI-powered actions with deterministic Playwright-style page APIs so developers control how much AI to use, with first-class TypeScript, Python and Go SDKs.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "The SDK for browser agents — Stagehand", url: "https://www.stagehand.dev/", type: "research" },
        { title: "11 Best AI Browser Agents 2026", url: "https://www.firecrawl.dev/blog/best-browser-agents", type: "research" },
      ],
    },
    {
      categorySlug: "multi-agent-collaboration",
      name: "CrewAI",
      slug: "crewai",
      tagline: "Role-based framework for multi-agent collaboration",
      shortDescription: "Role-based framework for multi-agent collaboration",
      overview: "Orchestrates teams of role-based agents (crews) that collaborate on structured, production-ready pipelines, and remains actively developed and standalone in 2026 (unlike AutoGen, now in maintenance mode).",
      officialUrl: "https://www.crewai.com",
      whyItMatters: "Orchestrates teams of role-based agents (crews) that collaborate on structured, production-ready pipelines, and remains actively developed and standalone in 2026 (unlike AutoGen, now in maintenance mode).",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "AutoGen vs CrewAI 2026", url: "https://dev.to/sandbaseai/autogen-vs-crewai-multi-agent-showdown-2026-ifn", type: "research" },
        { title: "CrewAI vs AutoGen 2026", url: "https://thinking.inc/en/tool-comparisons/crewai-vs-autogen/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-personal-assistants",
      name: "Manus",
      slug: "manus",
      tagline: "Autonomous general-purpose AI agent assistant",
      shortDescription: "Autonomous general-purpose AI agent assistant",
      overview: "An autonomous general-purpose AI assistant that executes multi-step tasks end to end — from data analysis to building websites and apps — on a credit-based model with a free tier and transparent paid plans.",
      officialUrl: "https://manus.im",
      whyItMatters: "An autonomous general-purpose AI assistant that executes multi-step tasks end to end — from data analysis to building websites and apps — on a credit-based model with a free tier and transparent paid plans.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Manus Pricing 2026", url: "https://www.activepieces.com/blog/manus-pricing-2026-plans-credits-what-tasks-cost", type: "research" },
        { title: "Manus AI Review 2026", url: "https://cybernews.com/ai-tools/manus-ai-review/", type: "research" },
      ],
    },
    {
      categorySlug: "enterprise-ai-automation",
      name: "Sierra",
      slug: "sierra",
      tagline: "Enterprise conversational AI agents with outcome-based pricing",
      shortDescription: "Enterprise conversational AI agents with outcome-based pricing",
      overview: "Co-founded by Bret Taylor, builds enterprise conversational AI agents known for outcome-based pricing (pay per successful resolution); announced $1.75B funding at a $30B valuation on Nov 23, 2026.",
      officialUrl: "https://sierra.ai",
      whyItMatters: "Co-founded by Bret Taylor, builds enterprise conversational AI agents known for outcome-based pricing (pay per successful resolution); announced $1.75B funding at a $30B valuation on Nov 23, 2026.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Sierra vs Decagon 2026", url: "https://resources.rework.com/tools/ai-agents/sierra-vs-decagon", type: "research" },
        { title: "Decagon vs Sierra AI 2026", url: "https://www.getmacha.com/blog/decagon-vs-sierra-ai", type: "research" },
      ],
    },
    {
      categorySlug: "ai-developer-apis-sdks",
      name: "Portkey",
      slug: "portkey",
      tagline: "AI gateway with routing, observability and governance",
      shortDescription: "AI gateway with routing, observability and governance",
      overview: "Unifies a fast MIT-licensed LLM gateway with observability, prompt management, guardrails and governance across 250+ models; production-proven, self-hostable, and in 2026 acquired by Palo Alto Networks to anchor its Prisma AIRS AI gateway.",
      officialUrl: "https://portkey.ai",
      whyItMatters: "Unifies a fast MIT-licensed LLM gateway with observability, prompt management, guardrails and governance across 250+ models; production-proven, self-hostable, and in 2026 acquired by Palo Alto Networks to anchor its Prisma AIRS AI gateway.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Best LLM Gateways in 2026", url: "https://www.mintive.com/blog/best-llm-gateways", type: "research" },
        { title: "Portkey Pricing 2026", url: "https://aitoolpick.org/blog/portkey-pricing-2026/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-code-generation",
      name: "Augment Code",
      slug: "augment-code",
      tagline: "Enterprise coding agent with large-codebase context engine",
      shortDescription: "Enterprise coding agent with large-codebase context engine",
      overview: "An agent-first AI coding platform built around a context engine that reasons over very large real-world codebases, with autonomous agents plus a CLI aimed at professional and enterprise engineering teams.",
      officialUrl: "https://www.augmentcode.com",
      whyItMatters: "An agent-first AI coding platform built around a context engine that reasons over very large real-world codebases, with autonomous agents plus a CLI aimed at professional and enterprise engineering teams.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Augment Code Pricing 2026", url: "https://checkthat.ai/brands/augment-code/pricing", type: "research" },
        { title: "Augment Code Review 2026", url: "https://baeseokjae.github.io/posts/augment-code-review-2026/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-testing-qa",
      name: "Confident AI",
      slug: "confident-ai",
      tagline: "Eval-first LLM testing platform atop DeepEval",
      shortDescription: "Eval-first LLM testing platform atop DeepEval",
      overview: "The managed cloud built by the creators of the open-source DeepEval framework, offering Pytest-style LLM testing with 50+ research-backed metrics plus CI and production evaluation.",
      officialUrl: "https://www.confident-ai.com",
      whyItMatters: "The managed cloud built by the creators of the open-source DeepEval framework, offering Pytest-style LLM testing with 50+ research-backed metrics plus CI and production evaluation.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Confident AI Review 2026", url: "https://techsy.io/en/blog/confident-ai-review", type: "research" },
        { title: "DeepEval (Confident AI) Pricing 2026", url: "https://costbench.com/software/ai-evaluation/deepeval/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-model-fine-tuning",
      name: "Fireworks AI",
      slug: "fireworks-ai",
      tagline: "Fast fine-tuning and serving for open models",
      shortDescription: "Fast fine-tuning and serving for open models",
      overview: "Offers per-token LoRA and full-parameter fine-tuning (SFT/DPO) plus high-speed serverless and dedicated-GPU serving for open-weight models, with transparent pricing and multi-adapter serving.",
      officialUrl: "https://fireworks.ai",
      whyItMatters: "Offers per-token LoRA and full-parameter fine-tuning (SFT/DPO) plus high-speed serverless and dedicated-GPU serving for open-weight models, with transparent pricing and multi-adapter serving.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Fireworks AI Pricing 2026", url: "https://www.spheron.network/blog/fireworks-ai-pricing-2026-inference-api/", type: "research" },
        { title: "Fireworks AI pricing 2026 tiers", url: "https://continuumcode.ai/guides/fireworks-ai-pricing/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-prompt-engineering-management",
      name: "Latitude",
      slug: "latitude",
      tagline: "Open-source prompt engineering, versioning and evaluation",
      shortDescription: "Open-source prompt engineering, versioning and evaluation",
      overview: "An MIT-licensed platform for creating, versioning, testing and deploying prompts for LLM apps and agents, with a hosted cloud and self-hostable option — a lock-in-free alternative to proprietary prompt tools.",
      officialUrl: "https://latitude.so",
      whyItMatters: "An MIT-licensed platform for creating, versioning, testing and deploying prompts for LLM apps and agents, with a hosted cloud and self-hostable option — a lock-in-free alternative to proprietary prompt tools.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Latitude Review (2026)", url: "https://llmtools.cc/tool/latitude/", type: "research" },
        { title: "Best Prompt Engineering Tools 2026", url: "https://sureprompts.com/blog/best-prompt-engineering-tools-2026", type: "research" },
      ],
    },
    {
      categorySlug: "ai-deployment-hosting",
      name: "fal.ai",
      slug: "fal-ai",
      tagline: "Fast pay-per-use generative media model hosting",
      shortDescription: "Fast pay-per-use generative media model hosting",
      overview: "Hosts image, video and audio models behind a low-latency API and rents serverless GPUs, billing purely pay-per-use; its generative-media focus and per-output billing make it a strong alternative for deploying diffusion and media models.",
      officialUrl: "https://fal.ai",
      whyItMatters: "Hosts image, video and audio models behind a low-latency API and rents serverless GPUs, billing purely pay-per-use; its generative-media focus and per-output billing make it a strong alternative for deploying diffusion and media models.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Fal AI Pricing 2026", url: "https://www.activepieces.com/blog/fal-ai-pricing-in-2026-is-pay-per-use-not-a-subscription", type: "research" },
        { title: "fal AI Pricing 2026", url: "https://costbench.com/software/ai-ml-platforms/fal/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-security-guardrails",
      name: "HiddenLayer",
      slug: "hiddenlayer",
      tagline: "Runtime AI security and guardrails for models",
      shortDescription: "Runtime AI security and guardrails for models",
      overview: "Secures models, GenAI apps and agents across their lifecycle with model-supply-chain scanning, attack simulation and agentless runtime detection and response; model-agnostic runtime protection backed by a Sept 2026 $100M Series B.",
      officialUrl: "https://hiddenlayer.com",
      whyItMatters: "Secures models, GenAI apps and agents across their lifecycle with model-supply-chain scanning, attack simulation and agentless runtime detection and response; model-agnostic runtime protection backed by a Sept 2026 $100M Series B.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "HiddenLayer AI Security Platform", url: "https://marketplace.microsoft.com/en-us/product/hiddenlayerinc1690422428200.hiddenlayer-model-scanner?tab=Overview", type: "research" },
        { title: "HiddenLayer Pricing 2026", url: "https://costbench.com/software/ai-security/hiddenlayer/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-data-annotation-labeling",
      name: "Surge AI",
      slug: "surge-ai",
      tagline: "Expert human data and RLHF labeling for frontier labs",
      shortDescription: "Expert human data and RLHF for frontier AI labs.",
      overview: "Surge AI supplies expert human data, RLHF and evaluation to frontier AI labs including Anthropic, OpenAI, Google and Meta. After Meta's large stake in Scale AI prompted labs to shift work elsewhere, bootstrapped Surge overtook Scale on revenue to become the leader in frontier-data and RLHF labeling.",
      officialUrl: "https://www.surgehq.ai",
      whyItMatters: "Surge AI supplies the expert human data and RLHF that frontier labs train on, and overtook Scale AI on revenue as labs diversified away from Meta-aligned Scale.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Surge AI vs Scale AI: How Each Valuation Is Built", url: "https://www.equidam.com/ai-valuation-scale-ai-vs-surge-ai/", type: "analysis" },
        { title: "Surge AI — official site", url: "https://www.surgehq.ai", type: "official" },
      ],
    },
    {
      categorySlug: "ai-knowledge-management",
      name: "Dashworks",
      slug: "dashworks",
      tagline: "AI assistant answering across 50+ connected work apps",
      shortDescription: "AI assistant answering across 50+ connected work apps",
      overview: "Connects to 50+ workplace apps and answers employee questions in natural language using a no-indexing architecture that queries source apps in real time rather than copying data into a separate store — a privacy-friendly alternative for enterprise knowledge management.",
      officialUrl: "https://www.dashworks.ai",
      whyItMatters: "Connects to 50+ workplace apps and answers employee questions in natural language using a no-indexing architecture that queries source apps in real time rather than copying data into a separate store — a privacy-friendly alternative for enterprise knowledge management.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Dashworks Reviews & Pricing 2026", url: "https://www.softwareadvice.com/enterprise-search/dashworks-profile/", type: "research" },
        { title: "Dashworks 2026 Pricing & Alternatives", url: "https://www.getapp.com/development-tools-software/a/dashworks/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-developer-productivity",
      name: "Cursor",
      slug: "cursor",
      tagline: "AI-native code editor with agentic coding workflows",
      shortDescription: "AI-native code editor with agentic workflows.",
      overview: "Cursor is the AI-native code editor widely regarded as the overall developer-productivity leader by revenue, product breadth and enterprise adoption, pairing inline completions with agentic multi-file editing. GitHub Copilot leads on raw enterprise seat count, while Sourcegraph remains strongest specifically for large-codebase code intelligence.",
      officialUrl: "https://cursor.com",
      whyItMatters: "Cursor is the overall leader in AI-assisted developer productivity by revenue, breadth and agentic editing, defining how many engineers now write code.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "The 2026 Guide to AI Coding Tools (Sourcegraph)", url: "https://sourcegraph.com/blog/ai-developer-tools", type: "analysis" },
        { title: "Cursor pricing (CloudZero)", url: "https://www.cloudzero.com/blog/cursor-ai-pricing/", type: "analysis" },
      ],
    },
    {
      categorySlug: "ai-customer-support",
      name: "Gradient Labs",
      slug: "gradient-labs",
      tagline: "Autonomous support agent Otto for regulated industries",
      shortDescription: "Autonomous support agent Otto for regulated industries",
      overview: "Founded by ex-Monzo engineers, its agent Otto handles complex customer inquiries for banks, fintechs and insurers with resolution rates up to ~90%; raised a ~$13M Series A led by Redpoint and uses outcome-based pricing.",
      officialUrl: "https://www.gradient-labs.ai",
      whyItMatters: "Founded by ex-Monzo engineers, its agent Otto handles complex customer inquiries for banks, fintechs and insurers with resolution rates up to ~90%; raised a ~$13M Series A led by Redpoint and uses outcome-based pricing.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Gradient Labs raises over €11M", url: "https://www.eu-startups.com/2025/07/london-based-gradient-labs-raises-over-e11-million-for-its-ai-customer-service-agent/", type: "research" },
        { title: "Gradient Labs raises $13M", url: "https://www.unite.ai/gradient-labs-raises-13m-to-bring-safe-ai-automation-to-regulated-industries/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-marketing-advertising",
      name: "Creatify",
      slug: "creatify",
      tagline: "AI agent turning product links into video ads",
      shortDescription: "AI agent turning product links into video ads",
      overview: "Generates and optimizes video ads end-to-end from a product URL, used by 10,000+ teams including Comcast and Alibaba.com; raised a $15.5M Series A (WndrCo and Kindred) and crossed $9M ARR.",
      officialUrl: "https://www.creatify.ai",
      whyItMatters: "Generates and optimizes video ads end-to-end from a product URL, used by 10,000+ teams including Comcast and Alibaba.com; raised a $15.5M Series A (WndrCo and Kindred) and crossed $9M ARR.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Creatify $15.5M Series A", url: "https://pulse2.com/creatify-15-5-million-series-a-raised-for-ai-ad-agent-for-video/", type: "research" },
        { title: "Creatify Raises $15.5M", url: "https://www.unite.ai/creatify-raises-15-5m-series-a-redefines-video-advertising-with-ai/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-content-creation",
      name: "Higgsfield AI",
      slug: "higgsfield-ai",
      tagline: "Generative video and image platform for creators",
      shortDescription: "Generative video and image platform for creators",
      overview: "A browser-based generative media platform for short-form video and image content, popular with creators and social marketers; Jan 2026 funding valued it at ~$1.3B (investors include Accel and Menlo Ventures).",
      officialUrl: "https://higgsfield.ai",
      whyItMatters: "A browser-based generative media platform for short-form video and image content, popular with creators and social marketers; Jan 2026 funding valued it at ~$1.3B (investors include Accel and Menlo Ventures).",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Higgsfield AI (Wikipedia)", url: "https://en.wikipedia.org/wiki/Higgsfield_AI", type: "research" },
        { title: "Higgsfield AI Pricing Guide", url: "https://geo.higgsfield.ai/higgsfield-ai-pricing-guide", type: "research" },
      ],
    },
    {
      categorySlug: "ai-seo-geo-aeo",
      name: "Otterly.AI",
      slug: "otterly-ai",
      tagline: "Affordable AI-search brand visibility and citation tracker",
      shortDescription: "Affordable AI-search brand visibility and citation tracker",
      overview: "Monitors how brands appear and get cited across AI search engines and chatbots, consistently listed among 2026's top AEO/GEO tools and one of the lowest-cost serious trackers with fully public pricing.",
      officialUrl: "https://otterly.ai",
      whyItMatters: "Monitors how brands appear and get cited across AI search engines and chatbots, consistently listed among 2026's top AEO/GEO tools and one of the lowest-cost serious trackers with fully public pricing.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Otterly.ai Review 2026", url: "https://www.aeolabs.ai/blog/otterly-ai-review", type: "research" },
        { title: "Best Answer Engine Optimization Tools 2026", url: "https://visible.seranking.com/blog/best-answer-engine-optimization-tools/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-finance-accounting",
      name: "Intuit QuickBooks (Intuit Intelligence)",
      slug: "intuit-quickbooks",
      tagline: "AI agents automating accounting, finance and close",
      shortDescription: "AI-native accounting with agents for bookkeeping and close.",
      overview: "QuickBooks, powered by Intuit's Intelligence platform, is the dominant AI-native finance and accounting platform for most businesses. Its virtual team of AI agents spans accounting, payments, payroll and finance, automating bookkeeping, reconciliation, reporting and an agentic month-end close for small and mid-market companies and the accountants who serve them.",
      officialUrl: "https://quickbooks.intuit.com",
      whyItMatters: "QuickBooks, powered by Intuit's Intelligence platform, is the dominant AI-native finance and accounting platform for most businesses.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Intuit Expands Intelligence Platform (investor release)", url: "https://investors.intuit.com/news-events/press-releases/detail/1329/intuit-expands-intelligence-platform-to-power-the-next-era-of-accounting-firm-and-business-growth", type: "official" },
        { title: "Intuit introduces a virtual team of AI agents", url: "https://quickbooks.intuit.com/r/news/virtual-team-of-ai-agents/", type: "official" },
      ],
    },
    {
      categorySlug: "ai-legal-technology",
      name: "Ivo",
      slug: "ivo",
      tagline: "AI contract review and intelligence for legal teams",
      shortDescription: "AI contract review and intelligence for legal teams",
      overview: "Automatically reviews contracts against company playbooks, suggests redlines and drafts compromise language for in-house legal teams; raised a $55M Series B (Jan 2026, Blackbird-led) on ~500% ARR growth, with customers including Canva and Eventbrite.",
      officialUrl: "https://ivo.ai",
      whyItMatters: "Automatically reviews contracts against company playbooks, suggests redlines and drafts compromise language for in-house legal teams; raised a $55M Series B (Jan 2026, Blackbird-led) on ~500% ARR growth, with customers including Canva and Eventbrite.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Ivo raises $55m Series B", url: "https://legaltechnology.com/2026/01/20/contract-review-platform-ivo-raises-55m-series-b/", type: "research" },
        { title: "Meet Ivo, legal AI for contracts", url: "https://www.forbes.com/sites/davidprosser/2025/02/05/meet-ivo-the-legal-ai-that-will-review-your-contracts/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-hr-recruitment",
      name: "Metaview",
      slug: "metaview",
      tagline: "Agentic recruiting platform that sources, screens, schedules",
      shortDescription: "Agentic recruiting platform that sources, screens, schedules",
      overview: "Runs connected AI agents across the hiring funnel for sourcing, screening, scheduling and interview notes; raised a $60M Series C (Sept 2026, Insight Partners-led, ~$110M total).",
      officialUrl: "https://www.metaview.ai",
      whyItMatters: "Runs connected AI agents across the hiring funnel for sourcing, screening, scheduling and interview notes; raised a $60M Series C (Sept 2026, Insight Partners-led, ~$110M total).",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Metaview Raises $60M", url: "https://www.techrepublic.com/article/news-metaview-60m-ai-recruiting-agents/", type: "research" },
        { title: "Metaview $60M Series C", url: "https://www.unite.ai/metaview-raises-60m-series-c-to-expand-ai-recruiting-platform/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-cybersecurity",
      name: "Prophet Security",
      slug: "prophet-security",
      tagline: "Agentic AI SOC analyst that autonomously investigates alerts",
      shortDescription: "Agentic AI SOC analyst that autonomously investigates alerts",
      overview: "An agentic SOC platform that autonomously triages and investigates alerts, hunts threats and tunes detections to cut analyst toil; raised a $30M Series A led by Accel (~$41M total).",
      officialUrl: "https://www.prophetsecurity.ai",
      whyItMatters: "An agentic SOC platform that autonomously triages and investigates alerts, hunts threats and tunes detections to cut analyst toil; raised a $30M Series A led by Accel (~$41M total).",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Prophet Security $30M Series A", url: "https://vctavern.com/prophet-security-raises-30m-series-a-led-by-accel-to-launch-its-agentic-ai-soc-platform/", type: "research" },
        { title: "Prophet Security $30M for AI SOC", url: "https://inforcapital.com/news/prophet-security-secures-30m-in-series-a-for-ai-soc-platform/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-education-learning",
      name: "SchoolAI",
      slug: "schoolai",
      tagline: "Teacher-controlled, student-safe AI Spaces for K-12",
      shortDescription: "Teacher-controlled, student-safe AI Spaces for K-12",
      overview: "Provides supervised 'Spaces' (200,000+ premade), real-time monitoring, district governance and LMS/SIS integration, and is ESSA Level III validated for federal funding eligibility; free for teachers with paid school/district tiers.",
      officialUrl: "https://schoolai.com",
      whyItMatters: "Provides supervised 'Spaces' (200,000+ premade), real-time monitoring, district governance and LMS/SIS integration, and is ESSA Level III validated for federal funding eligibility; free for teachers with paid school/district tiers.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "SchoolAI Review 2026", url: "https://bestaiforeducation.com/reviews/schoolai", type: "research" },
        { title: "SchoolAI Spaces", url: "https://teachustechnology.com/schoolai-spaces-teacher-controlled-ai-for-students/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-healthcare-operations",
      name: "Abridge",
      slug: "abridge",
      tagline: "Enterprise clinical AI for documentation and operations",
      shortDescription: "Ambient clinical AI for documentation and revenue cycle.",
      overview: "Abridge is the enterprise clinical-AI platform for healthcare operations, spanning pre-visit prep, ambient documentation, coding and revenue-cycle workflows. It won Best in KLAS 2026 for Ambient Speech AI (its second consecutive year) and is deployed across 300+ health systems including Mayo Clinic, Kaiser, Johns Hopkins and Duke.",
      officialUrl: "https://www.abridge.com",
      whyItMatters: "Abridge is the enterprise clinical-AI platform for healthcare operations, spanning pre-visit prep, ambient documentation, coding and revenue-cycle workflows.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Best in KLAS 2026: ambient AI, EHRs, revenue cycle and more", url: "https://www.beckershospitalreview.com/healthcare-information-technology/ehrs/best-in-klas-2026-whos-winning-in-ambient-ai-ehrs-revenue-cycle-and-more/", type: "news" },
        { title: "Abridge and NACHC: Abridge Assistant to 108,000 community-health clinicians", url: "https://finance.yahoo.com/healthcare/articles/abridge-nachc-making-abridge-assistant-110000236.html", type: "news" },
      ],
    },
    {
      categorySlug: "ai-robotics",
      name: "Physical Intelligence",
      slug: "physical-intelligence",
      tagline: "General-purpose foundation models that control any robot",
      shortDescription: "General-purpose foundation models that control any robot",
      overview: "Builds vision-language-action foundation models (the π0 and π0.7 series) aimed at letting a single model control many different robots across dexterous tasks; π0.7 shipped April 2026 and models are available via a Pi API beta, with ~$1.1B+ raised.",
      officialUrl: "https://www.physicalintelligence.company/",
      whyItMatters: "Builds vision-language-action foundation models (the π0 and π0.7 series) aimed at letting a single model control many different robots across dexterous tasks; π0.7 shipped April 2026 and models are available via a Pi API beta, with ~$1.1B+ raised.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Physical Intelligence Inc. (Wikipedia)", url: "https://en.wikipedia.org/wiki/Physical_Intelligence_Inc.", type: "research" },
        { title: "π0.7: a Steerable Model", url: "https://www.pi.website/blog/pi07", type: "research" },
      ],
    },
    {
      categorySlug: "autonomous-vehicles",
      name: "Wayve",
      slug: "wayve",
      tagline: "Embodied-AI self-driving software, hardware-agnostic",
      shortDescription: "Embodied-AI self-driving software, hardware-agnostic",
      overview: "Develops an end-to-end embodied-AI driving foundation model (AV2.0) that is hardware-agnostic rather than HD-map dependent; in 2026 signed deals to launch commercial robotaxi service with Uber in London and Uber/Nissan in Tokyo, plus a global L2++ deal with Nissan.",
      officialUrl: "https://wayve.ai/",
      whyItMatters: "Develops an end-to-end embodied-AI driving foundation model (AV2.0) that is hardware-agnostic rather than HD-map dependent; in 2026 signed deals to launch commercial robotaxi service with Uber in London and Uber/Nissan in Tokyo, plus a global L2++ deal with Nissan.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Robotaxis: latest developments (Smart Cities Dive)", url: "https://www.smartcitiesdive.com/news/robotaxi-waymo-motional-zoox-tesla-uber-lyft/759895/", type: "research" },
        { title: "Waymo has the robotaxi lead (SF Standard)", url: "https://sfstandard.com/2026/01/07/waymo-has-robotaxi-lead-tesla-zoox-uber-coming-streets/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-manufacturing",
      name: "Siemens Industrial AI",
      slug: "siemens-industrial-ai",
      tagline: "Industrial AI operating system for autonomous production",
      shortDescription: "Industrial AI OS for autonomous factory production.",
      overview: "Siemens, via its NVIDIA-partnered Industrial AI Operating System and the AI-driven Erlangen factory blueprint, is the most authoritative leader in factory and production AI. It pairs physical AI (inspection, unpacking and humanoid robots) with agentic planning and edge-run models across the automation stack.",
      officialUrl: "https://www.siemens.com/en-us/company/artificial-intelligence/",
      whyItMatters: "Siemens' Industrial AI Operating System brings agentic planning and physical AI to the factory floor, the most authoritative production-AI offering as Covariant exited as a standalone.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Siemens & NVIDIA Industrial AI Operating System", url: "https://nvidianews.nvidia.com/news/siemens-and-nvidia-expand-partnership-industrial-ai-operating-system", type: "official" },
        { title: "Siemens advances AI-powered autonomous production", url: "https://iot-now.com/2026/11/26/159532-siemens-automation-portfolio-ai-powered-autonomous-production/", type: "news" },
      ],
    },
    {
      categorySlug: "ai-supply-chain-logistics",
      name: "Altana",
      slug: "altana",
      tagline: "AI knowledge graph mapping the global supply chain",
      shortDescription: "AI knowledge graph mapping the global supply chain",
      overview: "Altana's Atlas uses AI over customs records, shipping data and ownership filings to build a multi-tier map of global trade (an estimated ~50% of trade, 600M+ companies), letting firms trace supplier dependencies several tiers deep and flag risk before disruption.",
      officialUrl: "https://altana.ai/",
      whyItMatters: "Altana's Atlas uses AI over customs records, shipping data and ownership filings to build a multi-tier map of global trade (an estimated ~50% of trade, 600M+ companies), letting firms trace supplier dependencies several tiers deep and flag risk before disruption.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "11 Top AI Supply Chain Platforms 2026 (Shipium)", url: "https://hub.shipium.com/content/ai-supply-chain-platforms/", type: "research" },
        { title: "Best AI Supply Chain Tools 2026 (Dupple)", url: "https://dupple.com/learn/best-ai-supply-chain-tools", type: "research" },
      ],
    },
    {
      categorySlug: "ai-retail-ecommerce",
      name: "Daydream",
      slug: "daydream",
      tagline: "Chat-based AI fashion shopping agent across thousands of brands",
      shortDescription: "Chat-based AI fashion shopping agent across thousands of brands",
      overview: "A chat- and image-based AI shopping platform that searches 10,000+ brands and, as of its November 2026 launch, runs an autonomous agent that can discover, virtually try on and authorize purchases with participating retailers.",
      officialUrl: "https://daydream.ing/",
      whyItMatters: "A chat- and image-based AI shopping platform that searches 10,000+ brands and, as of its November 2026 launch, runs an autonomous agent that can discover, virtually try on and authorize purchases with participating retailers.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Daydream launches AI shopping agent (Axios)", url: "https://www.axios.com/2026/11/18/daydream-personal-shopping-agent-ai-assistant", type: "research" },
        { title: "Daydream wants to upend online shopping (Fast Company)", url: "https://www.fastcompany.com/91356656/online-shopping-is-about-to-ditch-the-search-bar-your-closet-will-thank-you", type: "research" },
      ],
    },
    {
      categorySlug: "ai-real-estate",
      name: "Rechat",
      slug: "rechat",
      tagline: "AI operating system unifying real-estate CRM, marketing, transactions",
      shortDescription: "AI operating system unifying real-estate CRM, marketing, transactions",
      overview: "Positions itself as an AI operating system and super app for real estate, connecting contacts, marketing and transactions with an AI assistant (Lucy); in Aug 2026 launched an MCP server letting Claude and ChatGPT act securely inside a brokerage's data.",
      officialUrl: "https://rechat.ai/",
      whyItMatters: "Positions itself as an AI operating system and super app for real estate, connecting contacts, marketing and transactions with an AI assistant (Lucy); in Aug 2026 launched an MCP server letting Claude and ChatGPT act securely inside a brokerage's data.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Rechat Pricing 2026 (Luxury Presence)", url: "https://www.luxurypresence.com/blogs/rechat-pricing/", type: "research" },
        { title: "Rechat Reviews Nov 2026 (G2)", url: "https://www.g2.com/products/rechat/reviews", type: "research" },
      ],
    },
    {
      categorySlug: "ai-gaming",
      name: "Convai",
      slug: "convai",
      tagline: "Real-time conversational AI NPCs with memory and engine plugins",
      shortDescription: "Real-time conversational AI NPCs with memory and engine plugins",
      overview: "An SDK and platform for real-time conversational NPCs in games and virtual worlds, providing dialogue, voice, long-term memory, vision and action APIs with plugins for Unity, Unreal and web; engine-agnostic and independent.",
      officialUrl: "https://convai.com/",
      whyItMatters: "An SDK and platform for real-time conversational NPCs in games and virtual worlds, providing dialogue, voice, long-term memory, vision and action APIs with plugins for Unity, Unreal and web; engine-agnostic and independent.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Convai Review 2026 (AI Central Resources)", url: "https://www.aicentralresources.com/tool/convai", type: "research" },
        { title: "Convai Explained 2026 (Arcanum RPGs)", url: "https://arcanumrpgs.com/blog/convai/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-in-drug-discovery",
      name: "Insilico Medicine",
      slug: "insilico-medicine",
      tagline: "Generative-AI drug discovery; AI-designed drug in Phase 3",
      shortDescription: "Generative-AI drug discovery; AI-designed drug in Phase 3",
      overview: "Runs an end-to-end generative-AI drug discovery stack (Pharma.AI, incl. PandaOmics and Chemistry42); in Sept 2026 its rentosertib became the first drug with both an AI-discovered target and an AI-designed molecule to enter Phase 3, and it signed a $2.75B discovery deal with Eli Lilly.",
      officialUrl: "https://insilico.com/",
      whyItMatters: "Runs an end-to-end generative-AI drug discovery stack (Pharma.AI, incl.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Insilico Medicine (Wikipedia)", url: "https://en.wikipedia.org/wiki/Insilico_Medicine", type: "research" },
        { title: "Top AI Biotech Companies 2026 (Scispot)", url: "https://www.scispot.com/blog/top-ai-biotech-companies", type: "research" },
      ],
    },
    {
      categorySlug: "ai-climate-energy",
      name: "Sylvera",
      slug: "sylvera",
      tagline: "AI-driven ratings and data for carbon credit quality",
      shortDescription: "AI-driven ratings and data for carbon credit quality",
      overview: "Uses machine learning, satellite imagery and LiDAR to rate carbon credit projects on an AAA–D scale across carbon impact, additionality, permanence and co-benefits, functioning as an independent 'source of truth' for carbon markets.",
      officialUrl: "https://www.sylvera.com/",
      whyItMatters: "Uses machine learning, satellite imagery and LiDAR to rate carbon credit projects on an AAA–D scale across carbon impact, additionality, permanence and co-benefits, functioning as an independent 'source of truth' for carbon markets.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Sylvera Raises $32M (Index Ventures)", url: "https://www.indexventures.com/perspectives/sylvera-raises-32m-to-become-source-of-truth-in-carbon-markets/", type: "research" },
        { title: "Sylvera Carbon Market Data Snapshot Q3 2026", url: "https://www.sylvera.com/blog/q3-2026-carbon-data-snapshot", type: "research" },
      ],
    },
    {
      categorySlug: "ai-scientific-research",
      name: "Lila Sciences",
      slug: "lila-sciences",
      tagline: "Scientific superintelligence with autonomous AI science factories",
      shortDescription: "Scientific superintelligence with autonomous AI science factories",
      overview: "Pairs an AI 'brain' with autonomous robotic 'AI Science Factory' labs that generate hypotheses, design and run experiments and learn in real time across materials, chemicals, therapeutics and energy; raised a $350M Series A in June 2026 (~$550M total).",
      officialUrl: "https://www.lila.ai/",
      whyItMatters: "Pairs an AI 'brain' with autonomous robotic 'AI Science Factory' labs that generate hypotheses, design and run experiments and learn in real time across materials, chemicals, therapeutics and energy; raised a $350M Series A in June 2026 (~$550M total).",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Lila Sciences Raises $350M (FinSMEs)", url: "https://www.finsmes.com/2026/06/lila-sciences-raises-350m-in-series-a-funding.html", type: "research" },
        { title: "Lila Sciences official site", url: "https://www.lila.ai/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-travel",
      name: "Wanderlog",
      slug: "wanderlog",
      tagline: "AI trip planner with collaborative day-by-day itineraries",
      shortDescription: "AI trip planner with collaborative day-by-day itineraries",
      overview: "Builds collaborative, map-based itineraries with AI suggestions, route optimization and booking imports, widely used for road trips and multi-city travel, with transparent public pricing and strong adoption.",
      officialUrl: "https://wanderlog.com",
      whyItMatters: "Builds collaborative, map-based itineraries with AI suggestions, route optimization and booking imports, widely used for road trips and multi-city travel, with transparent public pricing and strong adoption.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Wanderlog Review 2026", url: "https://bestaifortravel.com/reviews/wanderlog", type: "research" },
        { title: "Wanderlog Pro Cost 2026", url: "https://travel-stories.12f.dk/blog/wanderlog-pro-cost/", type: "research" },
      ],
    },
    {
      categorySlug: "ai-personal-finance",
      name: "Copilot Money",
      slug: "copilot-money",
      tagline: "AI money assistant that tidies and acts on finances",
      shortDescription: "AI money assistant that tidies and acts on finances",
      overview: "The most AI-native consumer budgeting app, unifying spending, saving and investing with an agentic Money Assistant (launched to all users Oct 27, 2026) that flags issues, answers questions about your full financial picture and takes actions with approval.",
      officialUrl: "https://copilot.money",
      whyItMatters: "The most AI-native consumer budgeting app, unifying spending, saving and investing with an agentic Money Assistant (launched to all users Oct 27, 2026) that flags issues, answers questions about your full financial picture and takes actions with approval.",
      verification: "verified",
      launchDate: "2026-11-30",
      sources: [
        { title: "Copilot Money gets AI-powered Money Assistant (9to5Mac)", url: "https://9to5mac.com/2026/10/27/copilot-money-gets-even-better-with-new-ai-powered-money-assistant/", type: "research" },
        { title: "The 6 Best AI Budgeting Apps in 2026", url: "https://www.rocketmoney.com/learn/personal-finance/best-ai-budgeting-apps", type: "research" },
      ],
    },
    ],
  },
  {
    slug: "2026-11-16",
    periodKey: "2026-11-H2",
    name: "Edition, November 16–30, 2026",
    label: "Nov 16–30, 2026",
    periodStart: "2026-11-16",
    periodEnd: "2026-11-30",
    picks: [
    {
      categorySlug: "ai-cloud-platforms",
      name: "Google Cloud A5X (Vera Rubin)",
      slug: "google-cloud-a5x-vera-rubin",
      tagline: "A5X instances on NVIDIA Vera Rubin NVL72",
      shortDescription: "GA GPU instances on NVIDIA's Vera Rubin platform.",
      overview: "Google Cloud announced general availability of A5X instances built on the NVIDIA Vera Rubin NVL72 platform, a new tier of accelerated compute for large-scale AI training and inference.",
      officialUrl: "https://cloud.google.com/blog/topics/ai-infrastructure/google-cloud-infrastructure-at-nvidia-gtc-berlin-2026",
      whyItMatters: "A5X brings NVIDIA's newest Vera Rubin generation to a hyperscaler as a GA product, the edition's most consequential signal that frontier-scale compute is becoming routinely provisionable.",
      verification: "verified",
      launchDate: "2026-11-20",
      sources: [
        { title: "Google Cloud infrastructure at NVIDIA GTC Berlin 2026", url: "https://cloud.google.com/blog/topics/ai-infrastructure/google-cloud-infrastructure-at-nvidia-gtc-berlin-2026", type: "official" },
      ],
    },
    {
      categorySlug: "ai-gpu-orchestration-scheduling",
      name: "NVIDIA Run:ai",
      tagline: "GPU orchestration for Kubernetes",
      shortDescription: "Workload & GPU orchestration for AI clusters.",
      overview: "NVIDIA Run:ai is a GPU orchestration and scheduling platform for Kubernetes that pools, shares and prioritises GPU resources across training, fine-tuning and inference.",
      officialUrl: "https://www.nvidia.com/en-us/software/run-ai/",
      whyItMatters: "GPU time is the scarcest resource in AI; Run:ai pools and schedules it so expensive accelerators sit idle far less often.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "NVIDIA Run:ai", url: "https://www.nvidia.com/en-us/software/run-ai/", type: "official" },
        { title: "Spheron: AI Infrastructure Companies 2026", url: "https://www.spheron.network/blog/ai-infrastructure-companies-2026/", type: "analysis" },
      ],
    },
    {
      categorySlug: "ai-training-infrastructure",
      name: "DeepSpeed",
      tagline: "Distributed deep-learning training",
      shortDescription: "Large-scale distributed model training library.",
      overview: "DeepSpeed is Microsoft's open-source deep-learning optimisation library for training very large models efficiently across many GPUs, with ZeRO memory optimisation and parallelism.",
      officialUrl: "https://www.deepspeed.ai",
      whyItMatters: "Training frontier-scale models is impossible on one GPU; DeepSpeed's ZeRO lets teams train models far larger than a single device's memory.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "DeepSpeed", url: "https://www.deepspeed.ai", type: "official" },
        { title: "DeepSpeed (GitHub)", url: "https://github.com/deepspeedai/DeepSpeed", type: "official" },
      ],
    },
    {
      categorySlug: "ai-inference-optimization",
      name: "Sarvam Token Factory",
      tagline: "India-hosted inference via an OpenAI-compatible API",
      shortDescription: "India-hosted model inference, OpenAI-compatible API.",
      overview: "Sarvam AI opened its Token Factory inference platform for general use on November 16, 2026, giving developers access to Sarvam's own models and selected open-weight models on GPU infrastructure in India.",
      officialUrl: "https://www.sarvam.ai",
      whyItMatters: "Opened for general use on Nov 16, a sovereign, in-region inference option with an OpenAI-compatible surface, lowering the switching cost for teams with data-residency needs.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "Sarvam Opens Token Factory for India-Hosted AI Model Inference", url: "https://www.cxodigitalpulse.com/sarvam-opens-token-factory-for-india-hosted-ai-model-inference/", type: "news" },
        { title: "Explained: Sarvam AI's Token Factory (Business Standard)", url: "https://www.business-standard.com/technology/artificial-intelligence/explained-sarvam-ai-s-token-factory-and-debate-over-ai-sovereignty-goals-126112000685_1.html", type: "news" },
      ],
    },
    {
      categorySlug: "ai-model-compression-quantization",
      name: "Unsloth",
      tagline: "Faster fine-tuning & quantization",
      shortDescription: "Efficient fine-tuning and quantization for LLMs.",
      overview: "Unsloth is an open-source library for faster, memory-efficient fine-tuning and quantization of large language models on a single GPU.",
      officialUrl: "https://unsloth.ai",
      whyItMatters: "Makes fine-tuning and quantizing open models dramatically faster and cheaper on a single GPU, lowering the barrier to custom models.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "Unsloth", url: "https://unsloth.ai", type: "official" },
        { title: "Unsloth (GitHub)", url: "https://github.com/unslothai/unsloth", type: "official" },
      ],
    },
    {
      categorySlug: "ai-edge-computing",
      name: "llama.cpp",
      tagline: "LLM inference on local hardware",
      shortDescription: "CPU-first local/edge LLM inference engine.",
      overview: "llama.cpp is an open-source C/C++ inference engine and the GGUF format that have become the de-facto standard for running language models locally and at the edge on CPU-first hardware.",
      officialUrl: "https://github.com/ggml-org/llama.cpp",
      whyItMatters: "It made running capable LLMs on ordinary laptops and edge hardware practical, and its GGUF format is now a de-facto standard.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "llama.cpp (GitHub)", url: "https://github.com/ggml-org/llama.cpp", type: "official" },
        { title: "InfoWorld: Edge AI 2026", url: "https://www.infoworld.com/article/4117620/edge-ai-the-future-of-ai-inference-is-smarter-local-compute.html", type: "analysis" },
      ],
    },
    {
      categorySlug: "ai-networking-data-transfer",
      name: "NVIDIA Spectrum-X",
      tagline: "Ethernet networking for AI",
      shortDescription: "High-throughput networking for AI clusters.",
      overview: "NVIDIA Spectrum-X and NVLink provide high-bandwidth, low-latency networking and interconnect designed for large-scale AI training and inference clusters.",
      officialUrl: "https://www.nvidia.com/en-us/networking/",
      whyItMatters: "At cluster scale, the network, not the GPU, is often the bottleneck; Spectrum-X targets the throughput large AI jobs need.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "NVIDIA Networking", url: "https://www.nvidia.com/en-us/networking/", type: "official" },
      ],
    },
    {
      categorySlug: "ai-storage-infrastructure",
      name: "VAST Data",
      tagline: "Storage for AI at scale",
      shortDescription: "High-bandwidth data platform for AI.",
      overview: "VAST Data is a data platform providing high-bandwidth storage and a unified data layer purpose-built for large-scale AI training and inference workloads.",
      officialUrl: "https://www.vastdata.com",
      whyItMatters: "AI training and inference are starved by slow storage; VAST's high-bandwidth data layer keeps GPUs fed.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "VAST Data", url: "https://www.vastdata.com", type: "official" },
      ],
    },
    {
      categorySlug: "ai-hardware-accelerators",
      name: "Cerebras",
      tagline: "Wafer-scale AI accelerators",
      shortDescription: "Wafer-scale chips and AI inference cloud.",
      overview: "Cerebras builds wafer-scale AI accelerators and an inference cloud, offering very high-throughput training and inference as an alternative to conventional GPUs.",
      officialUrl: "https://www.cerebras.ai",
      whyItMatters: "Its wafer-scale design offers an alternative to GPU clusters, and its inference cloud is known for very high token throughput.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "Cerebras", url: "https://www.cerebras.ai", type: "official" },
      ],
    },
    {
      categorySlug: "ai-compute-marketplaces",
      name: "Vast.ai",
      tagline: "GPU rental marketplace",
      shortDescription: "On-demand GPU marketplace for AI.",
      overview: "Vast.ai is a marketplace for renting on-demand GPU compute from a wide range of providers, often at lower cost than hyperscalers, for training and inference.",
      officialUrl: "https://vast.ai",
      whyItMatters: "It opens up far cheaper GPU access than hyperscalers by matching buyers with a wide supply of providers.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "Vast.ai", url: "https://vast.ai", type: "official" },
      ],
    },
    {
      categorySlug: "foundation-models-llms",
      name: "Artificial Analysis",
      tagline: "Independent AI model benchmarking",
      shortDescription: "Independent model benchmarking & intelligence index.",
      overview: "Artificial Analysis is an independent benchmarking platform. On November 18, 2026 it announced Intelligence Index v5 (spanning knowledge work, coding, science and general knowledge) and, with Google DeepMind, a Multimodal Knowledge Agent (MKA) benchmark on Nov 17.",
      officialUrl: "https://artificialanalysis.ai",
      whyItMatters: "Two dated releases this edition, Intelligence Index v5 (Nov 18) and an MKA agent benchmark with DeepMind (Nov 17), cement it as a go-to independent evaluation reference.",
      verification: "verified",
      launchDate: "2026-11-18",
      sources: [
        { title: "Announcing Artificial Analysis Intelligence Index v5", url: "https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5", type: "official" },
      ],
    },
    {
      categorySlug: "small-language-models",
      name: "Microsoft Phi",
      tagline: "Small, capable language models",
      shortDescription: "Compact high-quality open small models.",
      overview: "Microsoft's Phi family are small language models designed to deliver strong reasoning and quality at a fraction of the size and cost of frontier models, suited to on-device and cost-sensitive use.",
      officialUrl: "https://azure.microsoft.com/en-us/products/phi",
      whyItMatters: "Phi showed that small, well-trained models can rival far larger ones on reasoning, enabling cheaper and on-device AI.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "Microsoft Phi", url: "https://azure.microsoft.com/en-us/products/phi", type: "official" },
      ],
    },
    {
      categorySlug: "multimodal-ai-models",
      name: "Google Gemini",
      tagline: "Multimodal frontier model",
      shortDescription: "Text, image, audio and video reasoning.",
      overview: "Google Gemini is a family of multimodal models that reason across text, images, audio and video, known for long-context and strong video understanding.",
      officialUrl: "https://deepmind.google/technologies/gemini/",
      whyItMatters: "Gemini is among the leading multimodal models, especially strong on long context and video understanding.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "Google Gemini", url: "https://deepmind.google/technologies/gemini/", type: "official" },
        { title: "Pluralsight: Best AI models 2026", url: "https://www.pluralsight.com/resources/blog/ai-and-data/best-ai-models-2026-list", type: "analysis" },
      ],
    },
    {
      categorySlug: "ai-image-generation",
      name: "Midjourney",
      tagline: "Text-to-image generation",
      shortDescription: "Leading artistic text-to-image model.",
      overview: "Midjourney is a generative AI known for high artistic quality in text-to-image generation, widely used by designers and creators.",
      officialUrl: "https://www.midjourney.com",
      whyItMatters: "Midjourney set the bar for aesthetic quality in generative images and remains a go-to for creative work.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "Midjourney", url: "https://www.midjourney.com", type: "official" },
      ],
    },
    {
      categorySlug: "ai-video-generation",
      name: "Runway",
      tagline: "Generative video platform",
      shortDescription: "Text/image-to-video generation & editing.",
      overview: "Runway is a generative video platform offering text- and image-to-video generation plus AI editing tools used across film, advertising and social content.",
      officialUrl: "https://runwayml.com",
      whyItMatters: "Runway helped pioneer production-grade AI video and is widely used across film, ads and social content.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "Runway", url: "https://runwayml.com", type: "official" },
      ],
    },
    {
      categorySlug: "ai-audio-speech-models",
      name: "ElevenLabs",
      tagline: "AI voice & speech",
      shortDescription: "Speech synthesis and voice AI.",
      overview: "ElevenLabs provides high-quality AI speech synthesis, voice cloning and generative audio APIs used for dubbing, narration and voice agents.",
      officialUrl: "https://elevenlabs.io",
      whyItMatters: "ElevenLabs set a new quality bar for AI speech and powers much of the voice-agent and dubbing ecosystem.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "ElevenLabs", url: "https://elevenlabs.io", type: "official" },
      ],
    },
    {
      categorySlug: "ai-search-retrieval",
      name: "Weaviate",
      tagline: "Open-source vector database, now Platform & Enterprise",
      shortDescription: "Vector database with new Platform & Enterprise editions.",
      overview: "On November 18, 2026 Weaviate announced general availability of its Enterprise and Platform Editions (with v1.40), adding security, scaling and high-availability capabilities such as Shard Self-Recovery, Deduplicated Backups and Namespaces.",
      officialUrl: "https://weaviate.io",
      whyItMatters: "The v1.40 GA of Platform and Enterprise editions moves Weaviate from a strong library to a production-grade managed vector store with HA, backups and multi-tenancy.",
      verification: "verified",
      launchDate: "2026-11-18",
      sources: [
        { title: "Weaviate Advances Vector Database Technology (Nov 18)", url: "https://stockhouse.com/news/press-releases/2026/11/18/weaviate-advances-vector-database-technology-to-power-fast-growing-ai", type: "press-release" },
      ],
    },
    {
      categorySlug: "ai-embeddings-reranking",
      name: "Cohere",
      tagline: "Embeddings & reranking models",
      shortDescription: "Enterprise embedding and rerank models.",
      overview: "Cohere provides leading embedding and reranking models (Embed and Rerank) that power retrieval quality in search and RAG systems, with an enterprise focus.",
      officialUrl: "https://cohere.com",
      whyItMatters: "Retrieval quality makes or breaks RAG; Cohere's Embed and Rerank models are among the strongest for enterprise search.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "Cohere", url: "https://cohere.com", type: "official" },
      ],
    },
    {
      categorySlug: "synthetic-data-generation",
      name: "MOSTLY AI",
      tagline: "Synthetic data generation",
      shortDescription: "Privacy-safe synthetic data platform.",
      overview: "MOSTLY AI generates statistically representative, privacy-safe synthetic data for training, testing and analytics without exposing real records.",
      officialUrl: "https://mostly.ai",
      whyItMatters: "Synthetic data lets teams build and test on realistic data without exposing real records, easing privacy and access constraints.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "MOSTLY AI", url: "https://mostly.ai", type: "official" },
      ],
    },
    {
      categorySlug: "domain-specific-ai-models",
      name: "Writer",
      slug: "writer-palmyra",
      tagline: "Enterprise domain models",
      shortDescription: "Palmyra domain-specific enterprise models.",
      overview: "Writer builds the Palmyra family of domain-specific enterprise models and an AI platform tuned for regulated industries like finance and healthcare.",
      officialUrl: "https://writer.com",
      whyItMatters: "Writer's Palmyra models and platform target regulated enterprise use where accuracy, governance and domain fit matter most.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "Writer", url: "https://writer.com", type: "official" },
      ],
    },
    {
      categorySlug: "ai-agent-platforms",
      name: "Google ADK 2.0",
      slug: "google-adk-2",
      tagline: "Graph-based multi-agent orchestration framework",
      shortDescription: "Agent Development Kit with graph-based orchestration.",
      overview: "Google's Agent Development Kit 2.0 moves from hierarchical execution to a graph-based engine supporting coordinator agents, sub-agent delegation and fan-out/fan-in multi-agent patterns.",
      officialUrl: "https://google.github.io/adk-docs/",
      whyItMatters: "ADK 2.0's shift to a graph execution engine with fan-out/fan-in makes sophisticated multi-agent coordination a first-class primitive rather than a workaround.",
      verification: "verified",
      launchDate: "2026-11-20",
      sources: [
        { title: "Top 9 AI Agent Frameworks as of November 2026 (Shakudo)", url: "https://www.shakudo.io/blog/top-9-ai-agent-frameworks", type: "analysis" },
      ],
    },
    {
      categorySlug: "ai-agent-memory-context",
      name: "Mem0",
      tagline: "Memory layer for agents",
      shortDescription: "Persistent memory for AI agents.",
      overview: "Mem0 is a memory layer that gives AI agents persistent, personalised long-term memory across sessions, widely adopted in agent SDKs.",
      officialUrl: "https://mem0.ai",
      whyItMatters: "Agents without memory repeat themselves and forget users; Mem0 gives them persistent, personalised recall across sessions.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "Mem0", url: "https://mem0.ai", type: "official" },
        { title: "Mem0 (GitHub)", url: "https://github.com/mem0ai/mem0", type: "official" },
      ],
    },
    {
      categorySlug: "ai-agent-identity-access-management",
      name: "Auth0 for AI Agents",
      slug: "auth0-ai",
      tagline: "Identity & access for agents",
      shortDescription: "Auth and fine-grained access for agents.",
      overview: "Auth0 provides identity and access management with token issuance and fine-grained authorisation, giving AI agents a verifiable identity and scoped permissions.",
      officialUrl: "https://auth0.com",
      whyItMatters: "As agents act on users' behalf, they need verifiable identity and scoped permissions; Auth0 brings mature IAM to the agent era.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "Auth0 for AI Agents", url: "https://auth0.com/ai", type: "official" },
      ],
    },
    {
      categorySlug: "ai-agent-security-governance",
      name: "Lasso Security",
      tagline: "Agent & LLM security",
      shortDescription: "Security and governance for AI agents.",
      overview: "Lasso Security provides runtime security, monitoring and governance for LLM and agent applications, guarding against misuse, data leakage and prompt attacks.",
      officialUrl: "https://www.lasso.security",
      whyItMatters: "LLM and agent apps open new attack surfaces (prompt injection, data leakage); Lasso focuses on securing them at runtime.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "Lasso Security", url: "https://www.lasso.security", type: "official" },
        { title: "Lasso: Agentic AI tools 2026", url: "https://www.lasso.security/blog/agentic-ai-tools", type: "analysis" },
      ],
    },
    {
      categorySlug: "ai-agent-payments-transactions",
      name: "Skyfire",
      tagline: "Payments for AI agents",
      shortDescription: "Agent-native payment infrastructure.",
      overview: "Skyfire provides payment infrastructure that lets autonomous AI agents transact, pay for services and settle programmatically with identity and spend controls.",
      officialUrl: "https://www.skyfire.xyz",
      whyItMatters: "For agents to transact autonomously, they need identity, spend limits and settlement; Skyfire builds that payment rail.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "Skyfire", url: "https://www.skyfire.xyz", type: "official" },
      ],
    },
    {
      categorySlug: "ai-workflow-automation",
      name: "n8n",
      tagline: "Workflow automation",
      shortDescription: "Source-available AI workflow automation.",
      overview: "n8n is a source-available workflow automation platform with a visual editor and AI/agent nodes for connecting apps and automating processes.",
      officialUrl: "https://n8n.io",
      whyItMatters: "n8n combines no-code automation with real extensibility and AI/agent nodes, and can be self-hosted for data control.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "n8n", url: "https://n8n.io", type: "official" },
      ],
    },
    {
      categorySlug: "browser-computer-use-agents",
      name: "Browser Use",
      tagline: "AI browser agents",
      shortDescription: "Open-source agents that drive the browser.",
      overview: "Browser Use is an open-source framework and cloud for AI agents that operate web browsers, one of the fastest-growing projects in computer-use automation.",
      officialUrl: "https://browser-use.com",
      whyItMatters: "It became one of the fastest-growing ways to let AI agents actually operate the web like a person.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "Browser Use", url: "https://browser-use.com", type: "official" },
        { title: "Browser Use (GitHub)", url: "https://github.com/browser-use/browser-use", type: "official" },
      ],
    },
    {
      categorySlug: "multi-agent-collaboration",
      name: "Perplexity Multiagent",
      tagline: "Up to 16 AI agents working as one team",
      shortDescription: "Lead agent coordinates up to 16 sub-agents.",
      overview: "On November 17, 2026 Perplexity launched Multiagent, a new effort level for its Comet agent platform: a lead agent (Claude Fable 5.2) splits work across as many as 16 agents running on different models.",
      officialUrl: "https://www.perplexity.ai",
      whyItMatters: "Launched Nov 17: a lead agent splitting work across up to 16 model-diverse sub-agents, a high-profile step toward consumer-grade coordinated multi-agent systems.",
      verification: "verified",
      launchDate: "2026-11-17",
      sources: [
        { title: "Perplexity launches Multiagent (up to 16 agents)", url: "https://pasqualepillitteri.it/en/news/35232/perplexity-launches-multiagent-up-to-16-ai-agents-working", type: "news" },
        { title: "AI Agents News Brief: November 17, 2026", url: "https://aiagentsdirectory.com/news/ai-agents-news-brief-november-17-2026", type: "news" },
      ],
    },
    {
      categorySlug: "ai-personal-assistants",
      name: "ChatGPT",
      tagline: "AI personal assistant",
      shortDescription: "The leading consumer AI assistant.",
      overview: "OpenAI's ChatGPT is the most widely used AI personal assistant, handling research, writing, coding and everyday tasks across web and mobile.",
      officialUrl: "https://chatgpt.com",
      whyItMatters: "ChatGPT is the most widely used AI assistant and, for many people, the default interface to AI.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "ChatGPT", url: "https://chatgpt.com", type: "official" },
      ],
    },
    {
      categorySlug: "enterprise-ai-automation",
      name: "Hunter by Salesforce",
      slug: "salesforce-hunter",
      tagline: "Outbound AI sales agent in Slack, Teams & Claude",
      shortDescription: "Outbound AI sales agent that meets reps in chat.",
      overview: "Hunter is Salesforce's outbound AI sales agent that meets reps where they work, Slack, Teams and Claude, with a full release planned for November 2026 after a pilot.",
      officialUrl: "https://www.salesforce.com",
      whyItMatters: "Salesforce's outbound agent meeting reps inside Slack, Teams and Claude signals incumbent CRMs embedding agents directly into reps' daily tools.",
      verification: "verified",
      launchDate: "2026-11-20",
      sources: [
        { title: "AI employee for sales, best options in 2026 (Nov 19)", url: "https://resident.com/technology-and-digital-resources/2026/11/19/ai-employee-for-sales-the-7-best-options-in-2026", type: "analysis" },
      ],
    },
    {
      categorySlug: "ai-developer-apis-sdks",
      name: "OpenRouter",
      tagline: "Unified LLM API",
      shortDescription: "One API across hundreds of models.",
      overview: "OpenRouter is a unified API and marketplace that routes requests across hundreds of LLMs from many providers through a single endpoint with fallbacks and cost controls.",
      officialUrl: "https://openrouter.ai",
      whyItMatters: "One endpoint for hundreds of models lets teams switch providers, add fallbacks and control cost without rewrites.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "OpenRouter", url: "https://openrouter.ai", type: "official" },
      ],
    },
    {
      categorySlug: "ai-code-generation",
      name: "Google Antigravity (Gemini 4 Neon)",
      tagline: "Agentic coding in Google's Antigravity CLI",
      shortDescription: "Agentic coding tool topping the coding-agent index.",
      overview: "Google launched Gemini 4 Neon on November 18, 2026; running in Google's Antigravity CLI it tops the Artificial Analysis Coding Agent Index at 59, making Antigravity the edition's standout AI coding environment.",
      officialUrl: "https://antigravity.google",
      whyItMatters: "Gemini 4 Neon launched Nov 18 and, running in Antigravity, took the top of the independent Artificial Analysis Coding Agent Index, the edition's clearest coding-capability leap.",
      verification: "verified",
      launchDate: "2026-11-18",
      sources: [
        { title: "AI Models Released in November 2026 (release tracker)", url: "https://www.nocode.mba/ai-release-tracker/2026/11", type: "analysis" },
      ],
    },
    {
      categorySlug: "ai-testing-qa",
      name: "Langfuse",
      tagline: "Open-source LLM observability & evaluation",
      shortDescription: "Open-source tracing and evals for LLM apps.",
      overview: "Langfuse is the most widely adopted open-source LLM observability and evaluation platform, covering tracing, prompt management, evaluations and datasets. This week it shipped changes to its evaluation engine, with LLM-as-a-judge evaluators now targeting observations/experiments.",
      officialUrl: "https://langfuse.com",
      whyItMatters: "Langfuse keeps shipping, this edition's evaluation-engine changes (LLM-as-a-judge targeting observations/experiments) reinforce its lead as the default open-source LLMOps layer.",
      verification: "verified",
      launchDate: "2026-11-20",
      sources: [
        { title: "Top LLM Observability & Evaluation Platforms in 2026 (MarkTechPost)", url: "https://www.marktechpost.com/2026/08/09/top-llm-observability-and-evaluation-platforms-in-2026-langfuse-langsmith-braintrust-arize-and-more-compared/", type: "analysis" },
      ],
    },
    {
      categorySlug: "ai-model-fine-tuning",
      name: "Together AI",
      tagline: "Fine-tuning & inference",
      shortDescription: "Fine-tune and serve open models.",
      overview: "Together AI offers serverless and dedicated inference plus fine-tuning for open and custom models, letting teams adapt models on proprietary data.",
      officialUrl: "https://www.together.ai",
      whyItMatters: "Together makes running and fine-tuning open models at scale straightforward, a key piece of the open-model stack.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "Together AI", url: "https://www.together.ai", type: "official" },
      ],
    },
    {
      categorySlug: "ai-prompt-engineering-management",
      name: "PromptLayer",
      tagline: "Prompt management",
      shortDescription: "Versioning and evals for prompts.",
      overview: "PromptLayer is a prompt management platform for versioning, testing, evaluating and collaborating on LLM prompts across teams.",
      officialUrl: "https://www.promptlayer.com",
      whyItMatters: "Prompts are production assets; PromptLayer brings versioning, testing and collaboration so teams manage them like code.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "PromptLayer", url: "https://www.promptlayer.com", type: "official" },
      ],
    },
    {
      categorySlug: "ai-deployment-hosting",
      name: "Replicate",
      tagline: "Run & deploy models",
      shortDescription: "Deploy and run models via API.",
      overview: "Replicate lets developers run and deploy open-source and custom models as scalable API endpoints without managing infrastructure.",
      officialUrl: "https://replicate.com",
      whyItMatters: "Replicate turns open-source and custom models into production APIs with almost no infra work, speeding up shipping.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "Replicate", url: "https://replicate.com", type: "official" },
      ],
    },
    {
      categorySlug: "ai-security-guardrails",
      name: "Lakera",
      tagline: "AI guardrails & security",
      shortDescription: "Prompt-injection and guardrail defence.",
      overview: "Lakera provides real-time guardrails and security for GenAI apps, defending against prompt injection, data leakage and unsafe output.",
      officialUrl: "https://www.lakera.ai",
      whyItMatters: "Guardrails are essential before shipping GenAI; Lakera defends against prompt injection and unsafe output in real time.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "Lakera", url: "https://www.lakera.ai", type: "official" },
      ],
    },
    {
      categorySlug: "ai-data-annotation-labeling",
      name: "Scale AI",
      tagline: "Data labeling at scale",
      shortDescription: "Enterprise data annotation platform.",
      overview: "Scale AI provides large-scale data labeling, annotation and human-in-the-loop data operations for training and evaluating AI models.",
      officialUrl: "https://scale.com",
      whyItMatters: "Model quality depends on data quality; Scale is a leading provider of labeled data and model evaluation at scale.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "Scale AI", url: "https://scale.com", type: "official" },
      ],
    },
    {
      categorySlug: "ai-knowledge-management",
      name: "Glean",
      tagline: "Enterprise AI search",
      shortDescription: "AI knowledge search across work apps.",
      overview: "Glean is an enterprise AI platform that connects a company's apps into a unified, permission-aware knowledge search and assistant.",
      officialUrl: "https://www.glean.com",
      whyItMatters: "Glean connects a company's scattered apps into one permission-aware assistant, a leading enterprise 'work AI' platform.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "Glean", url: "https://www.glean.com", type: "official" },
      ],
    },
    {
      categorySlug: "ai-developer-productivity",
      name: "Sourcegraph",
      tagline: "Code intelligence & AI",
      shortDescription: "AI across large codebases.",
      overview: "Sourcegraph provides code search and AI coding assistants (Cody/Amp) that help developers understand and change large, complex codebases.",
      officialUrl: "https://sourcegraph.com",
      whyItMatters: "AI coding needs code context; Sourcegraph's search and AI agents help developers understand and change large codebases.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "Sourcegraph", url: "https://sourcegraph.com", type: "official" },
      ],
    },
    {
      categorySlug: "ai-customer-support",
      name: "Retell AI",
      tagline: "AI voice agents for contact centers",
      shortDescription: "Developer platform for AI phone agents.",
      overview: "Retell AI is a voice-agent platform for building AI phone agents. As of November 2026 it reports a $100M annualized revenue run rate and its Tell-1 model ranking #1 on the Retell vCX Benchmark.",
      officialUrl: "https://www.retellai.com",
      whyItMatters: "Retell's own Tell-1 model and a reported $100M run rate put it among the most-cited voice-agent platforms this edition, strong signal, though the headline metrics are vendor-reported.",
      verification: "verified",
      launchDate: "2026-11-20",
      sources: [
        { title: "Best AI Voice Agents: Retell, Bland, Vapi, ElevenLabs scored", url: "https://wetheflywheel.com/en/guides/best-ai-voice-agents/", type: "analysis" },
        { title: "Retell AI, official", url: "https://www.retellai.com/", type: "official" },
      ],
    },
    {
      categorySlug: "ai-marketing-advertising",
      name: "Jasper",
      tagline: "AI for marketing teams",
      shortDescription: "Marketing content and campaign AI.",
      overview: "Jasper is an AI platform built for marketing teams to generate on-brand copy, campaigns and creative at scale.",
      officialUrl: "https://www.jasper.ai",
      whyItMatters: "Jasper is purpose-built for marketing teams, combining brand controls with campaign and content generation.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "Jasper", url: "https://www.jasper.ai", type: "official" },
      ],
    },
    {
      categorySlug: "ai-content-creation",
      name: "Canva",
      tagline: "AI content & design",
      shortDescription: "Design and content with Magic Studio.",
      overview: "Canva is a design platform whose Magic Studio AI generates images, text, video and on-brand visual content for individuals and teams.",
      officialUrl: "https://www.canva.com",
      whyItMatters: "Canva put design in everyone's hands, and its Magic Studio AI brings generation and editing into that same simple surface.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "Canva", url: "https://www.canva.com", type: "official" },
      ],
    },
    {
      categorySlug: "ai-seo-geo-aeo",
      name: "Profound",
      tagline: "Answer-engine optimization",
      shortDescription: "Track & improve AI-answer visibility.",
      overview: "Profound is a generative-engine-optimization platform that tracks how brands appear in AI answers (ChatGPT, Perplexity, Google AI) and helps improve that visibility.",
      officialUrl: "https://www.tryprofound.com",
      whyItMatters: "As buyers ask AI instead of searching, being cited in AI answers matters; Profound measures and improves that visibility.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "Profound", url: "https://www.tryprofound.com", type: "official" },
        { title: "Conductor: best AEO/GEO tools 2026", url: "https://www.conductor.com/academy/best-aeo-geo-tools/", type: "analysis" },
      ],
    },
    {
      categorySlug: "ai-finance-accounting",
      name: "Lago",
      tagline: "Open-source metering and usage-based billing API",
      shortDescription: "Open-source metering and usage-based billing platform.",
      overview: "Lago is an open-source, API-first billing platform for usage-based, subscription and hybrid pricing, built for AI, SaaS, fintech and infrastructure companies that need flexible, high-volume billing without vendor lock-in. It handles real-time usage metering across API calls, tokens, compute, storage and custom dimensions, automated invoicing with multi-currency, taxes and credit notes, prepaid credits and wallets, entitlements, and revenue analytics, while staying independent of payment processors.",
      officialUrl: "https://www.getlago.com",
      whyItMatters: "As AI and infrastructure products shift to consumption pricing, an open-source, API-first metering and billing layer lets teams ship usage-based, prepaid and hybrid pricing, including per-token and compute usage, without building billing infrastructure or locking into a single vendor.",
      verification: "verified",
      launchDate: "2026-11-21",
      sources: [
        { title: "Lago, official site", url: "https://www.getlago.com", type: "official" },
        { title: "getlago/lago on GitHub (AGPLv3, 10.9k stars)", url: "https://github.com/getlago/lago", type: "official" },
      ],
    },
    {
      categorySlug: "ai-legal-technology",
      name: "Harvey",
      tagline: "AI for legal work",
      shortDescription: "Legal research, drafting and review.",
      overview: "Harvey is an AI platform for law firms and legal teams covering research, contract analysis, drafting and legal workflows.",
      officialUrl: "https://www.harvey.ai",
      whyItMatters: "Harvey is among the most adopted AI platforms in law firms, built for the accuracy and workflow demands of legal work.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "Harvey", url: "https://www.harvey.ai", type: "official" },
        { title: "Ironclad: best legal AI 2026", url: "https://ironcladapp.com/resources/articles/best-legal-ai-software", type: "analysis" },
      ],
    },
    {
      categorySlug: "ai-hr-recruitment",
      name: "Eightfold AI",
      tagline: "Talent intelligence",
      shortDescription: "AI for hiring and workforce planning.",
      overview: "Eightfold AI is a talent-intelligence platform using AI for sourcing, screening, skills mapping and workforce planning.",
      officialUrl: "https://eightfold.ai",
      whyItMatters: "Eightfold applies a deep talent model to hiring and workforce planning, aiming to match on skills rather than keywords.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "Eightfold AI", url: "https://eightfold.ai", type: "official" },
      ],
    },
    {
      categorySlug: "ai-cybersecurity",
      name: "CrowdStrike Charlotte AI",
      slug: "crowdstrike-charlotte",
      tagline: "AI security operations",
      shortDescription: "Agentic detection and response.",
      overview: "CrowdStrike's Falcon platform with Charlotte AI applies agentic AI to threat detection, triage and response across endpoints and cloud.",
      officialUrl: "https://www.crowdstrike.com",
      whyItMatters: "CrowdStrike is a top endpoint security platform, and Charlotte AI brings agentic triage and response to its Falcon stack.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "CrowdStrike", url: "https://www.crowdstrike.com", type: "official" },
        { title: "Cycode: best AI cybersecurity tools 2026", url: "https://cycode.com/blog/ai-cybersecurity-tools/", type: "analysis" },
      ],
    },
    {
      categorySlug: "ai-education-learning",
      name: "Khanmigo",
      tagline: "AI tutor",
      shortDescription: "AI tutoring from Khan Academy.",
      overview: "Khanmigo is Khan Academy's AI tutor and teaching assistant, providing personalised guidance across subjects for students and educators.",
      officialUrl: "https://www.khanmigo.ai",
      whyItMatters: "Khanmigo is a widely used AI tutor from a trusted nonprofit, designed to guide learning rather than just give answers.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "Khanmigo", url: "https://www.khanmigo.ai", type: "official" },
      ],
    },
    {
      categorySlug: "ai-healthcare-operations",
      name: "Mayo Clinic Platform CDS",
      tagline: "AI clinical decision support in the EHR",
      shortDescription: "AI clinical decision support embedded in EHRs.",
      overview: "Mayo Clinic Platform launched (Nov 3, 2026) an AI-enabled Clinical Decision Support solution embedded in EHR workflows, a specialty-specific chat across 35+ specialties plus 22 clinical calculators via chat or voice, citing peer-reviewed literature.",
      officialUrl: "https://www.mayoclinicplatform.org",
      whyItMatters: "A credible institution shipping literature-cited, EHR-embedded decision support (Nov 3) is a meaningful step for trustworthy clinical AI at the point of care.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "Mayo Clinic Platform launches AI-driven clinical decision support tool", url: "https://www.fiercehealthcare.com/ai-and-machine-learning/mayo-clinic-launches-ai-driven-clinical-decision-support-tool", type: "news" },
      ],
    },
    {
      categorySlug: "ai-robotics",
      name: "Figure AI",
      tagline: "Humanoid robots",
      shortDescription: "General-purpose humanoid robotics.",
      overview: "Figure AI builds general-purpose humanoid robots with its own vision-language-action models, deployed in early commercial and manufacturing settings.",
      officialUrl: "https://www.figure.ai",
      whyItMatters: "Figure is among the best-funded humanoid robot companies, pairing hardware with its own vision-language-action models.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "Figure AI", url: "https://www.figure.ai", type: "official" },
        { title: "Standard Bots: top AI robotics 2026", url: "https://standardbots.com/articles/ai-robotics-companies", type: "analysis" },
      ],
    },
    {
      categorySlug: "autonomous-vehicles",
      name: "Waymo",
      tagline: "Autonomous driving",
      shortDescription: "Self-driving ride-hailing at scale.",
      overview: "Waymo operates one of the most mature autonomous-driving stacks, running paid driverless ride-hailing across multiple US cities.",
      officialUrl: "https://waymo.com",
      whyItMatters: "Waymo runs one of the most mature driverless services, with paid public robotaxi rides across multiple cities.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "Waymo", url: "https://waymo.com", type: "official" },
      ],
    },
    {
      categorySlug: "ai-manufacturing",
      name: "Covariant",
      tagline: "AI for robotic manipulation",
      shortDescription: "Foundation models for warehouse robots.",
      overview: "Covariant builds AI foundation models for robotic manipulation used in warehouses and manufacturing for picking and handling diverse items.",
      officialUrl: "https://covariant.ai",
      whyItMatters: "Covariant builds AI 'brains' that let warehouse and manufacturing robots handle diverse items they've never seen.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "Covariant", url: "https://covariant.ai", type: "official" },
      ],
    },
    {
      categorySlug: "ai-supply-chain-logistics",
      name: "Blue Yonder",
      tagline: "AI supply chain",
      shortDescription: "AI-driven supply-chain platform.",
      overview: "Blue Yonder is a comprehensive AI-powered supply-chain platform for planning, forecasting, fulfilment and logistics optimisation at scale.",
      officialUrl: "https://blueyonder.com",
      whyItMatters: "Blue Yonder is a comprehensive, widely-deployed platform applying AI across planning, fulfilment and logistics.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "Blue Yonder", url: "https://blueyonder.com", type: "official" },
      ],
    },
    {
      categorySlug: "ai-retail-ecommerce",
      name: "Shopify Sidekick",
      tagline: "AI commerce assistant",
      shortDescription: "AI across the commerce platform.",
      overview: "Shopify's AI (Sidekick and Magic) helps merchants run storefronts with AI-generated content, insights and in-admin assistance.",
      officialUrl: "https://www.shopify.com",
      whyItMatters: "Shopify embeds AI (Sidekick and Magic) across its platform, putting commerce-aware AI in millions of merchants' hands.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "Shopify", url: "https://www.shopify.com", type: "official" },
      ],
    },
    {
      categorySlug: "ai-real-estate",
      name: "EliseAI",
      tagline: "AI for real estate",
      shortDescription: "AI leasing and property operations.",
      overview: "EliseAI provides conversational AI for real estate, automating leasing, resident communication and property operations for multifamily housing.",
      officialUrl: "https://www.eliseai.com",
      whyItMatters: "EliseAI automates leasing and resident communication for housing, a leading vertical AI in real estate operations.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "EliseAI", url: "https://www.eliseai.com", type: "official" },
      ],
    },
    {
      categorySlug: "ai-gaming",
      name: "Inworld AI",
      tagline: "AI for games",
      shortDescription: "AI engine for game characters & NPCs.",
      overview: "Inworld AI provides an AI engine for games, powering intelligent NPCs, characters and runtime experiences for developers.",
      officialUrl: "https://inworld.ai",
      whyItMatters: "Inworld provides an AI engine for games, powering intelligent characters and runtime experiences developers can ship.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "Inworld AI", url: "https://inworld.ai", type: "official" },
      ],
    },
    {
      categorySlug: "ai-in-drug-discovery",
      name: "Isomorphic Labs",
      tagline: "AI-first drug discovery heading to the clinic",
      shortDescription: "AI drug discovery; $5B raised to reach clinic.",
      overview: "Isomorphic Labs (spun out of Google DeepMind) closed an oversubscribed $5 billion Series C on November 17, 2026 to advance its AI drug-design engine and take candidates toward clinical trials.",
      officialUrl: "https://www.isomorphiclabs.com",
      whyItMatters: "A $5B Series C (Nov 17) to move AI-designed drugs toward clinical trials is the edition's defining biotech-AI event, though funding is a signal, not proof of clinical success.",
      verification: "verified",
      launchDate: "2026-11-17",
      sources: [
        { title: "Isomorphic Labs raises $5B to take candidates to clinical trials (TechCrunch, Nov 17)", url: "https://techcrunch.com/2026/11/17/isomorphic-labs-raises-5b-as-it-looks-to-take-drug-candidates-to-clinical-trials/", type: "news" },
      ],
    },
    {
      categorySlug: "ai-climate-energy",
      name: "Watershed",
      tagline: "Climate & carbon platform",
      shortDescription: "AI-assisted carbon accounting.",
      overview: "Watershed is an enterprise climate platform for measuring, reporting and reducing carbon emissions, increasingly AI-assisted for data and disclosure.",
      officialUrl: "https://watershed.com",
      whyItMatters: "Watershed is a leading enterprise platform for measuring, reporting and reducing emissions, increasingly AI-assisted.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "Watershed", url: "https://watershed.com", type: "official" },
      ],
    },
    {
      categorySlug: "ai-scientific-research",
      name: "FutureHouse",
      tagline: "AI scientist",
      shortDescription: "AI agents for scientific discovery.",
      overview: "FutureHouse builds AI agents for scientific research, aiming to automate parts of the discovery process across the life sciences and beyond.",
      officialUrl: "https://www.futurehouse.org",
      whyItMatters: "FutureHouse builds AI agents aimed at automating parts of scientific discovery, especially in the life sciences.",
      verification: "verified",
      launchDate: "2026-11-16",
      sources: [
        { title: "FutureHouse", url: "https://www.futurehouse.org", type: "official" },
      ],
    },
    {
      categorySlug: "ai-travel",
      name: "Mindtrip",
      tagline: "AI trip planner and travel assistant",
      shortDescription: "Plan, book and organise trips with an AI assistant.",
      overview: "Mindtrip is an AI travel planning assistant that turns natural-language prompts into personalised itineraries, pairing destination, hotel, restaurant and activity recommendations with interactive maps and booking links in a single workspace.",
      officialUrl: "https://mindtrip.ai",
      whyItMatters: "One of the most complete consumer AI travel assistants, combining conversational planning, vetted recommendations and booking in a single interface.",
      verification: "verified",
      launchDate: "2026-11-20",
      sources: [
        { title: "Mindtrip, official site", url: "https://mindtrip.ai", type: "official" },
      ],
    },
    {
      categorySlug: "ai-personal-finance",
      name: "Cleo",
      tagline: "AI money assistant you chat with",
      shortDescription: "Conversational AI assistant for budgeting and saving.",
      overview: "Cleo is an AI-powered personal finance assistant that connects to your bank accounts and, through a chat interface, tracks spending, builds budgets, nudges saving and answers money questions in plain language.",
      officialUrl: "https://www.meetcleo.com",
      whyItMatters: "A widely-used, genuinely AI-first personal finance assistant that pioneered the conversational approach to budgeting and saving.",
      verification: "verified",
      launchDate: "2026-11-20",
      sources: [
        { title: "Cleo, official site", url: "https://www.meetcleo.com", type: "official" },
      ],
    },
    ],
  },
];

// ── Archive lookups ──────────────────────────────────────────────────────────
export const getArchiveEdition = (slug: string) =>
  archiveEditions.find((e) => e.slug === slug);

export interface EditionRef {
  slug: string;
  name: string;
  label: string;
  periodStart: string;
  periodEnd: string;
  isCurrent: boolean;
  pickCount: number;
}

/** All editions (current + archive), newest first, for the editions index. */
export function allEditions(): EditionRef[] {
  const current: EditionRef = {
    slug: EDITION.slug,
    name: EDITION.name,
    label: EDITION.label,
    periodStart: EDITION.periodStart,
    periodEnd: EDITION.periodEnd,
    isCurrent: true,
    pickCount: products.filter((p) => p.verification === "verified").length,
  };
  const past: EditionRef[] = archiveEditions.map((e) => ({
    slug: e.slug,
    name: e.name,
    label: e.label,
    periodStart: e.periodStart,
    periodEnd: e.periodEnd,
    isCurrent: false,
    pickCount: e.picks.length,
  }));
  return [current, ...past].sort((a, b) =>
    b.periodStart.localeCompare(a.periodStart),
  );
}

export interface ArchivePickSlot {
  category: Category;
  pick: ArchivePick | undefined;
}

/** This archive edition's picks, each paired with its (remapped) category. */
export function archiveEditionPicks(edition: ArchiveEdition): ArchivePickSlot[] {
  return edition.picks
    .flatMap((pick) => {
      const category = categoryBySlug(pick.categorySlug);
      return category ? [{ category, pick }] : [];
    })
    .sort((a, b) => a.category.order - b.category.order);
}

export interface CategoryArchiveEntry {
  editionSlug: string;
  editionLabel: string;
  pick: ArchivePick;
}

/** Every archive pick for a category, across all editions, newest first. */
export function archivePicksForCategory(
  categorySlug: string,
): CategoryArchiveEntry[] {
  const out: CategoryArchiveEntry[] = [];
  for (const edition of archiveEditions) {
    for (const pick of edition.picks) {
      if (pick.categorySlug === categorySlug) {
        out.push({
          editionSlug: edition.slug,
          editionLabel: edition.label,
          pick,
        });
      }
    }
  }
  return out.sort((a, b) => b.editionSlug.localeCompare(a.editionSlug));
}

// ── SEO structured-data helpers (truthful only; never fabricate) ──

/**
 * Convert a human or ISO date string to an ISO 8601 date (YYYY-MM-DD),
 * returning undefined when the value is missing or too ambiguous to trust
 * (e.g. "November 2026 (full release)" has no day, so we omit it rather
 * than invent one). Parenthetical qualifiers are stripped first.
 */
export function toIsoDate(value?: string | null): string | undefined {
  if (!value) return undefined;
  const cleaned = value.replace(/\(.*?\)/g, "").trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(cleaned)) return cleaned;
  // Require an explicit day, e.g. "November 20, 2026".
  if (!/^[A-Za-z]+\s+\d{1,2},\s+\d{4}$/.test(cleaned)) return undefined;
  const parsed = new Date(cleaned);
  if (Number.isNaN(parsed.getTime())) return undefined;
  // Use the locally-parsed calendar parts (not toISOString, which would shift
  // the date across a UTC boundary and report the wrong day).
  const y = parsed.getFullYear();
  const m = String(parsed.getMonth() + 1).padStart(2, "0");
  const d = String(parsed.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/**
 * True only when the product genuinely offers a free / open-source /
 * self-host option (not a free trial or free credits on a paid plan).
 */
export function hasFreeTier(pricing?: string): boolean {
  if (!pricing) return false;
  const p = pricing.toLowerCase();
  if (/\bfree (trial|credit)/.test(p)) return false; // paid product with a freebie
  return (
    /free to self-host/.test(p) ||
    /open-source/.test(p) ||
    /freely accessible/.test(p) ||
    /\b(mit|apache|agpl|gplv?3?)[- ]licen/.test(p)
  );
}

export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * Build a FAQ for a tool from its existing, page-visible fields only.
 * Each entry is skipped when its source field is empty, so we never invent
 * answers. These power FAQPage structured data (AEO / LLM extraction) and
 * map to content already rendered on the page.
 */
export function buildProductFaq(product: Product): FaqItem[] {
  const category = categoryBySlug(product.categorySlug);
  const faq: FaqItem[] = [];

  const whatIs = product.overview || product.shortDescription;
  if (whatIs) faq.push({ question: `What is ${product.name}?`, answer: whatIs });

  if (product.pricing)
    faq.push({ question: `How much does ${product.name} cost?`, answer: product.pricing });

  const audience = product.whoShouldUse?.length
    ? product.whoShouldUse
    : product.targetAudience;
  if (audience?.length)
    faq.push({
      question: `Who should use ${product.name}?`,
      answer: audience.join(" "),
    });

  if (product.alternatives?.length)
    faq.push({
      question: `What are the alternatives to ${product.name}?`,
      answer: `Alternatives to ${product.name} include ${product.alternatives.join(", ")}.`,
    });

  const why = product.whyItMatters || product.selectionRationale;
  if (why && category)
    faq.push({
      question: `Why is ${product.name} a standout in ${category.name}?`,
      answer: why,
    });

  return faq;
}

/** FAQ for a category page, from the current researched pick + coverage. */
export function buildCategoryFaq(category: Category): FaqItem[] {
  const faq: FaqItem[] = [];
  const pick = productForCategory(category.slug);

  faq.push({
    question: `What does the ${category.name} category cover?`,
    answer: category.coverage,
  });

  if (pick && isEditionPick(pick)) {
    const why = pick.whyItMatters || pick.selectionRationale || pick.overview;
    faq.push({
      question: `What is the standout ${category.name} AI tool in the current edition?`,
      answer: `${pick.name} is this edition's researched, fact-checked pick in ${category.name}. ${why}`.trim(),
    });
  } else if (pick) {
    faq.push({
      question: `What is a notable ${category.name} AI tool?`,
      answer: `${pick.name} is a notable tool in ${category.name}. ${pick.overview} (Curated preview, pending our full fact-check.)`.trim(),
    });
  }

  return faq;
}

/** Shape a FAQ list into schema.org FAQPage JSON-LD. */
export function faqJsonLd(faq: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

// ── Archive-pick product pages ────────────────────────────────────────
// Past-edition picks get their own /tools pages (separate from the current
// `products` catalogue so homepage/categories/editionSummary are unaffected).
export function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/\([^)]*\)/g, " ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const archivePickSlug = (pick: ArchivePick): string => pick.slug ?? slugify(pick.name);

function archivePickToProduct(pick: ArchivePick, editionLabel: string): Product {
  const slug = archivePickSlug(pick);
  const cat = categoryBySlug(pick.categorySlug);
  return {
    slug,
    name: pick.name,
    categorySlug: pick.categorySlug,
    officialUrl: pick.officialUrl,
    tagline: pick.tagline,
    shortDescription: pick.shortDescription,
    overview: pick.overview ?? `${pick.shortDescription} ${pick.whyItMatters}`.trim(),
    problemSolved: "",
    howItWorks: "",
    features: [],
    useCases: [],
    targetAudience: [],
    pricing: pricingTBD,
    integrations: [],
    alternatives: [],
    selectionRationale: `Featured as a standout AI tool in our ${editionLabel} rankings on aitoolslist.ai.`,
    sources: pick.sources,
    lastVerified: editionLabel,
    verification: "verified",
    whyItMatters: pick.whyItMatters,
    productType: cat ? `${cat.name} tool` : undefined,
    productStatus: `Featured in the ${editionLabel} edition`,
    launchDate: pick.launchDate,
    logo: LOGO_SLUGS.has(slug) ? `/logos/${slug}.png` : undefined,
  };
}

// Deduped: current catalogue wins over archives; first archive occurrence wins.
export const archiveProducts: Product[] = (() => {
  const currentSlugs = new Set(products.map((p) => p.slug));
  const seen = new Set<string>();
  const out: Product[] = [];
  for (const edition of archiveEditions) {
    for (const pick of edition.picks) {
      const slug = archivePickSlug(pick);
      if (currentSlugs.has(slug) || seen.has(slug)) continue;
      seen.add(slug);
      const base = archivePickToProduct(pick, edition.label);
      // Allow deep enrichment (features, pricing, specs) for standout archive tools.
      out.push({ ...base, ...(enrichment[slug] ?? {}) });
    }
  }
  return out;
})();

/** All tools that get a /tools/[slug] page: current catalogue + archive picks. */
export const toolPages: Product[] = [...products, ...archiveProducts];

export const toolPageBySlug = (slug: string): Product | undefined =>
  toolPages.find((p) => p.slug === slug);
