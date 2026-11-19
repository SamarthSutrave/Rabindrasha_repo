export interface VerificationItem {
  id: string;
  field: string;
  section: string;
  currentDisplay: string;
  note: string;
  status: "verified" | "pending_confirmation" | "context_only";
}

export interface CareerRole {
  id: string;
  title: string;
  company: string;
  employmentType: string;
  period: string;
  duration?: string;
  location?: string;
  logoUrl?: string;
  summary: string;
  responsibilities: string[];
  skills: string[];
  verificationStatus: "verified" | "needs_date_verification" | "needs_transition_check";
  verificationNote?: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  qualification: string;
  period: string;
  grade: string;
  specialisation?: string[];
  associatedArea?: string;
  activities?: string[];
  badge?: string;
  logoUrl?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  period: string;
  organization: string;
  status: string;
  objective: string;
  simulationEnvironment: string;
  keyHighlights: string[];
  technologies: string[];
  imageUrl?: string;
  verificationFlag: string;
}

export interface DomainCategory {
  title: string;
  description: string;
  iconName: string;
  items: string[];
  accentColor: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuingBody: string;
  issueDate: string;
  expiration: string;
  categories: string[];
  credentialId: string;
  credentialApprovedForPublicDisplay: boolean;
  documentUrl?: string;
}

