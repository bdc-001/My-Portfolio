import project1 from "../assets/projects/project-1.webp";
import project2 from "../assets/projects/project-2.webp";
import stayoraImage from "../assets/projects/stayora.webp";
import productOsImage from "../assets/projects/product-os.webp";
import quantumImage from "../assets/projects/quantum.webp";
import accessShieldImage from "../assets/projects/accessshield.webp";
import convinImage from "../assets/projects/convin.webp";
import aspireImage from "../assets/projects/aspire.webp";
import revenueImage from "../assets/projects/revenue-attribution.webp";
import utsavPhoto from "../assets/testimonials/utsav-tiwari.jpg";
import umerPhoto from "../assets/testimonials/umer-ashik.jpg";
import anujPhoto from "../assets/testimonials/anuj-singh.jpg";
import zeeshanPhoto from "../assets/testimonials/zeeshan-akhtar.jpg";

export const PROFILE = {
  name: "Arsalaan Mohammed",
  role: "Product Manager",
  company: "Convin.ai",
  location: "Bangalore, India",
  headline: "from the first messy customer call to the number that moved.",
  tagline:
    "Engineer turned PM at Convin.ai. I prototype in code, ship with engineers, and write up what every build taught me.",
};

export const HERO_PROOF = [
  { value: "−65%", label: "LLM infra cost" },
  { value: "$1.7M", label: "Renewals influenced" },
  { value: "07", label: "Projects shipped" },
];

export const ABOUT_FACTS = [
  { label: "Based in", value: "Bangalore, India" },
  { label: "Grew up in", value: "Darjeeling" },
  { label: "Studied", value: "IIT (ISM) Dhanbad" },
  { label: "Recognised", value: "LinkedIn Top PM Voice" },
];

export const NOW = [
  {
    label: "Building",
    text: "LLM infrastructure and AI insight products at Convin.ai.",
  },
  {
    label: "Writing",
    text: "About AI, lead intelligence, and the unglamorous parts of product.",
  },
  {
    label: "Off the clock",
    text: "Guitar, Urdu shayari, and the occasional valuation report.",
  },
];

/** The hero ship log. `stage`: 0 discover, 1 building, 2 shipped. Keep it to what you're actually working on. */
export const HERO_BUILDS = [
  {
    id: "loop",
    stage: 2,
    title: "Loop",
    source: "Side build",
    problem: "A release shipped in the repo, and the launch was still a blank page.",
    build: "Loop drafts the campaign and the film from the code, then waits.",
    outcome: { value: "100%", label: "Approved before it files in Drive" },
    href: "/work/loop",
  },
  {
    id: "self-hosted-llms",
    stage: 2,
    title: "Self-hosted LLMs",
    source: "Convin",
    problem: "Third-party LLM bills grew with every single call.",
    build: "Fine-tuned open models, served on our own H200s.",
    outcome: { value: "−65%", label: "LLM infra cost" },
    href: "/work/convin",
  },
  {
    id: "rule-engine",
    stage: 1,
    title: "No-code QA rule engine",
    source: "Convin",
    problem: "Every new QA rule for a CX team needed an engineer to write it.",
    build: "A rule builder CX teams configure themselves, no tickets.",
    outcome: { value: "No-code", label: "QA rules set by CX teams" },
    href: "/work/convin",
  },
  {
    id: "stayora",
    stage: 2,
    title: "Stayora trip agent",
    source: "Side build",
    problem: "AI trip planners stop at a paragraph and leave the booking to you.",
    build: "An agent that plans the trip, asks for approval, then books it.",
    outcome: { value: "Live", label: "Plan, approve, pay in ₹" },
    href: "/work/stayora",
  },
  {
    id: "rejected-calls",
    stage: 0,
    title: "Rejected-call study",
    source: "Convin",
    problem: "30-second “rejected” calls were skipped, or misread as hot leads.",
    build: "Listening to 100 of them end to end before writing a spec.",
    outcome: { value: "100", label: "Calls heard end to end" },
    href: "/blog/the-gold-in-rejected-calls",
  },
  {
    id: "quantum",
    stage: 0,
    title: "QuanTum stock agent",
    source: "Side build",
    problem: "Can a research agent learn from the picks it got wrong?",
    build: "Every pick scored on 9 factors, then checked against the Nifty.",
    outcome: { value: "9", label: "Scoring factors, 3 horizons" },
    href: "/work/quantum",
  },
];

