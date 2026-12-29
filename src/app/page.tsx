"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight, Server, Bot, Users, TrendingUp, Mic, Calendar, Eye,
  Box, MessageSquare, Presentation, Book, ShoppingBag, Cake, Settings, Search,
  Gamepad2, Brain, Monitor, Code2, Truck, GraduationCap, Building2, ClipboardCheck, ExternalLink,
} from "lucide-react";

/* ---------------- Data ---------------- */

type Experience = {
  role: string;
  org: string;
  current?: boolean;
  desc: string;
};

const EXPERIENCE: Experience[] = [
  {
    role: "AI Intern / Full-Stack Developer",
    org: "Copianto AI · Jan–Nov 2025",
    desc: "Built RAG-based AI applications, API integrations for Slack workflows, and AI features integrated into customer-facing web applications.",
  },
  {
    role: "React Educator",
    org: "Skapez Mpier · Aug 2024–Dec 2025",
    desc: "Taught React development through practical coursework and guided learners through building web applications.",
  },
  {
    role: "Software Developer",
    org: "Freelance & Independent Projects · Feb 2024–Present",
    current: true,
    desc: "Build and maintain web and mobile products across logistics, education, commerce and business operations, including APIs, databases, authentication, responsive interfaces and cloud deployment.",
  },
  {
    role: "Makerspace Manager Intern",
    org: "The Open Global · Jun–Sep 2025",
    desc: "Supported makerspace operations and hands-on technology learning, helping turn ideas into practical engineering projects.",
  },
  {
    role: "STEM & Robotics Educator",
    org: "2019 - Present",
    desc: "Taught robotics fundamentals using Arduino and Scratch. Led hands-on hardware and robotic engineering projects, introducing students to ML concepts and automated systems logic.",
  },
];

type Badge = { label: string; tone: "accent" | "success" | "gold" };

type Project = {
  title: string;
  icon: LucideIcon;
  desc: string;
  badge?: Badge;
  note?: string;
  tags: string[];
  url?: string;
  contribution?: string;
};

const FEATURED_PROJECTS: Project[] = [
  {
    title: "Enqor",
    icon: GraduationCap,
    badge: { label: "Education platform", tone: "success" },
    desc: "An exam-preparation and learning platform for Ghanaian SHS students, with diagnostics, targeted practice, and dashboards for students, tutors and parents.",
    contribution: "Backend development, APIs, PostgreSQL, authentication, and reliability improvements to the targeted-practice workflow.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Firebase", "Backend"],
    url: "https://usenqor.tech/",
  },
  {
    title: "KASA Freight",
    icon: Truck,
    badge: { label: "Logistics platform", tone: "success" },
    desc: "A freight-forwarding platform combining a public website, customer quote and shipment workflows, and an internal operations console.",
    contribution: "Full-stack product development with the KASA team, including mobile-friendly quote management and customer portal workflows.",
    tags: ["Next.js", "React", "TypeScript", "Firebase", "Firestore"],
    url: "https://kasafreight.com/",
  },
  {
    title: "MentorXi",
    icon: Users,
    badge: { label: "Community platform", tone: "success" },
    desc: "A mentorship platform connecting learners and experienced professionals through profiles, mentorship requests, resources and communication tools.",
    contribution: "Full-stack development and technical support for the mentorship platform, as part of the MentorXi initiative.",
    tags: ["React", "Node.js", "Firebase", "Web APIs"],
    url: "https://www.mentorxi.app/",
  },
  {
    title: "CarKits",
    icon: ShoppingBag,
    badge: { label: "Private client", tone: "accent" },
    desc: "An automotive commerce application for browsing car parts, services and vehicle-care products.",
    contribution: "Developed a responsive shopping experience, authentication, and server-side payment verification integration. Private application; no customer records are displayed here.",
    tags: ["Next.js", "React", "Firebase", "Paystack", "PWA"],
  },
  {
    title: "Captain Schools",
    icon: Building2,
    badge: { label: "Website maintenance", tone: "accent" },
    desc: "An educational foundation website presenting its school, community impact and events.",
    contribution: "Prepared website content updates, an event article and accessible image references for handover and deployment.",
    tags: ["HTML", "CSS", "Responsive Web", "Content"],
  },
  {
    title: "Pharmacy Attendance & Reporting",
    icon: ClipboardCheck,
    badge: { label: "Internal operations", tone: "accent" },
    desc: "An offline-first staff attendance and reporting tool for a pharmacy workplace.",
    contribution: "Built a QR-based sign-in and sign-out workflow, roster management and reporting with PDF and spreadsheet export.",
    tags: ["Next.js", "TypeScript", "IndexedDB", "PWA"],
  },
];

