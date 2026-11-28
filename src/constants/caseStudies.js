import { FiBookOpen, FiLayers, FiTrendingUp } from "react-icons/fi";

// ─── Case Studies Data ────────────────────────────────────────────────────────
// To add a file: drop your PDF in /public/case-studies/ and set file: "/case-studies/filename.pdf"
// Leave file: null to show "Coming Soon" badge.
// frameworkFile: PDF of the solving framework for the category card download CTA.

export const CASE_STUDY_CATEGORIES = [
  {
    id: "product-design",
    label: "Product Design",
    slug: "product-design",
    icon: FiLayers,
    tagline: "From problem space to pixel",
    description:
      "End-to-end product thinking covering user research, wireframes, prototypes and PRDs. Each case documents how I move from ambiguous problems to shipped features.",
    color: "purple",
    countLabel: (n) => `${n} case${n !== 1 ? "s" : ""}`,
    frameworkFile: "/case-studies/product-design-framework.pdf", // e.g. "/case-studies/product-design-framework.pdf"
  },
  {
    id: "business-analysis",
    label: "Business Analysis",
    slug: "business-analysis",
    icon: FiTrendingUp,
    tagline: "Translating business needs to technical reality",
    description:
      "Process mapping, requirements gathering, and strategic alignment. Documenting the bridge between business goals and engineering output.",
    color: "amber",
    countLabel: (n) => `${n} case${n !== 1 ? "s" : ""}`,
    frameworkFile: "/case-studies/business-analysis-framework.pdf",
  },
  {
    id: "business-stories",
    label: "Business Stories",
    slug: "business-stories",
    icon: FiBookOpen,
    tagline: "What people actually paid for",
    description:
      "Plain-language stories of startups that grew 10x, unusual businesses that won without venture capital, and companies that failed in public. Each one names the value a customer could understand in one sentence.",
    color: "violet",
    countLabel: (n) => `${n} ${n === 1 ? "story" : "stories"}`,
  },
];

// Each category's accent from the orb palette, as "R G B" for the --accent custom property.
export const CAT_COLORS = {
  purple: "124 108 255",
  blue: "169 189 255",
  emerald: "127 224 195",
  amber: "255 138 92",
  violet: "167 139 250",
};

/** Inline style that re-tints everything accent-coloured inside an element to the category colour. */
export const categoryAccent = (color) => ({ "--accent": CAT_COLORS[color] ?? CAT_COLORS.emerald });

export const DIFFICULTY_LEVELS = ["Beginner", "Intermediate", "Advanced"];

export const DIFFICULTY_DOT = {
  Beginner: "bg-mint",
  Intermediate: "bg-periwinkle",
  Advanced: "bg-coral",
};

export const formatMonth = (date) =>
  new Date(`${date}-01`).toLocaleDateString("en-US", { month: "short", year: "numeric" });