export const ABOUT_PARAGRAPHS = [
  "I was hired to keep teams talking. A year later, I make the things those conversations used to hand off.",
  "A feature leaves as something people can click, and as the words that go with it. I put the screen in front of someone while the question is still warm. The post, the carousel, the film, the one-pager and the brief leave with it.",
  "The morning is already on the desk before I sit down. The tickets, the messages, the code and the calls are already in one place. I look for the thread they share, and the writing starts there. I still read the end before anything is allowed to move.",
];

export const ABOUT_STATS = [
  { value: "65%", label: "LLM infra cost cut" },
  { value: "$1.7M", label: "Renewals influenced" },
  { value: "30+", label: "Consulting projects" },
  { value: "$400k+", label: "Capital raised" },
];

export const JOURNEY = [
  {
    when: "The hills",
    title: "North Point, Darjeeling",
    text: "Single child, protective parents, a beautiful cage with a view. I sketched, wrote poetry, and dreamed small.",
  },
  {
    when: "The city",
    title: "Frank Anthony Public School, Kolkata",
    text: "Pure science on paper. In practice, solving calculus in the margins of my biology notes.",
  },
  {
    when: "2020",
    title: "A pandemic and a drop year",
    text: "COVID cost me an attempt. YouTube at 1.5x became my coaching centre; 98.7 percentile followed.",
  },
  {
    when: "IIT (ISM)",
    title: "B.Tech, Chemical Engineering, IIT Dhanbad",
    text: "Coordinated the Product Management Club, co-founded Black Diamond Consulting, and travelled like I was making up for lost time.",
  },
  {
    when: "Jan – May 2023",
    title: "Product Management Intern, Aspire",
    text: "Migrated 800+ clients across payment rails with zero downtime, and automated accounting integrations for 1,000+ SMEs.",
  },
  {
    when: "Sept 2023 – now",
    title: "Associate Product Manager II, Convin.ai",
    text: "Joined on a PPO, full-time since June 2025. Now leading LLM cost, Convin Sense billing and MCP for enterprise CX teams.",
  },
];

