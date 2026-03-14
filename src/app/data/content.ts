export type Project = {
  id: string;
  title: string;
  summary: string;
  metrics: string;
  tools: string[];
  problem: string;
  approach: string;
  analysis: string[];
  impact: string[];
};

export const hero = {
  name: "Roobal Waghmare",
  headline: "Strategic Thinker with CS Background—Solving Business Problems Through Data & Frameworks",
  subheadline:
    "MBA candidate @ IIM Jammu with a Computer Science foundation from IIIT Nagpur, bridging strategy, analytics, and execution.",
  primaryCta: { label: "Download CV", href: "/cv.pdf" },
  secondaryCta: { label: "Let's Connect", href: "mailto:roobalwaghmare47@gmail.com" },
};

export const about = {
  paragraphs: [
    "I am an MBA candidate at IIM Jammu with a B.Tech in Computer Science from IIIT Nagpur, focused on solving complex business problems with structured thinking and data-led insights.",
    "I bridge strategy and execution by combining frameworks like Porter's Five Forces, STP/4Ps, VRIO, and McKinsey 7S with analytics in Excel, Tableau, and Power BI to uncover growth opportunities and improve profitability.",
    "Seeking strategy consulting, product management, or business analytics roles where I can apply rigorous problem-solving, collaborate cross-functionally, and ship recommendations that move key business metrics.",
  ],
  stats: [
    { label: "Strategic Projects", value: "6+" },
    { label: "Certifications", value: "2" },
    { label: "CS Experience", value: "4 yrs" },
  ],
};

export const projects: Project[] = [
  {
    id: "sony",
    title: "Sony PlayStation — Marketing Strategy & Analysis",
    summary: "STP and 4Ps evaluation to drive PS5 adoption and revenue growth.",
    metrics: "~123M MAU | ~47.4M PS+ subs | 24% YoY software revenue",
    tools: ["Excel", "PowerPoint", "STP", "4Ps"],
    problem: "PS5 growth needed sharper positioning across segments while defending market share against Xbox and Nintendo.",
    approach: "Mapped gamer personas, ran STP, and stress-tested 4Ps against competitor moves and supply constraints.",
    analysis: [
      "Segmented gamers by spend, genre preference, and online engagement to prioritize premium and value clusters.",
      "Benchmarked pricing elasticity vs. accessory attach rates to protect margin while boosting bundle uptake.",
      "Modeled regional marketing mix shifts to capture latent demand in underpenetrated metros.",
    ],
    impact: [
      "Identified bundle/pricing play expected to lift accessory revenue by 8-10%.",
      "Recommended content partnerships to expand PS+ adoption within the high-usage cohort.",
    ],
  },
  {
    id: "accenture",
    title: "Accenture Strategy — Positioning & Future Growth Path",
    summary: "Defined strategic posture using Porter, VRIO, and McKinsey 7S to unlock new revenue streams.",
    metrics: "Target: +₹150 Cr revenue over 3-year horizon",
    tools: ["Porter", "VRIO", "McKinsey 7S", "Excel"],
    problem: "Client needed a defensible market position and roadmap for emerging digital services.",
    approach: "Ran industry structure scan, mapped internal capabilities to value pools, and aligned org levers via 7S.",
    analysis: [
      "Five Forces showed supplier power rising; prioritized proprietary accelerators to reduce dependency.",
      "VRIO highlighted underused analytics talent; proposed packaging as premium insight pods.",
      "Scenario model compared build-partner-acquire options for two digital adjacencies.",
    ],
    impact: [
      "Charted a 3-year roadmap with phased bets; projected ₹150 Cr upside with moderate risk profile.",
      "Org changes (skills, structure) tied to 7S alignment to speed go-to-market by ~12%.",
    ],
  },
  {
    id: "beyond-water",
    title: "Beyond Water — GTM & Growth Strategy",
    summary: "Crafted go-to-market and unit economics for premium hydration brand.",
    metrics: "Projected CAC/LTV improvement +18%", 
    tools: ["CVP", "Unit Economics", "Excel", "PowerPoint"],
    problem: "Premium positioning lacked clear channel focus, driving inconsistent CAC and low repeat.",
    approach: "Designed customer value proposition, priced bundles, and prioritized channels based on payback.",
    analysis: [
      "Benchmarked CAC by channel (modern trade, D2C, horeca) vs. 6-month LTV cohorts.",
      "Defined CVP messaging per segment (health-first vs. convenience) with supporting proof points.",
      "Modeled payback with sensitivity on retention and contribution margin.",
    ],
    impact: [
      "Refined channel mix expected to shorten payback cycle by ~22%.",
      "Messaging playbook for sales/partners to increase repeat rate across top two segments.",
    ],
  },
  {
    id: "german-auto",
    title: "German Automotive — Pricing & Market Analysis",
    summary: "Pricing recommendations backed by Tableau dashboards for demand and margin visibility.",
    metrics: "Lift target: +3-5% contribution margin",
    tools: ["Tableau", "Pricing", "Market Sizing", "Excel"],
    problem: "Needed price optimization across trims under currency and supply volatility.",
    approach: "Combined market sizing, competitor tracking, and elasticity estimates into interactive dashboards.",
    analysis: [
      "Tableau dashboard visualized demand by trim/region with currency-adjusted margins.",
      "Elasticity scenarios tested for premium vs. value trims to avoid cannibalization.",
      "Overlayed competitor launch calendar to time promotional windows.",
    ],
    impact: [
      "Recommended staggered price moves projected to protect margin while holding share in top regions.",
      "Dashboard handed off for ongoing pricing governance.",
    ],
  },
  {
    id: "d2c-audio",
    title: "D2C Audio Brand — Cost Optimization & Pricing",
    summary: "Optimized cost structure and pricing to stabilize CAC and expand margin.",
    metrics: "Example: CAC drop from ₹800 → ₹300 scenario",
    tools: ["CVP", "Pricing", "Excel", "Unit Economics"],
    problem: "Rising CAC and thin margins due to fragmented positioning and promotions.",
    approach: "Analyzed CVP, rationalized SKUs, and reset pricing architecture with clear value ladders.",
    analysis: [
      "Mapped feature-value trade-offs to identify winning SKUs and discontinue low-margin variants.",
      "Rebuilt contribution margin tree including returns/logistics to spot leakage.",
      "Tested price points vs. competitor anchors to sustain premium without volume loss.",
    ],
    impact: [
      "Proposed price-pack architecture to recover 6-8% margin while keeping hero SKU velocity.",
      "CAC stabilization path by aligning offer stack with top-performing audiences.",
    ],
  },
];