const PROJECTS: Project[] = [
  {
    title: "Ergon",
    icon: Brain,
    note: "Independent learning tool",
    desc: "An AI-assisted course and website studio with practical learning materials, interactive website previews and targeted element editing.",
    tags: ["Next.js", "TypeScript", "AI", "EdTech"],
    url: "https://ergon-olive.vercel.app/",
  },
  {
    title: "Ignis Claw",
    icon: Code2,
    badge: { label: "VS Code Extension", tone: "accent" },
    desc: "An AI coding agent built as a VS Code extension — bringing autonomous code generation and in-editor assistance directly into the developer workflow.",
    tags: ["AI Agent", "VS Code", "Dev Tools"],
  },
  {
    title: "Self-hosted AI Assistant",
    icon: Bot,
    badge: { label: "Self-Hosted", tone: "success" },
    note: "Administered from Telegram",
    desc: "An autonomous agent that drafts and replies to emails and WhatsApp messages — fully self-hosted and administered from Telegram.",
    tags: ["Autonomous Agent", "Email", "WhatsApp"],
  },
  {
    title: "Arcade Games",
    icon: Gamepad2,
    desc: "A collection of small games built for fun with Unity and Godot.",
    tags: ["Unity", "Godot", "Game Dev"],
  },
  {
    title: "“Eliel” AI Proxy",
    icon: Server,
    badge: { label: "Autonomous Server", tone: "success" },
    note: "100% Offline & Privacy-First",
    desc: "An end-to-end, locally hosted AI proxy daemon acting as my digital twin on WhatsApp, fully operable via a centralized Telegram administrative microservice. Processes text, audio via a custom FFmpeg/Whisper pipeline, and executes dynamic tool calling.",
    tags: ["Local LLMs", "Whisper.cpp", "Puppeteer", "Telegram API"],
  },
  {
    title: "EurekaGUI",
    icon: Monitor,
    desc: "An offline desktop application serving as a GUI for Ollama models. It allows seamless, internet-free interaction with local AI models for coding assistance and everyday tasks.",
    tags: ["Electron", "Local AI", "Ollama"],
  },
  {
    title: "FlashLearn",
    icon: Brain,
    desc: "An AI-powered RAG application that transforms documents (PPT, DOCX, PDF, Excel) into interactive learning flashcards. Features offline mobile export via HTML and JSON.",
    tags: ["RAG", "EdTech", "AI"],
  },
  {
    title: "BitZ",
    icon: Gamepad2,
    badge: { label: "🏆 Hackathon Winner", tone: "gold" },
    note: "Built in 24 Hours · 2026",
    desc: "An EdTech application built for the Edubase Bitmark Hackathon — designed and shipped in 24 hours. Won the challenge by delivering an engaging, interactive learning experience powered by the Bitmark protocol.",
    tags: ["EdTech", "Bitmark", "Hackathon"],
  },
  {
    title: "CardioAR",
    icon: Bot,
    badge: { label: "🥇 1st Place Winner", tone: "gold" },
    desc: "An AI-powered Augmented Reality learning platform built to help students explore human anatomy. Devpost Winning Hackathon Project.",
    tags: ["EdTech", "React", "Vite", "AI/AR"],
  },
  {
    title: "YemexCart",
    icon: Server,
    note: "Independent product",
    desc: "A multi-vendor marketplace and delivery platform with customer, vendor, courier and admin workflows.",
    tags: ["Next.js", "TypeScript", "Firebase", "Paystack"],
  },
  {
    title: "Automated Trading Bot",
    icon: TrendingUp,
    desc: "A custom financial algorithm bot built to automate trading participation with real-time analytics.",
    tags: ["Python", "Algorithms", "Finance"],
  },
  {
    title: "Sisi's Clothing",
    icon: ShoppingBag,
    desc: "An online clothing shop offering a wide range of stylish apparel.",
    tags: ["React Native", "Mobile", "Node.js"],
  },
  {
    title: "Podcast Studio Platform",
    icon: Mic,
    desc: "An audio production platform integrated with Coqui AI and Fish Audio for advanced voice cloning and natural synthesis.",
    tags: ["React", "Voice AI", "Python"],
  },
  {
    title: "Meeting Assistant Bot",
    icon: Calendar,
    desc: "An automated bot allowing seamless meeting participation, voice interactions, and note-tracking.",
    tags: ["NLP", "Automation", "Python"],
  },
  {
    title: "Object Detection Bot",
    icon: Eye,
    desc: "An object detection bot making use of computer vision, AI, and Arduino to interact with the environment.",
    tags: ["Computer Vision", "AI", "Arduino"],
  },
  {
    title: "3D Interactive Learning",
    icon: Box,
    desc: "An immersive educational experience delivering complex topics through interactive 3D models.",
    tags: ["3D", "Interactive", "Web"],
  },
  {
    title: "Ember",
    icon: MessageSquare,
    desc: "A custom-made chatbot tailored for online stores and support, designed with flexibility to integrate future AI enhancements.",
    tags: ["Chatbot", "AI Support", "E-Commerce"],
  },
  {
    title: "Slide Generator",
    icon: Presentation,
    desc: "A machine learning model that automatically generates presentation slides based on textual input.",
    tags: ["Machine Learning", "Automation", "Python"],
  },
  {
    title: "Scripture and Spirit",
    icon: Book,
    desc: "A Christian-based community platform for connecting with religious groups, accessing spiritual media, and conducting Bible studies guided by a dedicated theological AI assistant.",
    tags: ["Community", "AI Assistant", "Media"],
  },
  {
    title: "Sweet Delights",
    icon: Cake,
    desc: "A beautiful digital storefront for a pastry shop specializing in delicious fruit-based pastries.",
    tags: ["E-Commerce", "UI/UX", "Frontend"],
  },
  {
    title: "AreSistv",
    icon: Settings,
    desc: "An advanced accessibility tool built reliably as a Chrome Extension.",
    tags: ["Chrome Extension", "Accessibility", "JavaScript"],
  },
  {
    title: "Custom RAG",
    icon: Search,
    desc: "A custom-made Retrieval-Augmented Generation application that helps you with precise knowledge retrieval.",
    tags: ["LLM", "RAG", "AI"],
  },
];

