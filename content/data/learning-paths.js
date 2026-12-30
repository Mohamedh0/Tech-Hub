// Departments, learning paths and study plans.
window.TECH_DEPARTMENTS = [
  {
    id: "cs", order: 1, icon: "🖥️", name: "Computer Science Fundamentals",
    short: "CS Fundamentals",
    desc: "Operating Systems internals, Database Management Systems (MVCC, WAL, B+Tree/LSM, SQL), Computer Networks (TCP BBR/QUIC), and Computer Architecture (Pipelining, MESI, NUMA).",
    trackIds: ["os", "dbms", "cs-se-expansion"],
    articleFilter: ["os-01-processes-threads-scheduling","os-02-synchronization-deadlocks","os-03-memory-virtual-memory","os-04-io-multiplexing-linux","os-05-filesystems-storage","dbms-01-modeling-normalization","dbms-02-advanced-sql","dbms-03-indexing-query-opt","dbms-04-acid-mvcc-wal","dbms-05-nosql-distributed-db","cs-net-01-computer-networks","cs-arch-01-computer-architecture"],
    quizCats: ["Operating Systems", "DBMS & SQL"],
    prereqs: "Basic Python / C++ programming",
    coverageNote: "12 deep chapters (5 OS, 5 DBMS, Computer Networks, Computer Architecture)."
  },
  {
    id: "se", order: 2, icon: "⚙️", name: "Software Engineering",
    short: "Software Eng",
    desc: "SDLC, Clean & Hexagonal Architecture, SOLID & 10 GoF Patterns, Domain-Driven Design, Modular Monoliths vs Microservices, Testing/CI-CD, REST vs GraphQL vs gRPC, and OWASP Security.",
    trackIds: ["se", "cs-se-expansion"],
    articleFilter: ["se-01-sdlc-requirements-agile","se-02-solid-design-patterns","se-03-testing-cicd-devops","se-04-backend-security-observability","se-ddd-01-architecture-ddd","se-api-01-rest-graphql-grpc"],
    quizCats: ["Software Eng"],
    prereqs: "Basic OOP & REST APIs",
    coverageNote: "6 deep production chapters covering SOLID, Testing, Security, DDD & API Design."
  },
  {
    id: "ai-ml", order: 3, icon: "🧬", name: "AI & Machine Learning Engineering",
    short: "AI & ML",
    desc: "Classical ML (Bias-Variance, XGBoost, PR-AUC, SHAP), Deep Learning Internals (Backprop, AdamW, RMSNorm, AMP), Modern Computer Vision (YOLO, ViT, SAM, ByteTrack), and NLP/IR.",
    trackIds: ["ml-dl-cv-nlp"],
    quizCats: ["AI & RAGAS"],
    prereqs: "Linear algebra, probability & Python/PyTorch basics",
    coverageNote: "4 graduate-to-production chapters covering ML, DL, CV, and NLP complete."
  },
  {
    id: "llm", order: 4, icon: "🧠", name: "Advanced LLM Engineering",
    short: "LLM Engineering",
    desc: "Transformer internals (BPE, Attention, GQA, KV-Cache), Decoding & Speculative Decoding, Prompting & Structured Outputs, LoRA/QLoRA/DPO, Multimodal VLMs, and Benchmarking/Hallucination Control.",
    trackIds: ["ai-scratch", "llm-mojo-expansion"],
    articleFilter: ["ai-01-transformers-tokenization-attention", "ai-02-prompting-structured-outputs", "llm-exp-01-decoding-speculative", "ai-04-finetuning-lora-dpo", "llm-exp-02-multimodal-vlms", "llm-exp-03-benchmarks-hallucination"],
    quizCats: ["AI & RAGAS"],
    prereqs: "Deep Learning & PyTorch fundamentals",
    coverageNote: "6 comprehensive LLM chapters covering architecture, decoding, PEFT, VLMs & evals."
  },
  {
    id: "rag", order: 5, icon: "📚", name: "RAG Engineering & Evaluation",
    short: "RAG & RAGAS",
    desc: "Complete 10-chapter RAG curriculum: Document Parsing, Vector DB Internals (HNSW/Quantization), Hybrid BM25+RRF, Reranking, Query Transformation, GraphRAG & ColPali Multimodal RAG, RAGAS Evals & Production Security.",
    trackIds: ["ai-scratch", "rag-expansion", "ragas"],
    articleFilter: ["ai-03-embeddings-advanced-rag", "rag-exp-01-ingestion-parsing", "rag-exp-02-vector-db-internals", "rag-exp-03-query-transformation", "rag-exp-04-graphrag-multimodal", "rag-exp-05-rag-security-perf", "ragas-01-core-metrics", "ragas-02-synthetic-testset", "ragas-03-agentic-evals", "ragas-04-production-evals-cicd"],
    quizCats: ["AI & RAGAS"],
    prereqs: "Embeddings, LLMs & Python",
    coverageNote: "10 comprehensive chapters spanning parsing, vector internals, GraphRAG/ColPali & full RAGAS."
  },
  {
    id: "agents", order: 6, icon: "🤖", name: "AI Agents & Multi-Agent Systems",
    short: "AI Agents",
    desc: "Modern LangChain (Models, Tools, create_agent), LangGraph StateGraph/Reducers/Cycles, Durable PostgresSaver Checkpointers, Human-in-the-Loop interrupt(), Multi-Agent & Deep Agents, MCP & Guardrails.",
    trackIds: ["langchain", "ai-scratch"],
    articleFilter: ["lc-01-overview-models-tools", "lc-02-langgraph-state-cycles", "lc-03-persistence-hitl-streaming", "lc-04-multi-agent-deep-agents", "ai-05-mcp-guardrails-llmops"],
    quizCats: ["LangChain & LangGraph"],
    prereqs: "LLM Structured Outputs & RAG",
    coverageNote: "5 deep chapters covering LangChain, LangGraph, Deep Agents, MCP & Guardrails."
  },
  {
    id: "mlops", order: 7, icon: "🏭", name: "MLOps, GPU & Production AI",
    short: "MLOps & GPU",
    desc: "MLflow/DVC/Model Registry, Docker & Kubernetes for GPUs, Drift Monitoring & OTel, Distributed Training (DDP/FSDP), Modular GPU Handbook (Roofline, Tiling, FlashAttention, Mojo Ownership/SIMD), vLLM/TensorRT/C++.",
    trackIds: ["mlops", "modular-gpu", "llm-mojo-expansion"],
    articleFilter: ["mlops-01-tracking-registry-dvc","mlops-02-docker-kubernetes-gpu","mlops-03-monitoring-drift-otel","mlops-04-distributed-training","gpu-01-architecture-memory-hierarchy","gpu-02-roofline-model","gpu-03-kernel-opt-flashattention-quant","gpu-04-serving-vllm-trt-cpp","mojo-01-systems-ownership"],
    quizCats: ["GPU & Modular"],
    prereqs: "Linux, Docker basics & Deep Learning",
    coverageNote: "9 deep chapters bridging MLOps infrastructure, GPU/Roofline optimization & Mojo systems."
  },
  {
    id: "sysdesign", order: 8, icon: "🌐", name: "System Design & Distributed Systems",
    short: "System Design",
    desc: "Designed-to-Scale Request Lifecycle, Load Balancing & Consistent Hashing, Multi-Tier Caching, Kafka & Transactional Outbox, CAP/PACELC/Raft Consensus, and 7 Complete Case Studies (URL Shortener, Chat, Feed, RAG, Notifications, Dropbox, AI Agent Platform).",
    trackIds: ["sysdesign", "sysdesign-cases-expansion"],
    quizCats: ["System Design"],
    prereqs: "OS, DBMS & Backend APIs",
    coverageNote: "8 deep chapters + interactive Designed-to-Scale Animated SVG Simulator."
  },
  {
    id: "dsa", order: 9, icon: "🧩", name: "Coding Interviews, DSA & CP-Algo",
    short: "DSA & CP-Algo",
    desc: "All 18+ LeetCode Coding Patterns, CP-Algorithms (Algebra, Fenwick/Segment Trees, Shortest Paths, Tarjan, LCA, KMP/Z-Func), 16 Templates, and 30/60/90-Day Study Plans.",
    trackIds: ["dsa-patterns", "cp-algo"],
    quizCats: ["DSA & CP-Algo"],
    prereqs: "Python / C++ data structures basics",
    coverageNote: "9 deep chapters + 16 reusable templates + 48-problem LeetCode/SQL 50 tracker."
  },
  {
    id: "career", order: 10, icon: "🏆", name: "Career Development (EU / DACH / NL)",
    short: "Career Center",
    desc: "FAANG/EU Resume Engineering (XYZ bullets), GitHub Portfolio Architecture, Coding/System Design/STAR Interview Execution, Offer Negotiation, and Germany/Netherlands/Austria Tech Market Guide.",
    trackIds: ["interview", "eu-career"],
    quizCats: ["Software Eng"],
    prereqs: "Active job/internship preparation",
    coverageNote: "Six career and interview chapters, coding practice and STAR stories."
  },
  {
    id: "fastapi", order: 11, icon: "⚡", name: "FastAPI Backend Engineering",
    short: "FastAPI Backend",
    desc: "Beginner-to-production FastAPI mastery: ASGI/Starlette, Pydantic v2, Dependency Injection & Clean Architecture, Async SQLAlchemy 2.0 & Alembic, OAuth2/JWT/RBAC, Queues/SSE/WebSockets/Redis, Pytest, OpenTelemetry & Docker Deployment.",
    trackIds: ["fastapi"],
    quizCats: ["Software Eng"],
    prereqs: "Basic Python & HTTP concepts",
    coverageNote: "6 end-to-end backend chapters from FastAPI basics to production deployment."
  },
  {
    id: "database-sql", order: 12, icon: "📐", name: "Database Design & SQL",
    short: "DB Design & SQL",
    desc: "Practical Database Design & SQL from zero to production: execution order, NULL 3-valued logic, JOINs, schema modeling & constraints, aggregations & Recursive CTEs, Window Functions, composite/partial/covering indexes, EXPLAIN ANALYZE, row locking & partitioning.",
    trackIds: ["db-sql"],
    quizCats: ["DBMS & SQL"],
    prereqs: "None — starts from SQL fundamentals",
    coverageNote: "6 hands-on SQLite-backed chapters covering schema design, SQL mastery & tuning."
  }
];