export const WORK = [
  {
    slug: "convin",
    type: "experience",
    featured: true,
    title: "Convin",
    subtitle: "Making enterprise conversation intelligence cheaper, smarter, and self-serve.",
    role: "Associate Product Manager II",
    period: "June 2025 – Present",
    image: convinImage,
    category: "B2B SaaS · AI",
    problem:
      "Convin's AI stack depended on expensive third-party LLM inference, QA rules for customer conversations needed engineering tickets, and insights rarely reached the leaders who could act on them.",
    solution:
      "Benchmarked ~10 models against human-reviewed datasets and moved the workload to self-hosted Qwen, with a cost dashboard steering model routing. Built the usage-based billing and monetisation foundation for Convin Sense, led a security-first MCP rollout, shipped LLM conversational insights for enterprise CXOs, bilingual voice agents, and a no-code Rule Engine QA teams run themselves.",
    impact: [
      { value: "~65%", label: "LLM inference cost cut" },
      { value: "28", label: "Enterprise accounts on the Rule Engine ($1.3M ACV)" },
      { value: "+20%", label: "Weekly active leadership users" },
    ],
    stack: ["LLM Cost & Evals", "Usage-based Billing", "MCP", "Voice Agents", "No-code Rule Engine"],
    relatedPosts: ["the-gold-in-rejected-calls"],
  },
  {
    slug: "aspire",
    type: "experience",
    featured: true,
    title: "Aspire",
    subtitle: "Migrating high-value accounts and automating SME accounting, without breaking trust.",
    role: "Product Management Intern",
    period: "Jan 2023 – May 2023",
    image: aspireImage,
    category: "Fintech",
    problem:
      "A critical migration of high-value accounts between payment rails, alongside slow, manual accounting workflows for SME customers.",
    solution:
      "Owned the migration of 800+ clients from Nium-SG to DBS-HK payment rails across engineering, compliance and ops. Drove QuickBooks Online and Xero integrations that automate expense categorisation and bank-feed sync.",
    impact: [
      { value: "800+", label: "Clients migrated" },
      { value: "Zero", label: "Downtime on high-value accounts" },
      { value: "1,000+", label: "SME clients on automated sync" },
    ],
    stack: ["Payment Rails", "API Integrations", "Migration Planning", "Fintech Ops"],
    relatedPosts: [],
  },
  {
    slug: "loop",
    type: "project",
    track: "flagship",
    title: "Loop",
    subtitle: "Every release becomes a launch. The campaign and the film come from the code, the team approves, and Loop files them in Drive.",
    role: "Solo builder",
    period: "2026",
    image: productOsImage,
    category: "Launch marketing · AI",
    repo: "https://github.com/bdc-001/Product-OS",
    pipeline: ["Read the release", "Draft the launch", "Team approves", "File it in Drive"],
    problem:
      "The code merges, and the launch is still a blank page. The post, the one-pager and the film have to be written by hand from a release nobody has time to reread.",
    solution:
      "Built Loop, a self-hosted workspace whose main job is the launch. It reads what merged, drafts the campaign and the launch film from the code, and files them in Drive after the team approves. The same place holds the week, Jira, Cliq, PRDs, prototypes and the roadmap, plus sales tasks, avatar videos and a market watch. Each workspace brings its own AI keys. Nothing writes back to Jira until a person says so.",
    impact: [
      { value: "100%", label: "Launches approved before they file" },
      { value: "Drive", label: "Campaigns and films land in Drive" },
      { value: "MIT", label: "Open source and self-hosted" },
    ],
    stack: ["Next.js", "TypeScript", "Material UI", "FastAPI", "SQLite", "PostgreSQL", "Redis", "Playwright"],
    relatedPosts: [],
  },
  {
    slug: "stayora",
    type: "project",
    track: "build",
    title: "Stayora",
    subtitle: "Hotel booking for India, with an AI travel agent that plans the whole trip and waits for your approval before anyone pays.",
    role: "Solo builder",
    period: "2026",
    image: stayoraImage,
    category: "Travel · AI agents",
    repo: "https://github.com/bdc-001/Stayora",
    live: "https://stayora-psi.vercel.app/plan-trip",
    pipeline: ["Describe the trip", "Agent plans", "You approve", "Pay in ₹"],
    problem:
      "Planning a trip in India means juggling a dozen tabs: hotels in one, ideas in another, payments somewhere else. Most AI trip planners stop at a nice paragraph and leave the actual booking to you.",
    solution:
      "Built a full booking platform (search, filters, Stripe checkout in rupees, bookings and refunds, an owner dashboard with business insights) and put an itinerary agent on top. You describe the trip in plain language, the agent proposes stays and day plans, you approve, and the bookable hotels go straight to checkout. A human signs off on every rupee.",
    impact: [
      { value: "3", label: "Services: React app, Express API, Python agent" },
      { value: "98", label: "Commits, shipped solo" },
      { value: "100%", label: "Bookings human-approved" },
    ],
    stack: ["React", "TypeScript", "Express", "MongoDB", "FastAPI", "PydanticAI", "Stripe", "Playwright"],
    relatedPosts: [],
  },
  {
    slug: "quantum",
    type: "project",
    track: "build",
    image: quantumImage,
    title: "QuanTum",
    subtitle: "An equity research agent for Indian markets that reads the news, scores stocks across three horizons, and learns from its own misses.",
    role: "Solo builder",
    period: "2026",
    category: "Fintech · AI agents",
    repo: "https://github.com/bdc-001/Market-Research",
    pipeline: ["Market news", "Gemini extracts", "9-factor score", "Checked vs Nifty"],
    problem:
      "Retail research on Indian stocks is either noise from tip channels or hours of reading filings. I wanted a system that starts from what is actually moving the market and holds itself accountable for its picks.",
    solution:
      "Headlines from five Indian business outlets are extracted by Gemini into tickers, catalysts and sentiment. Nine factors, weighted by market regime, score each stock for this week, this year and five years. Every pick is later checked against the Nifty: factor weights shift toward what actually produced alpha, and a critic agent writes durable rules from its mistakes.",
    impact: [
      { value: "9", label: "Scoring factors" },
      { value: "3", label: "Investment horizons" },
      { value: "5", label: "News sources parsed daily" },
    ],
    stack: ["Python", "FastAPI", "React", "Gemini", "Turso"],
    relatedPosts: [],
  },
  {
    slug: "niyam",
    type: "project",
    track: "build",
    image: accessShieldImage,
    title: "Niyam",
    subtitle: "Four agents scan a website, grade it A+ to F, and hand the owner ADA fixes in plain English.",
    role: "Solo builder",
    period: "2026",
    category: "Compliance · AI agents",
    repo: "https://github.com/bdc-001/ADA-Compliance",
    pipeline: ["Scout", "Audit", "Fix", "Report"],
    problem:
      "Small businesses get sued over ADA issues they never saw, and the report is written for an auditor, not the person who has to fix the page.",
    solution:
      "Niyam runs four agents in a row. A Scout renders the page. An Auditor runs 34 WCAG 2.1 AA checks with axe-core, grades it A+ to F, and scores the lawsuit risk. An Engineer uses a vision model to write real alt text and copy-paste fixes. A Closer says it in plain English, the kind of line an owner understands: a blind visitor cannot use this form. A free scan covers the homepage. A deeper audit walks up to 10 pages and exports the fixes. A script tag stays on the live site and keeps repairing alt text and ARIA.",
    impact: [
      { value: "34", label: "WCAG 2.1 AA checks" },
      { value: "4", label: "Agents: scout, audit, fix, report" },
      { value: "A–F", label: "Grade, plus a lawsuit risk score" },
    ],
    stack: ["Python", "FastAPI", "Playwright", "axe-core", "Gemini", "OpenAI"],
    relatedPosts: [],
  },
  {
    slug: "revenue-attribution-engine",
    type: "project",
    track: "earlier",
    title: "Revenue Attribution Engine",
    subtitle: "An AI-weighted attribution and marketing-mix model for CX revenue.",
    role: "Developer",
    period: null,
    image: revenueImage,
    category: "Analytics · AI",
    problem:
      "CX centres couldn't trust their revenue numbers. Fragmented CRM integrations made attribution inaccurate and incentives were allocated on guesswork.",
    solution:
      "Built a platform with AI-weighted attribution and marketing-mix modelling for ROI, plus fraud detection and cohort analysis on top.",
    impact: [
      { value: "200+", label: "API endpoints" },
      { value: "300+", label: "Records tested" },
      { value: "MMM", label: "ROI optimisation model" },
    ],
    stack: ["Go", "React", "PostgreSQL"],
    relatedPosts: ["the-gold-in-rejected-calls"],
  },
  {
    slug: "black-diamond-consulting",
    type: "project",
    track: "earlier",
    title: "Black Diamond Consulting",
    subtitle: "A venture-capital consulting firm, built from a college hostel.",
    role: "Co-Founder",
    period: "IIT (ISM) Dhanbad",
    image: project1,
    imageTreatment: "invert",
    category: "Consulting · VC",
    problem:
      "SMEs and early startups struggled to scale their tech projects and raise pre-seed funding without access to experienced operators.",
    solution:
      "Co-founded a venture-capital consulting firm from scratch, validated by IIT (ISM)'s incubation centre, delivering tech builds and fundraising support.",
    impact: [
      { value: "30+", label: "Projects delivered" },
      { value: "Top-tier", label: "Clients" },
      { value: "Tech + VC", label: "Builds and fundraising" },
    ],
    stack: ["Strategy", "Consulting", "Venture Capital"],
    relatedPosts: ["from-darjeeling-to-iit-dhanbad"],
  },
  {
    slug: "organhub",
    type: "project",
    track: "earlier",
    title: "OrganHub",
    subtitle: "Coordinating organ donation across donors, NGOs, and hospitals.",
    role: "Product Designer",
    period: null,
    image: project2,
    category: "HealthTech",
    problem:
      "The organ donation ecosystem is fragmented, causing delays and coordination failures exactly when time matters most.",
    solution:
      "Designed a research-led, responsive web app enabling end-to-end coordination across donors, NGOs, and hospitals.",
    impact: [
      { value: "15+", label: "Screens designed" },
      { value: "3", label: "Stakeholder groups" },
      { value: "E2E", label: "Coordination flow" },
    ],
    stack: ["UX Research", "Web App", "Healthcare"],
    relatedPosts: [],
  },
];

