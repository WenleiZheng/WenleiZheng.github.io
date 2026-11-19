/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Wenlei Zheng",
  title: "Hi, I'm Wenlei",
  subTitle: emoji(
    "Data Developer 🚀 building end-to-end data and AI solutions, from pipelines and models to dashboards and agent workflows. A full-stack data profile with an MSc in Data Science & AI for Business from École Polytechnique & HEC Paris. Looking for full-time roles from January 2027."
  ),
  resumeLink: "", // Set to empty to hide the button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/WenleiZheng",
  linkedin: "https://www.linkedin.com/in/Wenlei-Zheng",
  gmail: "wenleizheng98@gmail.com",
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle: "",
  categories: [
    {
      title: "Data Engineering",
      icons: [
        {name: "Python", cls: "fab fa-python", img: require("./assets/images/tools/python.svg").default},
        {name: "SQL", cls: "fas fa-database"},
        {name: "Snowflake", cls: "fas fa-snowflake", img: require("./assets/images/tools/snowflake.svg").default},
        {name: "dbt", cls: "fas fa-cubes", img: require("./assets/images/tools/dbt.svg").default},
        {name: "Airflow", cls: "fas fa-wind", img: require("./assets/images/tools/apacheairflow.svg").default},
        {name: "PySpark", cls: "fas fa-bolt", img: require("./assets/images/tools/apachespark.svg").default}
      ],
      points: [
        "Build and maintain **dbt models and Airflow pipelines** on Snowflake",
        "Migrate and validate **scheduled ingestion jobs** with dry-run checks",
        "Deliver **SQL and Metabase dashboards** for cross-market data requests"
      ]
    },
    {
      title: "Modeling & Quant Development",
      icons: [
        {name: "Python", cls: "fab fa-python", img: require("./assets/images/tools/python.svg").default},
        {name: "R", cls: "fab fa-r-project", img: require("./assets/images/tools/r.svg").default},
        {name: "Backtesting", cls: "fas fa-chart-line"},
        {name: "Time series", cls: "fas fa-wave-square"}
      ],
      points: [
        "Develop **Python backtesting frameworks** with accuracy, stability and drift checks",
        "Build **loss-estimation and clustering models** on large portfolios",
        "Write **typed, unit-tested code** for regulatory file generation"
      ]
    },
    {
      title: "AI & Agent Tooling",
      icons: [
        {name: "LLM & RAG", cls: "fas fa-robot"},
        {name: "AI Agents", cls: "fas fa-brain"},
        {name: "Claude Code", cls: "fas fa-terminal", img: require("./assets/images/tools/claude.svg").default}
      ],
      points: [
        "Design **Claude Code skills** that automate the SQL delivery workflow",
        "Verify queries against **live Snowflake data** with read-only safety rules",
        "Add **human approval checkpoints** and capped fix loops to agent workflows"
      ]
    },
    {
      title: "Cloud, Infrastructure & Collaboration",
      icons: [
        {name: "AWS", cls: "fab fa-aws", img: require("./assets/images/tools/aws.png")},
        {name: "Docker", cls: "fab fa-docker", img: require("./assets/images/tools/docker.svg").default},
        {name: "Git", cls: "fab fa-git-alt", img: require("./assets/images/tools/git.svg").default},
        {name: "Databricks", cls: "fas fa-layer-group", img: require("./assets/images/tools/databricks.svg").default},
        {name: "Notion", cls: "fas fa-book", img: require("./assets/images/tools/notion.svg").default}
      ],
      points: [
        "Run containerized pipelines with **Docker, Kafka and PySpark**",
        "Schedule **5+ ETL workflows** with Airflow in Docker",
        "Work in **Git-based, CI-checked** team codebases",
        "Document specs, decisions and handoffs in **Notion**"
      ]
    }
  ],
  display: true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "École Polytechnique & HEC Paris",
      logo: [
        require("./assets/images/logos/polytechnique.svg").default,
        require("./assets/images/logos/hec.png")
      ],
      subHeader: "MSc Data Science and AI for Business",
      duration: "September 2024 - December 2026",
      badges: ["GPA 3.75 / 4.0", "Ranked 2nd worldwide · QS Business Analytics Master's 2026"],
      links: [
        {
          name: "École Polytechnique programme",
          url: "https://programmes.polytechnique.edu/en/master/programs/data-science-for-business-joint-degree-with-hec"
        },
        {
          name: "HEC Paris programme",
          url: "https://www.hec.edu/en/master-s-programs/x-hec-programs/msc-data-science-business-x-hec"
        }
      ],
      descBullets: [
        "**Machine learning & AI:** Machine Learning I & II, Deep Learning and Optimization, Generative AI, Reinforcement Learning, Algorithmic Fairness and Interpretability",
        "**Data & engineering:** Statistics, Regression, Time Series Analysis, Causal Inference, Database Management, Data Engineering, Python for Data Science",
        "**Business & regulation:** Data for Finance, Data and Regulation, Data and Sustainability, Data & Strategy, company business challenges"
      ]
    },
    {
      schoolName: "University of Birmingham",
      logo: require("./assets/images/logos/birmingham.png"),
      subHeader: "BSc (Hons) Applied Mathematics with Economic Statistics",
      duration: "September 2020 - June 2024",
      badges: ["GPA 3.82 / 4.0", "Ranked 68th worldwide · QS World University Rankings 2027"],
      links: [{name: "Visit website", url: "https://www.birmingham.ac.uk/"}],
      descBullets: [
        "**Statistics & machine learning:** Probability & Statistics, Statistics, Introduction to Data Analysis, Econometric Theory, Statistical Machine Learning, Artificial Intelligence I & II",
        "**Optimization & programming:** Python Programming, Optimization, Non-Linear Optimisation, Linear Algebra, Multivariable and Vector Calculus",
        "**Economics & finance:** Game Theory, Finance, Investments, Mathematics of Financial Derivatives, Intermediate Micro- and Macroeconomics"
      ]
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: false, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Frontend/Design", //Insert stack or technology you have experience in
      progressPercentage: "90%" //Insert relative proficiency in percentage
    },
    {
      Stack: "Backend",
      progressPercentage: "70%"
    },
    {
      Stack: "Programming",
      progressPercentage: "60%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "Data Engineer Intern",
      company: "Qonto",
      website: "https://qonto.com",
      companylogo: require("./assets/images/logos/qonto.png"),
      date: "June 2026 – Present · Paris",
      bannerColor: "#050505",
      desc: "**French fintech unicorn** · Risk & Compliance Engineering",
      descBullets: [
        "**Data engineering:** revamped a **dbt project with 400+ models**, consolidating duplicated country-level pipelines into shared staging models, reusable macros and parameterized models.",
        "**Orchestration:** migrated a daily **Airflow** ingestion job to a new API in a codebase of **~20 scheduled pipelines**, with redesigned DAGs and dry-run validation.",
        "**Risk modeling:** built a loss-estimation model on **~40K loans** in dbt/Snowflake with unified default logic and automated tests.",
        "**Backtesting:** built a reusable **Python backtesting framework** for credit models (**~43K loans, 5 European markets**) with automated accuracy, stability and drift checks and SHAP explanations.",
        "**Regulatory reporting:** built a typed **Python generator for fixed-width files** with **60+ unit tests** and an independent field-by-field validator.",
        "**Analytics:** delivered **SQL and Metabase dashboards** on Snowflake for cross-market data requests.",
        "**AI agent tooling:** built **Claude Code skills** that automate the SQL delivery workflow (spec, query, verification, documentation, handoff) with **read-only safety rules, human approval checkpoints and capped fix loops**.",
        "**AI verification:** designed a skill that checks queries against **live Snowflake data** to catch join and logic errors for non-technical teams."
      ]
    },
    {
      role: "Data Scientist Intern",
      company: "PartnerRe",
      website: "https://www.partnerre.com",
      companylogo: require("./assets/images/logos/partnerre.png"),
      date: "March 2025 – September 2025 · Paris",
      desc: "**Global reinsurance company**",
      descBullets: [
        "**Data analysis:** aggregated large-scale portfolio data under **multiple economic scenarios** to support modeling and valuation.",
        "**Clustering:** developed **segmentation models in Python**, benchmarked against the production methodology, improving segmentation efficiency.",
        "**Anomaly detection:** applied **Decision Trees and Random Forest** for driver analysis, improving interpretability and prioritization of investigations.",
        "**Tooling:** built automated **exception-detection tools in R Shiny** that flag material deviations against predefined thresholds, with traceable reporting.",
        "**Model trade-offs:** evaluated **accuracy vs. computational cost** and recommended production vs. exploratory deployment."
      ]
    },
    {
      role: "Management Consulting Intern, Digital Transformation",
      company: "Deloitte Consulting",
      website: "https://www.deloitte.com/cn/en.html",
      companylogo: require("./assets/images/logos/deloitte.png"),
      bannerColor: "#050505",
      date: "January 2024 – July 2024 · Beijing",
      desc: "**Global consulting firm** · digital transformation for a bank",
      descBullets: [
        "**Transformation framework:** designed a data-driven framework for a bank's digital transformation, defining **40+ KPIs and 12 key risk indicators** and mapping **5+ business processes**.",
        "**Analytics:** built **Python dashboards** for customer behavior and cohort analytics to support segmentation and model-driven insights.",
        "**Data quality:** designed **SQL-based validation pipelines** that improved data consistency and strengthened data quality controls by **9.7%**."
      ]
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "false", // Set true or false to show Contact profile using Github, defaults to true
  display: false // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Projects",
  subtitle: "COMPANY DATA CHALLENGES, AI AND DATA ENGINEERING",
  projects: [
    {
      group: "Company data challenges · X-HEC",
      logo: require("./assets/images/logos/schneider-white.png"),
      logoOnDark: true,
      role: "Project lead",
      projectName: "Schneider Electric · Polycarbonate price forecasting (Top 2)",
      tools: ["python", "jupyter"],
      projectDesc:
        "Forecast **3/6/9-month prices** of virgin and recycled polycarbonate across **4 grades** with multi-horizon features. **Bayesian regression** reached the lowest RMSE, and the **green premium** shows when switching to recycled material pays off.",
      footerLink: [{name: "Visit Schneider Electric", url: "https://www.se.com"}]
    },
    {
      group: "Company data challenges · X-HEC",
      logo: require("./assets/images/logos/loreal.png"),
      role: "Project lead",
      projectName: "L'Oréal · Marketing mix modeling",
      tools: ["python", "jupyter"],
      projectDesc:
        "**Marketing mix models** of media, A&P and commercial drivers: an **offline Bayesian model** and an online model with **lag and decay effects** and external controls such as seasonality.",
      footerLink: [{name: "Visit L'Oréal", url: "https://www.loreal.com"}]
    },
    {
      group: "Company data challenges · X-HEC",
      logoText: "Eleven",
      role: "Project lead",
      projectName: "Eleven · Customer analytics and recommendations",
      tools: ["python", "streamlit", "jupyter"],
      projectDesc:
        "Client behavior analysis with **RFM clustering, churn and classification models**, plus **three Top-10 recommendation baselines** compared on diversity and novelty, with a Streamlit demo."
    },
    {
      group: "Company data challenges · X-HEC",
      logo: require("./assets/images/logos/urw.png"),
      role: "Project lead",
      projectName: "Unibail-Rodamco-Westfield · Retail mix optimization",
      tools: ["python", "streamlit", "jupyter"],
      projectDesc:
        "Mall and store data model with **tenant-mix and network features**, **LightGBM models** for engagement and sales, and **scenario simulation and optimization** in a Streamlit app.",
      footerLink: [{name: "Visit Unibail-Rodamco-Westfield", url: "https://www.urw.com"}]
    },
    {
      group: "Work projects at Qonto",
      image: require("./assets/images/projects/ingestion.svg").default,
      projectName: "Regulatory data ingestion migration",
      tools: ["python", "airflow", "snowflake", "notion"],
      projectDesc:
        "Migrated a daily regulatory-intelligence ingestion job to a new vendor API. Found that the old filter field **silently returned unrelated results with HTTP 200**, so every filter value was **verified against live data** and the pipeline was validated **end to end on a duplicated draft database** before release."
    },
    {
      group: "Work projects at Qonto",
      image: require("./assets/images/projects/compliance.svg").default,
      projectName: "Compliance training model with a grace period (dbt)",
      tools: ["dbt", "snowflake"],
      projectDesc:
        "Added a **90-day grace status** for employees returning from long leave to a dbt compliance model, with a new return-date field, **accepted-values tests** and documentation of how the new status interacts with the KPI macro."
    },
    {
      group: "Work projects at Qonto",
      image: require("./assets/images/projects/lgd.svg").default,
      projectName: "Loss-given-default model v2 (dbt)",
      tools: ["dbt", "snowflake"],
      projectDesc:
        "Reworked a **loss-given-default model** in dbt: default status from **default-episode data**, a **contagion rule**, a flat rule for overdraft and a **rule-based LGD column** without duplicated logic. Validated on **~40K exposures** with **no missing, duplicate or out-of-range values**, and replaced the old test with new ones."
    },
    {
      group: "Work projects at Qonto",
      image: require("./assets/images/projects/regfile.svg").default,
      projectName: "Regulatory reporting file generator",
      tools: ["python"],
      projectDesc:
        "Typed **Python generator for fixed-width regulatory files** in a vendor's layouts, with a **field-by-field report**, an **independent validator**, **61 automated tests** and a guard that blocks placeholder values from reaching production. Cross-checking sources caught an **expiry date that was one month off**."
    },
    {
      group: "AI and data engineering",
      image: require("./assets/images/projects/rag.svg").default,
      projectName: "Financial Document RAG & Q&A System (2026)",
      tools: ["python"],
      projectDesc:
        "Python question-answering system over 15+ SEC annual filings (5K+ text chunks) that retrieves relevant passages and answers financial questions with source citations (LlamaIndex, ChromaDB). Evaluated on 50+ questions with retrieval and answer-quality metrics."
    },
    {
      group: "AI and data engineering",
      image: require("./assets/images/projects/pipeline.svg").default,
      projectName: "Distributed Data Processing Pipeline (2026)",
      tools: ["kafka", "spark", "postgresql", "airflow", "docker"],
      projectDesc:
        "End-to-end pipeline for 100K+ simulated events with Kafka, PySpark, PostgreSQL and Airflow: streaming ingestion, distributed processing and 5+ scheduled ETL workflows in Docker for transaction analytics and monitoring."
    }
  ],
  moreTitle: "More projects on GitHub",
  moreProjects: [
    {
      name: "Databricks Lakehouse E-commerce Analytics",
      desc: "Bronze, Silver and Gold **lakehouse on real UK retail transactions** (UCI Online Retail, 2010–2011). Standardized KPI marts for **revenue, AOV, retention, country and product performance**, with **data quality checks and exception logging**.",
      tags: ["databricks", "Delta Lake", "spark", "Spark SQL"],
      url: "https://github.com/WenleiZheng/databricks-lakehouse-ecommerce-analytics"
    },
    {
      name: "Solvency II AI Risk Agent",
      desc: "Streamlit app that computes **annualized volatility and VaR 95%** from market data and uses **Gemini** to draft regulatory insights and stress-test summaries.",
      tags: ["python", "streamlit", "plotly", "gemini"],
      url: "https://github.com/WenleiZheng/solvency2-ai-agent"
    },
    {
      name: "Climate-Driven Wheat Yield Model",
      desc: "**Random forest** predicting wheat yield by French department and year from **growing-season climate features**: aggregates, heat and dry-day indicators, and lag features.",
      tags: ["python", "sklearn", "pandas"],
      url: "https://github.com/WenleiZheng/climate-yield-model"
    },
    {
      name: "SME Banking Risk & Compliance Analytics",
      desc: "Synthetic SME banking project: **alert pipeline, investigation queue and reusable SQL risk views**, with a static dashboard and documented alert logic for non-technical users.",
      tags: ["python", "SQL", "streamlit"],
      url: "https://github.com/WenleiZheng/sme-banking-risk-compliance-analytics"
    },
    {
      name: "AI Workflow Automation & Growth Dashboard",
      desc: "Interactive dashboard with **World Bank API data**, base, growth and stress scenarios, **ARR sensitivity analysis** and an LLM-inspired research-to-memo workflow.",
      tags: ["javascript", "html", "World Bank API"],
      url: "https://github.com/WenleiZheng/AI-Workflow-Automation-Strategic-Growth-Analysis-Prototype"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: "",
  subtitle: "",
  achievementsCards: [],
  display: false
};

// Blogs Section

const blogSection = {
  title: "",
  subtitle: "",
  displayMediumBlogs: "false",
  blogs: [],
  display: false
};

// Talks Sections

const talkSection = {
  title: "",
  subtitle: "",
  talks: [],
  display: false
};

// Podcast Section

const podcastSection = {
  title: "",
  subtitle: "",
  podcast: [],
  display: false
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "",
  display: false
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Open to full-time data and quant developer roles starting January 2027 (Paris).",
  number: "",
  email_address: "wenleizheng98@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter",
  display: false
};

const isHireable = true; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
