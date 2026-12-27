const content = {
  "nav": {
    "items": [
      "About",
      "Experience",
      "Projects",
      "Skills"
    ]
  },
  "hero": {
    "name": "Hoang Chu",
    "tagline": "Computer science, mathematics, and machine learning.",
    "phrases": [
      "machine learning",
      "software engineering",
      "mathematics"
    ],
    "statusBadges": [
      "Computer Science · Mathematics · Statistics",
      "Pitzer College & Claremont Graduate University"
    ]
  },
  "about": {
    "bio": "I'm Hoang Chu, pursuing a combined bachelor’s and master’s in Computer Science, Mathematics, and Statistics at Pitzer College and Claremont Graduate University.\n\nMy experience spans Adobe Express at Adobe, storage systems at Intercontinental Exchange, and backend engineering at Periwinkle Trading. My projects include open-source course scheduling, retrieval-augmented generation, and an FPL injury-news monitoring project.\n\nGPA: 3.963 undergraduate · 4.0 graduate."
  },
  "experience": {
    "entries": [
      {
        "company": "Adobe Inc",
        "role": "Software Engineer Intern · Adobe Express Agentic AI",
        "date": "May – August 2026 · Seattle, WA",
        "bullets": [
          "Built a prompt management service integrating Langfuse, using a Hash Map for environment-specific version resolution and an LRU Cache for prompt retrieval, cutting iteration time by 75% from > 2 hours to ~ 30 minutes.",
          "Fine-tuned SentenceTransformers with contrastive learning and in-batch negatives to retrieve canonical intent-entity pairs via cosine similarity, mapping semantically equivalent advertiser prompts into consistent creative controls.",
          "Engineered an incremental conversation summarization pipeline using Claude Opus API, applying token-budget thresholds and sliding-window context retention to compress older messages across 10,000+ daily conversations.",
          "Implemented persistent agent memory via MCP tools with schema-validated CRUD operations, idempotent writes, and optimistic concurrency control to prevent duplicate or conflicting updates across hourly user preference writes.",
          "Built an automated LLM regression testing framework using Langfuse and GitHub Actions, utilizing bounded asynchronous task queues and concurrent workers to compare prompt versions and validate MCP tool execution."
        ]
      },
      {
        "company": "Intercontinental Exchange",
        "role": "Software Engineer Intern · Storage Infrastructure",
        "date": "June – August 2025 · Atlanta, GA",
        "bullets": [
          "Engineered partitioned Hash Anti-Joins to reconcile AWS S3 and Azure Blob inventory snapshots with active object metadata, replacing exhaustive prefix scans to eliminate 6.8M daily calls and yield $7.84M in annual net savings.",
          "Engineered a distributed deletion pipeline using hierarchical Token Buckets, Semaphores, and Bounded Queues to control request rates, in-flight operations, and memory consumption, supporting cleanup of up to 5 PB/day of data.",
          "Parallelized deletion task enqueueing using Thread Pools and a Producer-Consumer architecture with batched queue writes, eliminating sequential I/O bottlenecks and reducing processing runtime by 66% from 6 hours to 2 hours.",
          "Built Grafana dashboards tracking 20+ operational metrics, including queue depth and deletion throughput, using timestamp-based timeout detection to identify stalled deletion tasks across 1,000,000+ daily cleanup candidates."
        ]
      },
      {
        "company": "Periwinkle Trading",
        "role": "Software Developer Co-Op · Backend",
        "date": "January – May 2024 · Washington, DC",
        "bullets": [
          "Designed and implemented a C++ library using OOP abstractions to make repeated Jupyter run idempotent and deterministic, with a versioned compute DAG, dependency invalidation, memoization, and topological scheduling.",
          "Designed a persistent order-statistic tree with subtree augmentation and path-copying updates to maintain real-time signal rankings, support O(log n) rank updates and O(log n + k) top-k retrieval, without repeatedly re-sorting full data.",
          "Implemented a bounded, sequence-numbered ring buffer to route completed-trade events to position, P&L, and transaction-cost services, tracking each service independently and preventing unread events from being overwritten."
        ]
      }
    ]
  },
  "projects": {
    "entries": [
      {
        "title": "Mini Rust Compiler & Machine Simulator",
        "subtitle": "Independent Project",
        "description": "Implemented a Rust assembler and disassembler with a table-driven instruction parser, opcode masks, and operand type validation to translate assembly mnemonics into 16-bit machine code and reconstruct human-readable assembly. Wrote an instruction-set simulator with 16 registers and 256 memory words, dispatching arithmetic, stack operations, conditional branches, and subroutine calls while tracking the program counter and checking arithmetic overflow. Built an interactive debugger exposing registers, memory, and program counter, with controlled single-step execution. Coded a headless autograder that cloned simulator state for each input/output test case, capped execution at 100,000 instructions to catch runaway loops, and exported CSV reports distinguishing compilation errors and runtime failures.",
        "tech": [
          "Rust",
          "Assembler",
          "Instruction Set Simulator",
          "Debugger"
        ],
        "link": null
      },
      {
        "title": "hyperschedule.io",
        "subtitle": "Individual Contributor",
        "description": "Built a full-stack course search platform integrating 5 university APIs, used by 6,000 students at Claremont Colleges. Designed a Python scraper with BeautifulSoup and a snapshot queue to backfill missing courses from the school portal. Wrote an asynchronous API client and weighted round-robin load balancer to handle 4,500+ requests/hour on average. Cut primary database load by 60% during peaks by writing PostgreSQL read replicas with asynchronous replication.",
        "tech": [
          "Python",
          "BeautifulSoup",
          "PostgreSQL",
          "Async APIs",
          "Load Balancing"
        ],
        "metrics": "Used by 6,000 students; 4,500+ requests/hour; 60% lower primary database load.",
        "link": null
      },
      {
        "title": "SimKube",
        "subtitle": "Kubernetes Simulation and Performance Engineering · Independent Project",
        "description": "Built a Rust-based Kubernetes simulation tool to replay production control plane events, orchestrating simulations through Kubernetes custom resources, controllers, and jobs to evaluate autoscaling without active workloads. Benchmarked Kubernetes autoscaling with Prometheus metrics and SQL on DuckDB, analyzing simulated workload behavior and control-plane CPU and memory usage to identify resource bottlenecks across large-scale simulations.",
        "tech": [
          "Rust",
          "Kubernetes",
          "Prometheus",
          "DuckDB"
        ],
        "link": null
      },
      {
        "title": "prom2parquet",
        "subtitle": "Time-Series Data Engineering · Harvey Mudd Applied Computing Group Contributor",
        "description": "Built a Go telemetry ingestion pipeline that receives Prometheus remote writes, converts labeled time series into Apache Parquet, and persists metric-partitioned files to AWS S3 for efficient downstream SQL-based workloads. Migrated Kubernetes telemetry analysis from Pandas to DuckDB, using SQL queries over hundreds of GB of Parquet data on Amazon S3 to complete large-scale autoscaling analysis in about 10 minutes after Pandas exhausted memory.",
        "tech": [
          "Go",
          "Prometheus",
          "Apache Parquet",
          "AWS S3",
          "DuckDB"
        ],
        "link": null
      },
      {
        "title": "RAG Law Partner",
        "subtitle": "Independent Project · 2025",
        "description": "Built a retrieval-augmented legal assistant using the OpenAI API and a vector database for semantic search over 10,000+ law documents. Added user-rating feedback to refine retrieval and ranking, and optimized chunking with sliding windows and semantic boundaries to preserve legal context.",
        "tech": [
          "OpenAI API",
          "RAG",
          "Vector Search",
          "Text Chunking"
        ],
        "link": null
      },
      {
        "title": "Fantasy Premier League Player Recommendation",
        "subtitle": "Independent Project · 2026",
        "description": "Developed an automated agent to monitor football injury news, identify affected players, and estimate their probability of missing upcoming matches to inform Fantasy Premier League player recommendations.",
        "tech": [
          "News Extraction",
          "LLM Agents",
          "Probabilistic Modeling",
          "Fantasy Premier League"
        ],
        "link": null
      },
      {
        "title": "ImageBERT Dataset Pipeline",
        "subtitle": "Distributed ML Data Infrastructure",
        "description": "Developed a distributed web-scraping prototype in Go to generate webpage screenshots paired with token bounding boxes for visual language-model pretraining. Implemented leader–worker URL assignment over RPC, concurrent headless Chrome scraping, and DOM Range-based token localization. Added screenshot-based text visibility checks, CSV annotation export, and Python/OpenCV tools to inspect generated samples.",
        "tech": [
          "Go",
          "RPC",
          "chromedp",
          "JavaScript",
          "Python",
          "OpenCV"
        ],
        "link": null
      }
    ]
  },
  "awards": {
    "entries": []
  },
  "skills": {
    "categories": [
      {
        "label": "Programming Languages",
        "color": "yellow",
        "items": [
          "Python",
          "C++",
          "SQL",
          "Java",
          "JavaScript",
          "TypeScript"
        ]
      },
      {
        "label": "Data & Machine Learning",
        "color": "mint",
        "items": [
          "PyTorch",
          "SentenceTransformers",
          "Langfuse",
          "Claude API",
          "MCP",
          "RAG",
          "BeautifulSoup",
          "PySpark",
          "PostgreSQL"
        ]
      },
      {
        "label": "Software & Infrastructure",
        "color": "peach",
        "items": [
          "AWS",
          "Azure",
          "Grafana",
          "GitHub Actions",
          "Docker",
          "Kubernetes",
          "REST APIs",
          "React",
          "Django",
          "Flask",
          "Git"
        ]
      },
      {
        "label": "Coursework",
        "color": "yellow",
        "items": [
          "Probability & Statistics",
          "Linear & Real Analysis",
          "Machine Learning",
          "Deep Learning",
          "NLP",
          "Computer Systems",
          "Data Structures & Algorithms",
          "Generative AI"
        ]
      }
    ]
  }
};

export default content;
