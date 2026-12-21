import {
  Conversation,
  StreamResponseCallbacks,
  SuggestedPrompt,
} from "@/types/ai-assistant";

/**
 * Phase 1 Mock AI Service Layer
 * ---------------------------------------------------------------------------
 * Designed with clean async & streaming boundaries so Phase 2 can swap these
 * functions directly with the official Google Gemini API + MySQL/RAG backend
 * without modifying UI components.
 */

export const DEFAULT_SUGGESTED_PROMPTS: SuggestedPrompt[] = [
  {
    id: "sp-1",
    title: "Explore Available Programmes",
    description: "Compare BBA, B.Com, B.Sc & Diploma tracks at IMSR",
    promptText:
      "Can you compare the available undergraduate and diploma programmes at IMSR in a table?",
    category: "programmes",
  },
  {
    id: "sp-2",
    title: "Understand Programme Details",
    description: "Curriculum highlights, duration & practical exposure",
    promptText:
      "Tell me in detail about the BBA in Artificial Intelligence and BBA in Marketing Management programmes.",
    category: "details",
  },
  {
    id: "sp-3",
    title: "Get Career Guidance",
    description: "Placement roles, industry paths & growth prospects",
    promptText:
      "I enjoy both marketing and technology. Which IMSR programme fits best for my career goals?",
    category: "career",
  },
  {
    id: "sp-4",
    title: "Check Admission and Eligibility",
    description: "12th grade criteria, selection process & fee structure",
    promptText:
      "What are the admission eligibility criteria, application steps, and fee breakdown for 2026–27?",
    category: "admissions",
  },
  {
    id: "sp-5",
    title: "Get Personalised Education Counselling",
    description: "Tailored advice based on your stream and interests",
    promptText:
      "I am completing 12th Commerce and want to build a career in business or start my own venture. Help me choose the right course.",
    category: "counselling",
  },
];