const SKILLS = [
  "Python", "JavaScript", "TypeScript", "C++", "Node.js", "Express.js", "React",
  "React Native", "Next.js", "Vite", "MongoDB", "PostgreSQL", "Firebase",
  "AI Agents", "RAG Systems", "NLP", "Automation Systems", "AWS", "Render",
  "Google Cloud", "Linux", "Docker", "WebSockets", "Git", "Electron", "Arduino",
];

/* ---------------- Motion ---------------- */

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
};

/* ---------------- Card ---------------- */

function ProjectCard({ project }: { project: Project }) {
  const Icon = project.icon;
  return (
    <motion.article variants={fadeUp} className="card" style={{ display: "flex", flexDirection: "column" }}>
      <div className="card-head">
        <div className="card-head-left">
          <span className="card-icon"><Icon size={22} aria-hidden="true" /></span>
          <h3 className="card-title">{project.title}</h3>
        </div>
        {project.badge && (
          <span className={`badge badge-${project.badge.tone}`}>{project.badge.label}</span>
        )}
      </div>
      <p className="card-desc" style={{ marginBottom: project.note ? "1rem" : "1.25rem" }}>
        {project.desc}
      </p>
      {project.note && (
        <p style={{ marginBottom: "1.25rem" }}>
          <span className="note">{project.note}</span>
        </p>
      )}
      {project.contribution && (
        <div style={{ borderTop: "1px solid var(--border)", paddingTop: "0.85rem", marginBottom: "1rem" }}>
          <p className="eyebrow" style={{ fontSize: "0.68rem", marginBottom: "0.35rem" }}>My contribution</p>
          <p className="card-desc">{project.contribution}</p>
        </div>
      )}
      <div className="tag-row">
        {project.tags.map((tag) => (
          <span key={tag} className="tag">{tag}</span>
        ))}
      </div>
      {project.url && (
        <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ marginTop: "1.25rem", alignSelf: "flex-start", padding: "0.55rem 0.85rem" }}>
          Visit website <ExternalLink size={15} aria-hidden="true" />
        </a>
      )}
    </motion.article>
  );
}

