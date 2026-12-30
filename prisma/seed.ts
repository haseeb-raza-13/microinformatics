import * as dotenv from "dotenv";
dotenv.config({ path: ".env.local", quiet: true });
dotenv.config({ quiet: true });

// eslint-disable-next-line @typescript-eslint/no-require-imports
const { PrismaClient } = require("../src/generated/prisma/client");
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { createAdapter } = require("../src/lib/db-adapter");
import bcrypt from "bcryptjs";

const adapter = createAdapter(process.env.DATABASE_URL);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Seeding database...");

  // ─── Admin User ──────────────────────────────────────────────
  // Credentials come from the environment so they never live in the repository.
  const adminEmail = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.SEED_ADMIN_PASSWORD;
  if (process.argv.includes("--if-configured") && !adminEmail && !adminPassword) {
    console.log("SEED_ADMIN_* not set: starter content skipped.");
    return;
  }
  if (!adminEmail || !adminPassword || adminPassword.length < 12) {
    throw new Error("Set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD (at least 12 characters) before seeding.");
  }
  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      name: "Administrator",
      email: adminEmail,
      password: await bcrypt.hash(adminPassword, 12),
      role: "ADMIN",
    },
  });
  console.log("✅ Admin user ready:", admin.email);

  // ─── Instructor ───────────────────────────────────────────────
  // Has no password, so nobody can sign in as this user until one is set.
  const haseeb = await prisma.user.upsert({
    where: { email: "haseeb@microinformatics.org" },
    update: {},
    create: {
      name: "Haseeb Raza",
      email: "haseeb@microinformatics.org",
      role: "INSTRUCTOR",
      bio: "Founder and CEO of Microinformatics. Teaches Python, Git & GitHub, and MLOps.",
    },
  });
  console.log("✅ Instructor ready:", haseeb.email);

  // ─── Team Members ─────────────────────────────────────────────
  if ((await prisma.teamMember.count()) === 0) {
    await prisma.teamMember.createMany({
      data: [
        { name: "Haseeb Raza", role: "Chief Executive Officer", order: 1 },
        { name: "Muhammad Subhan", role: "Director Human Resource", order: 2 },
        { name: "Dr. Saeed Anwar", role: "Director", order: 3 },
        { name: "Muhammad Rizwan Haider", role: "Director", order: 4 },
      ],
    });
    console.log("✅ Team members created");
  }

  // ─── Services ─────────────────────────────────────────────────
  if ((await prisma.service.count()) === 0) {
  await prisma.service.createMany({
    data: [
      {
        title: "AI Automation",
        slug: "ai-automation",
        description:
          "Automate your business workflows with cutting-edge AI solutions. From intelligent chatbots to predictive analytics.",
        longDescription:
          "We design and deploy custom AI automation solutions that streamline repetitive processes, reduce operational costs, and unlock new business insights. Our team specializes in natural language processing, computer vision, and predictive modeling.",
        category: "AI_AUTOMATION",
        featured: true,
        order: 1,
      },
      {
        title: "Web Development",
        slug: "web-development",
        description:
          "Modern, responsive, and high-performance web applications built with the latest technologies.",
        longDescription:
          "From landing pages to full-stack web applications, we build scalable digital experiences using Next.js, React, Node.js, and cloud infrastructure. SEO-optimized and mobile-first by default.",
        category: "WEB_DEVELOPMENT",
        featured: true,
        order: 2,
      },
      {
        title: "App Development",
        slug: "app-development",
        description:
          "Cross-platform mobile applications for iOS and Android with seamless user experiences.",
        longDescription:
          "We develop high-quality mobile applications using React Native and Flutter. From concept to deployment on App Store and Google Play, we handle the entire development lifecycle.",
        category: "APP_DEVELOPMENT",
        featured: true,
        order: 3,
      },
      {
        title: "Bioinformatics Consulting",
        slug: "bioinformatics-consulting",
        description:
          "Expert consultation on genomic data analysis, NGS workflows, and computational biology pipelines.",
        longDescription:
          "Leverage our deep expertise in bioinformatics for your research or clinical projects. We provide NGS data analysis, variant calling, pathway analysis, and custom pipeline development using industry-standard tools.",
        category: "CONSULTING",
        featured: false,
        order: 4,
      },
    ],
  });
  console.log("✅ Services created");
  }

  // ─── Courses ──────────────────────────────────────────────────
  // Only fills an empty catalogue; never deletes existing courses.
  if ((await prisma.course.count()) === 0) {

  // Course 1: Essentials of Python (21 lessons, 7 sections)
  const pythonCourse = await prisma.course.create({
    data: {
      title: "Essentials of Python",
      slug: "essentials-of-python",
      description:
        "A complete beginner-to-intermediate Python bootcamp covering core programming concepts, data structures, OOP, and real-world projects.",
      longDescription:
        "This course takes you from zero Python knowledge to writing clean, functional programs. Across 21 hands-on classes you will master variables, data types, control flow, functions, object-oriented programming, file handling, working with libraries, and finish with a capstone project. Taught live and recorded for review.",
      category: "DATA_SCIENCE",
      level: "BEGINNER",
      status: "PUBLISHED",
      price: 4999,
      currency: "PKR",
      durationHours: 32,
      featured: true,
      instructorId: haseeb.id,
      thumbnailUrl: "/python-course/python-course-1.jpeg",
      whatYouLearn: [
        "Python syntax, variables, and data types",
        "Control flow: if/else, loops, and comprehensions",
        "Functions, scope, and lambda expressions",
        "Object-Oriented Programming: classes, inheritance, polymorphism",
        "File handling and working with external libraries",
        "Working with NumPy, Pandas, and data manipulation",
        "Capstone project: build a real-world Python application",
      ],
      prerequisites: "No prior programming experience required. A computer with internet access is all you need.",
      tags: ["python", "programming", "data-science", "beginner", "oop"],
      sections: {
        create: [
          {
            title: "Python Fundamentals",
            order: 1,
            lessons: {
              create: [
                { title: "Class 1 — Introduction & Setup", slug: "python-class-1-intro-setup", type: "VIDEO", duration: 3600, order: 1, isFree: true },
                { title: "Class 2 — Variables, Data Types & Operators", slug: "python-class-2-variables-datatypes", type: "VIDEO", duration: 3600, order: 2, isFree: false },
                { title: "Class 3 — Control Flow: if/else & Loops", slug: "python-class-3-control-flow", type: "VIDEO", duration: 3600, order: 3, isFree: false },
              ],
            },
          },
          {
            title: "Data Structures",
            order: 2,
            lessons: {
              create: [
                { title: "Class 4 — Lists, Tuples & Sets", slug: "python-class-4-lists-tuples-sets", type: "VIDEO", duration: 3600, order: 1, isFree: false },
                { title: "Class 5 — Dictionaries & Comprehensions", slug: "python-class-5-dicts-comprehensions", type: "VIDEO", duration: 3600, order: 2, isFree: false },
                { title: "Class 6 — String Methods & Formatting", slug: "python-class-6-strings", type: "VIDEO", duration: 3600, order: 3, isFree: false },
              ],
            },
          },
          {
            title: "Functions, OOP & Modules",
            order: 3,
            lessons: {
              create: [
                { title: "Class 7 — Functions & Scope", slug: "python-class-7-functions-scope", type: "VIDEO", duration: 3600, order: 1, isFree: false },
                { title: "Class 8 — Object-Oriented Programming", slug: "python-class-8-oop", type: "VIDEO", duration: 3600, order: 2, isFree: false },
                { title: "Class 9 — Modules, Packages & pip", slug: "python-class-9-modules-packages", type: "VIDEO", duration: 3600, order: 3, isFree: false },
              ],
            },
          },
          {
            title: "File Handling & Advanced Python",
            order: 4,
            lessons: {
              create: [
                { title: "Class 10 — File Handling & Exception Handling", slug: "python-class-10-files-exceptions", type: "VIDEO", duration: 3600, order: 1, isFree: false },
                { title: "Class 11 — Working with APIs & JSON", slug: "python-class-11-apis-json", type: "VIDEO", duration: 3600, order: 2, isFree: false },
                { title: "Class 12 — Regular Expressions & Text Processing", slug: "python-class-12-regex", type: "VIDEO", duration: 3600, order: 3, isFree: false },
              ],
            },
          },
          {
            title: "Libraries & Data Science",
            order: 5,
            lessons: {
              create: [
                { title: "Class 13 — Introduction to NumPy", slug: "python-class-13-numpy", type: "VIDEO", duration: 3600, order: 1, isFree: false },
                { title: "Class 14 — Data Manipulation with Pandas", slug: "python-class-14-pandas", type: "VIDEO", duration: 3600, order: 2, isFree: false },
                { title: "Class 15 — Data Visualization with Matplotlib", slug: "python-class-15-matplotlib", type: "VIDEO", duration: 3600, order: 3, isFree: false },
              ],
            },
          },
          {
            title: "Automation & Real-World Python",
            order: 6,
            lessons: {
              create: [
                { title: "Class 16 — Web Scraping with BeautifulSoup", slug: "python-class-16-web-scraping", type: "VIDEO", duration: 3600, order: 1, isFree: false },
                { title: "Class 17 — Automation Scripts & Scheduling", slug: "python-class-17-automation", type: "VIDEO", duration: 3600, order: 2, isFree: false },
                { title: "Class 18 — Working with Databases (SQLite)", slug: "python-class-18-databases", type: "VIDEO", duration: 3600, order: 3, isFree: false },
              ],
            },
          },
          {
            title: "Capstone Project",
            order: 7,
            lessons: {
              create: [
                { title: "Class 19 — Project Planning & Architecture", slug: "python-class-19-project-planning", type: "VIDEO", duration: 3600, order: 1, isFree: false },
                { title: "Class 20 — Building the Capstone Application", slug: "python-class-20-capstone-build", type: "VIDEO", duration: 3600, order: 2, isFree: false },
                { title: "Class 21 — Final Review, Tips & Next Steps", slug: "python-class-21-final-review", type: "VIDEO", duration: 3600, order: 3, isFree: false },
              ],
            },
          },
        ],
      },
    },
  });
  console.log("✅ Course created:", pythonCourse.title);

  // Course 2: Git & GitHub Bootcamp (3 long comprehensive sessions)
  const gitCourse = await prisma.course.create({
    data: {
      title: "Git & GitHub Bootcamp",
      slug: "git-and-github-bootcamp",
      description:
        "Master version control with Git and collaborative development with GitHub — from your very first commit to pull requests and team workflows.",
      longDescription:
        "Three comprehensive sessions covering everything you need to confidently use Git and GitHub in real projects. Session 1 covers Git fundamentals from scratch. Session 2 dives deep into branching, merging, and conflict resolution. Session 3 covers GitHub workflows, pull requests, and professional team collaboration practices.",
      category: "DATA_SCIENCE",
      level: "BEGINNER",
      status: "PUBLISHED",
      price: 0,
      currency: "PKR",
      durationHours: 9,
      featured: true,
      instructorId: haseeb.id,
      thumbnailUrl: "/git-&-github-bootcamp.jpeg",
      whatYouLearn: [
        "Understand version control and why every developer needs Git",
        "Initialize repos, stage changes, and make commits with confidence",
        "Work with branches: create, switch, merge, and delete",
        "Resolve merge conflicts like a professional",
        "Push and pull from remote repositories on GitHub",
        "Open, review, and merge pull requests for team collaboration",
        "Use GitHub Issues and Projects for task management",
      ],
      prerequisites: "No prior Git or programming experience needed. Basic computer skills are sufficient.",
      tags: ["git", "github", "version-control", "devops", "beginner"],
      sections: {
        create: [
          {
            title: "Complete Git & GitHub Bootcamp",
            order: 1,
            lessons: {
              create: [
                {
                  title: "Session 1 — Git Fundamentals: Setup, init, add & commit",
                  slug: "git-session-1-fundamentals",
                  type: "VIDEO",
                  duration: 10800,
                  order: 1,
                  isFree: true,
                },
                {
                  title: "Session 2 — Branching, Merging & Conflict Resolution",
                  slug: "git-session-2-branching-merging",
                  type: "VIDEO",
                  duration: 10800,
                  order: 2,
                  isFree: true,
                },
                {
                  title: "Session 3 — GitHub, Remote Repos & Team Collaboration",
                  slug: "git-session-3-github-collaboration",
                  type: "VIDEO",
                  duration: 10800,
                  order: 3,
                  isFree: true,
                },
              ],
            },
          },
        ],
      },
    },
  });
  console.log("✅ Course created:", gitCourse.title);

  // Course 3: Smart Summer Internship — MLOps (40 lessons, 8 sections)
  const internshipCourse = await prisma.course.create({
    data: {
      title: "Smart Summer Internship: MLOps",
      slug: "smart-summer-internship-mlops",
      description:
        "A hands-on paid internship program covering the full MLOps lifecycle — from experiment tracking to model deployment and production monitoring.",
      longDescription:
        "The Smart Summer Internship is an intensive, project-based program where you will learn MLOps from the ground up. Across 40 sessions covering 8 modules, you will set up ML pipelines, track experiments with MLflow, package models in Docker containers, automate deployments with CI/CD, serve models via APIs, and monitor them in production. By the end, you will have a portfolio-ready project and industry-level MLOps skills.",
      category: "AI",
      level: "INTERMEDIATE",
      status: "PUBLISHED",
      price: 9999,
      currency: "PKR",
      durationHours: 60,
      featured: true,
      instructorId: haseeb.id,
      thumbnailUrl: "/smart-summer-internship.jpeg",
      whatYouLearn: [
        "Understand the end-to-end MLOps lifecycle",
        "Set up reproducible ML development environments",
        "Engineer and version datasets for ML pipelines",
        "Track experiments and manage models with MLflow",
        "Containerize ML applications with Docker",
        "Build CI/CD pipelines for automated model deployment",
        "Serve models via REST APIs and monitor them in production",
        "Complete a real-world capstone MLOps project",
      ],
      prerequisites: "Basic Python programming and familiarity with machine learning concepts (e.g. having completed a Python or ML course).",
      tags: ["mlops", "ai", "machine-learning", "docker", "ci-cd", "internship", "intermediate"],
      sections: {
        create: [
          {
            title: "Module 1: MLOps Foundations",
            order: 1,
            lessons: {
              create: [
                { title: "Lesson 1 — Orientation: Program Overview & Goals", slug: "mlops-l1-orientation", type: "VIDEO", duration: 3600, order: 1, isFree: true },
                { title: "Lesson 2 — What is MLOps and Why It Matters", slug: "mlops-l2-what-is-mlops", type: "VIDEO", duration: 3600, order: 2, isFree: false },
                { title: "Lesson 3 — Setting Up Your ML Development Environment", slug: "mlops-l3-dev-environment", type: "VIDEO", duration: 3600, order: 3, isFree: false },
                { title: "Lesson 4 — The ML Lifecycle: From Notebook to Production", slug: "mlops-l4-ml-lifecycle", type: "VIDEO", duration: 3600, order: 4, isFree: false },
                { title: "Lesson 5 — Version Control for ML Projects with Git", slug: "mlops-l5-git-for-ml", type: "VIDEO", duration: 3600, order: 5, isFree: false },
              ],
            },
          },
          {
            title: "Module 2: Data Engineering for ML",
            order: 2,
            lessons: {
              create: [
                { title: "Lesson 6 — Data Collection & Ingestion Pipelines", slug: "mlops-l6-data-ingestion", type: "VIDEO", duration: 3600, order: 1, isFree: false },
                { title: "Lesson 7 — Data Validation & Quality Checks", slug: "mlops-l7-data-validation", type: "VIDEO", duration: 3600, order: 2, isFree: false },
                { title: "Lesson 8 — Feature Engineering Best Practices", slug: "mlops-l8-feature-engineering", type: "VIDEO", duration: 3600, order: 3, isFree: false },
                { title: "Lesson 9 — Dataset Versioning with DVC", slug: "mlops-l9-dvc-versioning", type: "VIDEO", duration: 3600, order: 4, isFree: false },
                { title: "Lesson 10 — Building Reproducible Data Pipelines", slug: "mlops-l10-data-pipelines", type: "VIDEO", duration: 3600, order: 5, isFree: false },
              ],
            },
          },
          {
            title: "Module 3: Experiment Tracking & Model Development",
            order: 3,
            lessons: {
              create: [
                { title: "Lesson 11 — Introduction to MLflow", slug: "mlops-l11-mlflow-intro", type: "VIDEO", duration: 3600, order: 1, isFree: false },
                { title: "Lesson 12 — Tracking Experiments & Metrics", slug: "mlops-l12-experiment-tracking", type: "VIDEO", duration: 3600, order: 2, isFree: false },
                { title: "Lesson 13 — Hyperparameter Tuning at Scale", slug: "mlops-l13-hyperparameter-tuning", type: "VIDEO", duration: 3600, order: 3, isFree: false },
                { title: "Lesson 14 — Model Registry & Versioning", slug: "mlops-l14-model-registry", type: "VIDEO", duration: 3600, order: 4, isFree: false },
                { title: "Lesson 15 — Comparing & Selecting the Best Model", slug: "mlops-l15-model-selection", type: "VIDEO", duration: 3600, order: 5, isFree: false },
              ],
            },
          },
          {
            title: "Module 4: Model Packaging & Containerization",
            order: 4,
            lessons: {
              create: [
                { title: "Lesson 16 — Introduction to Docker for ML", slug: "mlops-l16-docker-intro", type: "VIDEO", duration: 3600, order: 1, isFree: false },
                { title: "Lesson 17 — Writing Dockerfiles for ML Applications", slug: "mlops-l17-dockerfiles", type: "VIDEO", duration: 3600, order: 2, isFree: false },
                { title: "Lesson 18 — Docker Compose for Multi-Service ML Apps", slug: "mlops-l18-docker-compose", type: "VIDEO", duration: 3600, order: 3, isFree: false },
                { title: "Lesson 19 — Packaging Models with MLflow & Docker", slug: "mlops-l19-packaging-models", type: "VIDEO", duration: 3600, order: 4, isFree: false },
                { title: "Lesson 20 — Publishing Images to Docker Hub", slug: "mlops-l20-docker-hub", type: "VIDEO", duration: 3600, order: 5, isFree: false },
              ],
            },
          },
          {
            title: "Module 5: CI/CD for Machine Learning",
            order: 5,
            lessons: {
              create: [
                { title: "Lesson 21 — CI/CD Concepts for ML Engineers", slug: "mlops-l21-cicd-concepts", type: "VIDEO", duration: 3600, order: 1, isFree: false },
                { title: "Lesson 22 — Setting Up GitHub Actions for ML", slug: "mlops-l22-github-actions", type: "VIDEO", duration: 3600, order: 2, isFree: false },
                { title: "Lesson 23 — Automated Testing for ML Pipelines", slug: "mlops-l23-automated-testing", type: "VIDEO", duration: 3600, order: 3, isFree: false },
                { title: "Lesson 24 — Continuous Training Pipelines", slug: "mlops-l24-continuous-training", type: "VIDEO", duration: 3600, order: 4, isFree: false },
                { title: "Lesson 25 — Automated Model Deployment on Merge", slug: "mlops-l25-auto-deployment", type: "VIDEO", duration: 3600, order: 5, isFree: false },
              ],
            },
          },
          {
            title: "Module 6: Model Serving & APIs",
            order: 6,
            lessons: {
              create: [
                { title: "Lesson 26 — Building REST APIs with FastAPI", slug: "mlops-l26-fastapi", type: "VIDEO", duration: 3600, order: 1, isFree: false },
                { title: "Lesson 27 — Wrapping ML Models as API Endpoints", slug: "mlops-l27-ml-api-endpoints", type: "VIDEO", duration: 3600, order: 2, isFree: false },
                { title: "Lesson 28 — Batch vs Real-Time Inference", slug: "mlops-l28-batch-realtime", type: "VIDEO", duration: 3600, order: 3, isFree: false },
                { title: "Lesson 29 — Load Balancing & Scaling APIs", slug: "mlops-l29-scaling-apis", type: "VIDEO", duration: 3600, order: 4, isFree: false },
                { title: "Lesson 30 — Deploying APIs to Cloud (AWS/GCP basics)", slug: "mlops-l30-cloud-deployment", type: "VIDEO", duration: 3600, order: 5, isFree: false },
              ],
            },
          },
          {
            title: "Module 7: Monitoring & Observability",
            order: 7,
            lessons: {
              create: [
                { title: "Lesson 31 — Why Model Monitoring Matters", slug: "mlops-l31-monitoring-intro", type: "VIDEO", duration: 3600, order: 1, isFree: false },
                { title: "Lesson 32 — Detecting Data & Model Drift", slug: "mlops-l32-data-drift", type: "VIDEO", duration: 3600, order: 2, isFree: false },
                { title: "Lesson 33 — Logging & Alerting for ML Systems", slug: "mlops-l33-logging-alerting", type: "VIDEO", duration: 3600, order: 3, isFree: false },
                { title: "Lesson 34 — Dashboards & Model Performance Reports", slug: "mlops-l34-dashboards", type: "VIDEO", duration: 3600, order: 4, isFree: false },
                { title: "Lesson 35 — Retraining Strategies & Feedback Loops", slug: "mlops-l35-retraining", type: "VIDEO", duration: 3600, order: 5, isFree: false },
              ],
            },
          },
          {
            title: "Module 8: Capstone Project",
            order: 8,
            lessons: {
              create: [
                { title: "Lesson 36 — Capstone Kickoff: Problem Statement & Planning", slug: "mlops-l36-capstone-kickoff", type: "VIDEO", duration: 3600, order: 1, isFree: false },
                { title: "Lesson 37 — Building the End-to-End ML Pipeline", slug: "mlops-l37-capstone-pipeline", type: "VIDEO", duration: 3600, order: 2, isFree: false },
                { title: "Lesson 38 — Containerizing & Deploying the Capstone Model", slug: "mlops-l38-capstone-deploy", type: "VIDEO", duration: 3600, order: 3, isFree: false },
                { title: "Lesson 39 — Adding Monitoring to the Capstone Project", slug: "mlops-l39-capstone-monitoring", type: "VIDEO", duration: 3600, order: 4, isFree: false },
                { title: "Lesson 40 — Final Presentation, Review & Certification", slug: "mlops-l40-final-presentation", type: "VIDEO", duration: 3600, order: 5, isFree: false },
              ],
            },
          },
        ],
      },
    },
  });
  console.log("✅ Course created:", internshipCourse.title);

  }

  // ─── Course materials and recordings ─────────────────────────
  // Fills empty links only, so a link changed in the admin panel is kept.
  const materials = {
    "git-and-github-bootcamp": "https://drive.google.com/drive/folders/1LwK78Hifz1Dd10BGp-cw0yiXq97ui1RW",
    "smart-summer-internship-mlops": "https://github.com/haseeb-raza-13/mlops-projects",
  };
  for (const [slug, materialsUrl] of Object.entries(materials)) {
    await prisma.course.updateMany({
      where: { slug, materialsUrl: null },
      data: { materialsUrl },
    });
  }
  // Google Drive file ids; the /preview address plays inside the lesson page.
  const recordings = {
    "git-session-1-fundamentals": "1AYYF9K60cocHRgQ-kiVQIqGq-8rifdcY",
    "git-session-2-branching-merging": "1wQU_9xS_A4aFPN_t3JNlMyXsRAosecfI",
    "git-session-3-github-collaboration": "1FhJRMc9V-5EyVPmeP84fS_1iqI7fbzm6",
  };
  for (const [slug, fileId] of Object.entries(recordings)) {
    await prisma.lesson.updateMany({
      where: { slug, videoUrl: null, section: { course: { slug: "git-and-github-bootcamp" } } },
      data: { videoUrl: `https://drive.google.com/file/d/${fileId}/preview` },
    });
  }

  // Unpublished until an administrator reviews the text and price.
  const drafts = [
    {
      title: "Python and Data Science Internship",
      slug: "python-and-data-science-internship",
      description: "Notebooks and assignments covering Python basics, functions, files, classes, data analysis, databases, logging and Flask.",
      category: "DATA_SCIENCE",
      level: "BEGINNER",
      tags: ["python", "data-science", "pandas", "flask"],
      whatYouLearn: ["Python basics, functions and classes", "Data analysis with NumPy, pandas, Matplotlib and Seaborn", "SQLite databases, logging and Flask"],
      repo: "internship_2025",
    },
    {
      title: "NLP and Generative AI",
      slug: "nlp-and-generative-ai",
      description: "Notebooks on Python, Streamlit, natural language processing and image generation.",
      category: "AI",
      level: "INTERMEDIATE",
      tags: ["nlp", "generative-ai", "python", "streamlit"],
      whatYouLearn: ["Tokenization, stemming, lemmatization and tagging", "Bag of words, TF-IDF and Word2vec", "Simple apps with Streamlit"],
      repo: "Gen_AI_Course",
    },
    {
      title: "Complete Machine Learning Bootcamp",
      slug: "complete-machine-learning-bootcamp",
      description: "Hands-on machine learning notebooks, starting with simple, multiple and polynomial regression.",
      category: "AI",
      level: "INTERMEDIATE",
      tags: ["machine-learning", "python", "regression"],
      whatYouLearn: ["Simple and multiple linear regression", "Polynomial regression"],
      repo: "ml_projects",
    },
  ];
  for (const { repo, ...draft } of drafts) {
    await prisma.course.upsert({
      where: { slug: draft.slug },
      update: {},
      create: { ...draft, status: "DRAFT", price: 0, instructorId: haseeb.id, materialsUrl: `https://github.com/haseeb-raza-13/${repo}` },
    });
  }
  console.log("✅ Course materials linked");

  // ─── Sample Blog Posts ────────────────────────────────────────
  const existingPost = await prisma.blogPost.findUnique({
    where: { slug: "introduction-to-nanopore-sequencing" },
  });

  if (!existingPost) {
    await prisma.blogPost.create({
      data: {
        title: "Introduction to Oxford Nanopore Sequencing (MinION)",
        slug: "introduction-to-nanopore-sequencing",
        excerpt:
          "Explore how Oxford Nanopore Technology's MinION is revolutionizing portable genomic sequencing and what it means for point-of-care diagnostics.",
        content: `# Introduction to Oxford Nanopore Sequencing (MinION)\n\nOxford Nanopore Technology (ONT) has developed a truly revolutionary approach to DNA sequencing...`,
        status: "DRAFT",
        featured: false,
        tags: ["nanopore", "NGS", "bioinformatics", "MinION"],
        category: "Research",
        authorId: admin.id,
      },
    });
    console.log("✅ Blog post created");
  }

  console.log("\n🎉 Seeding complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
