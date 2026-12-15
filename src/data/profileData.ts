import {
  CareerRole,
  RoleAffiliation,
  EducationItem,
  ProjectItem,
  DomainCategory,
  CertificationItem,
  EventItem,
  SportsActivity,
  InsightItem,
  AchievementItem,
  CmsDatabase,
} from "@/lib/cmsTypes";

export const AUTHENTIC_MEDIA = {
  portraitPrimary:
    "https://rabindrasah.com/wp-content/uploads/2026/03/Rabindra-Sah-400x400-1.webp",
  portraitSecondary:
    "https://rabindrasah.com/wp-content/uploads/2026/03/unnamed.jpg",
  arcSimulation:
    "https://rabindrasah.com/wp-content/uploads/2026/03/arc-photo-1.jpg",
  digitalManufacturing1:
    "https://rabindrasah.com/wp-content/uploads/2026/03/Digital_Manufacturing_4bb2fb8352.webp",
  digitalManufacturing2:
    "https://rabindrasah.com/wp-content/uploads/2026/03/digital-manufacturing2.jpg",
  smartFactory:
    "https://rabindrasah.com/wp-content/uploads/2026/03/Smart-Factory-Image-1024-610.jpg",
  nemtechIndustry40:
    "https://rabindrasah.com/wp-content/uploads/2026/03/nemtech-blog001.jpg",
  autonomousPlatform:
    "https://rabindrasah.com/wp-content/uploads/2026/03/5bb7fd7ecb1dab8c00f21af7508b3c4e19ef21ae-1200x600-1.webp",
  engineeringHeader:
    "https://rabindrasah.com/wp-content/uploads/2026/03/header-image6-qjjh3h94xa6ukdeofgf7qkjvkpqn1xvdb3rs2y7ks0.webp",
  privatePilot:
    "https://rabindrasah.com/wp-content/uploads/2026/03/Private_Pilot.jpg",
  dgcaDocument:
    "https://rabindrasah.com/wp-content/uploads/2026/03/87_recognition_formal_blue_landscape_e88d4c2f28.png",
  bitsPilaniLogo:
    "https://rabindrasah.com/wp-content/uploads/2026/03/BITS-Pilani-Work-Integrated-Learning-Programmes.webp",
  nitPatnaLogo:
    "https://rabindrasah.com/wp-content/uploads/2026/03/National_Institute_of_Technology_Patna_Logo.png",
  engineeringCollaboration:
    "https://rabindrasah.com/wp-content/uploads/2026/03/digital-engineering-experts-collaborating-in-order-to-develop-advanced-scene-.jpg",
  dataAnalyticsScreens:
    "https://rabindrasah.com/wp-content/uploads/2026/03/computer-screens-with-data.jpg",
  tataLogo: "https://upload.wikimedia.org/wikipedia/commons/8/8e/Tata_logo.svg",
};