export const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: "conv-compare-programmes",
    title: "BBA vs B.Com vs B.Sc Programme Comparison",
    dateGroup: "Today",
    updatedAt: "10:42 AM",
    programmeTag: "Programme Comparison",
    messages: [
      {
        id: "m-101",
        role: "user",
        content:
          "Can you compare the main undergraduate programmes at IMSR so I can see which one fits me best?",
        timestamp: "10:40 AM",
      },
      {
        id: "m-102",
        role: "assistant",
        timestamp: "10:40 AM",
        content: `Here is a structured comparison of IMSR's flagship undergraduate programmes to help you evaluate their focus areas, duration, and career outcomes:

### Undergraduate Programme Comparison

| Programme | Degree | Duration | Core Focus Areas | Top Career Outcomes |
| :--- | :--- | :--- | :--- | :--- |
| **BBA in Business Administration** | BBA | 3 Years | Management, Finance, Operations, Strategy, HR | Business Analyst, Operations Manager, Consultant |
| **BBA in Artificial Intelligence** | BBA | 3 Years | AI in Business, Data Analytics, Automation, Decision Systems | AI Product Analyst, Business Intelligence Associate |
| **BBA in Marketing Management** | BBA | 3 Years | Brand Strategy, Consumer Behaviour, Digital & Performance Marketing | Brand Manager, Digital Marketing Strategist |
| **B.Com in Business Administration** | B.Com | 3 Years | Commerce, Accounting, Corporate Finance, Business Law | Financial Analyst, Tax & Audit Associate, Corporate Banker |
| **B.Sc in Digital Media & Marketing** | B.Sc | 3 Years | Content Strategy, Growth Analytics, SEO/SEM, Media Production | Growth Marketer, Media Planner, Digital Strategist |

### How to Choose Quickly
- **Choose BBA** if you want a leadership-oriented, project-heavy management track with corporate internships.
- **Choose B.Com** if you want deeper grounding in commerce, financial reporting, and structured business fundamentals.
- **Choose B.Sc in Digital Media & Marketing** if you prefer creative digital campaigns paired with growth analytics.

You can also explore the detailed curriculum pages directly: [BBA in Business Administration](/programs/bba-in-business-administration) or [B.Sc in Digital Media & Marketing](/programs/bsc-in-digital-media-growth-marketing).`,
        followUpSuggestions: [
          "Compare BBA in AI vs B.Com in AI",
          "What is the fee breakdown & scholarship eligibility?",
          "Which programme has the strongest placement demand?",
        ],
      },
    ],
  },
  {
    id: "conv-eligibility-fees",
    title: "Admission Eligibility & Fee Breakdown 2026–27",
    dateGroup: "Today",
    updatedAt: "9:15 AM",
    programmeTag: "Admissions",
    messages: [
      {
        id: "m-201",
        role: "user",
        content:
          "What are the admission eligibility requirements and approximate fee structure for IMSR undergraduate programmes?",
        timestamp: "9:12 AM",
      },
      {
        id: "m-202",
        role: "assistant",
        timestamp: "9:12 AM",
        content: `Admissions for the **2026–27 academic session** at IMSR are open across BBA, B.Com, B.Sc, and Diploma tracks.

### 1. Eligibility Criteria
- **Academic Qualification:** Passed **10+2 (HSC)** or equivalent from a recognised board (CBSE, ICSE, State Board, IB, or Cambridge).
- **Stream Requirement:** Open to students from **Commerce, Science, and Arts** streams.
- **Minimum Aggregate:** Typically **50% aggregate** for undergraduate degree programmes (45% for reserved categories as per institutional norms).
- **Selection Process:** Online application submission followed by a **Personal Interview & Counselling Interaction**.

### 2. Indicative Fee Breakdown (Per Academic Year)

| Programme Category | Tuition Fee / Year | Academic & Lab Resources | Total Indicative Annual Fee | Duration |
| :--- | :--- | :--- | :--- | :--- |
| **BBA (All Specialisations)** | ₹1,45,000 | ₹15,000 | **₹1,60,000** | 3 Years |
| **B.Com (All Specialisations)** | ₹1,15,000 | ₹12,000 | **₹1,27,000** | 3 Years |
| **B.Sc Digital Media & Marketing** | ₹1,50,000 | ₹18,000 | **₹1,68,000** | 3 Years |
| **Diploma Programmes** | ₹75,000 | ₹10,000 | **₹85,000** | 1 Year |

> **Note:** Merit-based scholarships of **up to 25% tuition waiver** are available based on 12th board scores and interview performance. Review [IMSR Scholarships](/scholarships) for full eligibility criteria.

### 3. Documents Needed for Application
1. 10th & 12th Marksheet (or provisional result / predicted grades)
2. Government-issued Photo ID (Aadhaar / Passport)
3. Two recent passport-size photographs
4. Transfer / Migration Certificate (at the time of final enrolment)`,
        followUpSuggestions: [
          "How do I apply for a merit scholarship?",
          "Are installment plans available for fees?",
          "Help me prepare for the admission interview",
        ],
      },
    ],
  },
  {
    id: "conv-marketing-career",
    title: "Career Paths in Marketing & Digital Media",
    dateGroup: "Yesterday",
    updatedAt: "Yesterday",
    programmeTag: "Career Guidance",
    messages: [
      {
        id: "m-301",
        role: "user",
        content:
          "I like branding, social media campaigns, and data analytics. Should I pick BBA Marketing Management or B.Sc Digital Media & Marketing?",
        timestamp: "Yesterday, 4:18 PM",
      },
      {
        id: "m-302",
        role: "assistant",
        timestamp: "Yesterday, 4:18 PM",
        content: `Both programmes are strong fits, and the right choice depends on whether you want a **broader business management foundation** or a **deep specialist digital media track**.

### Side-by-Side Guidance
- **[BBA in Marketing Management](/programs/bba-in-business-administration-marketing-management)** gives you core management pillars (Finance, Strategy, Operations, HR) alongside Brand Management, Consumer Behaviour, and Digital Marketing. It is ideal if you plan to pursue an **MBA later** or aim for corporate **Brand Manager** roles.
- **[B.Sc in Digital Media & Marketing](/programs/bsc-in-digital-media-growth-marketing)** focuses more intensively on digital storytelling, performance marketing, growth funnels, media production, and marketing analytics. It is ideal for **Growth Marketing, Agency Strategy, and Digital Product** roles right after graduation.

### Recommended Next Step
If you enjoy **both business strategy and creative execution**, ask yourself:
1. Do I want to study Finance and Operations alongside Marketing? → **BBA Marketing Management**
2. Do I want 80%+ of my coursework centered on digital platforms, content, and growth metrics? → **B.Sc Digital Media & Marketing**`,
      },
      {
        id: "m-303",
        role: "user",
        content:
          "I think I might do an MBA later, but I still want strong digital marketing internships during college.",
        timestamp: "Yesterday, 4:21 PM",
      },
      {
        id: "m-304",
        role: "assistant",
        timestamp: "Yesterday, 4:21 PM",
        content: `Then **BBA in Business Administration (Marketing Management)** is the stronger recommendation for you.

### Why It Matches Your Plan
- **MBA Readiness:** Covers Quantitative Analysis, Economics, Finance, and Management Strategy—giving you a head start for MBA entrance preparation and coursework.
- **Hands-On Digital Exposure:** Includes dedicated modules in **Digital Marketing, Social Media Strategy, and Market Research** with live brand case studies.
- **Internship Support:** IMSR's [Industry Placement cell](/industry-placement) connects BBA Marketing students with agencies, D2C brands, and corporate marketing teams starting from Year 2.

Would you like a semester-by-semester breakdown of the BBA Marketing curriculum or details on campus life and clubs?`,
        followUpSuggestions: [
          "Show BBA Marketing semester highlights",
          "What marketing clubs exist in Student Life?",
          "Check admission dates for 2026–27",
        ],
      },
    ],
  },
  {
    id: "conv-entrepreneurship",
    title: "Entrepreneurship Track & Startup Mentorship",
    dateGroup: "Previous 7 Days",
    updatedAt: "4 days ago",
    programmeTag: "BBA Entrepreneurship",
    messages: [
      {
        id: "m-401",
        role: "user",
        content:
          "How does IMSR support students who want to launch their own startup during college?",
        timestamp: "4 days ago",
      },
      {
        id: "m-402",
        role: "assistant",
        timestamp: "4 days ago",
        content: `IMSR offers dedicated **Entrepreneurship specialisations** under both [BBA](/programs/bba-in-business-administration-entrepreneurship) and [B.Com](/programs/bcom-in-business-administration-entrepreneurship).

### Key Startup Support Pillars
1. **Venture Building Modules:** Business model validation, lean startup execution, unit economics, and investor pitch decks.
2. **Founder Masterclasses:** Interactive sessions with active founders, angel investors, and industry mentors.
3. **Applied Capstone Projects:** Build and test a real business prototype in your final year under faculty mentorship.

Would you like to compare the **BBA Entrepreneurship** track with **B.Com Entrepreneurship**?`,
        followUpSuggestions: [
          "Compare BBA vs B.Com Entrepreneurship",
          "What are the eligibility requirements?",
        ],
      },
    ],
  },
  {
    id: "conv-diploma-security",
    title: "Diploma in Security Management Overview",
    dateGroup: "Older",
    updatedAt: "2 weeks ago",
    programmeTag: "Diploma",
    messages: [
      {
        id: "m-501",
        role: "user",
        content: "Tell me about the Diploma in Security Management programme.",
        timestamp: "2 weeks ago",
      },
      {
        id: "m-502",
        role: "assistant",
        timestamp: "2 weeks ago",
        content: `The **[Diploma in Security Management](/programs/diploma-in-security-management)** is a focused, career-oriented programme designed for students and professionals entering corporate security, risk operations, and facility safety.

### Programme Highlights
- **Duration:** 1 Year (Full-time Diploma)
- **Core Areas:** Corporate Risk Assessment, Crisis & Emergency Management, Loss Prevention, Physical & Cyber-Physical Security Operations.
- **Career Roles:** Security Operations Supervisor, Risk & Compliance Coordinator, Corporate Safety Officer, Loss Prevention Analyst.`,
        followUpSuggestions: [
          "Compare both Diploma programmes at IMSR",
          "What is the fee for Diploma courses?",
        ],
      },
    ],
  },
];