// QUESTIONS / CASE STUDIES
// Each entry belongs to a category and has rich tags for filtering.
export const CASE_STUDIES = [

  // PRODUCT DESIGN
  {
    id: "pd-005",
    category: "product-design",
    title: "AI Health Coach for Chronic Illness",
    question: "Design an AI-powered personal health coach for someone with chronic illness.",
    snapshot:
      "Designed an 'Ambient Health Orchestrator' to shift disease management from reactive to proactive. Solved interaction friction and data silos through passive biometric/environmental aggregation and a single-button natural language interface.",
    approach: ["Persona Definition", "Problem Prioritization", "Passive Data Aggregation", "Predictive Modeling", "Metric Definition"],
    tags: ["HealthTech", "AI Agent", "0 to 1", "Wearables", "UX Research"],
    difficulty: "Advanced",
    company: "Practice",
    date: "2025-05",
    file: "/case-studies/pd-005.pdf",
    detailedSolution: `
<h3>Why are we solving? - Goal & Objective</h3>
<p><strong>Goal:</strong> Empower patients with chronic illnesses to regain control over their daily lives by reducing the cognitive, emotional, and physical burden of managing their condition.</p>
<p><strong>Objective:</strong> Build a privacy-first, AI-driven mobile application that shifts disease management from reactive symptom tracking to proactive flare-up prevention, ultimately improving the patient's day-to-day quality of life.</p>
<h3>By When?</h3>
<ul>
  <li><strong>Phase 1 (<span class="term-tooltip" data-tooltip="Minimum Viable Product: The simplest version of a product that can be released to early customers to get feedback.">MVP<span class="term-icon">i</span></span> - 6 Months):</strong> Launch core ambient voice journaling, local device processing (for privacy), and basic wearable integration (<span class="term-tooltip" data-tooltip="Application Programming Interface: A way for two different pieces of software to talk to each other.">API<span class="term-icon">i</span></span>s like Apple Health/Google Fit) for passive data collection.</li>
  <li><strong>Phase 2 (V1 - 12 Months):</strong> Roll out the predictive AI model for flare-up forecasting and environmental <span class="term-tooltip" data-tooltip="Application Programming Interface: A way for two different pieces of software to talk to each other.">API<span class="term-icon">i</span></span> integrations (weather, air quality).</li>
  <li><strong>Phase 3 (Future - 18-24 Months):</strong> Develop generative clinical summary reports for doctors and pursue necessary regulatory compliance (e.g., <span class="term-tooltip" data-tooltip="Food and Drug Administration: Federal agency that regulates medical devices and software-as-a-medical-device (SaMD) products.">FDA<span class="term-icon">i</span></span> software-as-a-medical-device guidelines) for deeper health recommendations.</li>
</ul>
<h3>For whom? (3 Personas)</h3>
<ul>
  <li><strong>The Overwhelmed Newbie (The "Spiraling" Persona):</strong> Just diagnosed. They are terrified, googling everything, and trying to track 50 variables at once. They need direction.</li>
  <li><strong>The Fatigue-Hit Veteran (The "Burnout" Persona):</strong> Has had the condition for 10 years. They’ve stopped tracking because it’s depressing. They need invisibility.</li>
  <li><strong>The High-Performer (The "Optimizer" Persona):</strong> Wants to work a 60-hour week despite their condition. They want to know exactly how close they are to the "red line." They need data.</li>
</ul>
<h3>Problems</h3>
<ul>
  <li><strong>High Interaction Friction (The "Cost of Tracking"):</strong> Current solutions require active input at the exact moments when the user has the lowest physical or mental energy. This creates a paradox: the product is hardest to use when the user needs it most.</li>
  <li><strong>Disconnected Data Silos (The "Synthesis Gap"):</strong> Vital signals biometric, environmental, and behavioral are captured in isolation. There is no unified layer to correlate these disparate data points, leaving the user to manually connect the dots.</li>
  <li><strong>Lack of Predictive Visibility (The "Reactive Trap"):</strong> Most tools are digital rearview mirrors, they tell you what happened, not what will happen. This leaves users in a permanent state of "reactive management."</li>
  <li><strong>Emotional & Cognitive Tax (The "Reminder Burden"):</strong> Constant notifications serve as a persistent psychological reminder of the disease, leading to medical burnout.</li>
</ul>
<h3>Prioritization: What comes first?</h3>
<p>I’m prioritizing The Synthesis Gap and Interaction Friction. Why? Because predictive visibility is impossible without clean, multi-layered data. If we don’t make it easy to get data in (Friction) and merge it (Silos), the AI’s advice will be "garbage in, garbage out."</p>
<p><strong>The Trade-off:</strong> I’m de-prioritizing social features or "gamification." People with chronic illness don't want a "streak"; they want their life back.</p>
<h3>The Solution: The "Ambient Health Orchestrator"</h3>
<p>The solution is a cross-platform AI agent that lives on the user’s phone and is wearable, acting as a Translation Layer between their body and their environment.</p>
<h4>1. The Passive Data Aggregator (Solving Silos)</h4>
<p>The AI doesn't ask the user for data. It pulls via API from:</p>
<ul>
  <li><strong>Biometrics:</strong> Continuous <span class="term-tooltip" data-tooltip="Heart Rate Variability: A measure of the variation in time between each heartbeat, used to track stress and recovery.">HRV<span class="term-icon">i</span></span>, <span class="term-tooltip" data-tooltip="Blood Oxygen Saturation: The amount of oxygen in your blood, measured as a percentage.">SpO2<span class="term-icon">i</span></span>, and Sleep Stages (via Wearable).</li>
  <li><strong>Environment:</strong> Local barometric pressure, pollen counts, and temperature (via Weather API).</li>
  <li><strong>Behavior:</strong> Step counts, calendar intensity, and location (to track "rest time" vs. "active time").</li>
</ul>
<h4>2. The Natural Language Interface (Solving Friction)</h4>
<p>Instead of a UI with 20 buttons, the app is a single "Listen" button.<br/><strong>Scenario:</strong> If the user feels a flare-up, they just tap and say, "My knees are a 7 today." The AI's Job: It tags that "7" and instantly looks back at the last 48 hours of passive data to find the correlation. It’s an asynchronous journal.</p>
<h4>3. Proactive "Pre-Hab" Insights (The Proactive Shift)</h4>
<p>The system uses Predictive Modeling to identify "Pre-flare" signatures.<br/><strong>The Output:</strong> A push notification that is actionable and low-stress.<br/><em>"Hi [Name], we've noticed your resting heart rate is up and the weather is shifting. Based on your history, today is a high-risk day. We’ve drafted a 'Low Energy' version of your to-do list. Would you like to swap?"</em></p>
<h3>Metrics to Track Performance</h3>
<ul>
  <li><strong>The Predictability Score (Accuracy):</strong> What percentage of user-reported flare-ups were predicted by the AI 12+ hours in advance? (Goal: Higher accuracy builds Trust).</li>
  <li><strong>The Management-to-Life Ratio (Efficiency):</strong> Total time the user spends interacting with the app vs. hours of "active life" recorded. (Goal: Ratio should decrease. Product should be invisible).</li>
  <li><strong>The Agency Delta (Qualitative):</strong> A monthly "Control" survey. "Do you feel you are managing your illness, or is it managing you?" (Goal: Shift toward user feeling they have the upper hand).</li>
  <li><strong>Privacy Trust Score:</strong> Percentage of users who keep "Full Synthesis" (data sharing) toggled on after 90 days. (Goal: Keep it high to validate privacy-first design).</li>
</ul>

<div class="mt-8 p-6 bg-blue-50 rounded-xl border border-blue-100">
  <h3 class="text-blue-800 m-0 mb-2">💡 Pro Tips for Product Design Interviews</h3>
  <ul class="text-blue-900 m-0 pl-4">
    <li><strong>Challenge the Premise:</strong> Always validate if the problem actually needs solving before jumping into features.</li>
    <li><strong>Focus on Friction:</strong> The best products don't just add capabilities; they remove barriers.</li>
    <li><strong>Metrics Matter:</strong> Tie your design decisions back to measurable business or user outcomes.</li>
  </ul>
</div>
    `
  },

  // BUSINESS ANALYSIS
  {
    id: "ba-001",
    category: "business-analysis",
    title: "How did boAt beat JBL and Sony?",
    question: "Analyze how a new Indian brand won against global giants like JBL and Sony.",
    snapshot:
      "When boAt started, big companies like Sony and JBL owned the market. boAt didn't try to build better speakers. Instead, they changed how people thought about headphones. They stopped selling electronics and started selling fashion. This story shows how to win in a crowded market by changing the rules of the game.",
    approach: ["Changing the Product Goal", "Smart Pricing", "Building a Fanbase", "Fast Updates"],
    tags: ["Strategy", "Headphones", "Winning Plan", "India"],
    difficulty: "Advanced",
    company: "Practice",
    date: "2025-05",
    image: "/case-studies/aman-gupta.jpg",
    detailedSolution: `
<h3>How boAt Won by Changing the Rules</h3>
<p>When boAt started in 2016, the market for headphones was very crowded. This is what we call a <span class="term-tooltip" data-tooltip="A market where many similar products are sold, making it hard for one brand to stand out.">Commoditized Market<span class="term-icon">i</span></span>. On one side, you had expensive brands like Sony and JBL. On the other side, you had very cheap, low-quality headphones. Most people thought there was no space for a new brand.</p>

<p>But boAt did something counterintuitive. They stopped trying to out-build Sony. Instead, they decided that headphones should be fashion accessories, not just tools for music. They focused on how the product looked and how it made people feel.</p>

<h3>What You Will Learn</h3>
<p>This analysis shows how a new entrepreneur can win against giant companies by reframing what the product is. You will learn how to build a brand that people truly love, even if you don't have the biggest budget.</p>

<h3>1. Changing the Category: From Tools to Fashion</h3>
<p>Most headphone companies talk about bass and frequency. boAt talked about style. They designed their products to look like jewelry or clothing. They used bright colors and trendy designs. By doing this, they moved out of the electronics category and into the fashion category. This is called <span class="term-tooltip" data-tooltip="Changing how customers think about a product to avoid direct competition with giants.">Category Reframing<span class="term-icon">i</span></span>.</p>

<h3>2. The Power of the boAthead Community</h3>
<p>Instead of just buying ads, boAt built a tribe. They called their fans boAtheads. They used young influencers and cricketers to make the brand feel cool and local. This created an <span class="term-tooltip" data-tooltip="A deep emotional connection with customers that makes it hard for them to switch to another brand.">Emotional Moat<span class="term-icon">i</span></span>. Even if Sony made a slightly better speaker, people stayed with boAt because they felt like they belonged to a community.</p>

<h3>3. Treating Hardware Like Software</h3>
<p>In the past, hardware companies took years to launch a new product. boAt acted like a software company. They launched new designs every few months based on what customers said. They used <span class="term-tooltip" data-tooltip="Quickly using customer comments to fix products or launch new ones.">Feedback Loops<span class="term-icon">i</span></span> to stay ahead of the slow-moving giants. They didn't wait for perfect <span class="term-tooltip" data-tooltip="Research and Development: The process of creating new technology or improving existing ones.">R&D<span class="term-icon">i</span></span>; they launched fast and learned faster.</p>

<div class="mt-8 p-6 bg-emerald-50 rounded-xl border border-emerald-100">
  <h3 class="text-emerald-800 m-0 mb-2">The Big Lesson</h3>
  <p class="text-emerald-900 m-0 font-medium">You don't always need the best technology to win. Sometimes, you just need to understand your customer's feelings better than the giants do. boAt won because they understood that for young Indians, headphones are a part of their identity.</p>
</div>

<div class="mt-8 p-6 bg-blue-50 rounded-xl border border-blue-100">
  <h3 class="text-blue-800 m-0 mb-2">💡 Learning Experience for Entrepreneurs</h3>
  <p class="text-blue-900 mb-4 text-sm">For a new entrepreneur, the boAt story offers three powerful lessons:</p>
  <ul class="text-blue-900 m-0 pl-4 space-y-2">
    <li><strong>Don't Compete on Specs:</strong> If you are small, you can't win a feature war with a giant. Compete on things they can't easily copy, like your brand's personality.</li>
    <li><strong>Build a Tribe, Not a Customer List:</strong> Focus on making 1,000 people love you rather than 1,000,000 people just knowing you.</li>
    <li><strong>Speed is Your Only Advantage:</strong> Use your size to move faster. Launch quickly, listen to feedback, and update your product while the giants are still in meetings.</li>
  </ul>
</div>
    `
  },
  {
    id: "ba-002",
    category: "business-analysis",
    title: "How did OYO spread?",
    question: "Analyze the simple plan OYO used to grow quickly and fix broken hotels.",
    snapshot:
      "OYO didn't build its own hotels. Instead, they took existing small hotels and fixed them up. They made sure every room was clean and had basic things like Wi-Fi. This helped people trust them. This story shows how they grew from a small website to a huge brand by making things simple and reliable.",
    approach: ["Fixing Basic Quality", "Fast Growth Plan", "Simple over Fancy", "Money Guarantee"],
    tags: ["Growth", "Hotels", "Simple Strategy", "India"],
    difficulty: "Advanced",
    company: "Practice",
    date: "2025-05",
    image: "/case-studies/ritesh-agarwal.jpg",
    detailedSolution: `
<h3>The Story of How OYO Fixed Broken Hotels</h3>
<p>In 2013, if you wanted a cheap hotel in India, you never knew what you would get. One hotel might have a clean bed but no water. Another might have water but no privacy. People were scared to book cheap rooms because they didn't trust the quality. This is what we call a <span class="term-tooltip" data-tooltip="A market where many small players act on their own with no common standard.">Fragmented Market<span class="term-icon">i</span></span>.</p>

<p>Ritesh Agarwal saw that people didn't need fancy lobbies. They just wanted to know that the room would be clean and safe. He decided to fix this trust problem by making every hotel follow the same simple rules.</p>

<h3>What You Will Learn</h3>
<p>This story shows how a new entrepreneur can win by making a messy business simple. You will see how to grow fast by helping other business owners succeed alongside you.</p>

<h3>1. The Big Change: From Listing to Fixing</h3>
<p>At first, OYO was just a website that listed hotels. But Ritesh soon realized that just listing a bad hotel doesn't help anyone. He changed the plan. Instead of just listing them, OYO started fixing them. They created a simple list of 30 things every room must have, like white bedsheets, fast Wi-Fi, and clean bathrooms. By making every hotel look and feel the same, they turned a messy room into a trusted product.</p>

<h3>2. The Offer Owners Loved: The Minimum Guarantee</h3>
<p>How do you get thousands of hotel owners to join you quickly? OYO used a clever plan called the <span class="term-tooltip" data-tooltip="A promise to pay a business a fixed amount of money every month, even if they don't sell anything.">Minimum Guarantee<span class="term-icon">i</span></span>. They told hotel owners, "We will pay you a fixed amount of money every month, no matter how many guests stay. In return, we get to run your rooms and set the prices."</p>
<p>This was a win for owners because they didn't have to worry about losing money. For OYO, it meant they could add thousands of rooms very fast. Once they had the rooms, they used <span class="term-tooltip" data-tooltip="Changing prices based on how many people want the product at that time.">Dynamic Pricing<span class="term-icon">i</span></span> to make more money than they promised the owners.</p>

<h3>3. Consistency is the Secret Weapon</h3>
<p>While other companies tried to build fancy hotels, OYO focused on being predictable. For a traveler, knowing exactly what you will get is very valuable. They focused on the basics. This helped them keep costs low while scaling to many cities. In business, having a <span class="term-tooltip" data-tooltip="A special advantage that makes it hard for competitors to copy or beat you.">Moat<span class="term-icon">i</span></span> often means just being the most reliable choice.</p>

<div class="mt-8 p-6 bg-emerald-50 rounded-xl border border-emerald-100">
  <h3 class="text-emerald-800 m-0 mb-2">The Big Lesson</h3>
  <p class="text-emerald-900 m-0 font-medium">OYO grew fast because they solved a trust problem. They didn't just sell rooms; they sold a promise that the room would be okay. For a new entrepreneur, your best product is often just a reliable solution to a common worry.</p>
</div>

<div class="mt-8 p-6 bg-blue-50 rounded-xl border border-blue-100">
  <h3 class="text-blue-800 m-0 mb-2">💡 Learning Experience for Entrepreneurs</h3>
  <p class="text-blue-900 mb-4 text-sm">This OYO story shows how to build a huge business by fixing a broken system. Here are three simple lessons:</p>
  <ul class="text-blue-900 m-0 pl-4 space-y-2">
    <li><strong>Fix the Basics:</strong> Don't try to be fancy. Just fix the three things your customers complain about most.</li>
    <li><strong>Help Your Partners Grow:</strong> If you take away the risk for your partners (like the hotel owners), they will help you grow much faster.</li>
    <li><strong>Own the Standard:</strong> If you can't trust others to do a good job, create a simple list of rules and make sure everyone follows them.</li>
  </ul>
    `
  },
  {
    id: "ba-003",
    category: "business-analysis",
    title: "How did Snitch grow so rapidly?",
    question: "Analyze how Snitch became a leader in men's fashion by doing the opposite of traditional brands.",
    snapshot:
      "Most fashion brands try to sell to everyone. Snitch focused only on men. Most brands launch few styles every season. Snitch launches new styles every single day. This story shows how they used speed and a narrow focus to win in a space that was already full of giants.",
    approach: ["Narrow Audience Focus", "Ultra-Fast Fashion", "Smart Social Media", "Quick Inventory"],
    tags: ["Fashion", "Speed", "Growth", "D2C"],
    difficulty: "Intermediate",
    company: "Practice",
    date: "2025-05",
    image: "/case-studies/siddharth-dungarwal.png",
    detailedSolution: `
<h3>The Story of Snitch: Speed as a Superpower</h3>
<p>The fashion world is one of the hardest businesses to enter. You have global giants like Zara and H&M, and local giants like Westside. Most people said that starting a new clothing brand was a bad idea. But Snitch grew from zero to a huge brand in just a few years. They did this by breaking two big rules of fashion.</p>

<p>First, they ignored women's fashion entirely. Second, they stopped thinking in "seasons." They realized that young Indian men wanted new styles every week, not every few months.</p>

<h3>What You Will Learn</h3>
<p>This story shows how a new entrepreneur can win by narrowing their focus and moving faster than anyone else. You will see how to turn speed into a business advantage.</p>

<h3>1. The Power of "Men Only"</h3>
<p>Most brands try to be "everything to everyone." But when you do that, you become average. Snitch focused only on men's fast fashion. By doing this, they understood their customers better than any general brand. They knew exactly what fit, what colors, and what styles young men wanted. This is what we call a <span class="term-tooltip" data-tooltip="A small, specific part of a larger market that has its own unique needs.">Niche Market<span class="term-icon">i</span></span>.</p>

<h3>2. New Styles Every Single Day</h3>
<p>Traditional brands launch new clothes 4 times a year (Spring, Summer, etc.). Snitch launches dozens of new <span class="term-tooltip" data-tooltip="Stock Keeping Unit: A unique code for every individual product or style.">SKUs<span class="term-icon">i</span></span> every single day. They act more like a news website than a clothing brand. This keeps their customers coming back to their app daily just to see "what's new."</p>
<p>Because they launch so many styles in small amounts, they don't get stuck with a lot of old clothes that nobody wants. This is called high <span class="term-tooltip" data-tooltip="How quickly a company sells its products and replaces them with new ones.">Inventory Turnover<span class="term-icon">i</span></span>, and it is the secret to making money in fashion.</p>

<h3>3. Selling Directly to the Fan</h3>
<p>Instead of selling in big malls first, Snitch sold directly through their own website and app. This is the <span class="term-tooltip" data-tooltip="Direct to Consumer: Selling products directly to customers without using middle-men like big department stores.">D2C Model<span class="term-icon">i</span></span>. It allowed them to keep all the profit and, more importantly, all the data. They knew exactly who was buying and what they liked. This helped them spend their marketing money much more wisely.</p>

<h3>4. Instagram as a Shop Floor</h3>
<p>Snitch didn't spend millions on TV ads. They used Instagram to show off their new styles every day. They made the brand feel fast, young, and alive. For a new entrepreneur, this is a masterclass in using free or low-cost tools to build a massive brand presence.</p>

<div class="mt-8 p-6 bg-emerald-50 rounded-xl border border-emerald-100">
  <h3 class="text-emerald-800 m-0 mb-2">The Big Lesson</h3>
  <p class="text-emerald-900 m-0 font-medium">Snitch proved that you don't need to be the biggest to win. You just need to be the fastest and the most focused. By solving a specific problem for a specific group of people, you can beat giants who are too slow to change.</p>
</div>

<div class="mt-8 p-6 bg-blue-50 rounded-xl border border-blue-100">
  <h3 class="text-blue-800 m-0 mb-2">💡 Learning Experience for Entrepreneurs</h3>
  <p class="text-blue-900 mb-4 text-sm">For anyone starting a business, the Snitch story offers three key takeaways:</p>
  <ul class="text-blue-900 m-0 pl-4 space-y-2">
    <li><strong>Narrow Your Focus:</strong> It is better to be the #1 choice for a small group than the #10 choice for everyone.</li>
    <li><strong>Speed is a Moat:</strong> If you can launch 10 times faster than your competitor, you will learn 10 times faster than them.</li>
    <li><strong>Own Your Data:</strong> By selling directly to your users, you learn what they want much faster than if you sell through a middle-man.</li>
  </ul>
</div>
    `
  },

  // BUSINESS STORIES
  // Public companies. Not projects I worked on. Numbers are from reporting named in the copy.
  {
    id: "zerodha-20-rupee-broker",
    category: "business-stories",
    title: "How Zerodha Grew 10x by Charging ₹20 a Trade",
    question: "A broker that refused to call you with a stock tip became India's largest. It took no venture capital to do it.",
    snapshot:
      "Zerodha charged a flat ₹20 a trade, skipped stock tips, and grew from 1 million users in 2019 to 10.2 million by September 2022. Fortune India reported the 10x. No outside investors.",
    approach: ["One price anyone can repeat", "No tips, no research desk", "Customers paid to join", "No venture capital"],
    tags: ["Zerodha", "Startup growth", "10x", "Bootstrapped", "India", "Discount broker"],
    difficulty: "Beginner",
    company: "Public story",
    date: "2022-09",
    cover: "/case-studies/covers/zerodha.jpg",
    coverAlt: "The Bombay Stock Exchange building on Dalal Street, with live prices on the ticker",
    coverCredit: "BSEINDIA · CC BY-SA 3.0",
    coverCreditUrl: "https://commons.wikimedia.org/wiki/File:BSE_building_at_Dalal_Street.JPG",
    detailedSolution: `
<p>This is a public business story, not a project I worked on. The figures below come from Fortune India, the Times of India, and Moneycontrol.</p>
<h2>The joke that gave the value away</h2>
<p>In 2010, Nithin and Nikhil Kamath opened a brokerage in Bengaluru and named it Zerodha. Zero, plus rodha, a Sanskrit word for obstruction. The offer was strange for the time. A trade cost ₹20. Not a percentage of the money you put in. Twenty rupees, whether the order was small or large.</p>
<p>Full-service brokers charged a cut of the trade and employed people to phone you with buy and sell ideas. Some of them joked that ₹20 would not buy samosas. That joke is the whole case. Customers understood the price in one sentence. The incumbents were selling advice. Zerodha was selling the trade, and nothing else.</p>
<h2>What the customer was actually buying</h2>
<p>A discount broker does not tell you what to buy. It takes the order and gets out of the way. Zerodha spent nothing on a research desk, and it passed that saving on. Later it made equity delivery free and kept the ₹20 cap for intraday and futures trades. The promise stayed the same: you will not be surprised by the bill, and nobody will ring you with a tip.</p>
<p>The unusual part was how they got customers. Most startups pay to acquire a user. Zerodha charged about ₹200 to open an account. Fortune India quoted Nithin Kamath saying they made money when a customer joined. The sign-up was not a cost. It was a fee.</p>
<h2>How the 10x happened</h2>
<p>The first year was small. Moneycontrol reported about 3,000 accounts. Growth was slow on purpose. They did not raise venture capital, so they were not obliged to buy users.</p>
<p>Two outside changes did the heavy lifting after 2016. Cheap mobile data, and account opening that no longer needed a stack of paper. In the year to March 2017 they added about 170,000 customers, more than they had added in total before that.</p>
<p>By January 2019 they were India's largest broker, with 8.47 lakh active clients, just ahead of ICICI Securities, according to the Times of India, citing NSE data. Then the pandemic pulled a new crowd into the market. Fortune India put the user base at 1 million in 2019 and 10.2 million by September 2022. That is the 10x. Same price. Same refusal to sell tips. A much bigger room.</p>
<p>The business made money while it grew. Fortune India reported profit of ₹2,094 crore on revenue of ₹4,964 crore in FY22. That is the opposite of the usual startup chart, where the line of users goes up and the line of losses goes with it.</p>
<h2>Why this is hard to copy, and what is not</h2>
<p>The flat fee itself was copied. Other discount brokers showed up. What travelled less well was the restraint. No investor asking for a bigger year. No call centre whose job was to sound sure about a stock. A product, Kite, that active traders actually kept open. The Times of India quoted Nikhil Kamath saying nearly 90 percent of clients used it. The fee got people in the door. The screen kept them.</p>
<p>If you are starting something, the usable piece is the sentence a stranger can repeat. "₹20, whatever the size of the trade." Not a deck. A price and a thing you will not do. Zerodha's thing was: we will not pretend to know which stock you should buy.</p>
<h2>Questions people ask about Zerodha</h2>
<h3>How did Zerodha grow so fast?</h3>
<p>A flat ₹20 fee, free delivery trades later, and account opening that became easy on a phone. Fortune India reported users rising from 1 million in 2019 to 10.2 million by September 2022. They did not buy that growth with venture capital.</p>
<h3>What is a discount broker?</h3>
<p>A broker that executes the trade and does not sell research or stock tips. The missing research team is why the fee can be low.</p>
<h3>Did Zerodha raise venture capital?</h3>
<p>No. It stayed privately owned by the founders. That is why it could refuse to spend heavily to acquire customers.</p>
<p>The same test, cheap and easy to understand, shows up in a different industry in <a href="/case-studies/business-stories/physics-wallah-youtube-to-unicorn">how Physics Wallah grew from a free YouTube class</a>. The opposite bet, an expensive course sold with a loan, is <a href="/case-studies/business-stories/why-byjus-failed">why Byju's failed</a>.</p>
    `
  },
  {
    id: "physics-wallah-youtube-to-unicorn",
    category: "business-stories",
    title: "How Physics Wallah Grew from a Free YouTube Class",
    question: "A teacher in Prayagraj put physics on YouTube for free, then charged ₹999. Revenue grew ninefold in a year.",
    snapshot:
      "Physics Wallah grew from free YouTube classes to a $1.1 billion valuation in 2022. Alakh Pandey said revenue grew ninefold in FY22. Courses cost about ₹999 to ₹4,500, not a loan.",
    approach: ["Free class as the shop window", "A price a family can pay", "Profitable before the fundraise", "Hindi, not a sales script"],
    tags: ["Physics Wallah", "Startup growth", "Edtech", "YouTube", "India", "Unicorn"],
    difficulty: "Beginner",
    company: "Public story",
    date: "2022-06",
    cover: "/case-studies/covers/physics-wallah.jpg",
    coverAlt: "A hand writing calculus on a blackboard",
    coverCredit: "Monstera Production · Pexels",
    coverCreditUrl: "https://www.pexels.com/photo/equations-written-on-blackboard-6238297/",
    detailedSolution: `
<p>This is a public business story, not a project I worked on. The figures below come from TechCrunch and YourStory, including numbers Alakh Pandey stated.</p>
<h2>The class was the product</h2>
<p>Alakh Pandey started teaching physics and chemistry for the JEE and NEET on YouTube in 2016, from Prayagraj. The videos were free. He talked the way a student revises, not the way a brand film talks. People who could not pay for Kota, or could not leave home, could still sit in the class.</p>
<p>That is the unusual move. Most education companies start with a sales team and a price. He started with a teacher and a camera. The free video was not a trailer for a brand. It was the teaching.</p>
<h2>The value, in one price</h2>
<p>When he charged, the first course, Lakshya, was ₹999 for physics. YourStory reported that about 70,000 students signed up for that six-month course. Later paid batches sat around ₹1,000 to ₹4,500 a year. Rival apps were selling courses that cost tens of thousands of rupees, often more, and often with a loan attached.</p>
<p>A parent could explain the purchase at the dinner table. "The same teacher, from the free videos, for less than a phone bill a month." That sentence is the value proposition. Not "personalised learning." Not "AI tutor." A known teacher, a low price, and no one sitting in the living room with a form.</p>
<h2>Ninefold, then a unicorn</h2>
<p>TechCrunch reported his statement that revenue in FY22 was nine times FY21, and that the company had been profitable since the start, with cash in the bank. In June 2022 Westbridge and GSV Ventures put in $100 million. The valuation was $1.1 billion. It was the company's first institutional round. The growth had already happened on YouTube and on a cheap course.</p>
<p>YourStory put app signups in 2021 at 2.1 million. Offline centres came later, and those cost more, on the order of ₹30,000 to ₹35,000 a year. The online price stayed the hook. The classroom was an extra, not the thing that made the company.</p>
<h2>What to copy</h2>
<p>Give the real thing away long enough that strangers already trust the person. Then charge an amount a family can pay from this month's salary, not from a lender. Pandey did not outspend Byju's. He underpriced the fear. The student already knew his voice before anyone asked for money.</p>
<p>The contrasting story, same students, opposite sale, is <a href="/case-studies/business-stories/why-byjus-failed">why Byju's failed after a $22 billion valuation</a>. A company that also refused outside money, in software rather than teaching, is <a href="/case-studies/business-stories/zoho-no-investors">how Zoho reached $1 billion with no investors</a>.</p>
<h2>Questions people ask about Physics Wallah</h2>
<h3>How did Physics Wallah grow?</h3>
<p>Free JEE and NEET classes on YouTube, then a paid course around ₹999 to ₹4,500. Alakh Pandey said revenue grew ninefold in FY22. The company became a unicorn in June 2022 at $1.1 billion.</p>
<h3>Why was the price the strategy?</h3>
<p>Coaching in India was sold as a large, scary purchase. A four-figure course let a middle-class family say yes without a loan. The free videos had already done the convincing.</p>
<h3>Was Physics Wallah profitable before funding?</h3>
<p>Pandey told TechCrunch it had been profitable since the beginning. The $100 million round came after that, not before.</p>
    `
  },
  {
    id: "why-byjus-failed",
    category: "business-stories",
    title: "Why Byju's Failed After a $22 Billion Valuation",
    question: "India's most valuable startup promised a teacher in an app. A lot of parents were sold an expensive course and a loan.",
    snapshot:
      "Byju's was valued at $22 billion in 2022 after raising over $5.8 billion. By early 2024 investors had marked it down toward $1 billion. The product people heard about and the sale they sat through were not the same thing.",
    approach: ["Name the promise", "Name the actual sale", "Debt and late accounts", "What the markdown measured"],
    tags: ["Byju's", "Startup failure", "Edtech", "India", "Valuation"],
    difficulty: "Beginner",
    company: "Public story",
    date: "2024-02",
    cover: "/case-studies/covers/byjus.jpg",
    coverAlt: "An empty lecture hall facing a blank blackboard",
    coverCredit: "Pixabay · Pexels",
    coverCreditUrl: "https://www.pexels.com/photo/brown-wooden-chairs-207691/",
    detailedSolution: `
<p>This is a public business story, not a project I worked on. The figures below come from CNBC, TechCrunch, and later reporting in the Financial Express. It sticks to what those outlets documented: the valuation, the money raised, the sales model, the debt, and the accounts.</p>
<h2>The promise was simple. The sale was not.</h2>
<p>Byju's told India it would put a great teacher on a tablet. For a while, that was a clean value proposition. A child who could not get to a top school could still sit with a clear lesson. During the pandemic, when classrooms shut, investors believed it at full volume. In 2022 the company was valued at $22 billion, the highest for a startup in India. The Financial Express, citing TechCrunch, put the money raised from 2015 to 2022 at more than $5.8 billion.</p>
<p>The unusual part is how far the sale drifted from that sentence. Families were visited at home. Courses ran for years and cost what a car costs. Many were financed. The person in the living room was not the teacher from the ad. The person was a salesperson with a target. Parents were not buying "a lesson tonight." They were signing a long contract, often before a child had sat through a week of it.</p>
<h2>Buying size, then running out of trust</h2>
<p>The money went into acquisitions as well as classes. Aakash, the coaching chain, cost close to $1 billion. WhiteHat Jr cost about $300 million. More brands were added on top. The company was assembling a pile of education businesses faster than it was proving that one of them kept students.</p>
<p>When schools reopened, the rush to apps slowed. The bills did not. CNBC reported that Byju's was struggling with a $1.2 billion loan, that it had delayed financial filings, and that in 2023 its auditor, Deloitte, and three board members left. Operating losses for the core online business, once the late 2022 numbers appeared, were about ₹2,400 crore. In February 2024 the US unit, Byju's Alpha, filed for Chapter 11. BlackRock and others marked the stake down until reports put the company near $1 billion. A $22 billion headline had fallen by about 95 percent.</p>
<p>Insolvency proceedings against the parent company followed in India. Courts and lenders spent the next year on where the money had gone, including a disputed transfer out of the US unit. Those fights are public record. They are not required to see the earlier break. The break was already in the sale.</p>
<h2>The lesson, without the courtroom</h2>
<p>A value proposition is the sentence a customer repeats before they pay. Byju's sentence was "a great teacher, on a screen." The payment was a multi-year course pushed in the home, often with credit. When those two sentences diverge, growth is a count of contracts, not of children who learned something. Contracts can be booked in a quarter. Learning shows up later, and by then the cash has been spent on the next acquisition.</p>
<p>The company that sold the other sentence, a known teacher at a price you can pay this month, is <a href="/case-studies/business-stories/physics-wallah-youtube-to-unicorn">Physics Wallah</a>. The company that refused the pile of outside money altogether is <a href="/case-studies/business-stories/zoho-no-investors">Zoho</a>.</p>
<h2>Questions people ask about the Byju's collapse</h2>
<h3>Why did Byju's fail?</h3>
<p>It sold long, expensive courses, often on finance, faster than it could show that students stayed and learned. It borrowed and acquired heavily. Filings slipped, the auditor left, and the valuation was cut from $22 billion in 2022 to around $1 billion in early 2024 reports.</p>
<h3>What was Byju's valued at?</h3>
<p>$22 billion at the 2022 peak. CNBC reported later markdowns that took published marks to about $1 billion.</p>
<h3>How is this different from Physics Wallah?</h3>
<p>Physics Wallah charged about ₹999 to ₹4,500 and gave the teaching away first on YouTube. Byju's asked for a large commitment up front, often through a salesperson in the house. One price a family can refuse easily. The other is a contract.</p>
    `
  },
  {
    id: "zoho-no-investors",
    category: "business-stories",
    title: "How Zoho Reached $1 Billion with No Investors",
    question: "A software company in a Tamil Nadu village crossed a billion dollars in revenue. It never took venture capital.",
    snapshot:
      "Zoho reached more than $1 billion in annual revenue with no outside investors, no debt, and no IPO. Sridhar Vembu runs it from a village in Tenkasi. More than 50 business apps, priced so a small company can start free.",
    approach: ["No outside money", "One product, then the next", "Hire and teach locally", "A price a small business can start on"],
    tags: ["Zoho", "Bootstrapped", "Unusual business", "SaaS", "India"],
    difficulty: "Beginner",
    company: "Public story",
    date: "2022-11",
    cover: "/case-studies/covers/zoho.jpg",
    coverAlt: "The gateway of the Kasi Viswanathar temple in Tenkasi, Tamil Nadu",
    coverCredit: "Vinayaraj · CC BY-SA 4.0",
    coverCreditUrl: "https://commons.wikimedia.org/wiki/File:Kasi_Viswanathar_temple,_Tenkasi_2014_(11).jpg",
    detailedSolution: `
<p>This is a public business story, not a project I worked on. The figures below come from TechCrunch, Business Standard, and The Hindu BusinessLine, including what Sridhar Vembu has said on the record.</p>
<h2>The unusual decision</h2>
<p>The normal story of a software company is a short one. Build a product, raise money, hire faster than revenue, sell or list. Zoho did not do that. Sridhar Vembu and his co-founders kept the company private. TechCrunch wrote in 2022 that Zoho had never taken outside investment. In November 2022 the company said annual revenue had crossed $1 billion. Vembu told Business Standard that even people inside Zoho had not believed an Indian product company could get there, because none had.</p>
<p>He does not run it from a glass tower. After years in the US he moved to Govindapperi, a village in Tenkasi district in Tamil Nadu. The Hindu BusinessLine interviewed him there in 2023. By then the company had close to 12,000 people. A large share of the work sits in small towns, with people the company hired nearby and taught.</p>
<h2>What a customer pays for</h2>
<p>Zoho sells the software a business uses to keep itself standing: mail, documents, sales, books, support. TechCrunch counted more than 50 products, about 80 million users, and more than 600,000 businesses that pay. A small team can start free. A larger one pays a subscription that undercuts Salesforce, Google, and Microsoft on price, not on slogans.</p>
<p>The value proposition is dull on purpose. "The tools to run the company, at a price you can keep paying, from a firm that does not need to flip you to the next investor." Dull is a feature when the buyer is a 20-person firm that cannot afford a migration every three years.</p>
<h2>Why no investors was the product</h2>
<p>Vembu's point, repeated in the BusinessLine interview, is freedom. In a downturn Zoho could accept slower growth and thinner profit so it would not have to lay people off. A company with a board full of funds, or a share price, has a harder time making that choice. He also said the company was profitable and carried no debt. Staying private was not a delay on the way to an IPO. He said they would not list.</p>
<p>The cost of that choice is speed. Zoho did not become a household name in one news cycle. It added a product, made a modest profit, and funded the next product itself. That is a bad plan if the market disappears in eighteen months. It is a good plan if the customer is still going to need accounts and a help desk in twenty years.</p>
<h2>What to copy</h2>
<p>You do not need a village, and you do not need fifty products. You need one tool a real business will pay for next year, priced so they do not have to raise money of their own to afford you. Then you keep the profit and build the next tool. The unusual part of Zoho is not the software category. Every large company sells software. The unusual part is refusing the money that would have forced a different company.</p>
<p>Another Indian company that stayed off venture capital and still grew 10x is <a href="/case-studies/business-stories/zerodha-20-rupee-broker">Zerodha</a>. The warning next to both stories is <a href="/case-studies/business-stories/why-byjus-failed">Byju's</a>, which raised more than $5 billion and still ran out of trust.</p>
<h2>Questions people ask about Zoho</h2>
<h3>Did Zoho raise venture capital?</h3>
<p>No. TechCrunch and the company both describe it as never having taken outside investment. Vembu has said it will stay private.</p>
<h3>How big is Zoho?</h3>
<p>It said annual revenue crossed $1 billion in 2022. TechCrunch reported about 80 million users and more than 600,000 paying businesses at that time. The Hindu BusinessLine later described nearly 12,000 employees.</p>
<h3>Why does it matter that the CEO works from a village?</h3>
<p>Because the talent model matches the ownership model. Zoho hires and trains people in small towns instead of bidding only in Bengaluru and Chennai. That keeps costs sane and gives the company a pool its rivals are not fighting over.</p>
    `
  },
];
