// Gokul's Central Portfolio Data (Strictly Aligned with Resume & Project Architecture)

export const PROFILE = {
  name: "Gokul R",
  role: "AI Engineer & Software Developer",
  status: "Available for AI Engineer & Software Developer Roles",
  location: "Chennai, Tamil Nadu",
  email: "gokul05102003@gmail.com",
  phone: "+91 6380802728",
  phoneRaw: "6380802728",
  github: "https://github.com/GOKUL05102003",
  linkedin: "https://www.linkedin.com/in/gokulrajakumar/",
  resumeUrl: "https://drive.google.com/file/d/1Mnh4HnoW_59kZV_PLA4BJDWTlc4vGX-S/view?usp=sharing",
  summary:
    "AI Engineer experienced in developing LLM applications, RAG pipelines, voice AI workflows, and MCP server integrations using Python, LangChain, and REST APIs. Backed by a strong foundation in deep learning and API automation, focused on building clean, production-ready AI solutions.",
  roles: [
    "AI Engineer & Software Developer",
    "Generative AI Specialist",
    "RAG & Agent Architect"
  ]
};

export const PROJECTS = [
  {
    id: "pdf-rag",
    number: "01",
    title: "Voice-Interactive Document RAG Pipeline",
    badge: "Top Project · Hybrid RRF RAG",
    category: "DOCUMENT INTELLIGENCE & HYBRID RRF",
    tagline: "Hybrid-search voice document intelligence via BM25, ChromaDB, RRF & Gemini",
    description:
      "An advanced hybrid-search-based, voice-interactive document intelligence system that retrieves information from uploaded PDFs using keyword and semantic search, combines results through RRF, and generates source-grounded responses using Gemini.",
    tools: [
      "Python",
      "LangChain LCEL",
      "BM25",
      "ChromaDB",
      "RRF",
      "Gemini API",
      "Streamlit",
      "STT / TTS"
    ],
    technologies: [
      "Python",
      "LangChain LCEL",
      "BM25",
      "ChromaDB",
      "RRF",
      "Gemini API",
      "Streamlit",
      "STT / TTS"
    ],
    githubUrl: "https://github.com/GOKUL05102003/PDF_RAG_Pipeline",
    github: "https://github.com/GOKUL05102003/PDF_RAG_Pipeline",
    pipeline: [
      { step: "01", label: "Document Intelligence", detail: "PDF extraction, chunking, embeddings & metadata" },
      { step: "02", label: "Advanced Retrieval", detail: "BM25 + ChromaDB via Reciprocal Rank Fusion" },
      { step: "03", label: "LLM Integration", detail: "Gemini reasoning & LangChain LCEL" },
      { step: "04", label: "Voice AI", detail: "Speech-to-Text & Text-to-Speech" },
      { step: "05", label: "Reliability & UX", detail: "Source transparency, store recovery & Streamlit" },
    ],
    specs: [
      { label: "Advanced Retrieval", value: "BM25 + ChromaDB + RRF Fusion" },
      { label: "LLM Integration", value: "Gemini + LangChain LCEL" },
      { label: "Document & Voice", value: "Chunk Metadata + STT / TTS" },
      { label: "Reliability & UI", value: "Source Grounding · Store Recovery · Streamlit" },
    ],
  },
  {
    id: "retinopathy",
    number: "02",
    title: "Hypertensive Retinopathy Classification",
    badge: "96% Clinical Accuracy",
    category: "COMPUTER VISION & DEEP LEARNING",
    tagline: "Automated deep learning classification into 5 clinical stages",
    description:
      "Architected an automated deep learning system to classify Hypertensive Retinopathy into five clinical severity stages, achieving 96% accuracy.",
    tools: ["Python", "PyTorch", "EfficientNet-B7", "OpenCV", "NumPy", "Scikit-learn"],
    technologies: ["Python", "PyTorch", "EfficientNet-B7", "OpenCV", "Scikit-learn", "NumPy"],
    githubUrl: "https://github.com/GOKUL05102003/Classification-of-Hypertensive-Retinopathy",
    github: "https://github.com/GOKUL05102003/Classification-of-Hypertensive-Retinopathy",
    pipeline: [
      { step: "01", label: "Fundus Input", detail: "Retinal Scan Dataset" },
      { step: "02", label: "Preprocessing", detail: "OpenCV & NumPy" },
      { step: "03", label: "Augmentation", detail: "Transfer Learning Prep" },
      { step: "04", label: "Classifier", detail: "EfficientNet-B7 (PyTorch)" },
      { step: "05", label: "Severity Output", detail: "5 Clinical Stages · 96%" },
    ],
    specs: [
      { label: "Model Backbone", value: "EfficientNet-B7 (PyTorch)" },
      { label: "Reported Accuracy", value: "96% Classification Accuracy" },
      { label: "Image Pipeline", value: "OpenCV + NumPy Preprocessing" },
      { label: "Target Classes", value: "5 Clinical Severity Stages" },
    ],
  },
  {
    id: "ecommerce-chatbot",
    number: "03",
    title: "Chatbot for E-commerce Website",
    badge: "PyTorch NLP Agent",
    category: "CONVERSATIONAL NLP & DEEP LEARNING",
    tagline: "End-to-end conversational AI for customer support and recommendations",
    description:
      "Built an end-to-end NLP-driven conversational AI in PyTorch to automate customer support and product recommendations for an e-commerce platform.",
    tools: ["Python", "PyTorch", "NLTK"],
    technologies: ["Python", "PyTorch", "NLTK", "NLP", "Neural Network"],
    githubUrl: "https://github.com/GOKUL05102003/Chatbot-for-E-commerce-Website",
    github: "https://github.com/GOKUL05102003/Chatbot-for-E-commerce-Website",
    pipeline: [
      { step: "01", label: "User Query", detail: "Support / Product Prompt" },
      { step: "02", label: "NLP Prep", detail: "NLTK Tokenization" },
      { step: "03", label: "Neural Model", detail: "PyTorch Classification" },
      { step: "04", label: "Intent Match", detail: "Confidence Routing" },
      { step: "05", label: "Bot Response", detail: "Support & Recommendations" },
    ],
    specs: [
      { label: "Framework", value: "PyTorch Neural Network" },
      { label: "NLP Processing", value: "NLTK Tokenization & Corpus" },
      { label: "Primary Domain", value: "E-commerce Customer Support" },
      { label: "Capability", value: "Intent & Product Guidance" },
    ],
  }
];

