/**
 * ==============================================================================
 * Central Portfolio Data Configuration (src/data/portfolioData.js)
 * ==============================================================================
 *
 * Single source of truth for all editable content on hilpatel.site.
 * Update any section below and rebuild/deploy—no backend or database required.
 *
 * Sections included:
 *  1. Profile information & personal introduction
 *  2. About me & quick stats
 *  3. Skills & technologies (plus ticker keywords)
 *  4. Projects (descriptions, images, GitHub links, live links, highlights)
 *  5. Education
 *  6. Experience
 *  7. Certifications
 *  8. Achievements / Highlights
 *  9. Social media links
 * 10. Email & contact information
 * 11. Navigation, Footer, SEO & Website display settings
 */

const portfolioData = {
  // --------------------------------------------------------------------------
  // 1. PROFILE INFORMATION, PERSONAL INTRODUCTION & RESUME
  // --------------------------------------------------------------------------
  profile: {
    name: "Hil Patel",
    role: "Data Analyst",
    siteTitle: "Hil Patel Portfolio / 2026",
    brandMarkInitial: "H",
    brandMarkAccent: ".",
    tagline: "I turn raw data into clear insights and practical decisions.",
    intro:
      "Computer Engineering graduate with hands-on experience in data analysis, dashboard development, and business reporting. I work with Python, SQL, Excel, Power BI, and data visualization to make complex information easier to understand.",
    // Optional profile photo path inside `public/images/` (leave empty "" if not used)
    image: "",
    // Resume PDF path in `public/resume.pdf` or an external URL (e.g. GitHub raw link)
    resume: "/resume.pdf",
    location: "Gandhinagar, Gujarat, India",
    hero: {
      eyebrow: "OPEN TO ENTRY-LEVEL OPPORTUNITIES",
      kicker: "DATA ANALYTICS · BUSINESS INTELLIGENCE · PYTHON",
      greeting: "Hi, I'm Hil.",
      headlineLine1: "I make data",
      headlineLine2: "make sense",
      primaryButtonText: "Explore my work",
      primaryButtonUrl: "#projects",
      secondaryButtonText: "Download resume",
      metrics: [
        { iconName: "Code2", text: "Python · SQL · Power BI" },
        { iconName: "GraduationCap", text: "Computer Engineering · 2026" },
      ],
      visual: {
        topTag: "INSIGHT / 001",
        modeLabel: "ANALYTICS MODE",
        chartLabel: "DATA → INSIGHT",
        footSteps: ["EXPLORATION", "MODELLING", "STORYTELLING"],
        approachLabel: "CORE APPROACH",
        approachTitle: "Curiosity → Clarity",
      },
    },
  },

  // --------------------------------------------------------------------------
  // 2. ABOUT ME
  // --------------------------------------------------------------------------
  about: {
    indexLabel: "01 / ABOUT",
    titleLine1: "Curious by nature.",
    titleLine2: "Analytical by design.",
    title: "About Me",
    largeCopy:
      "I enjoy finding the signal in the noise — cleaning data, asking better questions, and turning analysis into something people can act on.",
    description:
      "My work spans exploratory data analysis, interactive Power BI dashboards, and a Django-based billing system. I like connecting the technical details with the bigger business question: what does the data actually tell us?",
    stats: [
      {
        id: "stat-projects",
        number: "03",
        label: "Featured projects",
        detail: "Dashboards & applications",
        isAccent: false,
      },
      {
        id: "stat-certs",
        number: "02",
        label: "Certifications",
        detail: "Listed in resume",
        isAccent: false,
      },
      {
        id: "stat-tools",
        number: "05+",
        label: "Tool categories",
        detail: "From Python to BI",
        isAccent: false,
      },
      {
        id: "stat-focus",
        number: "",
        label: "My focus",
        detail: "Useful insights, clear reporting",
        isAccent: true,
        iconName: "ChartNoAxesCombined",
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 3. SKILLS AND TECHNOLOGIES
  // --------------------------------------------------------------------------
  skillsSection: {
    indexLabel: "03 / TOOLKIT",
    titleLine1: "Tools I use to",
    titleLine2: "find the story.",
    terminalUser: "data_analyst",
    terminalHost: "hil@portfolio:~",
    terminalItems: [
      "analysis & cleaning",
      "business intelligence",
      "databases & APIs",
      "data storytelling",
    ],
    terminalStatus: "ready to explore",
    summaryNote:
      "A practical toolkit for preparing data, analysing patterns, and presenting findings clearly.",
  },

  skills: [
    {
      id: "languages",
      name: "Languages",
      items: ["Python", "SQL"],
    },
    {
      id: "data-analysis",
      name: "Data analysis",
      items: ["Pandas", "NumPy", "Data Cleaning", "Exploratory Data Analysis"],
    },
    {
      id: "visualization",
      name: "Visualization",
      items: ["Power BI", "Excel", "Matplotlib", "DAX"],
    },
    {
      id: "databases",
      name: "Databases",
      items: ["PostgreSQL", "SQLite"],
    },
    {
      id: "tools-dev",
      name: "Tools & development",
      items: ["Git", "GitHub", "VS Code", "Django", "REST APIs"],
    },
  ],

  ticker: [
    "PYTHON",
    "SQL",
    "POWER BI",
    "EXCEL",
    "PANDAS",
    "DAX",
    "POSTGRESQL",
    "DATA STORYTELLING",
    "DATA CLEANING",
  ],

  // --------------------------------------------------------------------------
  // 4. PROJECTS (Descriptions, Images, GitHub Links, Live Links)
  // --------------------------------------------------------------------------
  projectsSection: {
    indexLabel: "02 / SELECTED WORK",
    titleLine1: "Projects with a",
    titleLine2: "point of view.",
    headingNote:
      "Practical analytics work, from exploration to interactive reporting.",
    privateRepoNote:
      "Repositories with private or pending codebases link to the GitHub profile until an individual repository URL is added.",
  },

  projects: [
    {
      id: "digital-wellbeing-analytics",
      number: "01",
      title: "Digital Wellbeing Analytics",
      category: "Power BI",
      description:
        "An interactive dashboard exploring smartphone usage and digital wellbeing across focus score, screen time, notifications, phone unlocks, stress, and high-risk users.",
      // Optional screenshot path in `public/images/projects/...`
      image: "",
      githubUrl: "https://github.com/hilpatelss/Digital-Wellbeing-Dashboard",
      liveUrl: "",
      tags: ["Power BI", "Excel", "DAX", "EDA"],
      highlights: [
        "KPI cards for key wellbeing indicators",
        "Interactive charts, DAX measures, and slicers",
        "Trend analysis across gender, region, education, and device type",
      ],
      customArtType: "kpi_bars",
      iconName: "BarChart3",
    },
    {
      id: "bmi-health-risk-analytics",
      number: "02",
      title: "BMI & Health Risk Analytics",
      category: "Power BI",
      description:
        "A health analytics dashboard examining BMI, body fat, weight, calorie intake, and risk patterns through interactive visuals.",
      image: "",
      githubUrl: "https://github.com/hilpatelss/BMI-Analysis-Dashboard",
      liveUrl: "",
      tags: ["Power BI", "Excel", "DAX", "EDA"],
      highlights: [
        "KPI cards for BMI, height, weight, body fat, and calories",
        "Slicers, stacked bars, pie charts, line charts, treemaps, and Sankey diagrams",
        "Exploration across age, activity, BMI class, and risk level",
      ],
      customArtType: "donut_chart",
      iconName: "ChartNoAxesCombined",
    },
    {
      id: "smart-bill-management-system",
      number: "03",
      title: "Smart Bill Management System",
      category: "Full-stack",
      description:
        "A billing management system using Django and PostgreSQL, paired with Python-based analysis and Power BI reporting.",
      image: "",
      githubUrl: "",
      liveUrl: "",
      tags: ["Django", "PostgreSQL", "Python", "Power BI"],
      highlights: [
        "Billing and customer data analysis with Pandas",
        "Revenue, customer activity, and billing performance dashboards",
        "Backend development with Django and PostgreSQL",
      ],
      customArtType: "billing_chart",
      iconName: "Database",
    },
  ],

  // --------------------------------------------------------------------------
  // 5. EDUCATION
  // --------------------------------------------------------------------------
  educationSection: {
    indexLabel: "04 / EDUCATION",
    titleLine1: "Built on a foundation",
    titleLine2: "of engineering.",
  },

  education: [
    {
      id: "be-computer-engineering",
      degree: "Bachelor of Engineering",
      fieldOfStudy: "Computer Engineering",
      institution: "SVBIT · Gujarat Technological University (GTU)",
      year: "2026",
      detail: "Undergraduate degree in Computer Engineering.",
      badge: "COMPLETED",
    },
    {
      id: "diploma-computer-engineering",
      degree: "Diploma in Engineering",
      fieldOfStudy: "Computer Engineering",
      institution: "SSP · Gujarat Technological University (GTU)",
      year: "2023",
      detail: "Diploma in Computer Engineering.",
      badge: "COMPLETED",
    },
  ],

  // --------------------------------------------------------------------------
  // 6. EXPERIENCE
  // --------------------------------------------------------------------------
  // Add entries here whenever you want the Experience section to appear:
  // {
  //   id: "role-1",
  //   role: "Data Analyst Intern",
  //   company: "Company Name",
  //   period: "2026",
  //   detail: "Summary of responsibilities and outcomes.",
  //   badge: "INTERNSHIP",
  // }
  experienceSection: {
    indexLabel: "05 / EXPERIENCE",
    titleLine1: "Hands-on work",
    titleLine2: "and experience.",
  },

  experience: [],

  // --------------------------------------------------------------------------
  // 7. CERTIFICATIONS
  // --------------------------------------------------------------------------
  certificationsSection: {
    indexLabel: "05 / CERTIFICATIONS",
    titleLine1: "Learning that",
    titleLine2: "keeps moving.",
    headingNote: "Credentials listed on my resume, grouped by learning area.",
    footnote:
      "Verification URLs and completion dates were not present in the supplied resume; add them when available.",
  },

  certifications: [
    {
      id: "adani-data-analytics",
      title: "Data Analytics Certification",
      issuer: "Adani Skills & Development Center",
      category: "Data Analytics",
      status: "Listed on resume",
      credentialUrl: "",
    },
    {
      id: "moltech-python-django",
      title: "Python / Django / Web Development",
      issuer: "Moltech Solutions Pvt. Ltd.",
      category: "Development",
      status: "Listed on resume",
      credentialUrl: "",
    },
  ],

  // --------------------------------------------------------------------------
  // 8. ACHIEVEMENTS / HIGHLIGHTS
  // --------------------------------------------------------------------------
  achievementsSection: {
    indexLabel: "06 / HIGHLIGHTS",
    titleLine1: "Work that turns",
    titleLine2: "into outcomes.",
  },

  achievements: [
    {
      id: "ach-01",
      number: "01",
      title: "Interactive BI dashboards",
      description:
        "Built Power BI dashboards with KPI cards, slicers, DAX measures, and analytical visuals.",
      iconName: "BarChart3",
    },
    {
      id: "ach-02",
      number: "02",
      title: "Data cleaning & EDA",
      description:
        "Explored datasets to identify patterns and trends across demographic and behavioural dimensions.",
      iconName: "Search",
    },
    {
      id: "ach-03",
      number: "03",
      title: "End-to-end analytics",
      description:
        "Combined Python, SQL, and Power BI across projects, connecting data processing to reporting.",
      iconName: "Database",
    },
  ],

  // --------------------------------------------------------------------------
  // 9. SOCIAL MEDIA LINKS
  // --------------------------------------------------------------------------
  socialLinks: [
    {
      id: "linkedin",
      name: "LinkedIn",
      url: "https://linkedin.com/in/hilpatelss",
      icon: "Linkedin",
    },
    {
      id: "github",
      name: "GitHub",
      url: "https://github.com/hilpatelss",
      icon: "Github",
    },
  ],

  // --------------------------------------------------------------------------
  // 10. EMAIL AND CONTACT INFORMATION
  // --------------------------------------------------------------------------
  contact: {
    indexLabel: "07 / CONTACT",
    titleLine1: "Have a role or",
    titleLine2: "project in mind",
    email: "hilpatelss@gmail.com",
    availabilityStatus: "Open to entry-level roles",
    pitch:
      "I'm interested in entry-level Data Analyst opportunities and conversations about analytics, dashboards, and data-driven problem solving.",
    mailtoSubjectPrefix: "Portfolio Inquiry from",
  },

  // --------------------------------------------------------------------------
  // 11. NAVIGATION, FOOTER, SEO & WEBSITE DISPLAY SETTINGS
  // --------------------------------------------------------------------------
  navigation: [
    { label: "About", url: "#about", isExternal: false },
    { label: "Projects", url: "#projects", isExternal: false },
    { label: "Skills", url: "#skills", isExternal: false },
    { label: "Education", url: "#education", isExternal: false },
    { label: "Certifications", url: "#certifications", isExternal: false },
  ],

  footer: {
    tagline: "Turning questions into insights,\none dataset at a time.",
    copyright: "© 2026 Hil Patel. Built with intention.",
    techStack: "REACT · VITE",
    location: "GUJARAT, INDIA",
  },

  seo: {
    title: "Hil Patel — Data Analyst Portfolio",
    description:
      "Portfolio of Hil Patel, Data Analyst and Computer Engineering graduate specializing in Python, SQL, Power BI, DAX, and Business Intelligence.",
  },

  settings: {
    showResume: true,
    enableAnimations: true,
    showTicker: false,
    theme: "system", // "system" | "dark" | "light"
    sections: {
      about: true,
      projects: true,
      skills: true,
      education: true,
      experience: true,
      certifications: true,
      achievements: true,
      contact: true,
    },
    design: {
      accentColor: "#2997FF",
      accent2Color: "#40A9FF",
      darkBg: "#000000",
      darkSecondary: "#161617",
      darkTertiary: "#1C1C1E",
      darkText: "#F5F5F7",
      darkMuted: "#A1A1A6",
      darkLine: "#38383A",
      darkCard: "#161617",
      darkInput: "#1C1C1E",
      lightBg: "#FFFFFF",
      lightSecondary: "#F5F5F7",
      lightTertiary: "#FBFBFD",
      lightText: "#1D1D1F",
      lightMuted: "#6E6E73",
      lightLine: "#D2D2D7",
      lightAccent: "#0071E3",
      lightAccentHover: "#0077ED",
      lightCard: "#FFFFFF",
      lightInput: "#F5F5F7",
      fontFamilyMain:
        "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'Helvetica Neue', Arial, sans-serif",
    },
  },
};

export default portfolioData;