/* ---------------- Page ---------------- */

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="section" style={{ minHeight: "82vh", display: "flex", alignItems: "center" }}>
        <div className="container">
          <motion.div variants={stagger} initial="hidden" animate="visible" style={{ maxWidth: "820px" }}>
            <motion.p variants={fadeUp} className="eyebrow" style={{ marginBottom: "1.25rem" }}>
              Eliel Kwesi Agbeke
            </motion.p>

            <motion.h1 variants={fadeUp} style={{ fontSize: "clamp(2.75rem, 7vw, 4.5rem)", fontWeight: 800, marginBottom: "1.25rem" }}>
              Full-Stack Developer
            </motion.h1>

            <motion.p variants={fadeUp} style={{ fontSize: "clamp(1.25rem, 3vw, 1.6rem)", color: "var(--foreground)", fontWeight: 500, marginBottom: "1.5rem" }}>
              I build <span style={{ color: "var(--accent)" }}>practical, reliable</span> web &amp; mobile products.
            </motion.p>

            <motion.p variants={fadeUp} style={{ fontSize: "1.1rem", color: "var(--text-muted)", marginBottom: "2.5rem", maxWidth: "640px" }}>
              I&apos;m a Ghana-based full-stack developer building software for education, logistics,
              commerce and business operations. I work across responsive interfaces, APIs,
              databases and cloud deployments, with AI integration where it solves a real problem.
            </motion.p>

            <motion.div variants={fadeUp} style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <a href="#projects" className="btn btn-primary">
                View My Work <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a href="https://github.com/ElielBright" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                View GitHub
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* SELECTED WORK */}
      <section id="projects" className="section section-alt">
        <div className="container">
          <p className="eyebrow" style={{ marginBottom: "0.75rem" }}>Client work &amp; production projects</p>
          <h2 className="section-title" style={{ marginBottom: "1rem" }}>Selected professional work</h2>
          <p className="card-desc" style={{ maxWidth: "690px", marginBottom: "2.5rem", fontSize: "1.05rem" }}>
            Software built for real organizational needs, from education and logistics to commerce and internal operations. The cards identify my contribution; private systems are summarized without exposing their data.
          </p>
          <div className="project-grid">
            {FEATURED_PROJECTS.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="section">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.5 }}>
            <h2 className="section-title">Experience</h2>

            <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem", position: "relative", paddingLeft: "2rem", borderLeft: "2px solid var(--border-strong)" }}>
              {EXPERIENCE.map((exp) => (
                <div key={exp.role} style={{ position: "relative" }}>
                  <span
                    aria-hidden="true"
                    style={{
                      position: "absolute", left: "-2.56rem", top: "0.35rem", width: "0.85rem", height: "0.85rem",
                      borderRadius: "50%", background: exp.current ? "var(--accent)" : "var(--surface)",
                      border: `2px solid ${exp.current ? "var(--accent)" : "var(--border-strong)"}`,
                      boxShadow: exp.current ? "0 0 0 4px var(--accent-soft)" : "none",
                    }}
                  />
                  <h3 style={{ fontSize: "1.35rem", fontWeight: 600 }}>{exp.role}</h3>
                  <h4 className="mono" style={{ color: "var(--accent)", fontSize: "0.85rem", margin: "0.35rem 0 0.85rem" }}>{exp.org}</h4>
                  <p style={{ color: "var(--text-muted)" }}>{exp.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ADDITIONAL WORK */}
      <section id="more-projects" className="section section-alt">
        <div className="container">
          <motion.h2 className="section-title" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.5 }}>
            Independent projects &amp; experiments
          </motion.h2>

          <motion.div className="project-grid" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}>
            {PROJECTS.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section section-alt" style={{ marginBottom: "4rem" }}>
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.5 }}>
            <h2 className="section-title">Technical Expertise</h2>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", maxWidth: "820px" }}>
              {SKILLS.map((skill, index) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: Math.min(index * 0.03, 0.4) }}
                  className="tag"
                  style={{ fontSize: "0.85rem", padding: "0.5rem 0.9rem" }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