export const INTERNSHIPS = [
  {
    role: "AI Engineer Intern",
    type: "Internship",
    company: "Dakini AI",
    period: "October 2026 – Present",
    current: true,
    location: "Chennai, India",
    responsibilities: [
      "Engineered AI-driven voice workflows integrating Speech-to-Text (STT), LLMs, and Text-to-Speech (TTS) pipelines with CRM systems to automate real-time customer interactions and lead management.",
      "Developed automated webhook subscriptions, Meta Graph API integrations, and Model Context Protocol (MCP) server tooling to synchronize multi-channel conversational data directly into CRM workflows.",
      "Created the My Team multi-user workflow allowing Admins to add or remove members, monitor team AI agents and safely transfer Admin access."
    ],
    workstreams: [
      {
        id: "voice-crm",
        number: "01",
        tag: "Voice AI & LLMs",
        title: "Real-Time Voice AI, LLMs & CRM Automation",
        summary:
          "Engineered AI-driven voice workflows integrating Speech-to-Text (STT), LLMs, and Text-to-Speech (TTS) pipelines with CRM systems to automate real-time customer interactions and lead management.",
        flow: ["Customer Voice", "STT", "LLMs", "TTS", "CRM Lead Sync"],
        tech: ["Python", "LLMs", "STT", "TTS", "CRM Integration"],
      },
      {
        id: "mcp-webhooks",
        number: "02",
        tag: "Integration & Protocol",
        title: "Automated Webhooks & MCP Server Tooling",
        summary:
          "Developed automated webhook subscriptions, Meta Graph API integrations, and Model Context Protocol (MCP) server tooling to synchronize multi-channel conversational data directly into CRM workflows.",
        flow: ["Meta Graph API", "Webhook Subscriptions", "MCP Server Tooling", "CRM Workflows"],
        tech: ["MCP", "Webhooks", "Meta Graph API", "REST APIs"],
      },
      {
        id: "my-team",
        number: "03",
        tag: "Multi-User Governance",
        title: "My Team Admin & Agent Monitoring Workflow",
        summary:
          "Created the My Team multi-user workflow allowing Admins to add or remove members, monitor team AI agents and safely transfer Admin access.",
        flow: ["Admin Console", "Add / Remove Members", "Monitor Team Agents", "Safe Admin Transfer"],
        tech: ["Team Workflows", "Admin Access Control", "AI Agent Monitoring"],
      },
    ],
    tech: ["Python", "LLMs", "STT", "TTS", "CRM Integration", "Webhooks", "Meta Graph API", "MCP"]
  }
];