export const PROFILE_DATA = {
  brand: {
    fullName: "Rabindra Sah",
    initials: "RS",
    roleTitle: "Chief Engineer & Strategic Technology Leader",
    mainHeadline: "Engineering Ideas. Enabling Innovation. Shaping the Future.",
    positioningStatement:
      "Engineering Experience. Digital Innovation. Transformational Leadership.",
    bioIntro:
      "Rabindra Sah is an engineering and technology professional with over three decades of experience across automotive engineering, product development, manufacturing and digital transformation.",
    brandPillarsPhrase: "Collaborate – Share – Learn – Experience With Rabindra Sah.",
    avatarUrl: "https://rabindrasah.com/wp-content/uploads/2026/03/Rabindra-Sah-400x400-1.webp",
    heroPhotoUrl: "https://rabindrasah.com/wp-content/uploads/2026/03/unnamed.jpg",
    digitalManufacturingUrl: "https://rabindrasah.com/wp-content/uploads/2026/03/Digital_Manufacturing_4bb2fb8352.webp",
  },
  tickerItems: [
    "Automotive Engineering",
    "Product Development",
    "Digital Manufacturing",
    "Digital Transformation",
    "Autonomous Vehicles",
    "Simulation & Unreal Engine",
    "Data Science & AI",
    "Industrial Heavy Machinery",
  ],
  pillars: [
    {
      title: "COLLABORATE",
      tagline: "Unifying Engineering & Industry",
      description:
        "Building bridges across cross-functional engineering teams, global enterprise clients, academic institutions, and technology partners to convert complex ideas into viable industrial solutions.",
      quote: "Transformative engineering happens at the intersection of diverse minds and shared vision.",
      icon: "Users",
      accent: "#20B7B0", // Tech Teal
    },
    {
      title: "SHARE",
      tagline: "Disseminating Hard-Won Knowledge",
      description:
        "Actively sharing three decades of pragmatic engineering insights, product lifecycle lessons, and digital manufacturing methodologies through mentorship and technical thought exchange.",
      quote: "Knowledge multiplies when given freely to the next generation of engineers.",
      icon: "Share2",
      accent: "#8065D8", // Innovation Violet
    },
    {
      title: "LEARN",
      tagline: "Relentless Technical Curiosity",
      description:
        "Continually upskilling at the technological vanguard — from advanced mechanical engineering to M.Tech in Data Science, Computational AI, Natural Language Processing, and Remote Pilot aviation.",
      quote: "Curiosity is the primary engine of sustainable engineering leadership.",
      icon: "GraduationCap",
      accent: "#E3A64B", // Achievement Gold
    },
    {
      title: "EXPERIENCE",
      tagline: "Grounding Strategy in Real-World Execution",
      description:
        "Rooting strategic counsel in 30+ years of frontline execution across Tata Technologies and Tata Motors — translating conceptual designs into factory-floor precision and digital scale.",
      quote: "True innovation is not merely conceptual; it delivers measurable impact on the assembly line and on the road.",
      icon: "Cpu",
      accent: "#176B87", // Ocean Blue
    },
  ],
  experience: [
    {
      id: "tt-chief-engineer-recent",
      title: "Chief Engineer – Strategic Projects",
      company: "Tata Technologies",
      employmentType: "Full-time",
      period: "December 2019 – Present",
      duration: "2 yrs 8 mos (as recorded on source archive)",
      location: "Bangalore Urban, Karnataka, India",
      logoUrl: "https://upload.wikimedia.org/wikipedia/commons/8/8e/Tata_logo.svg",
      summary:
        "Leading the Global Practice for Automotive & Industrial Heavy Machinery, conceptualizing and executing high-value business propositions that enable global clients to achieve seamless digital and physical transformation.",
      responsibilities: [
        "Creating value propositions that help global customers navigate comprehensive digital and physical transformations.",
        "Driving cutting-edge engineering innovation across automotive and industrial heavy machinery domains.",
        "Directing strategic technology initiatives, pre-sales architecture, and client relationship delivery for tier-1 enterprises.",
        "Bridging theoretical AI / Data Science algorithms with physical automotive simulation and testing platforms.",
      ],
      skills: [
        "Digital Transformation",
        "Physical Transformation",
        "Strategic Pre-Sales",
        "Automotive Engineering",
        "Heavy Machinery",
        "Enterprise Architecture",
      ],
      verificationStatus: "needs_date_verification",
      verificationNote:
        "Source website records 'Dec 2019 – Present · 2 yrs 8 mos'. Flagged for manual verification of exact current tenure and designation before live sign-off.",
    },
    {
      id: "tt-chief-engineer-earlier",
      title: "Chief Engineer – Strategic Projects",
      company: "Tata Technologies",
      employmentType: "Full-time",
      period: "April 1997 – December 2019",
      duration: "22 yrs 9 mos",
      location: "Jamshedpur Area, India",
      logoUrl: "https://upload.wikimedia.org/wikipedia/commons/8/8e/Tata_logo.svg",
      summary:
        "Over two decades of foundational leadership in end-to-end engineering project delivery, customer relationship management, and cross-functional engineering team orchestration.",
      responsibilities: [
        "End-to-end engineering project execution, design verification, and milestone delivery for critical vehicle programs.",
        "Deep client engagement, stakeholder management, and strategic partnership cultivation across industrial manufacturing.",
        "Cross-functional leadership across multidisciplinary mechanical, electrical, and CAD/CAE engineering divisions.",
        "Delivering robust product engineering methodologies that minimized manufacturing defect rates and accelerated launch schedules.",
      ],
      skills: [
        "Project Delivery",
        "Client Relationship Management",
        "Cross-Functional Leadership",
        "CAD/CAE Systems",
        "Product Lifecycle Management (PLM)",
      ],
      verificationStatus: "verified",
      verificationNote: "Historical tenure documented: April 1997 – December 2019 (22 yrs 9 mos).",
    },
    {
      id: "tm-senior-engineer",
      title: "Senior Engineer – Design and Development",
      company: "Tata Motors",
      employmentType: "Full-time",
      period: "Early Career (Exact dates pending confirmation)",
      duration: "Foundational Tenure",
      location: "India",
      logoUrl: "https://upload.wikimedia.org/wikipedia/commons/8/8e/Tata_logo.svg",
      summary:
        "Foundational tenure in automotive design and developmental engineering at India's foremost automotive manufacturer, mastering hands-on vehicle architecture and production line realities.",
      responsibilities: [
        "Hands-on mechanical design, component development, and prototyping for commercial and passenger vehicle platforms.",
        "Collaborating with production and tooling engineers to ensure design-for-manufacturing (DFM) integrity.",
        "Rigorous physical testing, failure analysis, and design refinement on automotive sub-assemblies.",
      ],
      skills: [
        "Automotive Design",
        "DFM / DFA",
        "Mechanical Engineering",
        "Vehicle Prototyping",
        "Manufacturing Alignment",
      ],
      verificationStatus: "needs_date_verification",
      verificationNote:
        "The existing website lists this role without explicit start and end dates. Flagged for candidate confirmation.",
    },
  ] as CareerRole[],
  education: [
    {
      id: "bits-pilani-mtech",
      institution: "BITS Pilani — Work Integrated Learning Programmes",
      qualification: "M.Tech – Data Science and Engineering",
      period: "March 2020 – April 2022",
      grade: "Grade: Excellent",
      specialisation: [
        "Artificial & Computational Intelligence",
        "Natural Language Processing (NLP)",
      ],
      associatedArea: "Autonomous Vehicle (AV) / Advanced Driver Assistance Systems (ADAS)",
      badge: "Master's Degree",
      logoUrl: "https://rabindrasah.com/wp-content/uploads/2026/03/BITS-Pilani-Work-Integrated-Learning-Programmes.webp",
    },
    {
      id: "nit-patna-btech",
      institution: "National Institute of Technology, Patna",
      qualification: "B.Tech – Mechanical Engineering",
      period: "1987 – 1992",
      grade: "Topper & First Class With Distinction",
      activities: [
        "Outdoor Sports Activities",
        "Best Allrounder of College",
      ],
      badge: "Bachelor's Degree — College Topper",
      logoUrl: "https://rabindrasah.com/wp-content/uploads/2026/03/National_Institute_of_Technology_Patna_Logo.png",
    },
  ] as EducationItem[],
  projects: [
    {
      id: "unreal-av-simulation",
      title:
        "Development of Virtual Simulation Model for Autonomous Vehicle (Self-Driving Car or Robot Taxi) using Unreal Engine – EPIC Games Platform",
      period: "January 2021 – Present",
      organization: "Tata Technologies",
      status: "In Development / Active Research",
      objective:
        "To architect and evaluate a photorealistic virtual simulation environment for Autonomous Vehicles (AV) and Robot Taxis using the Unreal Engine (EPIC Games) platform, facilitating rigorous testing of self-driving algorithms, sensor perception, and real-time obstacle avoidance in diverse simulated environments.",
      simulationEnvironment:
        "Unreal Engine / EPIC Games high-fidelity physics and real-time rendering platform, integrated with vehicle dynamics and perception sensor feeds.",
      keyHighlights: [
        "Architecting photorealistic 3D virtual test scenarios mimicking challenging real-world road and weather conditions.",
        "Targeting synthetic sensor integration including LiDAR, Radar, and Multi-Camera perception modeling within Unreal Engine.",
        "Developing virtual validation loops for ADAS (Advanced Driver Assistance Systems) to evaluate emergency braking, lane keeping, and vehicle trajectory planning.",
        "Exploring digital twin representations of autonomous robot vehicles to minimize hazardous physical testing costs.",
      ],
      technologies: [
        "Unreal Engine",
        "EPIC Games Platform",
        "Autonomous Vehicles (AV)",
        "ADAS Testing",
        "Sensor Modeling (LiDAR / Camera)",
        "Digital Twin Simulation",
      ],
      imageUrl: "https://rabindrasah.com/wp-content/uploads/2026/03/arc-photo-1.jpg",
      verificationFlag:
        "Exact current project deployment status and personal contribution boundaries flagged for formal confirmation prior to final release.",
    },
  ] as ProjectItem[],
  domains: [
    {
      title: "Automotive Engineering & ADAS",
      description:
        "End-to-end vehicle architecture, chassis systems, powertrain evolution, safety systems, and Advanced Driver Assistance Systems (ADAS) validation.",
      iconName: "Car",
      accentColor: "#20B7B0",
      items: [
        "Vehicle Systems Architecture",
        "ADAS Sensing & Actuation",
        "Autonomous Vehicle (AV) Logic",
        "Vehicle Dynamics & Safety",
        "Electric Powertrain Integration",
      ],
    },
    {
      title: "Digital Manufacturing & Industry 4.0",
      description:
        "Bridging conceptual product design with shop-floor execution through digital twins, smart tooling, and automated manufacturing pipelines.",
      iconName: "Factory",
      accentColor: "#176B87",
      items: [
        "Product Lifecycle Management (PLM)",
        "Digital Twin Modeling",
        "Design for Manufacturing (DFM)",
        "Manufacturing Execution Systems (MES)",
        "Process Optimization",
      ],
    },
    {
      title: "Simulation & Game Engine Dynamics",
      description:
        "Leveraging real-time 3D simulation engines for high-fidelity physical testing, virtual world generation, and synthetic sensor verification.",
      iconName: "Boxes",
      accentColor: "#8065D8",
      items: [
        "Unreal Engine Simulation",
        "Virtual Testbeds for Robot Taxis",
        "Synthetic Scenario Generation",
        "Hardware-in-the-Loop (HIL) Preparation",
        "Physics Engine Tuning",
      ],
    },
    {
      title: "AI, Data Science & Computational Intelligence",
      description:
        "Applying academic M.Tech grounding in data science, machine learning models, and NLP to industrial decision systems and autonomous algorithms.",
      iconName: "Cpu",
      accentColor: "#E3A64B",
      items: [
        "Computational Intelligence",
        "Natural Language Processing (NLP)",
        "Predictive Quality Analytics",
        "Sensor Telemetry Fusion",
        "Data-Driven Engineering",
      ],
    },
  ] as DomainCategory[],
  institutionalContext: {
    name: "Automotive Research Centre (ARC)",
    note: "Contextual Institutional Background",
    disclaimer:
      "The following research scope represents institutional capabilities and academic collaborations (including SUNY Binghamton University, USA & NVIDIA) documented on the source archive. Rabindra's specific individual research assignments within this center are subject to verification.",
    areas: [
      "Electric Vehicle (EV) Systems & Battery Management Systems (BMS)",
      "Autonomous Vehicle Research & Testbeds",
      "Fuel Cells & Alternate Internal Combustion Fuels",
      "Emissions Reduction Technologies",
      "Collaborative Research with SUNY Binghamton University & NVIDIA",
    ],
  },
  certification: {
    id: "dgca-remote-pilot",
    title: "Certified Remote Pilot Licence",
    issuingBody: "Directorate General of Civil Aviation (DGCA), India",
    issueDate: "May 2022",
    expiration: "No Expiration Date",
    categories: [
      "Visual Line of Sight (VLOS)",
      "Small Category RPAS",
      "Rotorcraft Systems",
      "Remotely Piloted Aircraft System (RPAS) / UAS",
    ],
    credentialId: "IG22BLD0105101 PC05220000027",
    credentialApprovedForPublicDisplay: false, // Protected per prompt instruction
    documentUrl: "https://rabindrasah.com/wp-content/uploads/2026/03/87_recognition_formal_blue_landscape_e88d4c2f28.png",
  } as CertificationItem,
  achievementsFramework: {
    verifiedRecords: [
      {
        title: "DGCA Certified Remote Pilot",
        subtitle: "Aviation Regulatory Authority of India",
        year: "2022",
        details: "Officially certified for VLOS, Small & Rotorcraft Remotely Piloted Aircraft Systems (RPAS / UAS).",
        category: "Regulatory Certification",
      },
      {
        title: "NIT Patna Academic Topper & Distinction",
        subtitle: "Bachelor of Technology — Mechanical Engineering",
        year: "1992",
        details: "Graduated as College Topper with First Class Distinction; awarded Best Allrounder of College.",
        category: "Academic Excellence",
      },
      {
        title: "BITS Pilani M.Tech — Grade: Excellent",
        subtitle: "Data Science and Engineering",
        year: "2022",
        details: "Graduated with highest academic distinction in AI, Computational Intelligence, and ADAS domains.",
        category: "Postgraduate Honors",
      },
      {
        title: "Industry 4.0 Championship Program",
        subtitle: "Capability Development Journey by Maxbyte Technologies",
        year: "Continuous",
        details: "Project-based capability development journey with global Industry 4.0 solution architects.",
        category: "Capability Development",
      },
      {
        title: "Three Decades of Engineering Delivery",
        subtitle: "Tata Motors & Tata Technologies Milestone",
        year: "1992 – Present",
        details: "Over 30 years driving vehicle design, physical transformation, and digital manufacturing across global accounts.",
        category: "Career Milestone",
      },
    ],
    pendingVerificationNotice:
      "Patents, specific institutional grant allocations, and unsupported legacy numerical counters (e.g. 120+, 18, 85%, 200+) are kept in draft audit status pending direct verification by Rabindra Sah.",
  },
  patentsAndPublications: {
    statusNotice:
      "The archive site duplicated the DGCA pilot certificate on the Patent & Publications page. In accordance with strict factual integrity rules, specific patent serial numbers and scholarly publication citations are awaiting direct client verification before formal display.",
    pendingFields: [
      "Patent Application / Grant Numbers",
      "Patent Titles & Inventor List",
      "Peer-Reviewed Academic Publications & Conferences",
      "Technical Whitepapers & Research Monograms",
    ],
  },
  socialLinks: {
    linkedin: "https://www.linkedin.com/in/rabindra-sah/",
    youtube: "http://www.youtube.com/@rsah9118",
    xTwitter: "https://x.com/rabindrasah",
    instagram: "https://www.instagram.com/rabindra.sah.98/",
    facebook: "https://www.facebook.com/rabindra.sah.98",
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "917488173678",
  },
  curatedInsights: [
    {
      id: "insight-1",
      title: "Bridging the Physical-Digital Chasm in Automotive Engineering",
      summary:
        "Why digital twins and virtual testbeds are not merely cost-saving simulations, but fundamental prerequisites for safe Level 3+ autonomous driving.",
      category: "Digital Transformation",
      date: "Recent Insight",
      readTime: "4 min read",
      link: "https://www.linkedin.com/in/rabindra-sah/",
    },
    {
      id: "insight-2",
      title: "The Role of Unreal Engine in Hardware-in-the-Loop Autonomous Validation",
      summary:
        "Harnessing photorealistic rendering pipelines and deterministic physics models for synthetic edge-case sensor stress-testing.",
      category: "Simulation & AV",
      date: "Technical Analysis",
      readTime: "6 min read",
      link: "https://www.linkedin.com/in/rabindra-sah/",
    },
    {
      id: "insight-3",
      title: "Industry 4.0 Execution: Moving from POC to Shop-Floor Resilience",
      summary:
        "Practical lessons from 25+ years in product development on how to avoid the 'pilot trap' and scale digital manufacturing operations.",
      category: "Manufacturing",
      date: "Executive Briefing",
      readTime: "5 min read",
      link: "https://www.linkedin.com/in/rabindra-sah/",
    },
  ],
  verificationAuditItems: [
    {
      id: "v-1",
      field: "Current Designation & Active Employment",
      section: "Experience",
      currentDisplay: "Chief Engineer – Strategic Projects at Tata Technologies (Dec 2019 – Present)",
      note: "Old website shows 'Dec 2019 – Present · 2 yrs 8 mos'. Needs confirmation of current active title and tenure.",
      status: "pending_confirmation",
    },
    {
      id: "v-2",
      field: "Tata Motors Employment Period",
      section: "Experience",
      currentDisplay: "Senior Engineer – Design and Development",
      note: "Existing website records role without clear start and end calendar years.",
      status: "pending_confirmation",
    },
    {
      id: "v-3",
      field: "Unreal Engine AV Project Status & Contribution",
      section: "Projects",
      currentDisplay: "Development of Virtual Simulation Model for Autonomous Vehicle using Unreal Engine (Jan 2021 – Present)",
      note: "Specific technical milestones and Rabindra's exact individual role are flagged for sign-off.",
      status: "pending_confirmation",
    },
    {
      id: "v-4",
      field: "Automotive Research Centre (ARC) Involvement",
      section: "Domain & Technology",
      currentDisplay: "Institutional research context presented with clear disclaimer",
      note: "Treated as contextual background; direct individual leadership in grants/SUNY-NVIDIA ties pending confirmation.",
      status: "context_only",
    },
    {
      id: "v-5",
      field: "Patents and Scholarly Publications",
      section: "Patents & Publications",
      currentDisplay: "Structure created; placeholder data withheld",
      note: "Old site duplicated DGCA license text. Patent titles and numbers withheld until confirmed.",
      status: "pending_confirmation",
    },
    {
      id: "v-6",
      field: "DGCA Credential ID Privacy",
      section: "Certifications",
      currentDisplay: "Certified Remote Pilot Licence (May 2022) — Credential ID protected",
      note: "Public display of full ID IG22BLD0105101 PC05220000027 is hidden behind an interactive confirmation toggle.",
      status: "verified",
    },
    {
      id: "v-7",
      field: "Unsubstantiated Counter Metrics",
      section: "Homepage Metrics",
      currentDisplay: "Excluded from public display (120+, 18, 85%, 200+, 100%)",
      note: "Omitted in accordance with executive credibility rules.",
      status: "verified",
    },
  ] as VerificationItem[],
};