export const PROFILE_DATA = {
  brand: {
    fullName: "Rabindra Sah",
    initials: "RS",
    roleTitle: "Chief Technology Officer — Indian Register of Shipping",
    shortRole: "Chief Technology Officer",
    currentOrganization: "Indian Register of Shipping",
    currentLocation: "Mumbai, Maharashtra, India",
    mainHeadline: "Engineering Ideas. Enabling Innovation. Shaping the Future.",
    positioningStatement:
      "Engineering Experience. Digital Innovation. Transformational Leadership.",
    bioIntro:
      "Rabindra Sah is Chief Technology Officer at the Indian Register of Shipping with over three decades of engineering and technology leadership across maritime digitalization, automotive engineering, product development, manufacturing, and enterprise digital transformation.",
    cardSummary:
      "Spearheading digitalization and cutting-edge technologies to revolutionize the maritime industry, building on 27 years of global engineering leadership at Tata Technologies and Tata Motors.",
    brandPillarsPhrase: "Collaborate – Share – Learn – Experience With Rabindra Sah.",
    avatarUrl: AUTHENTIC_MEDIA.portraitPrimary,
    heroPhotoUrl: AUTHENTIC_MEDIA.portraitSecondary,
    digitalManufacturingUrl: AUTHENTIC_MEDIA.digitalManufacturing1,
  },
  tickerItems: [
    "Maritime Digitalization",
    "Chief Technology Officer — IRS",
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
        "Building bridges across cross-functional engineering teams, maritime and automotive leaders, academic institutions, and technology partners to convert complex ideas into viable industrial solutions.",
      quote:
        "Transformative engineering happens at the intersection of diverse minds and shared vision.",
      icon: "Users",
      accent: "#20B7B0",
    },
    {
      title: "SHARE",
      tagline: "Disseminating Hard-Won Knowledge",
      description:
        "Actively sharing three decades of pragmatic engineering insights, product lifecycle lessons, and digital manufacturing methodologies through advisory boards, mentorship, and technical discourse.",
      quote:
        "Knowledge multiplies when given freely to the next generation of engineers.",
      icon: "Share2",
      accent: "#8065D8",
    },
    {
      title: "LEARN",
      tagline: "Relentless Technical Curiosity",
      description:
        "Continually upskilling at the technological vanguard — from mechanical engineering to M.Tech in Data Science, Computational AI, Natural Language Processing, and DGCA Remote Pilot aviation.",
      quote:
        "Curiosity is the primary engine of sustainable engineering leadership.",
      icon: "GraduationCap",
      accent: "#E3A64B",
    },
    {
      title: "EXPERIENCE",
      tagline: "Grounding Strategy in Real-World Execution",
      description:
        "Rooting executive strategy in 30+ years of frontline leadership across the Indian Register of Shipping, CEMS, Tata Technologies (27 years), and Tata Motors — translating vision into operational excellence.",
      quote:
        "True innovation is not merely conceptual; it delivers measurable impact in operations and on the field.",
      icon: "Cpu",
      accent: "#176B87",
    },
  ],
  experience: [
    {
      id: "irs-cto",
      title: "Chief Technology Officer",
      company: "Indian Register of Shipping",
      employmentType: "Full-time",
      workplaceType: "On-site",
      period: "03/2024 – Present",
      duration: "Current Executive Role",
      location: "Mumbai, Maharashtra, India",
      summary:
        "To drive forward digitalization and spearhead the development and implementation of cutting-edge technologies aimed at revolutionizing the maritime industry. Identifying opportunities for digital innovation and ensuring that society remains at the forefront of technological advancements.",
      responsibilities: [
        "Spearheading enterprise-wide digitalization and technology roadmap for the maritime classification society.",
        "Driving the development and deployment of next-generation digital tools, data-driven intelligence, and classification innovations.",
        "Identifying strategic opportunities for technological innovation across maritime engineering and classification operations.",
        "Ensuring the organization remains at the forefront of global maritime technological advancements.",
      ],
      skills: [
        "Maritime Digitalization",
        "Technology Strategy",
        "Digital Innovation",
        "Enterprise Architecture",
        "Data Science & AI",
        "Executive Leadership",
      ],
      photos: [
        {
          url: AUTHENTIC_MEDIA.portraitPrimary,
          caption: "Rabindra Sah — Chief Technology Officer, Indian Register of Shipping",
        },
        {
          url: AUTHENTIC_MEDIA.dataAnalyticsScreens,
          caption: "Enterprise Digital Innovation & Technology Systems",
        },
      ],
      videos: [],
      published: true,
    },
    {
      id: "cems-advisory",
      title: "Advisory Board & Management Team",
      company: "Centre of Excellence in Maritime and Shipbuilding (CEMS)",
      employmentType: "Advisory & Management",
      workplaceType: "Hybrid",
      period: "12/2022 – Present",
      duration: "Active Engagement",
      location: "India",
      summary:
        "Contributing strategic industry guidance and governance as a member of the Advisory Board and Management Team for the Centre of Excellence in Maritime and Shipbuilding (CEMS).",
      responsibilities: [
        "Providing executive advisory counsel on maritime skill development, shipbuilding engineering, and digital manufacturing.",
        "Guiding industry-academia alignment and capability building across modern maritime and industrial ecosystems.",
      ],
      skills: [
        "Maritime & Shipbuilding",
        "Advisory Governance",
        "Industry 4.0 Capability",
        "Digital Manufacturing",
      ],
      photos: [
        {
          url: AUTHENTIC_MEDIA.digitalManufacturing1,
          caption: "Digital Manufacturing & Maritime Engineering Capabilities",
        },
      ],
      videos: [],
      published: true,
    },
    {
      id: "tt-chief-engineer-recent",
      title:
        "Chief Engineer – Strategic Projects, Global Practice – Automotive & Industrial Heavy Machinery",
      company: "Tata Technologies",
      employmentType: "Full-time",
      workplaceType: "On-site",
      period: "12/2019 – 03/2024",
      duration: "Part of 27-year total tenure",
      location: "Bangalore Urban, Karnataka, India",
      logoUrl: AUTHENTIC_MEDIA.tataLogo,
      summary:
        "Led Strategic Projects within the Global Practice for Automotive & Industrial Heavy Machinery, conceptualizing and executing high-value business propositions enabling global clients to achieve digital and physical transformation.",
      responsibilities: [
        "Created industry value propositions helping global customers navigate comprehensive digital and physical transformations.",
        "Drove engineering innovation across automotive and industrial heavy machinery practices.",
        "Directed strategic technology initiatives, pre-sales architecture, and enterprise client delivery.",
        "Bridged computational AI and Data Science capabilities with virtual simulation and testing platforms.",
      ],
      skills: [
        "Digital Transformation",
        "Physical Transformation",
        "Strategic Pre-Sales",
        "Automotive Engineering",
        "Heavy Machinery",
        "Enterprise Architecture",
      ],
      photos: [
        {
          url: AUTHENTIC_MEDIA.smartFactory,
          caption: "Industrial Transformation & Smart Manufacturing",
        },
        {
          url: AUTHENTIC_MEDIA.digitalManufacturing2,
          caption: "Automotive & Heavy Machinery Digital Solutions",
        },
      ],
      videos: [],
      published: true,
    },
    {
      id: "tt-chief-engineer-earlier",
      title: "Chief Engineer – Strategic Projects",
      company: "Tata Technologies",
      employmentType: "Full-time",
      period: "04/1997 – 12/2019",
      duration: "22 yrs 9 mos (27 yrs cumulative at Tata Technologies)",
      location: "Jamshedpur Area, India",
      logoUrl: AUTHENTIC_MEDIA.tataLogo,
      summary:
        "Over two decades of foundational leadership in end-to-end engineering project delivery, customer relationship management, and cross-functional engineering team orchestration.",
      responsibilities: [
        "End-to-end engineering project execution, design validation, and milestone delivery for critical vehicle programs.",
        "Deep client engagement, stakeholder management, and strategic partnership cultivation across industrial manufacturing.",
        "Cross-functional leadership across multidisciplinary mechanical, electrical, and CAD/CAE engineering divisions.",
        "Delivering robust product engineering methodologies across conceptual design to production release.",
      ],
      skills: [
        "Project Delivery",
        "Client Relationship Management",
        "Cross-Functional Leadership",
        "CAD/CAE Systems",
        "Product Lifecycle Management (PLM)",
      ],
      photos: [
        {
          url: AUTHENTIC_MEDIA.engineeringCollaboration,
          caption: "Cross-functional Engineering Delivery & Architecture",
        },
      ],
      videos: [],
      published: true,
    },
    {
      id: "tm-senior-engineer",
      title: "Senior Engineer – Design and Development",
      company: "Tata Motors",
      employmentType: "Full-time",
      period: "Early Career (Prior to 04/1997)",
      duration: "Foundational Tenure",
      location: "India",
      logoUrl: AUTHENTIC_MEDIA.tataLogo,
      summary:
        "Foundational engineering tenure in automotive design and developmental engineering at India's foremost automotive manufacturer, mastering vehicle architecture and production line execution.",
      responsibilities: [
        "Hands-on mechanical design, component development, and prototyping for commercial and passenger vehicle platforms.",
        "Collaborating with production and tooling engineers to ensure design-for-manufacturing (DFM) integrity.",
        "Physical testing, failure analysis, and design refinement on automotive sub-assemblies.",
      ],
      skills: [
        "Automotive Design",
        "DFM / DFA",
        "Mechanical Engineering",
        "Vehicle Prototyping",
        "Manufacturing Alignment",
      ],
      photos: [
        {
          url: AUTHENTIC_MEDIA.engineeringHeader,
          caption: "Automotive Design & Mechanical Engineering Foundations",
        },
      ],
      videos: [],
      published: true,
    },
  ] as CareerRole[],
  rolesAndAffiliations: [
    {
      id: "role-irs-cto",
      organization: "Indian Register of Shipping",
      designation: "Chief Technology Officer",
      category: "Industry Affiliation",
      description:
        "Leading enterprise digitalization and cutting-edge technological advancement across maritime classification, safety, and digital engineering systems.",
      duration: "03/2024 – Present",
      status: "Current",
      location: "Mumbai, Maharashtra, India",
      workplaceType: "On-site",
      photos: [
        {
          url: AUTHENTIC_MEDIA.portraitPrimary,
          caption: "Rabindra Sah — Chief Technology Officer",
        },
      ],
      videos: [],
      published: true,
    },
    {
      id: "role-cems-board",
      organization: "Centre of Excellence in Maritime and Shipbuilding (CEMS)",
      designation: "Advisory Board & Management Team",
      category: "Advisory Board",
      description:
        "Serving on the Advisory Board and Management Team to guide strategic direction, maritime digitalization initiatives, and industrial shipbuilding capability programs.",
      duration: "12/2022 – Present",
      status: "Current",
      location: "India",
      workplaceType: "Hybrid",
      photos: [
        {
          url: AUTHENTIC_MEDIA.digitalManufacturing1,
          caption: "Maritime & Industrial Digital Engineering Ecosystem",
        },
      ],
      videos: [],
      published: true,
    },
    {
      id: "role-tata-tech-chief-eng",
      organization: "Tata Technologies",
      designation:
        "Chief Engineer – Strategic Projects (Global Practice – Automotive & Industrial Heavy Machinery)",
      category: "Industry Affiliation",
      description:
        "27-year career culminating in leading global strategic projects bridging physical product development and enterprise digital transformation.",
      duration: "04/1997 – 03/2024",
      status: "Previous",
      location: "Bengaluru & Jamshedpur, India",
      logoUrl: AUTHENTIC_MEDIA.tataLogo,
      photos: [
        {
          url: AUTHENTIC_MEDIA.smartFactory,
          caption: "Automotive & Heavy Machinery Global Practice",
        },
      ],
      videos: [],
      published: true,
    },
    {
      id: "role-arc-context",
      organization: "Automotive Research Centre (ARC) — Institutional Collaboration Context",
      designation: "Industry & Academic Research Ecosystem Collaboration",
      category: "Academic Affiliation",
      description:
        "Documented collaboration ecosystem encompassing EV systems, Battery Management Systems (BMS), Autonomous Vehicle testbeds, and partnerships involving SUNY Binghamton University (USA) and NVIDIA.",
      duration: "01/2021 – 03/2024",
      status: "Previous",
      location: "India / Global",
      photos: [
        {
          url: AUTHENTIC_MEDIA.arcSimulation,
          caption: "Autonomous Vehicle & Automotive Research Ecosystem",
        },
      ],
      videos: [],
      published: true,
    },
  ] as RoleAffiliation[],
  education: [
    {
      id: "bits-pilani-mtech",
      institution: "BITS Pilani — Work Integrated Learning Programmes",
      qualification: "M.Tech – Data Science and Engineering",
      period: "03/2020 – 04/2022",
      grade: "Grade: Excellent",
      specialisation: [
        "Artificial & Computational Intelligence",
        "Natural Language Processing (NLP)",
      ],
      associatedArea:
        "Autonomous Vehicle (AV) / Advanced Driver Assistance Systems (ADAS)",
      badge: "Master's Degree",
      logoUrl: AUTHENTIC_MEDIA.bitsPilaniLogo,
      photos: [
        {
          url: AUTHENTIC_MEDIA.autonomousPlatform,
          caption: "Autonomous Vehicle & AI Postgraduate Focus",
        },
      ],
      videos: [],
      published: true,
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
      logoUrl: AUTHENTIC_MEDIA.nitPatnaLogo,
      photos: [
        {
          url: AUTHENTIC_MEDIA.portraitSecondary,
          caption: "Engineering Foundation & Academic Distinction",
        },
      ],
      videos: [],
      published: true,
    },
  ] as EducationItem[],
  projects: [
    {
      id: "unreal-av-simulation",
      title:
        "Development of Virtual Simulation Model for Autonomous Vehicle (Self-Driving Car or Robot Taxi) using Unreal Engine – EPIC Games Platform",
      period: "01/2021 – 03/2024",
      organization: "Tata Technologies",
      status: "Engineering Showcase",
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
      imageUrl: AUTHENTIC_MEDIA.arcSimulation,
      photos: [
        {
          url: AUTHENTIC_MEDIA.arcSimulation,
          caption: "Autonomous Vehicle Research & Simulation Testbed",
        },
        {
          url: AUTHENTIC_MEDIA.autonomousPlatform,
          caption: "Autonomous Mobility Architecture & Perception Loop",
        },
        {
          url: AUTHENTIC_MEDIA.engineeringHeader,
          caption: "Real-Time 3D Simulation Environment",
        },
      ],
      videos: [],
      published: true,
    },
  ] as ProjectItem[],
  domains: [
    {
      title: "Maritime Digitalization & Classification Tech",
      description:
        "Advancing maritime industry transformation through digital classification systems, operational telemetry intelligence, and emerging technology deployment.",
      iconName: "Compass",
      accentColor: "#20B7B0",
      items: [
        "Maritime Digital Innovation",
        "Shipbuilding & Classification Tech",
        "Enterprise Technology Strategy",
        "Digital Twin Adoption",
        "Regulatory Tech Modernization",
      ],
      photos: [
        {
          url: AUTHENTIC_MEDIA.dataAnalyticsScreens,
          caption: "Digital Engineering & Maritime Intelligence",
        },
      ],
    },
    {
      title: "Automotive Engineering & ADAS",
      description:
        "End-to-end vehicle architecture, chassis systems, powertrain evolution, safety systems, and Advanced Driver Assistance Systems (ADAS) engineering.",
      iconName: "Car",
      accentColor: "#176B87",
      items: [
        "Vehicle Systems Architecture",
        "ADAS Sensing & Actuation",
        "Autonomous Vehicle (AV) Logic",
        "Vehicle Dynamics & Safety",
        "Electric Powertrain Integration",
      ],
      photos: [
        {
          url: AUTHENTIC_MEDIA.arcSimulation,
          caption: "Automotive & ADAS Engineering Systems",
        },
      ],
    },
    {
      title: "Digital Manufacturing & Industry 4.0",
      description:
        "Bridging conceptual product design with shop-floor execution through digital twins, smart tooling, and automated manufacturing pipelines.",
      iconName: "Factory",
      accentColor: "#8065D8",
      items: [
        "Product Lifecycle Management (PLM)",
        "Digital Twin Modeling",
        "Design for Manufacturing (DFM)",
        "Manufacturing Execution Systems (MES)",
        "Process Optimization",
      ],
      photos: [
        {
          url: AUTHENTIC_MEDIA.smartFactory,
          caption: "Smart Factory & Digital Manufacturing",
        },
      ],
    },
    {
      title: "AI, Data Science & Simulation Engines",
      description:
        "Applying postgraduate M.Tech grounding in computational AI, NLP, and Unreal Engine simulation to autonomous systems and industrial decision intelligence.",
      iconName: "Cpu",
      accentColor: "#E3A64B",
      items: [
        "Unreal Engine AV Simulation",
        "Computational Intelligence",
        "Natural Language Processing (NLP)",
        "Predictive Quality Analytics",
        "Synthetic Sensor Telemetry",
      ],
      photos: [
        {
          url: AUTHENTIC_MEDIA.nemtechIndustry40,
          caption: "AI & Simulation Engineering Integration",
        },
      ],
    },
  ] as DomainCategory[],
  institutionalContext: {
    name: "Automotive Research Centre (ARC)",
    note: "Institutional Research & Industry Context",
    summary:
      "Research scope encompassing academic and industrial collaborations (including SUNY Binghamton University, USA & NVIDIA) supporting autonomous mobility and future vehicle technologies.",
    areas: [
      "Electric Vehicle (EV) Systems & Battery Management Systems (BMS)",
      "Autonomous Vehicle Research & Testbeds",
      "Fuel Cells & Alternate Internal Combustion Fuels",
      "Emissions Reduction Technologies",
      "Collaborative Research with SUNY Binghamton University & NVIDIA",
    ],
  },
  certifications: [
    {
      id: "dgca-remote-pilot",
      title: "Certified Remote Pilot Licence",
      issuingBody: "Directorate General of Civil Aviation (DGCA), India",
      issueDate: "05/2022",
      expiration: "No Expiration Date",
      categories: [
        "Visual Line of Sight (VLOS)",
        "Small Category RPAS",
        "Rotorcraft Systems",
        "Remotely Piloted Aircraft System (RPAS) / UAS",
      ],
      credentialId: "IG22BLD0105101 PC05220000027",
      documentUrl: AUTHENTIC_MEDIA.dgcaDocument,
      photos: [
        {
          url: AUTHENTIC_MEDIA.dgcaDocument,
          caption: "DGCA Remote Pilot Licence Credential",
        },
        {
          url: AUTHENTIC_MEDIA.privatePilot,
          caption: "Aviation & Unmanned Aircraft Systems Interest",
        },
      ],
      videos: [],
      published: true,
    },
  ] as CertificationItem[],
  events: [
    {
      id: "evt-cems-maritime-advisory",
      title: "Maritime Digitalization & Shipbuilding Advisory Engagement",
      date: "12/2022",
      organizer: "Centre of Excellence in Maritime and Shipbuilding (CEMS)",
      location: "India (Hybrid)",
      role: "Advisory Board & Management Team",
      shortDescription:
        "Ongoing strategic participation guiding maritime industry readiness, advanced shipbuilding engineering, and digital manufacturing capabilities.",
      keyDetails: [
        "Advising on digital engineering adoption and Industry 4.0 standards across maritime and shipbuilding programs.",
        "Aligning engineering leadership experience with modern coastal and marine manufacturing requirements.",
      ],
      photos: [
        {
          url: AUTHENTIC_MEDIA.digitalManufacturing1,
          caption: "Maritime & Shipbuilding Digital Transformation Forum",
        },
        {
          url: AUTHENTIC_MEDIA.engineeringCollaboration,
          caption: "Cross-Industry Advisory & Technology Alignment",
        },
      ],
      videos: [],
      published: true,
    },
    {
      id: "evt-industry40-maxbyte",
      title: "Industry 4.0 Championship Program",
      date: "06/2022",
      organizer: "Maxbyte Technologies",
      location: "India",
      role: "Project-Based Capability Participant",
      shortDescription:
        "Intensive project-based Industry 4.0 capability development journey with global smart manufacturing architects.",
      keyDetails: [
        "Hands-on immersion in Industrial IoT, digital twin modeling, and factory-floor analytics.",
        "Practical exchange on scaling smart manufacturing programs across automotive and heavy machinery.",
      ],
      photos: [
        {
          url: AUTHENTIC_MEDIA.nemtechIndustry40,
          caption: "Industry 4.0 Championship Program Showcase",
        },
        {
          url: AUTHENTIC_MEDIA.smartFactory,
          caption: "Smart Manufacturing Architecture",
        },
      ],
      videos: [],
      published: true,
    },
    {
      id: "evt-av-unreal-showcase",
      title: "Autonomous Vehicle Virtual Simulation Technical Program",
      date: "01/2021",
      organizer: "Tata Technologies — Global Practice",
      location: "Bengaluru, India",
      role: "Chief Engineer – Strategic Projects",
      shortDescription:
        "Technical initiative advancing self-driving car and robot taxi simulation models using Unreal Engine (EPIC Games).",
      keyDetails: [
        "Focused on deterministic physics, synthetic sensor feeds (LiDAR, radar, camera), and virtual validation loops.",
        "Facilitated collaboration across global engineering stakeholders on autonomous mobility testing.",
      ],
      photos: [
        {
          url: AUTHENTIC_MEDIA.arcSimulation,
          caption: "Autonomous Vehicle Simulation Showcase",
        },
        {
          url: AUTHENTIC_MEDIA.autonomousPlatform,
          caption: "Virtual Testbed Architecture",
        },
      ],
      videos: [],
      published: true,
    },
  ] as EventItem[],
  sports: [
    {
      id: "sport-nit-patna-athletics",
      title: "Collegiate Athletics & Outdoor Sports Excellence",
      date: "05/1992",
      description:
        "Active competitive participation in outdoor sports activities throughout undergraduate Mechanical Engineering studies at NIT Patna, earning recognition alongside academic honors.",
      achievements: "Awarded Best Allrounder of College & College Topper (First Class with Distinction)",
      photos: [
        {
          url: AUTHENTIC_MEDIA.portraitSecondary,
          caption: "Leadership Built on Discipline, Teamwork & Athletics",
        },
        {
          url: AUTHENTIC_MEDIA.nitPatnaLogo,
          caption: "National Institute of Technology, Patna — Best Allrounder Recognition",
        },
      ],
      videos: [],
      published: true,
    },
    {
      id: "sport-rpas-flight",
      title: "Precision Aviation & Rotorcraft Remote Piloting (RPAS / UAS)",
      date: "05/2022",
      description:
        "Certified Visual Line of Sight (VLOS) small-category and rotorcraft remotely piloted aircraft operations, blending aviation discipline with autonomous systems enthusiasm.",
      achievements: "DGCA Certified Remote Pilot Licence (India)",
      photos: [
        {
          url: AUTHENTIC_MEDIA.privatePilot,
          caption: "Aviation & Precision Flight Exploration",
        },
      ],
      videos: [],
      published: true,
    },
  ] as SportsActivity[],
  insights: [
    {
      id: "insight-maritime-digitalization",
      title: "Accelerating Digitalization Across Maritime Classification & Engineering",
      date: "03/2024",
      category: "Technology Insight",
      coverPhoto: AUTHENTIC_MEDIA.dataAnalyticsScreens,
      description:
        "How digital engineering platforms, AI-assisted analytics, and connected maritime telemetry are transforming safety, compliance, and operational resilience in shipping.",
      content:
        "Modern maritime classification demands seamless convergence between naval engineering rigor and digital intelligence. Across shipbuilding and in-service vessel lifecycle management, adopting data-driven inspection tools, digital twins, and structured enterprise engineering architectures unlocks safer operations and faster technological readiness across the global maritime ecosystem.",
      readTime: "4 min read",
      externalUrl: "https://www.linkedin.com/in/rabindra-sah/",
      photos: [
        {
          url: AUTHENTIC_MEDIA.dataAnalyticsScreens,
          caption: "Digital Engineering Telemetry & Analytics",
        },
      ],
      videos: [],
      published: true,
    },
    {
      id: "insight-1",
      title: "Bridging the Physical-Digital Chasm in Automotive & Industrial Engineering",
      date: "01/2024",
      category: "LinkedIn Insight",
      coverPhoto: AUTHENTIC_MEDIA.digitalManufacturing1,
      description:
        "Why digital twins and virtual testbeds are not merely cost-saving simulations, but fundamental prerequisites for safe autonomous systems and smart manufacturing.",
      content:
        "Drawing from 27 years leading product development and strategic engineering programs at Tata Technologies, bridging conceptual CAD/PLM engineering with factory-floor reality requires unified digital threads, cross-functional alignment, and practical validation metrics.",
      readTime: "4 min read",
      externalUrl: "https://www.linkedin.com/in/rabindra-sah/",
      photos: [
        {
          url: AUTHENTIC_MEDIA.digitalManufacturing1,
          caption: "Digital Manufacturing & Product Lifecycle Integration",
        },
      ],
      videos: [],
      published: true,
    },
    {
      id: "insight-2",
      title: "The Role of Unreal Engine in Hardware-in-the-Loop Autonomous Validation",
      date: "09/2023",
      category: "Article",
      coverPhoto: AUTHENTIC_MEDIA.arcSimulation,
      description:
        "Harnessing photorealistic rendering pipelines and deterministic physics models for synthetic edge-case sensor stress-testing in self-driving vehicles.",
      content:
        "Autonomous mobility demands millions of operational test miles across adversarial weather, optical occlusions, and unpredictable traffic scenarios. Architecting simulation testbeds on Unreal Engine enables deterministic physics paired with synthetic LiDAR, radar, and multi-camera perception feeds.",
      readTime: "6 min read",
      externalUrl: "https://www.linkedin.com/in/rabindra-sah/",
      photos: [
        {
          url: AUTHENTIC_MEDIA.arcSimulation,
          caption: "Autonomous Simulation Testbed",
        },
        {
          url: AUTHENTIC_MEDIA.autonomousPlatform,
          caption: "Perception & Trajectory Loop",
        },
      ],
      videos: [],
      published: true,
    },
    {
      id: "insight-3",
      title: "Industry 4.0 Execution: Moving from POC to Shop-Floor Resilience",
      date: "06/2022",
      category: "Blog",
      coverPhoto: AUTHENTIC_MEDIA.smartFactory,
      description:
        "Practical lessons from product development and Industry 4.0 capability building on how to scale digital manufacturing operations sustainably.",
      content:
        "Many industrial digital transformation pilots stall between proof-of-concept and factory deployment. Sustainable impact comes from grounding digital tools in frontline engineering workflows, operator trust, and measurable quality improvements.",
      readTime: "5 min read",
      externalUrl: "https://www.linkedin.com/in/rabindra-sah/",
      photos: [
        {
          url: AUTHENTIC_MEDIA.smartFactory,
          caption: "Smart Factory Execution",
        },
      ],
      videos: [],
      published: true,
    },
    {
      id: "insight-news-irs",
      title: "Appointed Chief Technology Officer at Indian Register of Shipping",
      date: "03/2024",
      category: "News",
      coverPhoto: AUTHENTIC_MEDIA.portraitPrimary,
      description:
        "Assuming executive leadership as CTO in Mumbai to spearhead maritime digitalization and next-generation technological innovation.",
      content:
        "Following 27 years with Tata Technologies in global automotive and industrial heavy machinery practices, Rabindra Sah joined the Indian Register of Shipping as Chief Technology Officer to drive digital innovation and keep maritime classification at the forefront of technology.",
      readTime: "2 min read",
      externalUrl: "https://www.linkedin.com/in/rabindra-sah/",
      photos: [
        {
          url: AUTHENTIC_MEDIA.portraitPrimary,
          caption: "Rabindra Sah — Chief Technology Officer, IRS",
        },
      ],
      videos: [],
      published: true,
    },
  ] as InsightItem[],
  achievements: [
    {
      id: "ach-cto-irs",
      title: "Chief Technology Officer — Indian Register of Shipping",
      subtitle: "Executive Maritime Technology Leadership",
      date: "03/2024",
      details:
        "Leading enterprise digitalization and cutting-edge technological advancement across maritime classification and engineering.",
      category: "Executive Leadership",
      photos: [
        {
          url: AUTHENTIC_MEDIA.portraitPrimary,
          caption: "CTO — Indian Register of Shipping",
        },
      ],
      videos: [],
      published: true,
    },
    {
      id: "ach-cems-board",
      title: "Advisory Board & Management Team — CEMS",
      subtitle: "Centre of Excellence in Maritime and Shipbuilding",
      date: "12/2022",
      details:
        "Guiding national maritime capability building, shipbuilding engineering standards, and digital transformation initiatives.",
      category: "Advisory Governance",
      photos: [
        {
          url: AUTHENTIC_MEDIA.digitalManufacturing1,
          caption: "Maritime & Shipbuilding Advisory Leadership",
        },
      ],
      videos: [],
      published: true,
    },
    {
      id: "ach-dgca-pilot",
      title: "DGCA Certified Remote Pilot",
      subtitle: "Directorate General of Civil Aviation, India",
      date: "05/2022",
      details:
        "Officially certified for VLOS, Small & Rotorcraft Remotely Piloted Aircraft Systems (RPAS / UAS).",
      category: "Regulatory Certification",
      photos: [
        {
          url: AUTHENTIC_MEDIA.dgcaDocument,
          caption: "DGCA Remote Pilot Licence",
        },
      ],
      videos: [],
      published: true,
    },
    {
      id: "ach-bits-mtech",
      title: "BITS Pilani M.Tech — Grade: Excellent",
      subtitle: "Data Science and Engineering",
      date: "04/2022",
      details:
        "Graduated with highest academic distinction in Artificial & Computational Intelligence, NLP, and ADAS/AV domains.",
      category: "Postgraduate Honors",
      photos: [
        {
          url: AUTHENTIC_MEDIA.bitsPilaniLogo,
          caption: "BITS Pilani Work Integrated Learning Programmes",
        },
      ],
      videos: [],
      published: true,
    },
    {
      id: "ach-industry40",
      title: "Industry 4.0 Championship Program",
      subtitle: "Capability Development Journey by Maxbyte Technologies",
      date: "06/2022",
      details:
        "Project-based capability development journey with global Industry 4.0 solution architects.",
      category: "Capability Development",
      photos: [
        {
          url: AUTHENTIC_MEDIA.nemtechIndustry40,
          caption: "Industry 4.0 Championship Program",
        },
      ],
      videos: [],
      published: true,
    },
    {
      id: "ach-three-decades",
      title: "Three Decades of Engineering Delivery",
      subtitle: "Tata Motors & 27 Years at Tata Technologies",
      date: "03/2024",
      details:
        "Over 30 years driving vehicle design, physical transformation, and digital manufacturing across global accounts.",
      category: "Career Milestone",
      photos: [
        {
          url: AUTHENTIC_MEDIA.digitalManufacturing2,
          caption: "Three Decades of Global Engineering Execution",
        },
      ],
      videos: [],
      published: true,
    },
    {
      id: "ach-nit-patna",
      title: "NIT Patna Academic Topper & Best Allrounder",
      subtitle: "B.Tech — Mechanical Engineering",
      date: "05/1992",
      details:
        "Graduated as College Topper with First Class Distinction; awarded Best Allrounder of College.",
      category: "Academic Excellence",
      photos: [
        {
          url: AUTHENTIC_MEDIA.nitPatnaLogo,
          caption: "NIT Patna Academic & Collegiate Honors",
        },
      ],
      videos: [],
      published: true,
    },
  ] as AchievementItem[],
  socialLinks: {
    linkedin: "https://www.linkedin.com/in/rabindra-sah/",
    youtube: "http://www.youtube.com/@rsah9118",
    xTwitter: "https://x.com/rabindrasah",
    instagram: "https://www.instagram.com/rabindra.sah.98/",
    facebook: "https://www.facebook.com/rabindra.sah.98",
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "917488173678",
  },
  defaultBookingSettings: {
    workingDays: [1, 2, 3, 4, 5], // Mon-Fri
    startHour: 9,
    endHour: 18,
    slotDurationMinutes: 30,
    bufferMinutes: 15,
    hostTimezone: "Asia/Kolkata",
    advanceDays: 30,
  },
};

export function getDefaultCmsDatabase(): CmsDatabase {
  return {
    brandOverrides: {
      roleTitle: PROFILE_DATA.brand.roleTitle,
      shortRole: PROFILE_DATA.brand.shortRole,
      currentOrganization: PROFILE_DATA.brand.currentOrganization,
      currentLocation: PROFILE_DATA.brand.currentLocation,
      bioIntro: PROFILE_DATA.brand.bioIntro,
      cardSummary: PROFILE_DATA.brand.cardSummary,
    },
    experience: PROFILE_DATA.experience,
    rolesAndAffiliations: PROFILE_DATA.rolesAndAffiliations,
    education: PROFILE_DATA.education,
    projects: PROFILE_DATA.projects,
    events: PROFILE_DATA.events,
    sports: PROFILE_DATA.sports,
    insights: PROFILE_DATA.insights,
    videos: [],
    achievements: PROFILE_DATA.achievements,
    certifications: PROFILE_DATA.certifications,
    bookingSettings: PROFILE_DATA.defaultBookingSettings,
    updatedAt: new Date().toISOString(),
  };
}