export const EDUCATION = [
  {
    degree: "B.E. in Computer Science and Engineering",
    institution: "University College of Engineering Villupuram",
    score: "CGPA: 8.14",
    scoreNumeric: "8.14",
    scoreScale: "/ 10.0 CGPA",
    level: "Undergraduate Degree"
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Aditya Vivekananda Matric Hr Sec School, Villupuram",
    score: "Percentage: 93%",
    level: "Higher Secondary"
  },
  {
    degree: "Secondary School Leaving Certificate (SSLC)",
    institution: "Aditya Vivekananda Matric Hr Sec School, Villupuram",
    score: "Percentage: 93%",
    level: "Secondary School"
  }
];

export const CERTIFICATES = [
  {
    title: "Fundamentals of AI Agents",
    issuer: "Hugging Face",
    category: "Autonomous Agents & Multi-Agent Architecture",
    certificateUrl: "https://drive.google.com/file/d/1RTECFk5EvtX2TdgxMHSFGqI3iPjolzPl/view?usp=sharing"
  },
  {
    title: "AI Foundation",
    issuer: "TCS iON",
    category: "Artificial Intelligence & Machine Learning Foundations",
    certificateUrl: "https://drive.google.com/file/d/1YfWytuMu62MpersYX20DKa1Npq0Fp8iy/view?usp=sharing"
  },
  {
    title: "SQL",
    issuer: "HackerRank",
    category: "Relational Databases & Query Optimization",
    certificateUrl: "https://drive.google.com/file/d/1zj1FpTAug-QtUyRrk74SMHmyyL8M-0nA/view?usp=sharing"
  },
  {
    title: "Python",
    issuer: "Skillup",
    category: "Python Programming & Data Scripting",
    certificateUrl: "https://drive.google.com/file/d/1lAwGiiHj0uMjs5Jf4K0mBNn3nnHg54zO/view?usp=sharing"
  }
];

