/**
 * ==============================================================================
 * Central Portfolio Data Configuration (src/data/portfolioData.js)
 * ==============================================================================
 *
 * This is the ONLY file you need to edit to update your portfolio website.
 * No backend, database, or component edits are required.
 */

const portfolioData = {
  // ========================
  // PERSONAL INFORMATION
  // ========================
  profile: {
    name: "Hil Patel",
    role: "Data Analyst",
    portfolioLabel: "PORTFOLIO / 2026",
    brandMarkInitial: "H",
    brandMarkAccent: ".",
    tagline: "I turn raw data into clear insights and practical decisions.",
    intro:
      "Computer Engineering graduate with hands-on experience in data analysis, dashboard development, and business reporting. I work with Python, SQL, Excel, Power BI, and data visualization to make complex information easier to understand.",
    // Optional profile photo path inside `public/images/` (e.g. "/images/profile.jpg")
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
      scrollCueText: "SCROLL TO EXPLORE",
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

  // ========================
  // ABOUT ME
  // ========================
  about: {
    indexLabel: "01 / ABOUT",
    titleLine1: "Curious by nature.",
    titleLine2: "Analytical by design.",
    largeCopy:
      "I enjoy finding the signal in the noise — cleaning data, asking better questions, and turning analysis into something people can act on.",
    description:
      "My work spans exploratory data analysis, interactive Power BI dashboards, and a Django-based billing system. I like connecting the technical details with the bigger business question: what does the data actually tell us?",
    stats: [
      {
        id: "stat-tools",
        number: "05+",
        label: "Tool categories",
        detail: "From Python to BI",
        isAccent: false,
      },
      {
        id: "stat-projects",
        number: "03",
        label: "Featured projects",
        detail: "Dashboards & applications",
        isAccent: false,
      },
      {
        id: "stat-certs",
        number: "03",
        label: "Certifications",
        detail: "Listed in resume",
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


  // ========================
  // PROJECTS
  // ========================
  projectsSection: {
    indexLabel: "02 / SELECTED WORK",
    titleLine1: "Projects with a",
    titleLine2: "point of view.",
    headingNote: "Practical analytics work, from exploration to interactive reporting.",
    repoButtonLabel: "View repository",
    profileButtonLabel: "View GitHub profile",
    liveButtonLabel: "Live demo",
    artFooterLabel: "ANALYTICS / BUILD",
    privateRepoNote:
      "Repositories with private or pending codebases link to the GitHub profile until an individual repository URL is added.",
    emptyMessage: "No published projects found at the moment.",
  },

  projects: [
    {
      id: "digital-wellbeing-analytics",
      number: "01",
      title: "Digital Wellbeing Analytics",
      category: "Power BI",
      description:
        "An interactive dashboard exploring smartphone usage and digital wellbeing across focus score, screen time, notifications, phone unlocks, stress, and high-risk users.",
      // Set an image path (e.g. "/images/projects/wellbeing.png") to display a screenshot instead of the chart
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
      artFooterLabel: "ANALYTICS / BUILD",
      artData: {
        kpis: [
          { label: "FOCUS SCORE", value: "78.4", trend: "↗" },
          { label: "SCREEN TIME", value: "5.2h", trend: "↘" },
        ],
        bars: [34, 54, 42, 70, 48, 82, 64, 91, 73, 60, 86, 75],
        legends: ["Usage trends", "Focus metrics"],
      },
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
      artFooterLabel: "ANALYTICS / BUILD",
      artData: {
        centerValue: "24.6",
        centerLabel: "AVG BMI",
        labels: ["Low risk", "Moderate", "Elevated"],
        linePath:
          "M0 55 C28 42 37 52 62 34 S94 43 118 28 S153 45 179 19 S213 28 238 15 S260 20 280 5",
      },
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
      artFooterLabel: "ANALYTICS / BUILD",
      artData: {
        heading: "MONTHLY REVENUE",
        badge: "₹ Dashboard",
        bars: [35, 52, 46, 66, 58, 78, 70, 91],
        footerLabels: ["Customer insights", "Billing performance"],
      },
      iconName: "Database",
    },
  ],

    // ========================
  // SKILLS
  // ========================
  skillsSection: {
    indexLabel: "03 / TOOLKIT",
    titleLine1: "Tools I use to",
    titleLine2: "find the story.",
    terminalHost: "hil@portfolio:~",
    terminalUser: "data_analyst",
    terminalItems: [
      "analysis & cleaning",
      "business intelligence",
      "databases & APIs",
      "data storytelling",
    ],
    terminalStatus: "ready to explore",
    summaryNote:
      "A practical toolkit for preparing data, analysing patterns, and presenting findings clearly.",
    emptyMessage: "No skills configured at this time.",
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


  // ========================
  // EDUCATION
  // ========================
  educationSection: {
    indexLabel: "04 / EDUCATION",
    titleLine1: "Built on a foundation",
    titleLine2: "of engineering.",
    emptyMessage: "No education history listed at this time.",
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

  // ========================
  // EXPERIENCE
  // ========================
  experienceSection: {
    indexLabel: "05 / EXPERIENCE",
    titleLine1: "Hands-on work",
    titleLine2: "and experience.",
  },

  // Add entries here when ready; the section renders automatically when non-empty.
  // Example:
  // {
  //   id: "exp-1",
  //   role: "Data Analyst Intern",
  //   company: "Company Name",
  //   location: "Gujarat, India",
  //   period: "2026",
  //   detail: "Built dashboards and automated reporting pipelines.",
  //   badge: "INTERNSHIP",
  // }
  experience: [

    {
    id: "exp-1",
    role: "MIS Executive",
    company: "Singhal industries pvt ltd",
    location: "Gujarat, India",
    period: "2026",
    detail: "Built dashboards and automated reporting pipelines.",
    badge: "Job",
  }
  ],

  // ========================
  // CERTIFICATIONS
  // ========================
  certificationsSection: {
    indexLabel: "06 / CERTIFICATIONS",
    titleLine1: "Learning that",
    titleLine2: "keeps moving.",
    headingNote: "Credentials listed on my resume, grouped by learning area.",
    searchPlaceholder: "Search certifications",
    verifyLabel: "Verify credential",
    unverifiedLabel: "Verification link not supplied",
    emptyMessage: "No certifications match that search. Try another term.",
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
      // Paste a verification URL ("https://...") or a local PDF/image path ("/certificates/adani.pdf")
      credentialUrl: "/certificates/Adani-SAKSHAM-Data-Analytics.pdf",
    },
    {
      id: "moltech-python-django",
      title: "Python / Django / Web Development",
      issuer: "Moltech Solutions Pvt. Ltd.",
      category: "Development",
      status: "Listed on resume",
      credentialUrl: "",
    },
    {
      id: "hackerrank-sql-advanced",
      title: "SQL (Advanced)",
      issuer: "HackerRank",
      category: "SQL",
      status: "Listed on resume",
      credentialUrl: "/certificates/HackerRank-SQL-Advanced.pdf",
    },
  ],

  // ========================
  // ACHIEVEMENTS / HIGHLIGHTS
  // ========================
  achievementsSection: {
    indexLabel: "07 / HIGHLIGHTS",
    titleLine1: "Work that turns",
    titleLine2: "into outcomes.",
    emptyMessage: "No achievements listed at this time.",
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

  // ========================
  // SOCIAL LINKS
  // ========================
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

  // ========================
  // CONTACT INFORMATION
  // ========================
  contact: {
    indexLabel: "08 / CONTACT",
    titleLine1: "Have a role or",
    titleLine2: "project in mind",
    email: "hilpatelss@gmail.com",
    availabilityStatus: "Open to entry-level roles",
    pitch:
      "I'm interested in entry-level Data Analyst opportunities and conversations about analytics, dashboards, and data-driven problem solving.",
  },

  // ========================
  // NAVIGATION & FOOTER
  // ========================
  navigation: [
    { label: "About", url: "#about", sectionKey: "showAbout", isExternal: false },
    { label: "Projects", url: "#projects", sectionKey: "showProjects", isExternal: false },
    { label: "Skills", url: "#skills", sectionKey: "showSkills", isExternal: false },
    { label: "Education", url: "#education", sectionKey: "showEducation", isExternal: false },
    { label: "Certifications", url: "#certifications", sectionKey: "showCertifications", isExternal: false },
    { label: "Social", url: "/social/", isExternal: false },
  ],
  socialPageLinkLabel: "Social Profile",
  contactNavLabel: "Let's talk",

  footer: {
    tagline: "Turning questions into insights,\none dataset at a time.",
    backToTopLabel: "BACK TO TOP",
    copyright: "© 2026 Hil Patel. Built with intention.",
    techStack: "REACT · VITE",
    location: "GUJARAT, INDIA",
  },

  seo: {
    title: "Hil Patel — Data Analyst Portfolio",
    description:
      "Portfolio of Hil Patel, Data Analyst and Computer Engineering graduate specializing in Python, SQL, Power BI, DAX, and Business Intelligence.",
  },

  // ========================
  // SOCIAL PROFILE PAGE (/social/)
  // ========================
  socialProfile: {
    name: "Hil Patel",
    initials: "HP",
    tagline: "Everything will make sense someday",
    description: "@hilpatelss",
        // Place your circular photo at `public/images/profile.jpg` and set "/images/profile.jpg"
    image: "/profile.jpeg",
    availability: false,
    availabilityLabel: "",
    seo: {
      title: "Hil Patel (@hilpatelss) — Social Profile & Links",
      description:
        "Connect with Hil Patel (@hilpatelss) and explore his social profiles.",
    },
    footer: {
      heading: "Let's Connect",
      description: "Find me on your favorite platform or reach out directly.",
    },
    socialLinks: [
      {
        id: "linkedin",
        name: "LinkedIn",
        url: "https://linkedin.com/in/hilpatelss",
        icon: "linkedin",
        visible: true,
        order: 1,
      },
      {
        id: "instagram",
        name: "Instagram",
        url: "https://instagram.com/hilpatelss",
        icon: "instagram",
        visible: true,
        order: 2,
      },
      {
        id: "github",
        name: "GitHub",
        url: "https://github.com/hilpatelss",
        icon: "github",
        visible: true,
        order: 3,
      },
      {
        id: "facebook",
        name: "Facebook",
        url: "https://facebook.com/hilpatelss",
        icon: "facebook",
        visible: true,
        order: 4,
      },
      {
        id: "x",
        name: "X",
        url: "https://x.com/hilpatelss",
        icon: "twitter",
        visible: true,
        order: 5,
      },
      {
        id: "youtube",
        name: "YouTube",
        url: "https://youtube.com/@hilpatelss",
        icon: "youtube",
        visible: true,
        order: 6,
      },
      {
        id: "telegram",
        name: "Telegram",
        url: "https://t.me/hilpatelss",
        icon: "send",
        visible: true,
        order: 7,
      },
      {
        id: "Snapchat",
        name: "Snapchat",
        url: "https://snapchat.com/add/hilpatelss",
        icon: "snapchat",
        visible: true,
        order: 8,
      },
      {
        id: "website",
        name: "Personal Website",
        url: "https://hilpatel.site",
        icon: "globe",
        visible: true,
        order: 9,
      },
      {
        id: "email",
        name: "Email",
        url: "mailto:hilpatelss@gmail.com",
        icon: "mail",
        visible: true,
        order: 10,
      },
    ],
  },

  // ========================
  // WEBSITE SETTINGS
  // ========================
  settings: {
    showAbout: true,
    showProjects: true,
    showSkills: true,
    showEducation: true,
    showExperience: true,
    showCertifications: true,
    showAchievements: true,
    showContact: true,
    showResume: true,
    showTicker: false,
    enableAnimations: true,
    theme: "system", // "system" | "dark" | "light"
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
