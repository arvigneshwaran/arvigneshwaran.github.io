/* ============================================================
   PORTFOLIO DATA — edit only this file to update the website.
   To reuse for a friend: replace these values + assets/img/.
   Leave a link as "" to hide its button.
   ============================================================ */
window.PORTFOLIO = {
  profile: {
    name: "A R Vigneshwaran",
    shortName: "Vignesh",
    role: "Cybersecurity & Software Engineer",
    headline: ["Securing the", "digital", "world."],
    intro: "B.E. Cyber Security student building practical AI + cybersecurity systems — from web application security testing to runtime protection for AI agents.",
    badge: "open to opportunities",
    photo: "assets/img/vignesh.webp",
    email: "a.r.vigneshwaran359@gmail.com",
    github: "https://github.com/arvigneshwaran",
    linkedin: "",          // add your LinkedIn URL to show the button
    resume: "assets/A_R_Vigneshwaran_Resume.pdf",
    stats: [
      { value: "B.E.", label: "Cyber Security · 4th year" },
      { value: "1", label: "Security internship" },
      { value: "5", label: "Certifications" }
    ],
    floatingChips: ["Web App Security", "ethical_hacking", "AI + Security"]
  },

  about: {
    text: "I'm a B.E. Cyber Security student with hands-on experience in web application security, vulnerability assessment, ethical hacking and AI-enabled security solutions. I'm interested in building practical AI + cybersecurity systems and pursuing roles in cybersecurity, penetration testing and security engineering.",
    education: [
      { title: "B.E. Cyber Security", place: "SRM Madurai College of Engineering & Technology, Tamil Nadu", meta: "Expected 2027 · 4th year" }
    ],
    interests: ["Security Engineering", "Ethical Hacking & Penetration Testing", "AI + Cybersecurity"]
  },

  skills: [
    { group: "Cybersecurity", items: ["OWASP ZAP", "Burp Suite", "Nmap", "Wireshark", "Docker", "Web Security", "Vulnerability Assessment"] },
    { group: "Programming", items: ["Python", "Java"] },
    { group: "Web", items: ["HTML", "CSS", "React", "Node.js", "Firebase"] },
    { group: "App", items: ["Flutter", "Android Studio", "Xcode"] },
    { group: "AI / ML", items: ["Machine Learning", "TensorFlow / PyTorch"] },
    { group: "Tools", items: ["Git", "GitHub", "VS Code"] }
  ],

  projectsIntro: {
    title: "Selected Projects",
    text: "Building secure, intelligent, and user-focused digital solutions across cybersecurity, artificial intelligence, and software engineering."
  },

  /* cover.kind: "illustration" (original SVG art) or "screenshot" (real image) */
  projects: [
    {
      id: "agentguard",
      featured: true,
      title: "AgentGuard",
      fullTitle: "AgentGuard – A Multi-Layer Zero-Trust Runtime Security Framework for Agentic AI Systems",
      category: "AI Security · Desktop Application",
      status: "Working Prototype",
      team: "A R Vigneshwaran, S Joshua Tony Bastin, R Hariram",
      summary: "A desktop app that scores every message between AI agents and blocks prompt-injection attacks before they spread. Team project.",
      description: "AgentGuard checks every message passed between the agents of a multi-agent AI pipeline (Planner → Recon → Fetcher → Executor). Its detection engine, SentinelMAS, combines four independent signals into one weighted risk score and blocks a suspicious message at the hop where it appears. The app runs controlled simulations, so the defense can be compared with no protection and with a simple keyword filter.",
      featuresLabel: "Key Features",
      features: ["Four-signal risk score: lexical, semantic drift, role and tool checks", "Every agent-to-agent message checked, hop by hop", "Animated pipeline view of a message being scored", "Simulator with overt and stealth attacks", "Adaptive attacker lab with a limited query budget", "JSON, CSV and HTML report export", "Optional mode with live LLM APIs"],
      stackLabel: "Tech Stack",
      stack: ["Electron", "JavaScript", "HTML", "CSS", "TF-IDF", "LLM APIs"],
      cover: { kind: "illustration", art: "shield" },
      gallery: [
        { src: "assets/img/agentguard-pipeline.webp", caption: "Pipeline view: a message scored at each hop" },
        { src: "assets/img/agentguard-dashboard.webp", caption: "Dashboard with the four detection signals" }
      ],
      github: "https://github.com/arvigneshwaran/AgentGuard",
      demo: ""
    },
    {
      id: "web-vapt",
      title: "Web Application Vulnerability Assessment",
      fullTitle: "Web Application Vulnerability Assessment and Security Analysis",
      category: "Cybersecurity · VAPT · Internship",
      status: "Completed",
      org: "We Touch Technologies, Madurai",
      duration: "June 2026 – July 2026",
      summary: "A controlled web application security assessment with OWASP ZAP and OWASP Juice Shop in a Docker lab.",
      description: "Conducted a controlled web application security assessment using OWASP ZAP and OWASP Juice Shop in a Docker-based laboratory environment. The scan covered 165 URLs with 4,061 requests and raised six types of alert: two medium, one low and three informational. The report explains each finding, the fix and the limits of the scan.",
      featuresLabel: "Key Features",
      features: ["Automated vulnerability scanning", "Passive and active security testing", "Web application security analysis", "Vulnerability identification", "Risk assessment and reporting", "Security remediation recommendations"],
      stackLabel: "Tech Stack",
      stack: ["OWASP ZAP", "Docker", "OWASP Juice Shop", "OWASP Top 10"],
      cover: { kind: "screenshot", src: "assets/img/zap-alerts.webp", alt: "OWASP ZAP alerts panel after scanning OWASP Juice Shop" },
      gallery: [
        { src: "assets/img/zap-spider-scan.webp", caption: "Spider scan in OWASP ZAP" },
        { src: "assets/img/zap-active-scan.webp", caption: "Active scan in OWASP ZAP" },
        { src: "assets/img/juice-shop-home.webp", caption: "OWASP Juice Shop running locally in Docker" }
      ],
      report: "assets/VAPT_Report_Juice_Shop.pdf",
      github: "",
      demo: ""
    },
    {
      id: "looper-zone",
      title: "Looper Zone",
      fullTitle: "Looper Zone – Free, Private Apps for Android and the Web",
      category: "Web & Android Apps · Privacy by Design",
      status: "Live",
      summary: "Three free apps with no ads and no login: Habit Planner, Money and PDF Tools. They work offline and keep all data on the user's device.",
      description: "Looper Zone is my set of small everyday apps. Habit Planner covers habits, tasks and a study timer. Money tracks spending against a monthly budget. PDF Tools turns photos into PDFs and joins, splits, shrinks and password-protects files. Each app runs in the browser, can be installed on a computer or iPhone, and has an Android version. What people type or open stays on their own device. I build the apps with the help of AI tools, and more useful everyday apps are planned.",
      featuresLabel: "Key Features",
      features: ["Three live apps with their own website", "Works offline, installable from the browser", "Data stays on the device, no account needed", "Android versions do not request internet access", "Backup and restore in Habit Planner and Money", "Android builds automated with GitHub Actions"],
      stackLabel: "Tech Stack",
      stack: ["JavaScript", "HTML", "CSS", "PWA", "Java (Android)", "GitHub Actions"],
      cover: { kind: "screenshot", src: "assets/img/looper-zone-cover.webp", alt: "Looper Zone apps on three phones: Habit Planner, Money and PDF Tools" },
      phoneShots: true,
      gallery: [
        { src: "assets/img/looper-habits.webp", caption: "Habit Planner: daily habits" },
        { src: "assets/img/looper-progress.webp", caption: "Habit Planner: monthly progress" },
        { src: "assets/img/looper-money.webp", caption: "Money: budget for the month" },
        { src: "assets/img/looper-pdf-tools.webp", caption: "PDF Tools: all tools" }
      ],
      github: "https://github.com/Looper-Zone",
      demo: "https://looper-zone.github.io/"
    }
  ],

  moreProjects: [
    { title: "Smart Traffic Signal Management System for Ambulance Route Clearance", text: "A smart traffic concept to prioritize ambulance movement and enable faster route clearance.", stack: [] },
    { title: "Canteen Menu & Billing System", text: "Digital canteen system with menu categories, item availability, pricing, cart and Firebase-backed data.", stack: ["React", "Firebase"] }
  ],

  experience: [
    {
      role: "Cybersecurity Intern",
      org: "We Touch Technologies",
      period: "08 Jun 2026 – 08 Jul 2026",
      points: [
        "Performed web application vulnerability assessment using OWASP ZAP, Docker, and OWASP Juice Shop.",
        "Identified and analyzed common web security vulnerabilities and documented security findings.",
        "Internship project: Web Application Vulnerability Assessment and Security Analysis."
      ]
    }
  ],

  /* image + pdf are optional: when present, the card gets a "View" button */
  certifications: [
    { title: "Introduction to Cybersecurity", issuer: "Cisco Networking Academy", date: "Sep 2026", image: "assets/certs/cisco-intro-cybersecurity.webp", pdf: "assets/certs/cisco-intro-cybersecurity.pdf" },
    { title: "Continuous Integration and Delivery — DevOps", issuer: "Infosys", date: "Oct 2026", image: "assets/certs/infosys-devops-cicd.webp", pdf: "assets/certs/infosys-devops-cicd.pdf" },
    { title: "Introduction to Agile Methodology", issuer: "Infosys", date: "Oct 2026", image: "assets/certs/infosys-agile.webp", pdf: "assets/certs/infosys-agile.pdf" },
    { title: "Internet of Things", issuer: "SRMIST", date: "", image: "", pdf: "" },
    { title: "Python for Data Science", issuer: "SRMIST", date: "", image: "", pdf: "" }
  ],
  activities: ["Class Representative", "Technical Event Participation", "NCC"],

  /* ============ LIVE FEATURES (leave "" to switch one off) ============ */
  integrations: {
    // Contact form: messages arrive in this inbox (FormSubmit, free, already activated).
    // Changing this address, or using the site on another domain, needs a new activation email click.
    contactFormEmail: "a.r.vigneshwaran359@gmail.com",

    // Optional backup service: paste a Web3Forms access key to use it instead of FormSubmit.
    web3formsKey: "",

    // GitHub: public repos with this topic appear under "From GitHub".
    githubUser: "arvigneshwaran",
    githubTopic: "portfolio",

    // Google Sheets: File → Share → Publish to web → pick the tab → CSV → paste the link.
    // When set, the sheet replaces the projects / certifications above.
    sheetProjectsCsv: "",
    sheetCertificationsCsv: "",

    // Visitor counter: your GoatCounter code, e.g. "vignesh" for vignesh.goatcounter.com
    goatcounter: ""
  }
};