interface MockResponseMatch {
  content: string;
  followUps: string[];
}

function generateMockResponse(userPrompt: string): MockResponseMatch {
  const q = userPrompt.toLowerCase();

  if (q.includes("compare") || q.includes("available programme") || q.includes("table") || q.includes("all course")) {
    return {
      content: `Here is a complete overview comparing IMSR's key **Undergraduate & Diploma programmes**:

### IMSR Programme Comparison Matrix

| Programme | Category | Duration | Best Suited For | Key Career Roles |
| :--- | :--- | :--- | :--- | :--- |
| **BBA in Business Administration** | BBA | 3 Years | General management & corporate leadership | Business Analyst, Operations Manager, Consultant |
| **BBA in Artificial Intelligence** | BBA | 3 Years | Tech-forward business & analytics roles | AI Business Analyst, Product Associate, BI Analyst |
| **BBA in Marketing Management** | BBA | 3 Years | Brand strategy & consumer insights | Brand Manager, Performance Marketer, Media Planner |
| **BBA in Entrepreneurship** | BBA | 3 Years | Aspiring founders & family business leaders | Startup Founder, Venture Analyst, Growth Lead |
| **B.Com in Business Administration** | B.Com | 3 Years | Commerce, finance & corporate accounting | Financial Analyst, Audit Associate, Corporate Banker |
| **B.Sc in Digital Media & Marketing** | B.Sc | 3 Years | Digital campaigns, content & growth analytics | Digital Strategist, Growth Marketer, Content Lead |
| **Diploma in Digital Media & Marketing** | Diploma | 1 Year | Fast-track skill building & career switch | Social Media Executive, SEO/SEM Specialist |
| **Diploma in Security Management** | Diploma | 1 Year | Corporate safety, risk & operations | Security Supervisor, Risk & Safety Coordinator |

### Need a Narrower Shortlist?
Tell me your **12th grade stream** and **top 2 interests** (e.g., finance, AI, marketing, startups), and I will narrow this down to your top 2 matches.`,
      followUps: [
        "Compare BBA in AI vs BBA in Business Administration",
        "Show admission eligibility and fee structure",
        "Help me choose based on my 12th Commerce stream",
      ],
    };
  }

  if (q.includes("fee") || q.includes("eligib") || q.includes("admission") || q.includes("scholarship") || q.includes("apply")) {
    return {
      content: `Here is the **Admission Eligibility, Process & Fee Overview** for IMSR's 2026–27 intake:

### Eligibility Requirements
- **Undergraduate Degrees (BBA / B.Com / B.Sc):** Passed **10+2 (HSC)** or equivalent from any recognised board (Arts, Commerce, or Science) with a minimum **50% aggregate** (45% for eligible reserved categories).
- **Diploma Programmes:** Passed 10+2 or equivalent; working professionals and graduates may also apply.

### Indicative Annual Fee Breakdown

| Programme Track | Tuition Fee / Year | Academic & Lab Support | Indicative Total / Year |
| :--- | :--- | :--- | :--- |
| **BBA Specialisations** | ₹1,45,000 | ₹15,000 | **₹1,60,000** |
| **B.Com Specialisations** | ₹1,15,000 | ₹12,000 | **₹1,27,000** |
| **B.Sc Digital Media & Marketing** | ₹1,50,000 | ₹18,000 | **₹1,68,000** |
| **Diploma Tracks (1 Year)** | ₹75,000 | ₹10,000 | **₹85,000** |

### Merit Scholarships & Next Steps
1. **Merit Waivers:** Up to **25% tuition scholarship** based on 12th board scores and personal interview evaluation. View details on [Scholarships](/scholarships).
2. **Application Steps:** Submit the online form → Schedule your Personal Counselling & Interview → Receive your Admission Offer.

> *Please confirm final semester fee schedules and scholarship deadlines with the IMSR Admissions Office at [Contact Us](/contact-us).*`,
      followUps: [
        "What questions are asked in the admission interview?",
        "Compare BBA vs B.Com career outcomes",
        "Book a campus tour overview",
      ],
    };
  }

  if (q.includes("artificial intelligence") || q.includes("bba in ai") || q.includes("detail")) {
    return {
      content: `Here is a focused breakdown of two of IMSR's most sought-after specialisations:

### 1. [BBA in Artificial Intelligence](/programs/bba-in-artificial-intelligence)
- **Duration:** 3 Years Full-Time Undergraduate Degree
- **What You Learn:** Business Management fundamentals integrated with **Applied AI, Data-Driven Decision Making, Business Analytics, Prompt & Workflow Automation, and Digital Transformation**.
- **Who Should Choose It:** Students who want to bridge **business leadership and modern AI tools** without pursuing a purely coding-heavy engineering degree.
- **Career Roles:** AI Business Analyst, Product Strategy Associate, Data & Operations Consultant, Digital Transformation Specialist.

### 2. [BBA in Marketing Management](/programs/bba-in-business-administration-marketing-management)
- **Duration:** 3 Years Full-Time Undergraduate Degree
- **What You Learn:** Brand Management, Consumer Behaviour, Digital & Performance Marketing, Advertising, Market Research, and Strategic Marketing.
- **Who Should Choose It:** Students drawn to **brand building, consumer psychology, digital campaigns, and revenue growth**.
- **Career Roles:** Brand Manager, Digital Marketing Strategist, Market Research Analyst, Media Planner.

### Quick Comparison

| Dimension | BBA in Artificial Intelligence | BBA in Marketing Management |
| :--- | :--- | :--- |
| **Analytical Intensity** | High (Data, AI Workflows, BI) | Moderate–High (Consumer & Campaign Metrics) |
| **Creative Campaign Focus** | Moderate | High |
| **Ideal Post-Grad Path** | MBA Business Analytics / Tech Product | MBA Marketing / Brand Leadership |`,
      followUps: [
        "Do I need Maths in 12th for BBA in AI?",
        "What is the fee for BBA specialisations?",
        "Tell me about internships & industry placements",
      ],
    };
  }

  if (q.includes("career") || q.includes("placement") || q.includes("job") || q.includes("marketing and technology")) {
    return {
      content: `If you enjoy **both marketing and technology**, you are in a high-demand intersection. IMSR has three strong pathways tailored to this blend:

### Top 3 Recommended Pathways
1. **[BBA in Artificial Intelligence](/programs/bba-in-artificial-intelligence)** — Best if you want to lead tech-enabled business strategy, MarTech analytics, and product operations.
2. **[B.Sc in Digital Media & Marketing](/programs/bsc-in-digital-media-growth-marketing)** — Best if you want hands-on mastery of growth marketing, SEO/SEM, analytics dashboards, and digital campaigns.
3. **[BBA in Marketing Management](/programs/bba-in-business-administration-marketing-management)** — Best if you want broad corporate management + brand strategy with digital marketing modules.

### Industry Exposure & Placement Support
- **Mandatory Corporate Internships:** Structured industry projects with brands, agencies, and startups.
- **Career Readiness:** Resume workshops, mock interviews, portfolio reviews, and recruiter connects via the [Industry Placement Cell](/industry-placement).
- **Typical Entry Roles:** Performance Marketing Analyst, Product Marketing Associate, Business Intelligence Analyst, Growth Executive.

Would you like me to map out a **3-year skill roadmap** for your preferred option?`,
      followUps: [
        "Map a 3-year roadmap for BBA in AI",
        "Compare B.Sc Digital Media vs BBA Marketing",
        "Check eligibility and application process",
      ],
    };
  }

  if (q.includes("commerce") || q.includes("venture") || q.includes("startup") || q.includes("personalised") || q.includes("counselling")) {
    return {
      content: `Great starting point! Coming from **12th Commerce** with an interest in **business leadership or launching a venture**, here is a personalised recommendation framework:

### Recommended Shortlist for You

| Option | Why It Fits Your Profile | Long-Term Advantage |
| :--- | :--- | :--- |
| **1. BBA in Entrepreneurship** | Directly builds venture validation, pitch decks, startup finance, and leadership skills. | Ideal if launching a startup or scaling a family business. |
| **2. BBA in Business Administration** | Broadest foundation across Finance, Marketing, Operations, and Strategy. | Keeps all corporate & MBA doors wide open. |
| **3. B.Com in Entrepreneurship** | Pairs strong accounting & commerce depth with startup execution modules. | Strong fit if you also plan to pursue CA/CFA alongside entrepreneurship. |

### 3 Quick Questions to Personalise Further
To give you an exact #1 pick, tell me:
1. Are you leaning toward **corporate experience first**, or **building a venture / joining a family business** right after graduation?
2. Do you enjoy **numbers & finance** more, or **marketing & people leadership**?
3. Are you planning to pursue an **MBA or professional certification** later?`,
      followUps: [
        "I want corporate experience first, then an MBA",
        "I want to join and modernize my family business",
        "Show fee structure and merit scholarships",
      ],
    };
  }

  return {
    content: `Thank you for your question! As the **IMSR AI Assistant**, I can help you navigate programmes, admissions, fees, scholarships, and career pathways.

### Here's How I Can Help With "${userPrompt.slice(0, 80)}${userPrompt.length > 80 ? "..." : ""}"
- **Programme Matching:** Compare our **BBA**, **B.Com**, **B.Sc**, and **Diploma** tracks side by side based on your academic stream and goals.
- **Curriculum & Learning:** Explore semester highlights, live industry projects, workshops, and internship opportunities at IMSR.
- **Admissions & Fees:** Check 10+2 eligibility, interview guidance, annual fee breakdowns, and merit scholarships up to 25%.

You can also browse our [Industry Placement](/industry-placement), [Student Life](/student-life), or [Campus Tour](/campus-tour) pages, or ask me a specific question below to dive deeper.`,
    followUps: [
      "Compare all IMSR undergraduate programmes",
      "Check 2026–27 admission eligibility & fees",
      "Help me choose the right course for my career",
    ],
  };
}

/**
 * Simulates token/word-by-word streaming like Gemini / ChatGPT.
 * Returns an abort function so the user can click "Stop Generating" mid-stream.
 */
export function streamMockAiResponse(
  userPrompt: string,
  callbacks: StreamResponseCallbacks
): () => void {
  const { content, followUps } = generateMockResponse(userPrompt);
  const tokens = content.split(/(\s+)/);
  let currentIndex = 0;
  let accumulated = "";
  let cancelled = false;
  let timerId: ReturnType<typeof setTimeout> | null = null;

  const initialDelay = 520;

  const pushNextBatch = () => {
    if (cancelled) return;

    const batchSize = Math.floor(Math.random() * 4) + 3;
    const slice = tokens.slice(currentIndex, currentIndex + batchSize).join("");
    accumulated += slice;
    currentIndex += batchSize;

    callbacks.onChunk(accumulated);

    if (currentIndex >= tokens.length) {
      callbacks.onComplete(accumulated, followUps);
      return;
    }

    timerId = setTimeout(pushNextBatch, 24);
  };

  timerId = setTimeout(pushNextBatch, initialDelay);

  return () => {
    cancelled = true;
    if (timerId) clearTimeout(timerId);
  };
}