export const OFF_THE_CLOCK = [
  {
    key: "music",
    title: "Music",
    text: "I'm a vocalist and I play the guitar. Music is my meditation: it helps me find rhythm in chaos, which translates surprisingly well to roadmaps.",
  },
  {
    key: "markets",
    title: "Markets",
    text: "I love the numbers game. Stocks, valuation reports, market cycles. I believe in compounding, whether it's wealth or knowledge.",
  },
  {
    key: "content",
    title: "Content",
    text: "I share learnings, market research, and product notes on LinkedIn, where I earned the Top Product Management Voice badge, and on YouTube.",
  },
];

export const COUPLET = {
  lines: [
    "Khudi ko kar buland itna ke har taqdeer se pehle,",
    "Khuda bande se khud pooche, bata teri raza kya hai?",
  ],
  translation:
    "Elevate yourself so high that before every decree, God Himself asks you: what is your will?",
  author: "Allama Iqbal",
};

/** LinkedIn recommendations. `highlight` must be an exact substring of `text`. */
export const TESTIMONIALS = [
  {
    text: "I had the opportunity to work closely with Arsalaan from the Product team, where he owned the Analytics and Billing modules end-to-end. He has an excellent eye for detail and a strong understanding of both product and business requirements. What stood out most was his sense of ownership: he consistently went the extra mile to ensure things were well thought through, executed smoothly, and delivered with quality. He is sharp, dependable, collaborative, and always open to feedback and discussion. I've really enjoyed working with Arsalaan and would highly recommend him to any product team looking for someone who takes true ownership and gets things done.",
    highlight: "someone who takes true ownership and gets things done",
    author: "Utsav Tiwari",
    role: "Customer Success & Revenue Strategy, Enterprise SaaS",
    relation: "Senior colleague",
    date: "Aug 2026",
    photo: utsavPhoto,
  },
  {
    text: "When I first met Arsalaan over a Google Meet call back when he was an intern, I honestly thought he'd just be another face passing through. I couldn't have been more wrong. Watching him work his way up to an APM has been incredible. What sets Arsalaan apart is his pure curiosity. He wants to understand everything, not just his side of product management. His requirements are always clean, but his biggest strength is listening and communication, which is rare for a PM. We would brainstorm an abstract idea, and he'd show up the next day with a solid solution.",
    highlight: "What sets Arsalaan apart is his pure curiosity.",
    author: "Mohammed Umer Ashik S",
    role: "Product Design Manager at Equal AI",
    relation: "Senior colleague",
    date: "Jun 2026",
    photo: umerPhoto,
  },
  {
    text: "I had the pleasure of working with Arsalaan on a comprehensive secondary research project focusing on 10+ Japanese and Western automotive OEMs. His work was exceptionally well-organized and thorough, showcasing his strong problem-solving and logical thinking abilities.",
    highlight: "exceptionally well-organized and thorough",
    author: "Anuj Singh",
    role: "Strategy at Accenture",
    relation: "Managed me directly",
    date: "Jun 2024",
    photo: anujPhoto,
  },
  {
    text: "Arsalaan did a project with me at Mailmodo where he demonstrated exceptional skill and dedication. During this project he analyzed the low PageSpeed pages using lab and user environments, focused on improving Core Web Vitals such as Input Delay (INP) and Largest Contentful Paint (LCP), and provided technical solutions aimed at enhancing the mobile page speed score. Arsalaan's contributions have been invaluable for the organization.",
    highlight: "exceptional skill and dedication",
    author: "Zeeshan Akhtar",
    role: "Ex-Head of Marketing at Mailmodo",
    relation: "Managed me directly",
    date: "Jun 2024",
    photo: zeeshanPhoto,
  },
];

export const RECOMMENDATIONS_URL = "https://www.linkedin.com/in/arsalaan-pm/details/recommendations/";

export const CONTACT = {
  address: "Bangalore, Karnataka",
  email: "arsalaan.bdc@gmail.com",
  linkedin: "https://www.linkedin.com/in/arsalaan-pm/",
  youtube: "https://www.youtube.com/@ArsalaanMd25",
  github: "https://github.com/bdc-001",
  resume: "/Mohammed_Resume_2026.pdf",
};