export const ALL_SKILLS = [
  // Artificial Intelligence
  {
    name: "Machine Learning",
    category: "Artificial Intelligence",
    tag: "Supervised & Unsupervised Modeling",
    officialLogo: "scikitlearn",
    iconUrl: "https://api.iconify.design/lucide/brain-circuit.svg?color=%2300E5D4",
    core: true,
    usedIn: "Retinopathy Classifier",
  },
  {
    name: "Deep Learning",
    category: "Artificial Intelligence",
    tag: "Convolutional & Neural Architectures",
    officialLogo: "pytorch",
    iconUrl: "https://api.iconify.design/lucide/network.svg?color=%2300E5D4",
    core: true,
    usedIn: "Retinopathy & NLP Bot",
  },
  {
    name: "Generative AI",
    category: "Artificial Intelligence",
    tag: "Foundation Models & Synthesis Workflows",
    officialLogo: "genai",
    iconUrl: "https://api.iconify.design/lucide/sparkles.svg?color=%2300E5D4",
    core: true,
    usedIn: "Dakini AI & Voice RAG",
  },
  {
    name: "LLMs",
    category: "Artificial Intelligence",
    tag: "Gemini Integration & Voice Reasoning Pipelines",
    officialLogo: "gemini",
    iconUrl: "https://api.iconify.design/lucide/bot.svg?color=%2300E5D4",
    core: true,
    usedIn: "Dakini AI & Voice RAG",
  },
  {
    name: "AI Agents",
    category: "Artificial Intelligence",
    tag: "Autonomous Tool Use & Orchestration",
    officialLogo: "agent",
    iconUrl: "https://api.iconify.design/lucide/workflow.svg?color=%2300E5D4",
    core: true,
    usedIn: "Dakini AI Internship",
  },
  {
    name: "Prompt Engineering",
    category: "Artificial Intelligence",
    tag: "Grounded System Prompts & Source Transparency",
    officialLogo: "anthropic",
    iconUrl: "https://api.iconify.design/lucide/terminal.svg?color=%2300E5D4",
    core: true,
    usedIn: "Voice RAG & Copilots",
  },
  {
    name: "RAG",
    category: "Artificial Intelligence",
    tag: "BM25 + ChromaDB Hybrid Search, RRF & Grounding",
    officialLogo: "chromadb",
    iconUrl: "https://api.iconify.design/lucide/file-search.svg?color=%2300E5D4",
    core: true,
    usedIn: "Voice-Interactive RAG",
  },
  {
    name: "LangChain",
    category: "Artificial Intelligence",
    tag: "LangChain LCEL Chains, Retrieval & Ingestion",
    officialLogo: "langchain",
    iconUrl: "https://cdn.simpleicons.org/langchain/00E5D4",
    core: true,
    usedIn: "Voice-Interactive RAG",
  },
  {
    name: "LangGraph",
    category: "Artificial Intelligence",
    tag: "Stateful Cyclic Multi-Agent Graphs",
    officialLogo: "langgraph",
    iconUrl: "https://cdn.simpleicons.org/langgraph/00E5D4",
    core: true,
    usedIn: "Agentic Workflows",
  },
  {
    name: "MCP",
    category: "Artificial Intelligence",
    tag: "Model Context Protocol Server & Tooling",
    officialLogo: "mcp",
    iconUrl: "https://cdn.simpleicons.org/modelcontextprotocol/00E5D4",
    core: true,
    usedIn: "Dakini AI Internship",
  },
  {
    name: "Hugging Face",
    category: "Artificial Intelligence",
    tag: "Transformers, Datasets & AI Agent Foundations",
    officialLogo: "huggingface",
    iconUrl: "https://cdn.simpleicons.org/huggingface/00E5D4",
    core: true,
    usedIn: "Model Hub & Certs",
  },

  // Web Technologies & APIs
  {
    name: "FastAPI",
    category: "Web Technologies & APIs",
    tag: "High-Performance Async Python APIs",
    officialLogo: "fastapi",
    iconUrl: "https://cdn.simpleicons.org/fastapi/00E5D4",
    core: true,
    usedIn: "AI Service Backends",
  },
  {
    name: "REST APIs",
    category: "Web Technologies & APIs",
    tag: "Webhooks, Meta Graph API & CRM Sync",
    officialLogo: "rest",
    iconUrl: "https://api.iconify.design/lucide/webhook.svg?color=%2300E5D4",
    core: true,
    usedIn: "Dakini AI Internship",
  },
  {
    name: "React.js",
    category: "Web Technologies & APIs",
    tag: "Interactive Component UI Architecture",
    officialLogo: "react",
    iconUrl: "https://cdn.simpleicons.org/react/00E5D4",
    core: true,
    usedIn: "Portfolio & Web Apps",
  },
  {
    name: "HTML",
    category: "Web Technologies & APIs",
    tag: "Semantic Web Structure",
    officialLogo: "html",
    iconUrl: "https://cdn.simpleicons.org/html5/00E5D4",
    core: false,
    usedIn: "Web Interfaces",
  },
  {
    name: "CSS",
    category: "Web Technologies & APIs",
    tag: "Responsive Layouts & Tailwind CSS",
    officialLogo: "css",
    iconUrl: "https://api.iconify.design/devicon-plain/css3.svg?color=%2300E5D4",
    core: false,
    usedIn: "Web Interfaces",
  },
  {
    name: ".NET",
    category: "Web Technologies & APIs",
    tag: "Enterprise Application Framework",
    officialLogo: "dotnet",
    iconUrl: "https://cdn.simpleicons.org/dotnet/00E5D4",
    core: false,
    usedIn: "Backend Foundations",
  },

  // Databases & Vector Stores
  {
    name: "ChromaDB",
    category: "Databases & Vector Stores",
    tag: "Persistent Vector Embeddings, Metadata & Recovery",
    officialLogo: "chromadb",
    iconUrl: "https://api.iconify.design/lucide/database.svg?color=%2300E5D4",
    core: true,
    usedIn: "Voice-Interactive RAG",
  },
  {
    name: "MySQL",
    category: "Databases & Vector Stores",
    tag: "Relational Schemas & Query Tuning",
    officialLogo: "mysql",
    iconUrl: "https://cdn.simpleicons.org/mysql/00E5D4",
    core: true,
    usedIn: "SQL & Data Systems",
  },

  // Programming Languages
  {
    name: "Python",
    category: "Programming Languages",
    tag: "Primary AI, RAG & Automation Language",
    officialLogo: "python",
    iconUrl: "https://cdn.simpleicons.org/python/00E5D4",
    core: true,
    usedIn: "Dakini AI & All AI Work",
  },
  {
    name: "JavaScript",
    category: "Programming Languages",
    tag: "Modern Dynamic ES6+ Web Applications",
    officialLogo: "javascript",
    iconUrl: "https://cdn.simpleicons.org/javascript/00E5D4",
    core: true,
    usedIn: "React & Frontend UI",
  },
  {
    name: "Java",
    category: "Programming Languages",
    tag: "Object-Oriented Core Logic",
    officialLogo: "java",
    iconUrl: "https://api.iconify.design/devicon-plain/java.svg?color=%2300E5D4",
    core: false,
    usedIn: "CS Fundamentals",
  },
  {
    name: "C",
    category: "Programming Languages",
    tag: "Systems & Memory Foundations",
    officialLogo: "c",
    iconUrl: "https://cdn.simpleicons.org/c/00E5D4",
    core: false,
    usedIn: "CS Fundamentals",
  },

  // Tools & Version Control
  {
    name: "Git",
    category: "Tools & Version Control",
    tag: "Distributed Version Control & Branching",
    officialLogo: "git",
    iconUrl: "https://cdn.simpleicons.org/git/00E5D4",
    core: true,
    usedIn: "Daily Engineering",
  },
  {
    name: "GitHub",
    category: "Tools & Version Control",
    tag: "Repositories, Pull Requests & Workflows",
    officialLogo: "github",
    iconUrl: "https://cdn.simpleicons.org/github/00E5D4",
    core: true,
    usedIn: "Open Source & Teams",
  }
];

