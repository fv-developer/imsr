import { Campus } from "@/types";

export const CAMPUSES_DATA: Campus[] = [
  {
    id: "mkes-malad",
    slug: "malad-west",
    code: "01",
    name: "MKES Campus",
    shortName: "Malad West",
    location: "Malad West, Mumbai",
    zone: "Western Suburbs",
    address: "Orlem, Marve Road, Opp. HDFC Bank, Malad (W), Mumbai – 400064",
    phone: "+91 85081 73333",
    mapUrl: "https://maps.google.com/?q=MKES+Orlem+Marve+Road+Malad+West+Mumbai+400064",
    partnerName: "Malad Kandivli Education Society (MKES)",
    partnerLogo: "/images/collaboration-partner/mkes.png",
    tagline: "Flagship Western Suburbs Hub for Management, AI & Digital Growth",
    shortIntro:
      "Located in the heart of Orlem, Malad West, the MKES Campus brings together smart lecture theatres, analytics and AI labs, collaborative student lounges, and direct industry mentorship.",
    overview: [
      "Set along Marve Road in Malad West, the MKES Campus is built around interactive, practitioner-led learning. Every space-from tiered smart classrooms to seminar halls and project studios-is designed to move students beyond passive lectures into live business problem-solving.",
      "With strong connectivity to Malad Railway Station and Western Express Highway, students benefit from frequent CXO masterclasses, corporate case workshops, and vibrant student-led cultural and entrepreneurship clubs.",
    ],
    heroImage: "https://admission.futurevarsity.org/wp-content/uploads/2026/03/Copy-of-DSC_0894.jpg",
    secondaryImage: "/images/about-us/about-us.jpeg",
    heroVideo: "/images/campus-video.mp4",
    quickFacts: [
      { label: "Location", value: "Malad West" },
      { label: "Affiliation", value: "University of Mumbai" },
      { label: "Learning Spaces", value: "Smart Classrooms & AI Lab" },
      { label: "Student Clubs", value: "6 Active Committees" },
    ],
    keyFacilitiesSummary: [
      "Air-Conditioned Smart Classrooms",
      "Computer & AI Analytics Lab",
      "Knowledge Resource Library",
      "Executive Seminar Auditorium",
      "Student Lounge & Activity Zones",
    ],
    facilities: [
      {
        id: "malad-classrooms",
        title: "Modern Smart Classrooms",
        category: "Academic Spaces",
        description:
          "Ergonomic, air-conditioned classrooms equipped with interactive projection, acoustic clarity, and flexible seating tailored for case discussions and group sprints.",
        image: "/images/hero-slider/hero-slider1.jpg",
        capacity: "40–60 Students",
      },
      {
        id: "malad-tech-lab",
        title: "Computer & AI Technology Lab",
        category: "Technology & Labs",
        description:
          "High-speed computing workstations configured for business analytics, AI workflows, digital marketing suites, and financial modelling simulations.",
        image: "/images/new-folder/CASE-STUDY.webp",
        capacity: "45 Workstations",
      },
      {
        id: "malad-library",
        title: "Library & Quiet Learning Commons",
        category: "Knowledge Hub",
        description:
          "A curated collection of management textbooks, Harvard & industry case volumes, business periodicals, and calm reading desks for focused research.",
        image: "/images/about-us/right-1.jpg",
        capacity: "10,000+ Volumes & Digital Access",
      },
      {
        id: "malad-seminar",
        title: "Seminar & Masterclass Hall",
        category: "Events & Conclaves",
        description:
          "Dedicated auditorium space hosting weekly founder talks, CXO masterclasses, pitch competitions, and industry panels.",
        image: "/images/experiential-learning/masterclass/viken-shah-1.jpg",
        capacity: "200+ Seating",
      },
      {
        id: "malad-recreation",
        title: "Student Activity & Recreation Areas",
        category: "Campus Life",
        description:
          "Open collaborative zones and courts where students organise cultural fests, inter-collegiate sports leagues, and club showcases.",
        image: "/images/student-life/activity/activity-center.jpg",
        capacity: "All-Day Student Access",
      },
    ],
    programSlugs: [
      "bba-in-business-administration",
      "bba-in-business-administration-entrepreneurship",
      "bba-in-business-administration-marketing-management",
      "bba-in-artificial-intelligence",
      "bsc-in-digital-media-growth-marketing",
      "diploma-in-digital-media-and-growth-marketing",
    ],
    experienceHighlights: [
      {
        title: "Practitioner Masterclasses",
        subtitle: "Weekly Industry Sessions",
        description:
          "Founders, agency directors, and corporate strategists visit the Malad campus regularly to dissect real briefs and mentor student teams.",
        image: "/images/experiential-learning/masterclass/unnat-khetan-1.jpg",
      },
      {
        title: "Student Clubs & Cultural Energy",
        subtitle: "Beyond the Classroom",
        description:
          "From Garba nights and Teachers' Day celebrations to Sahyog CSR drives and inter-campus sports leagues, students lead every initiative end-to-end.",
        image: "/images/experiential-learning/cultural-club/Garba.webp",
      },
      {
        title: "Live Corporate & Media Exposure",
        subtitle: "Experiential Immersion",
        description:
          "Structured visits to media houses, corporate headquarters, and social impact organisations bridge classroom theory with real industry environments.",
        image: "/images/experiential-learning/educational-visit/radio-mirchi-1.jpg",
      },
    ],
    connectivityNotes: [
      "10 mins from Malad Station (Western Line)",
      "Direct access via Marve Road & Link Road",
      "Near Mindspace Malad corporate hub",
    ],
  },
  {
    id: "timsr-kandivali",
    slug: "kandivali-east",
    code: "02",
    name: "TIMSR Campus",
    shortName: "Kandivali East",
    location: "Kandivali East, Mumbai",
    zone: "Western Suburbs",
    address:
      "Thakur Institute of Management Studies & Research, C-Block, Thakur Educational Campus, Shyamnarayan Thakur Marg, Thakur Village, Kandivali East, Mumbai – 400101",
    phone: "+91 78689 42000",
    mapUrl: "https://maps.google.com/?q=Thakur+Institute+of+Management+Studies+and+Research+Kandivali+East+Mumbai",
    partnerName: "Thakur Institute of Management Studies & Research (TIMSR)",
    partnerLogo: "/images/collaboration-partner/TIMSR.jpg",
    tagline: "Expansive Educational Township Built for Executive Business & Commerce",
    shortIntro:
      "Situated inside the renowned Thakur Educational Campus in Kandivali East, TIMSR offers an integrated collegiate environment with large seminar halls, digital libraries, and sprawling campus amenities.",
    overview: [
      "Located in Thakur Village along the Western Express Highway, the TIMSR Campus gives IMSR learners access to a purpose-built management education township. Wide corridors, natural light, and dedicated academic wings foster a focused, collegiate atmosphere.",
      "Students benefit from multi-disciplinary peer interaction, well-equipped syndicate rooms for business simulations, and expansive auditoriums designed for national conclaves and recruitment drives.",
    ],
    heroImage: "/images/campus_explore.jpg",
    secondaryImage: "/images/programs/bba-In-business-administration/program-bg.jpg",
    heroVideo: "/images/campus-video.mp4",
    quickFacts: [
      { label: "Location", value: "Thakur Village, Kandivali East" },
      { label: "Campus Setting", value: "Integrated Educational Township" },
      { label: "Key Facilities", value: "Auditorium, Labs & Library" },
      { label: "Connectivity", value: "Western Express Highway" },
    ],
    keyFacilitiesSummary: [
      "Tiered Management Classrooms",
      "Business Computing & Data Labs",
      "Central Management Library",
      "Multi-Tier Conference Auditorium",
      "Sports Grounds & Campus Cafeteria",
    ],
    facilities: [
      {
        id: "kandivali-classrooms",
        title: "Executive Lecture Theatres",
        category: "Academic Spaces",
        description:
          "Spacious, climate-controlled classrooms designed for interactive case-study debates, presentations, and faculty-guided simulations.",
        image: "/images/hero-slider/hero-slider2.jpg",
        capacity: "50–65 Students",
      },
      {
        id: "kandivali-labs",
        title: "Enterprise Computing & Research Lab",
        category: "Technology & Labs",
        description:
          "Modern computer laboratories supporting ERP fundamentals, business intelligence dashboards, AI tools, and quantitative research.",
        image: "/images/about-us/right-2.webp",
        capacity: "60 Workstations",
      },
      {
        id: "kandivali-library",
        title: "Central Management Library",
        category: "Knowledge Hub",
        description:
          "An expansive library housing management journals, digital databases, reference archives, and dedicated group study rooms.",
        image: "/images/about-us/vision.webp",
        capacity: "Reading & Digital Archive Wing",
      },
      {
        id: "kandivali-conference",
        title: "Conference & Conclave Hall",
        category: "Events & Conclaves",
        description:
          "Professional conference venue built for corporate recruitment drives, academic conclaves, and national leadership summits.",
        image: "/images/experiential-learning/masterclass/amiet-padam-1.jpg",
        capacity: "250+ Seating",
      },
      {
        id: "kandivali-campus-life",
        title: "Sports & Student Recreation Complex",
        category: "Campus Life",
        description:
          "Dedicated indoor and outdoor spaces for badminton, kho-kho, fitness activities, and student committee rehearsals.",
        image: "/images/experiential-learning/sports-club/badminton-league-1.jpg",
        capacity: "Multi-Sport Campus Grounds",
      },
    ],
    programSlugs: [
      "bba-in-business-administration",
      "bba-in-business-administration-marketing-management",
      "bba-in-artificial-intelligence",
      "bcom-in-business-administration",
      "bcom-in-business-administration-artificial-intelligence",
      "diploma-in-security-management",
    ],
    experienceHighlights: [
      {
        title: "Corporate-Ready Learning Culture",
        subtitle: "Placement & Conclave Readiness",
        description:
          "Regular mock interviews, corporate presentation days, and alumni roundtables prepare students for campus placements from year one.",
        image: "/images/experiential-learning/masterclass/piyush-somani-1.jpg",
      },
      {
        title: "Inter-Collegiate Sports & Athletics",
        subtitle: "Teamwork in Action",
        description:
          "Students compete in IMSR Badminton and Kho-Kho leagues, developing resilience, leadership, and camaraderie across batches.",
        image: "/images/experiential-learning/sports-club/kho-kho-league-1.jpg",
      },
      {
        title: "Community & Sustainability Initiatives",
        subtitle: "Responsible Leadership",
        description:
          "Through Sahyog Club and eco-drives near Sanjay Gandhi National Park, students actively lead civic and environmental projects.",
        image: "/images/experiential-learning/csr/Sunjay-Gandhi-National-Park-Cleaness.webp",
      },
    ],
    connectivityNotes: [
      "5 mins from Western Express Highway & Metro Line 7",
      "12 mins from Kandivali Railway Station",
      "Located in green Thakur Village township",
    ],
  },
  {
    id: "rav-ghatkopar",
    slug: "ghatkopar-east",
    code: "03",
    name: "RAV Laxmichand Golwala Campus",
    shortName: "Ghatkopar East",
    location: "Ghatkopar East, Mumbai",
    zone: "Central Suburbs",
    address:
      "Ramji Asar Vidyalaya Wadi Trust's Laxmichand Golwala College, M.G. Road, Rajawadi Colony, Ghatkopar East, Mumbai – 400077",
    phone: "+91 73044 81301",
    mapUrl: "https://maps.google.com/?q=Laxmichand+Golwala+College+Ghatkopar+East+Mumbai+400077",
    partnerName: "Ramji Asar Vidyalaya Wadi Trust's Laxmichand Golwala College (RAV)",
    partnerLogo: "/images/collaboration-partner/rav.webp",
    tagline: "Central Mumbai Gateway for Commerce, Entrepreneurship & Digital Media",
    shortIntro:
      "Strategically located on M.G. Road in Rajawadi Colony, Ghatkopar East, the RAV Campus combines heritage academic discipline with contemporary digital media and management studios.",
    overview: [
      "Positioned minutes from Ghatkopar Railway and Metro Interchange, the RAV Laxmichand Golwala Campus is one of the most accessible academic hubs connecting Central Suburbs, Navi Mumbai, and Bandra-Kurla Complex.",
      "Its modern classrooms, computer labs, and seminar spaces are tailored for high-engagement commerce, entrepreneurship, and digital marketing cohorts who value close faculty mentorship.",
    ],
    heroImage: "/images/imsr_campus_building.jpg",
    secondaryImage: "/images/hero-slider/hero-slider3.jpg",
    quickFacts: [
      { label: "Location", value: "Rajawadi, Ghatkopar East" },
      { label: "Transit Access", value: "Central Rail + Metro Line 1" },
      { label: "Focus Areas", value: "Business, Commerce & Digital" },
      { label: "Mentorship", value: "Small-Cohort Guidance" },
    ],
    keyFacilitiesSummary: [
      "Digital-Enabled Classrooms",
      "Computer & Media Creation Lab",
      "Academic Library & Study Room",
      "Seminar & Workshop Hall",
      "Student Collaboration Courtyard",
    ],
    facilities: [
      {
        id: "ghatkopar-classrooms",
        title: "Interactive Smart Classrooms",
        category: "Academic Spaces",
        description:
          "Bright, well-ventilated classrooms outfitted with AV teaching systems for interactive lectures, live brand audits, and pitch reviews.",
        image: "/images/student-life/activity/activity-top.jpg",
        capacity: "40–55 Students",
      },
      {
        id: "ghatkopar-lab",
        title: "Digital Media & Computing Lab",
        category: "Technology & Labs",
        description:
          "Dedicated computer workstations equipped for performance marketing analytics, content design, financial spreadsheets, and digital strategy labs.",
        image: "/images/experiential-learning/masterclass/manan-shah-1.jpg",
        capacity: "40 Workstations",
      },
      {
        id: "ghatkopar-library",
        title: "Academic Library & Reading Room",
        category: "Knowledge Hub",
        description:
          "Quiet reference library supporting commerce, taxation, management literature, and exam preparation with structured seating.",
        image: "/images/about-us/mission.webp",
        capacity: "Focused Study Seating",
      },
      {
        id: "ghatkopar-hall",
        title: "Seminar & Workshop Hall",
        category: "Events & Conclaves",
        description:
          "Versatile indoor venue hosting interactive workshops, guest lectures, entrepreneurship pitch days, and student orientation sessions.",
        image: "/images/experiential-learning/masterclass/aneesh-dighe-1.jpg",
        capacity: "150+ Seating",
      },
      {
        id: "ghatkopar-commons",
        title: "Student Activity & Club Commons",
        category: "Campus Life",
        description:
          "Vibrant common spaces where student committees plan cultural events, skill workshops, and peer-learning circles.",
        image: "/images/student-life/activity/activity-left.jpg",
        capacity: "Open Student Hub",
      },
    ],
    programSlugs: [
      "bba-in-business-administration",
      "bba-in-business-administration-entrepreneurship",
      "bcom-in-business-administration",
      "bcom-in-business-administration-entrepreneurship",
      "bcom-in-business-administration-marketing-management",
      "bsc-in-digital-media-growth-marketing",
      "diploma-in-digital-media-and-growth-marketing",
    ],
    experienceHighlights: [
      {
        title: "Hands-On Skill Workshops",
        subtitle: "Learning by Doing",
        description:
          "Students participate in intensive skill bootcamps, personal development sessions, and practical industry labs throughout the semester.",
        image: "/images/experiential-learning/workshop/Karata.webp",
      },
      {
        title: "Close-Knit Faculty Mentorship",
        subtitle: "Personalised Academic Support",
        description:
          "Small batch interactions ensure every student receives individual feedback on projects, career choices, and entrepreneurial ideas.",
        image: "/images/experiential-learning/cultural-club/teachers-day-1.jpg",
      },
      {
        title: "Proximity to BKC & Central Business Hubs",
        subtitle: "Seamless Commute",
        description:
          "Direct rail and metro connectivity makes commuting effortless and puts internships in BKC, Powai, and Lower Parel within easy reach.",
        image: "/images/experiential-learning/industry-visit/Akshaya-Patra-Foundation-new.webp",
      },
    ],
    connectivityNotes: [
      "5 mins from Ghatkopar Station & Metro Line 1",
      "Quick access to Eastern Express Highway & SCLR",
      "Easy commute to BKC, Powai & Navi Mumbai",
    ],
  },
  {
    id: "radav-bhandup",
    slug: "bhandup-east",
    code: "04",
    name: "RADAV Ramanand Arya D. A. V. Campus",
    shortName: "Bhandup East",
    location: "Bhandup East, Mumbai",
    zone: "Central Suburbs",
    address:
      "Ramanand Arya D. A. V. College, Station Road, Bhandup, C.G.S. Colony, Bhandup East, Mumbai – 400042",
    phone: "+91 85260 53333",
    mapUrl: "https://maps.google.com/?q=Ramanand+Arya+DAV+College+Bhandup+East+Mumbai+400042",
    partnerName: "Ramanand Arya D. A. V. College (RADAV)",
    partnerLogo: "/images/collaboration-partner/radav.png",
    tagline: "Established Central Suburbs Campus for Business, Commerce & Career Readiness",
    shortIntro:
      "Minutes from Bhandup Station on Station Road, the RADAV Campus pairs a trusted academic legacy with modern computer labs, seminar halls, and active student development programmes.",
    overview: [
      "Set in C.G.S. Colony, Bhandup East, the RADAV Campus serves aspiring business and commerce leaders from across Mulund, Bhandup, Thane, and Powai. Its calm, structured environment encourages academic rigour alongside practical career preparation.",
      "Students benefit from well-maintained classrooms, technology labs, a well-stocked library, and frequent industry speaker sessions designed to build communication confidence and analytical depth.",
    ],
    heroImage: "https://admission.futurevarsity.org/wp-content/uploads/2026/03/Copy-of-IMG20240108165343.jpg",
    secondaryImage: "/images/student-life/student-life.webp",
    quickFacts: [
      { label: "Location", value: "Station Road, Bhandup East" },
      { label: "Catchment", value: "Central Suburbs & Thane" },
      { label: "Infrastructure", value: "Labs, Library & Seminar Hall" },
      { label: "Student Focus", value: "Career & Placement Support" },
    ],
    keyFacilitiesSummary: [
      "Modern AV-Equipped Classrooms",
      "Computer & Financial Analytics Lab",
      "College Library & Reference Wing",
      "Conference & Seminar Auditorium",
      "Student Recreation & Club Grounds",
    ],
    facilities: [
      {
        id: "bhandup-classrooms",
        title: "Contemporary Lecture Classrooms",
        category: "Academic Spaces",
        description:
          "Structured, well-lit classrooms equipped with audio-visual tools that support interactive commerce, marketing, and management sessions.",
        image: "/images/student-life/activity/activity-right.jpg",
        capacity: "45–60 Students",
      },
      {
        id: "bhandup-lab",
        title: "Computer & Business Technology Lab",
        category: "Technology & Labs",
        description:
          "Modern computer lab enabling hands-on practice in accounting tools, AI productivity platforms, data visualisation, and digital campaigns.",
        image: "/images/experiential-learning/masterclass/hiral-trivedi-1.jpg",
        capacity: "45 Workstations",
      },
      {
        id: "bhandup-library",
        title: "Reference Library & Reading Space",
        category: "Knowledge Hub",
        description:
          "Comprehensive collection of commerce, economics, and management books alongside newspapers and quiet academic study tables.",
        image: "/images/student-life/activity/activity-center-bottom.jpg",
        capacity: "Extensive Academic Collection",
      },
      {
        id: "bhandup-seminar",
        title: "Seminar & Guest Lecture Hall",
        category: "Events & Conclaves",
        description:
          "Dedicated indoor auditorium for industry expert talks, placement readiness workshops, and student leadership forums.",
        image: "/images/experiential-learning/masterclass/yash-ajmera-1.jpg",
        capacity: "180+ Seating",
      },
      {
        id: "bhandup-recreation",
        title: "Student Activity & Community Spaces",
        category: "Campus Life",
        description:
          "Welcoming campus grounds and activity rooms supporting cultural events, community service drives, and inter-batch collaborations.",
        image: "/images/experiential-learning/sahyog-club/beach-cleaning-1.jpg",
        capacity: "Multi-Purpose Student Zones",
      },
    ],
    programSlugs: [
      "bba-in-business-administration",
      "bba-in-business-administration-marketing-management",
      "bcom-in-business-administration",
      "bcom-in-business-administration-marketing-management",
      "bcom-in-business-administration-entrepreneurship",
      "bcom-in-business-administration-artificial-intelligence",
      "diploma-in-security-management",
    ],
    experienceHighlights: [
      {
        title: "Industry Expert Dialogues",
        subtitle: "Real-World Perspectives",
        description:
          "Senior leaders from finance, retail, marketing, and operations regularly engage with Bhandup cohorts on emerging career pathways.",
        image: "/images/experiential-learning/masterclass/hemangi-manchekar-1.jpg",
      },
      {
        title: "Social Impact & Civic Leadership",
        subtitle: "Sahyog & Community Drives",
        description:
          "Students actively organise cleanliness drives, social outreach initiatives, and awareness campaigns across Mumbai.",
        image: "/images/experiential-learning/sahyog-club/beach-cleaning-2.jpg",
      },
      {
        title: "Vibrant Celebrations & Peer Bonding",
        subtitle: "Inclusive Campus Culture",
        description:
          "Annual fests, cultural showcases, and faculty appreciation events foster lifelong friendships and strong alumni networks.",
        image: "/images/experiential-learning/cultural-club/teachers-day-2.jpg",
      },
    ],
    connectivityNotes: [
      "Walking distance from Bhandup Station (Central Line)",
      "Direct access to Eastern Express Highway & LBS Marg",
      "Easy commute from Powai, Mulund & Thane",
    ],
  },
];