export const skills = {
  Strategy: [
    "Design Thinking",
    "Porter's Five Forces",
    "VRIO",
    "McKinsey 7S",
    "Balanced Scorecard",
    "STP",
    "4Ps",
    "CVP Analysis",
  ],
  "Data & Analytics": ["Excel (Advanced)", "Power BI", "Tableau", "Data Modeling"],
  Business: ["Financial Analysis", "Market Sizing", "Unit Economics", "GTM Strategy"],
  Technical: ["AI Literacy (NVIDIA DL)", "SQL (working)", "Python (working)", "CS Fundamentals"],
  "Soft Skills": [
    "Strategic Analysis",
    "Data-Driven Decision Making",
    "Clear Business Communication",
    "Learning Agility",
  ],
};

export const education = [
  {
    title: "MBA — Indian Institute of Management, Jammu",
    period: "06/2025 – Present",
    description: "Focus on strategy, analytics, and product-thinking coursework.",
  },
  {
    title: "B.Tech (Computer Science) — IIIT Nagpur",
    period: "01/2020 – 01/2024",
    description: "Computer science foundation with projects bridging tech and business.",
  },
  {
    title: "Bloomberg Finance Fundamentals",
    period: "08/2025 – 10/2025",
    description: "Financial markets, valuation basics, and terminal proficiency.",
  },
  {
    title: "NVIDIA Fundamentals of Deep Learning",
    period: "07/2023 – 09/2023",
    description: "AI literacy, neural network basics, and applied DL concepts.",
  },
];

export const interests = [
  { title: "Music Production", description: "Creating electronic tracks and experimenting with sound design.", icon: "🎵" },
  { title: "Graphic Design", description: "Designing posters and slideware for storytelling.", icon: "🎨" },
  { title: "Reading", description: "Exploring business biographies and behavioral science.", icon: "📚" },
  { title: "Photography", description: "Capturing urban and travel moments with a minimalist aesthetic.", icon: "📷" },
];

export const contact = {
  email: "roobalwaghmare47@gmail.com",
  phone: "+91 8459600524",
  location: "Nagpur, India — Open to relocate",
  linkedin: "https://www.linkedin.com/in/roobalwaghmare",
  github: "https://github.com/roobalwaghmare",
};