export const SKILL_CATEGORIES = [
  "ALL",
  "Artificial Intelligence",
  "Web Technologies & APIs",
  "Databases & Vector Stores",
  "Programming Languages",
  "Tools & Version Control"
];

// Predefined QA & Knowledge Base (Aligned with 5 Major RAG Engineering Areas & Resume)
export const PREDEFINED_QA = {
  "About Gokul?":
    "Gokul R is an AI Engineer Intern at Dakini AI (Chennai) experienced in developing LLM applications, hybrid-search RAG pipelines (BM25 + ChromaDB + RRF), voice AI workflows (STT/TTS), and MCP server integrations using Python, LangChain LCEL, and REST APIs.",

  "30-Sec Executive Summary":
    "• **Current Internship:** AI Engineer Intern at Dakini AI (Oct 2026 – Present, Chennai)\n" +
    "• **Internship Impact:** Built Voice AI (STT + LLMs + TTS) CRM pipelines, automated webhooks + Meta Graph API sync, MCP server tooling, and the My Team multi-user Admin workflow.\n" +
    "• **Top Project — Voice-Interactive Document RAG Pipeline:** Hybrid-search document intelligence combining PDF chunk/metadata extraction, BM25 + ChromaDB with Reciprocal Rank Fusion (RRF), Gemini via LangChain LCEL, Voice STT/TTS, source transparency, vector-store recovery & Streamlit.\n" +
    "• **Other Projects:** Hypertensive Retinopathy Classification (96% Accuracy, PyTorch EfficientNet-B7) & E-commerce NLP Chatbot (PyTorch & NLTK).\n" +
    "• **Availability:** Open to full-time AI Engineer & Software Developer roles.",

  "Resume?":
    "You can view or download Gokul's latest verified resume here:\n" +
    `• [View Resume PDF](${PROFILE.resumeUrl})`,

  "Availability & Roles?":
    "• **Status:** Actively open to full-time opportunities\n" +
    "• **Target Roles:** AI Engineer and Software Developer\n" +
    "• **Location:** Chennai, Tamil Nadu (Open to Chennai & across India)",

  "Skills?":
    "Gokul's verified technical stack:\n" +
    "• **Artificial Intelligence:** Machine Learning, Deep Learning, Generative AI, LLMs, AI Agents, Prompt Engineering, RAG (BM25, ChromaDB, RRF), LangChain LCEL, LangGraph, MCP, Hugging Face\n" +
    "• **Web Technologies & APIs:** FastAPI, REST APIs, React.js, Streamlit, .NET, HTML, CSS\n" +
    "• **Databases & Vector Stores:** ChromaDB, MySQL\n" +
    "• **Programming Languages:** Python, JavaScript, Java, C\n" +
    "• **Tools & Version Control:** Git, GitHub",

  "Internships?":
    "**Dakini AI — AI Engineer Intern** (October 2026 – Present · Chennai, India):\n" +
    "• Engineered AI-driven voice workflows integrating Speech-to-Text (STT), LLMs, and Text-to-Speech (TTS) pipelines with CRM systems to automate real-time customer interactions and lead management.\n" +
    "• Developed automated webhook subscriptions, Meta Graph API integrations, and Model Context Protocol (MCP) server tooling to synchronize multi-channel conversational data directly into CRM workflows.\n" +
    "• Created the My Team multi-user workflow allowing Admins to add or remove members, monitor team AI agents, and safely transfer Admin access.",

  "AI & Voice AI experience?":
    "• **Dakini AI (AI Engineer Intern):** Engineered real-time Voice AI workflows combining STT, LLMs, and TTS with CRM systems, plus automated webhooks, Meta Graph API sync, MCP server tooling, and My Team admin management.\n" +
    "• **Voice-Interactive Document RAG Pipeline (Top Project):** Built a hybrid-search, voice-interactive document intelligence system using PDF extraction/metadata chunking, BM25 + ChromaDB with Reciprocal Rank Fusion (RRF), Gemini + LangChain LCEL, STT/TTS, source transparency, vector-store recovery, and Streamlit.",

  "Projects?":
    "Gokul's featured engineering projects:\n" +
    "1. **Voice-Interactive Document RAG Pipeline (Top Project):** Hybrid-search voice PDF intelligence combining BM25, ChromaDB, RRF, Gemini + LangChain LCEL, STT/TTS & Streamlit: [GitHub Repo](https://github.com/GOKUL05102003/PDF_RAG_Pipeline)\n" +
    "2. **Hypertensive Retinopathy Classification:** 96% clinical accuracy across 5 stages with PyTorch EfficientNet-B7 & OpenCV: [GitHub Repo](https://github.com/GOKUL05102003/Classification-of-Hypertensive-Retinopathy)\n" +
    "3. **Chatbot for E-commerce Website:** PyTorch & NLTK conversational NLP assistant for customer support & recommendations: [GitHub Repo](https://github.com/GOKUL05102003/Chatbot-for-E-commerce-Website)",

  "Voice-Interactive Document RAG Pipeline architecture?":
    "**Voice-Interactive Document RAG Pipeline (Top Project)**\n" +
    "An advanced hybrid-search-based, voice-interactive document intelligence system that retrieves information from uploaded PDFs using keyword and semantic search, combines results through RRF, and generates source-grounded responses using Gemini.\n" +
    "• **1. Document Intelligence:** PDF extraction, chunking, embeddings, and metadata.\n" +
    "• **2. Advanced Retrieval:** BM25 keyword search, ChromaDB dense vectors, and Reciprocal Rank Fusion (RRF).\n" +
    "• **3. LLM Integration:** Gemini reasoning orchestrated with LangChain LCEL.\n" +
    "• **4. Voice AI:** Bidirectional Speech-to-Text (STT) and Text-to-Speech (TTS).\n" +
    "• **5. Reliability & UX:** Source transparency, vector-store recovery, and Streamlit UI.\n" +
    "• [View GitHub Repository](https://github.com/GOKUL05102003/PDF_RAG_Pipeline)",

  "Hypertensive Retinopathy Classification details?":
    "**Hypertensive Retinopathy Classification (96% Clinical Accuracy)**\n" +
    "• **Architecture & Pipeline:** Automated deep learning classifier built with PyTorch and EfficientNet-B7. Applies OpenCV & NumPy retinal fundus preprocessing, data augmentation, and transfer learning fine-tuning to classify five clinical severity stages (Normal to Malignant) with 96% accuracy.\n" +
    "• **Core Tech:** Python, PyTorch, EfficientNet-B7, OpenCV, Scikit-learn, NumPy.\n" +
    "• [View GitHub Repository](https://github.com/GOKUL05102003/Classification-of-Hypertensive-Retinopathy)",

  "Chatbot for E-commerce Website details?":
    "**Chatbot for E-commerce Website (PyTorch NLP Agent)**\n" +
    "• **Architecture & Pipeline:** Built an end-to-end conversational AI using NLTK tokenization/corpus preprocessing and a trained PyTorch neural network classifier to automate e-commerce customer support and product recommendations.\n" +
    "• **Core Tech:** Python, PyTorch, NLTK.\n" +
    "• [View GitHub Repository](https://github.com/GOKUL05102003/Chatbot-for-E-commerce-Website)",

  "Educational details?":
    "• **B.E. in Computer Science and Engineering:** University College of Engineering Villupuram — CGPA: 8.14\n" +
    "• **Higher Secondary Certificate (HSC):** Aditya Vivekananda Matric Hr Sec School, Villupuram — Percentage: 93%\n" +
    "• **Secondary School Leaving Certificate (SSLC):** Aditya Vivekananda Matric Hr Sec School, Villupuram — Percentage: 93%",

  "Certifications?":
    "• **Fundamentals of AI Agents** — Hugging Face\n" +
    "• **AI Foundation** — TCS iON\n" +
    "• **SQL** — HackerRank\n" +
    "• **Python** — Skillup",

  "Contact details?":
    "• **Location:** Chennai, Tamil Nadu\n" +
    "• **Email:** gokul05102003@gmail.com\n" +
    "• **Call:** +91 6380802728\n" +
    "• **GitHub:** [github.com/GOKUL05102003](https://github.com/GOKUL05102003)\n" +
    "• **LinkedIn:** [linkedin.com/in/gokulrajakumar](https://www.linkedin.com/in/gokulrajakumar/)"
};

