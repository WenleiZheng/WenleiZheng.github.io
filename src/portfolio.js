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
        "Reduced multi-country model maintenance by consolidating **400+ dbt models** on Snowflake into shared staging layers and reusable macros, so the same logic no longer needs to be maintained and run separately for each country.",
        "Accelerated delivery of data requests by building an **agentic Claude pipeline** that automates the full ticket-to-delivery workflow (spec → SQL → quality checks → PR), with human-in-the-loop gates.",
        "Built an independent dbt implementation of a **loss-estimation (LGD) model** with unified default logic and automated tests, proposed as an alternative to the version under review.",
        "Delivered production **Metabase dashboards** that give Risk & Compliance teams clear, audit-ready visibility into risk activities and geographical credit exposure across markets.",
        "Built a **typed Python generator** and an independent field-level validator for regulatory fixed-width test files, backed by 60+ unit tests."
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
        "Supported large-scale actuarial valuation by analyzing and aggregating life insurance portfolio data under multiple economic scenarios, enabling more reliable downstream modeling.",
        "Improved efficiency of portfolio segmentation for valuation analysis by developing clustering-based models in Python and benchmarking them against the existing production methodology.",
        "Enhanced investigation prioritization by applying machine learning models (Decision Trees, Random Forest) for anomaly detection and driver analysis with stronger interpretability.",
        "Streamlined actuarial validation and reporting by building automated exception-detection tools in R Shiny that flag material deviations based on predefined thresholds."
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
        "Delivered multi-horizon price forecasts for virgin and recycled polycarbonate across 4 grades, helping procurement teams quantify when switching to recycled material is cost-effective.",
      footerLink: [{name: "Visit Schneider Electric", url: "https://www.se.com"}]
    },
    {
      group: "Company data challenges · X-HEC",
      logo: require("./assets/images/logos/loreal.png"),
      role: "Project lead",
      projectName: "L'Oréal · Marketing mix modeling",
      tools: ["python", "jupyter"],
      projectDesc:
        "Quantified the impact of media, A&P and commercial drivers on sales with offline Bayesian and online models that account for lag, decay and seasonality.",
      footerLink: [{name: "Visit L'Oréal", url: "https://www.loreal.com"}]
    },
    {
      group: "Company data challenges · X-HEC",
      logoText: "Eleven",
      role: "Project lead",
      projectName: "Eleven · Customer analytics and recommendations",
      tools: ["python", "streamlit", "jupyter"],
      projectDesc:
        "Improved customer understanding and recommendation quality by combining RFM clustering, churn models and three Top-10 recommendation baselines evaluated on diversity and novelty."
    },
    {
      group: "Company data challenges · X-HEC",
      logo: require("./assets/images/logos/urw.png"),
      role: "Project lead",
      projectName: "Unibail-Rodamco-Westfield · Retail mix optimization",
      tools: ["python", "streamlit", "jupyter"],
      projectDesc:
        "Supported mall tenant-mix decisions by modeling engagement and sales with LightGBM and building a Streamlit tool for scenario simulation and optimization.",
      footerLink: [{name: "Visit Unibail-Rodamco-Westfield", url: "https://www.urw.com"}]
    },
    {
      group: "AI and data engineering",
      image: require("./assets/images/projects/rag.svg").default,
      projectName: "Financial Document RAG & Q&A System (2026)",
      tools: ["python"],
      projectDesc:
        "Enabled grounded answers over 15+ SEC filings by building a retrieval system that cites source passages, evaluated on 50+ questions for both retrieval and answer quality."
    },
    {
      group: "AI and data engineering",
      image: require("./assets/images/projects/pipeline.svg").default,
      projectName: "Distributed Data Processing Pipeline (2026)",
      tools: ["kafka", "spark", "postgresql", "airflow", "docker"],
      projectDesc:
        "Processed 100K+ simulated events end-to-end with Kafka, PySpark and Airflow, delivering scheduled analytics workflows in Docker for transaction monitoring."
    }
  ],
  moreTitle: "More projects on GitHub",
  moreProjects: [
    {
      name: "Verified SQL Agent",
      desc: "A text-to-SQL agent that must **prove its query before a human approves it**: read-only sandbox, result checks and behaviour probes. In a benchmark of **22 hand-planted bugs, execution alone catches 0 and the checks catch 20**, on synthetic data.",
      tags: ["python", "DuckDB", "LLM agents", "testing"],
      url: "https://github.com/WenleiZheng/verified-sql-agent"
    },
    {
      name: "Can an LLM Judge Spot Hallucinations?",
      desc: "Audit of LLM hallucination judges against human labels on **2,700 RAG answers**. A baseline that **never reads the answer**, only its task type, **matches the best pooled AUROC (0.73)**. Raw judge rates are far off: **53–100% flagged** for GPT-4 answers where annotators flag **9%**. Small local models, one prompt.",
      tags: ["python", "LLM evaluation", "RAG", "statistics"],
      url: "https://github.com/WenleiZheng/judge-audit"
    },
    {
      name: "Subscription Status History in dbt",
      desc: "Turns duplicated and corrected status events into a history, and **reports every customer exactly once**. On synthetic data, the obvious inner-join query **misses 119 of 784 organisations**.",
      tags: ["dbt", "DuckDB", "SQL", "reconciliation"],
      url: "https://github.com/WenleiZheng/subscription-status-history"
    },
    {
      name: "Complete Extract",
      desc: "Pulls every record from an awkward paginated API and **says when completeness cannot be shown**. Across 7 simulated scenarios, a usual paging loop **silently lost data in 6; this extractor in none**. Includes a dry run for an API version migration, orchestrated with Dagster.",
      tags: ["python", "REST APIs", "Dagster", "testing"],
      url: "https://github.com/WenleiZheng/complete-extract"
    },
    {
      name: "Multi-Country Compliance in dbt",
      desc: "Equipment inspection compliance for several countries with **one model set, where only a row of configuration differs**. Unit tests on the boundary days, source defects reported instead of dropped, on synthetic data.",
      tags: ["dbt", "DuckDB", "SQL", "data quality"],
      url: "https://github.com/WenleiZheng/multi-country-dbt"
    },
    {
      name: "Loss Given Default Backtest",
      desc: "Out-of-time backtest of loss-severity models on **1.57 million public SBA 7(a) loans**. Caught a leak: **the loan term appears to be rewritten after charge-off**. Without it, logistic regression and gradient boosting are **no more accurate overall than a segment table**, but err differently in a downturn. Not a Basel workout LGD.",
      tags: ["python", "dbt", "DuckDB", "credit risk", "backtesting"],
      url: "https://github.com/WenleiZheng/lgd-backtest"
    },
    {
      name: "Who Should Get the E-mail? Uplift Modelling",
      desc: "Found which customers an e-mail campaign actually changes, using a **randomised experiment on 64,000 customers**: A/B test with CUPED, then S/T/X/DR uplift models scored with Qini curves. **Half the list carries about 86% of the women's e-mail effect**, but a one-line rule does as well as five models.",
      tags: ["python", "scikit-learn", "causal inference", "A/B testing"],
      url: "https://github.com/WenleiZheng/uplift-email-campaign"
    },
    {
      name: "Industry Momentum Backtest",
      desc: "Backtested **industry momentum on 49 US industries over 1927–2026**, with trading costs, subperiods and Fama-French attribution. **About 7.8% a year (Sharpe 0.47)**, but the alpha disappears once the momentum factor is controlled for, and costs of 20 bp cut the Sharpe to 0.35.",
      tags: ["python", "pandas", "factor models", "backtesting"],
      url: "https://github.com/WenleiZheng/industry-factor-backtest"
    },
    {
      name: "LoRA Fine-Tuning for Financial Sentiment",
      desc: "**LoRA fine-tuning of Qwen2.5-0.5B** on financial tweets (bearish, bullish, neutral), evaluated against zero-shot, 6-shot and TF-IDF baselines. **500 labelled examples lift macro-F1 from 0.33 to 0.82** and 2,000 reach 0.85 (TF-IDF: 0.76), with a documented learning curve and limitations.",
      tags: ["python", "pytorch", "PEFT", "LoRA", "Hugging Face"],
      url: "https://github.com/WenleiZheng/lora-financial-sentiment"
    },
    {
      name: "Databricks Lakehouse E-commerce Analytics",
      desc: "Turned real UK retail transactions into trusted KPI marts (revenue, AOV, retention, country and product performance) through a Bronze–Silver–Gold lakehouse with explicit data quality checks.",
      tags: ["databricks", "Delta Lake", "spark", "Spark SQL"],
      url: "https://github.com/WenleiZheng/databricks-lakehouse-ecommerce-analytics"
    },
    {
      name: "Solvency II AI Risk Agent",
      desc: "Gave risk managers instant volatility and VaR 95% metrics plus Gemini-generated regulatory insights and stress-test summaries from market data.",
      tags: ["python", "streamlit", "plotly", "gemini"],
      url: "https://github.com/WenleiZheng/solvency2-ai-agent"
    },
    {
      name: "Climate-Driven Wheat Yield Model",
      desc: "Predicted French wheat yield by department and year from growing-season climate features, supporting earlier agricultural risk assessment.",
      tags: ["python", "sklearn", "pandas"],
      url: "https://github.com/WenleiZheng/climate-yield-model"
    },
    {
      name: "SME Banking Risk & Compliance Analytics",
      desc: "Helped prioritise investigation cases with a synthetic alert pipeline, reusable SQL risk views and a clear static dashboard designed for non-technical users.",
      tags: ["python", "SQL", "streamlit"],
      url: "https://github.com/WenleiZheng/sme-banking-risk-compliance-analytics"
    },
    {
      name: "AI Workflow Automation & Growth Dashboard",
      desc: "Supported strategic growth decisions with scenario and ARR sensitivity analysis on World Bank data, plus an LLM-inspired research-to-memo workflow.",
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