window.LEARNING_PATHS = [
  {
    id: "lp-ai-engineer",
    title: "Production AI & LLM Engineer (Flagship Path)",
    badge: "Recommended for You",
    duration: "8–10 Weeks",
    desc: "Prerequisite-aware sequence taking you from ML/DL fundamentals through Transformers, Hybrid RAG + RAGAS, LangGraph Multi-Agent Systems, and GPU/vLLM/K8s Production Deployment.",
    steps: [
      { dept: "ai-ml", label: "1. ML/DL/CV/NLP Engineering" },
      { dept: "llm", label: "2. Transformers, Decoding & LoRA/DPO" },
      { dept: "rag", label: "3. Hybrid RAG & RAGAS Evaluation" },
      { dept: "agents", label: "4. LangGraph Agents, HITL & MCP" },
      { dept: "mlops", label: "5. GPU Roofline, vLLM, Docker & K8s" },
      { dept: "sysdesign", label: "6. Enterprise AI System Design" }
    ]
  },
  {
    id: "lp-backend-systems",
    title: "Senior Backend & Distributed Systems Engineer",
    badge: "High-Scale Infra",
    duration: "6–8 Weeks",
    desc: "Master Linux OS internals, PostgreSQL MVCC/indexing, Clean Architecture & OWASP security, Distributed Systems (Kafka, Outbox, Raft), and real-world system design.",
    steps: [
      { dept: "database-sql", label: "1. Database Design, SQL & Query Tuning" },
      { dept: "fastapi", label: "2. FastAPI Backend Engineering (Beginner → Prod)" },
      { dept: "cs", label: "3. OS & DBMS Internals" },
      { dept: "se", label: "4. SOLID, Testing, CI/CD & Security" },
      { dept: "sysdesign", label: "5. Request Lifecycle, Caching, Outbox & CAP" },
      { dept: "mlops", label: "6. Docker, Kubernetes & OTel Observability" }
    ]
  },
  {
    id: "lp-eu-interview-sprint",
    title: "Germany / Netherlands / Austria Job Sprint",
    badge: "30/60/90-Day Execution",
    duration: "30–90 Days",
    desc: "Focused interview & job-landing sprint combining LeetCode Patterns, CP-Algorithms, System Design whiteboarding, interview practice and CV preparation.",
    steps: [
      { dept: "dsa", label: "1. Coding Patterns & SQL 50" },
      { dept: "sysdesign", label: "2. 4 End-to-End System Design Blueprints" },
      { dept: "rag", label: "3. Review retrieval and evaluation" },
      { dept: "career", label: "4. EU Resume, STAR Stories & Referrals" }
    ]
  }
];

window.STUDY_PLANS_30_60_90 = [
  { days: "30 days", target: "Coding interview practice", focus: "Start with LeetCode 75. Alternate array and search problems with SQL 50. In week three, revisit failed cases and explain the invariant aloud. Finish with two timed mock interviews." },
  { days: "60 days", target: "Backend fundamentals", focus: "First month — scheduling, synchronization, schema design and transactions. Second month — trace a request, compare caching policies and practice system design interviews. Revisit missed questions weekly." },
  { days: "90 days", target: "AI engineering", focus: "First month — Python, mathematics and software testing. Second month — model interfaces, retrieval, grounding and Ragas evaluation. Third month — tool loops, deployment metrics and practice explaining trade-offs." }
];