export const RESUME_CONTEXT = `
Name: Gokul R
Status: Open to full-time opportunities (Target Roles: AI Engineer and Software Developer)
Location: Chennai, Tamil Nadu (Open to Chennai & across India)
Email: gokul05102003@gmail.com | Phone: +91 6380802728
Resume: ${PROFILE.resumeUrl}
GitHub: https://github.com/GOKUL05102003
LinkedIn: https://www.linkedin.com/in/gokulrajakumar/
Summary: ${PROFILE.summary}
Education:
1. B.E. in Computer Science and Engineering: University College of Engineering Villupuram - CGPA: 8.14
2. Higher Secondary Certificate (HSC): Aditya Vivekananda Matric Hr Sec School, Villupuram - Percentage: 93%
3. Secondary School Leaving Certificate (SSLC): Aditya Vivekananda Matric Hr Sec School, Villupuram - Percentage: 93%
Skills:
- Programming Languages: Python, Java, JavaScript, C
- Artificial Intelligence: Machine Learning, Deep Learning, Generative AI, LLMs, AI Agents, Prompt Engineering, RAG (BM25, ChromaDB, RRF), LangChain LCEL, LangGraph, MCP, Hugging Face
- Web Technologies & APIs: FastAPI, .NET, REST APIs, React.js, Streamlit, HTML, CSS
- Databases & Vector Stores: MySQL, ChromaDB
- Tools & Version Control: Git, GitHub
Projects (Top Project is #1 Voice-Interactive Document RAG Pipeline):
1. Voice-Interactive Document RAG Pipeline (Top Project): https://github.com/GOKUL05102003/PDF_RAG_Pipeline
   - Summary: An advanced hybrid-search-based, voice-interactive document intelligence system that retrieves information from uploaded PDFs using keyword and semantic search, combines results through RRF, and generates source-grounded responses using Gemini.
   - Five Engineering Areas:
     1) Document Intelligence: PDF extraction, chunking, embeddings, and metadata.
     2) Advanced Retrieval: BM25, ChromaDB, and Reciprocal Rank Fusion (RRF).
     3) LLM Integration: Gemini and LangChain LCEL.
     4) Voice AI: Speech-to-Text and Text-to-Speech.
     5) Reliability and User Experience: Source transparency, vector-store recovery, and Streamlit.
2. Hypertensive Retinopathy Classification (96% accuracy, PyTorch & EfficientNet-B7): https://github.com/GOKUL05102003/Classification-of-Hypertensive-Retinopathy
   - Architected an automated deep learning pipeline using PyTorch and EfficientNet-B7 with OpenCV image preprocessing, data augmentation, and transfer learning fine-tuning to achieve 96% classification accuracy across five clinical severity stages.
3. Chatbot for E-commerce Website (PyTorch & NLTK): https://github.com/GOKUL05102003/Chatbot-for-E-commerce-Website
Internship Experience:
- Dakini AI - AI Engineer Intern (October 2026 – Present, Chennai):
  * Engineered AI-driven voice workflows integrating Speech-to-Text (STT), LLMs, and Text-to-Speech (TTS) pipelines with CRM systems to automate real-time customer interactions and lead management.
  * Developed automated webhook subscriptions, Meta Graph API integrations, and Model Context Protocol (MCP) server tooling to synchronize multi-channel conversational data directly into CRM workflows.
  * Created the My Team multi-user workflow allowing Admins to add or remove members, monitor team AI agents and safely transfer Admin access.
Certifications:
- Fundamentals of AI Agents: Hugging Face
- AI Foundation: TCS iON
- SQL: HackerRank
- Python: Skillup
`;

