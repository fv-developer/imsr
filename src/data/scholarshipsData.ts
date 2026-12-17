export interface ScholarshipProgrammeItem {
  title: string;
  description: string;
  iconName: "briefcase" | "trending-up" | "lightbulb" | "cpu" | "layers";
  href: string;
  image: string;
}

export interface ScholarshipEligibilityStep {
  step: string;
  label: string;
  title: string;
  description: string;
  accent: "emerald" | "cyan" | "teal";
}

export interface EarlyBirdBenefitItem {
  title: string;
  description: string;
}

export interface ApplicationStepItem {
  step: string;
  title: string;
  desc: string;
  iconName: "compass" | "file-text" | "check-circle" | "book-open" | "graduation-cap";
}

export const SCHOLARSHIP_PROGRAMMES: ScholarshipProgrammeItem[] = [
  {
    title: "Business Administration",
    description:
      "Build a foundation in management, leadership, strategic thinking, and business operations.",
    iconName: "briefcase",
    href: "/programs/bba-in-business-administration",
    image: "/images/hero-slider/slider-1.webp",
  },
  {
    title: "Commerce",
    description:
      "Develop an understanding of business, finance, commerce, and contemporary organisational practices.",
    iconName: "trending-up",
    href: "/programs/bcom-in-business-administration",
    image: "/images/hero-slider/slider-2.webp",
  },
  {
    title: "Entrepreneurship",
    description:
      "Explore innovation, business development, entrepreneurial thinking, and the process of building a venture.",
    iconName: "lightbulb",
    href: "/programs/bba-in-business-administration-entrepreneurship",
    image: "/images/hero-slider/slider-3.webp",
  },
  {
    title: "Artificial Intelligence",
    description:
      "Discover the role of emerging technologies, AI-driven applications, and data-informed decision-making in business.",
    iconName: "cpu",
    href: "/programs/bba-in-artificial-intelligence",
    image: "/images/experiential-learning/masterclass/viken-shah-1.jpg",
  },
  {
    title: "Digital Media & Marketing",
    description:
      "Develop an understanding of digital platforms, marketing strategy, audience engagement, and business growth.",
    iconName: "layers",
    href: "/programs/bsc-in-digital-media-growth-marketing",
    image: "/images/experiential-learning/masterclass/unnat-khetan-1.jpg",
  },
];

export const SCHOLARSHIP_ELIGIBILITY_STEPS: ScholarshipEligibilityStep[] = [
  {
    step: "01",
    label: "Step 01",
    title: "Academic Merit",
    description: "Recognition of academic performance and achievements.",
    accent: "emerald",
  },
  {
    step: "02",
    label: "Step 02",
    title: "Financial Need",
    description:
      "Assistance for eligible students who require financial support to pursue higher education.",
    accent: "cyan",
  },
  {
    step: "03",
    label: "Step 03",
    title: "Applicable Scholarship Schemes",
    description:
      "Opportunities available under relevant institutional, government, or other approved schemes, subject to their individual eligibility conditions.",
    accent: "teal",
  },
];

export const EARLY_BIRD_BENEFITS: EarlyBirdBenefitItem[] = [
  {
    title: "Explore Available Offers:",
    description:
      "Enquire about early bird benefits applicable to your chosen programme.",
  },
  {
    title: "Plan Your Education:",
    description:
      "Understand the admission process, fee structure, and payment timelines in advance.",
  },
  {
    title: "Get Admission Guidance:",
    description:
      "Receive assistance from the admissions team regarding programme selection and application requirements.",
  },
  {
    title: "Prepare for Your Next Chapter:",
    description:
      "Take timely steps towards your academic and professional aspirations.",
  },
];

export const SCHOLARSHIP_APPLICATION_STEPS: ApplicationStepItem[] = [
  {
    step: "01",
    title: "Explore Your Programme",
    desc: "Review the available programmes at Future Varsity – IMSR and identify the course that aligns with your interests and career goals.",
    iconName: "compass",
  },
  {
    step: "02",
    title: "Submit Your Admission Enquiry",
    desc: "Complete the admission enquiry form with your contact details and preferred programme.",
    iconName: "file-text",
  },
  {
    step: "03",
    title: "Check Your Eligibility",
    desc: "Speak with the admissions team to understand the eligibility requirements, scholarship categories, early bird benefits, and applicable deadlines.",
    iconName: "check-circle",
  },
  {
    step: "04",
    title: "Submit the Required Documents",
    desc: "Provide the academic records and other supporting documents required for your chosen scholarship or admission offer.",
    iconName: "book-open",
  },
  {
    step: "05",
    title: "Receive Guidance from the Admissions Team",
    desc: "Understand the next steps, applicable terms, fee payment requirements, and the status of your application.",
    iconName: "graduation-cap",
  },
];