function hasWord(text, word) {
  const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(?:^|[^a-z0-9])${escaped}(?:$|[^a-z0-9])`, "i").test(text);
}

export function matchPredefinedAnswer(query) {
  const q = query.toLowerCase().trim();
  if (!q) return null;

  // 1. Exact Q&A key match
  const exactKey = Object.keys(PREDEFINED_QA).find((k) => k.toLowerCase() === q);
  if (exactKey) return PREDEFINED_QA[exactKey];

  // 2. Specific project deep-dive routing BEFORE generic catch-alls
  const askingAllProjects =
    q === "projects" ||
    q === "projects?" ||
    q.includes("all projects") ||
    q.includes("list of projects") ||
    q.includes("his projects") ||
    q.includes("your projects");

  if (!askingAllProjects) {
    if (
      q.includes("voice-interactive document rag") ||
      q.includes("document rag") ||
      q.includes("pdf rag") ||
      q.includes("pdf_rag") ||
      q.includes("hybrid search") ||
      q.includes("bm25") ||
      hasWord(q, "rrf") ||
      q.includes("reciprocal rank fusion") ||
      q.includes("lcel") ||
      q.includes("streamlit") ||
      q.includes("vector-store recovery") ||
      q.includes("rerank") ||
      (hasWord(q, "rag") && (q.includes("architecture") || q.includes("project") || q.includes("pipeline") || q.includes("explain")))
    ) {
      return PREDEFINED_QA["Voice-Interactive Document RAG Pipeline architecture?"];
    }

    if (
      q.includes("retinopathy") ||
      q.includes("efficientnet") ||
      q.includes("clinical") ||
      q.includes("severity stage")
    ) {
      return PREDEFINED_QA["Hypertensive Retinopathy Classification details?"];
    }

    if (
      q.includes("e-commerce") ||
      q.includes("ecommerce") ||
      q.includes("chatbot for e-commerce") ||
      q.includes("nltk")
    ) {
      return PREDEFINED_QA["Chatbot for E-commerce Website details?"];
    }
  }

  // 3. Specific Dakini AI / Internship deep-dive routing
  if (
    q.includes("dakini") ||
    q.includes("intern") ||
    q.includes("internship") ||
    q.includes("intership") ||
    q.includes("experience") ||
    q.includes("my team") ||
    q.includes("lead management")
  ) {
    if (q.includes("voice ai") && !q.includes("dakini") && !q.includes("intern")) {
      return PREDEFINED_QA["AI & Voice AI experience?"];
    }
    return PREDEFINED_QA["Internships?"];
  }

  // 4. Core portfolio intents
  if (q.includes("30-sec") || q.includes("30s") || q.includes("executive summary") || q.includes("tldr")) {
    return PREDEFINED_QA["30-Sec Executive Summary"];
  }

  if (q.includes("resume") || hasWord(q, "cv") || q.includes("download") || q.includes("biodata")) {
    return PREDEFINED_QA["Resume?"];
  }

  if (
    q.includes("availability") ||
    q.includes("available") ||
    q.includes("hire") ||
    q.includes("hiring") ||
    q.includes("open to") ||
    q.includes("relocate") ||
    q.includes("opportunity") ||
    q.includes("opportunities") ||
    q.includes("full-time") ||
    q.includes("full time") ||
    q.includes("target role")
  ) {
    return PREDEFINED_QA["Availability & Roles?"];
  }

  if (
    q.includes("voice ai") ||
    hasWord(q, "stt") ||
    hasWord(q, "tts") ||
    q.includes("speech") ||
    hasWord(q, "crm") ||
    q.includes("webhook") ||
    q.includes("meta graph")
  ) {
    return PREDEFINED_QA["AI & Voice AI experience?"];
  }

  if (
    q.includes("about") ||
    q.includes("who is gokul") ||
    q.includes("who are you") ||
    q.includes("introduce") ||
    q.includes("summary") ||
    q.includes("profile")
  ) {
    return PREDEFINED_QA["About Gokul?"];
  }

  if (
    q.includes("contact") ||
    q.includes("github") ||
    q.includes("linkedin") ||
    q.includes("email") ||
    q.includes("mail") ||
    q.includes("phone") ||
    q.includes("mobile") ||
    hasWord(q, "call") ||
    q.includes("location")
  ) {
    return PREDEFINED_QA["Contact details?"];
  }

  if (
    q.includes("education") ||
    q.includes("college") ||
    q.includes("school") ||
    hasWord(q, "cgpa") ||
    hasWord(q, "hsc") ||
    hasWord(q, "sslc") ||
    q.includes("degree")
  ) {
    return PREDEFINED_QA["Educational details?"];
  }

  if (
    q.includes("certificate") ||
    q.includes("certification") ||
    q.includes("credential") ||
    q.includes("course") ||
    hasWord(q, "tcs") ||
    q.includes("skillup") ||
    q.includes("hugging") ||
    q.includes("hackerrank")
  ) {
    return PREDEFINED_QA["Certifications?"];
  }

  if (q.includes("project") || q.includes("projects")) {
    return PREDEFINED_QA["Projects?"];
  }

  if (
    q.includes("skill") ||
    q.includes("tech") ||
    q.includes("language") ||
    q.includes("stack") ||
    q.includes(".net") ||
    q.includes("fastapi") ||
    q.includes("fast api") ||
    q.includes("langchain") ||
    q.includes("langgraph") ||
    hasWord(q, "mcp") ||
    q.includes("agent") ||
    q.includes("python") ||
    q.includes("java") ||
    q.includes("machine learning") ||
    q.includes("deep learning") ||
    q.includes("pytorch") ||
    q.includes("chromadb") ||
    q.includes("mysql") ||
    q.includes("react") ||
    hasWord(q, "git") ||
    hasWord(q, "sql") ||
    hasWord(q, "rag") ||
    hasWord(q, "ai")
  ) {
    return PREDEFINED_QA["Skills?"];
  }

  return null;
}

export function getLocalAnswer(query) {
  return (
    matchPredefinedAnswer(query) ||
    "Gokul R is an AI Engineer Intern at Dakini AI and creator of the Voice-Interactive Document RAG Pipeline (BM25 + ChromaDB RRF, Gemini via LangChain LCEL, STT/TTS & Streamlit). Ask about his internship, specific projects, technical stack, or use Check JD Fit!"
  );
}
