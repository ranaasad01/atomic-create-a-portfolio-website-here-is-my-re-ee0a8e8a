"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight, Mail, Code2 as Github, Briefcase as Linkedin, Download, Sparkles, Brain, Code, Layers, Trophy, Star, ChevronRight, Terminal, Activity, GitBranch, Check } from 'lucide-react';
import { brand } from "@/lib/data";
import {
  fadeInUp,
  fadeIn,
  staggerContainer,
  scaleIn,
  slideInLeft,
  slideInRight,
} from "@/lib/motion";

// ─── Inline data ────────────────────────────────────────────────────────────

const experiences = [
  {
    role: "Associate Software Engineer (AI)",
    company: "Datics AI",
    period: "May 2025 – Present",
    location: "Lahore, Pakistan",
    bullets: [
      "Worked on Marketverse, integrated CopilotKit for intelligent UI interactions and Chat Iris Experience, enabling dynamic chat experiences",
      "Worked on Tito Project of AI agents, implemented CopilotKit shared state for frontend and backend integration",
      "Contributed to the integration of AWS Strands in AGUI",
    ],
  },
];

const projects = [
  {
    title: "Full-Stack AI Agent App with LangGraph",
    tags: ["LangGraph", "FastAPI", "Next.js", "CopilotKit", "Python"],
    description:
      "Built an end-to-end AI app with LangGraph agent backend using FastAPI (data APIs as tools). Next.js frontend integrated with CopilotKit CoAgents for intelligent UI-Agent interaction.",
    icon: "🤖",
    color: "from-[#38bdf8] to-[#7c3aed]",
  },
  {
    title: "AI-Generated vs. Human Written Text Detection",
    tags: ["Python", "Hugging Face Transformers", "Streamlit"],
    description:
      "Fine-tuned BERT models to distinguish between AI-generated and human-written text with high accuracy.",
    icon: "🔍",
    color: "from-[#7c3aed] to-[#ec4899]",
  },
  {
    title: "Research PDF Bot",
    tags: ["LangChain", "Google Gemini", "Chroma", "Gradio", "FPDF"],
    description:
      "Built an AI chatbot for interactive research paper exploration, supporting PDF uploads and precise Q&A using RAG architecture.",
    icon: "📄",
    color: "from-[#10b981] to-[#38bdf8]",
  },
  {
    title: "Traffic Sign Recognition System",
    tags: ["Python", "Scikit-learn", "OpenCV"],
    description:
      "Developed a traffic sign recognition system using Histogram of Oriented Gradients (HOG) for feature extraction and SVM for classification.",
    icon: "🚦",
    color: "from-[#f59e0b] to-[#ef4444]",
  },
  {
    title: "Movie Analytics Dashboard",
    tags: ["Python", "Pandas", "Streamlit", "Plotly Express"],
    description:
      "Developed an interactive dashboard for exploring movie datasets with dynamic search and visualization capabilities.",
    icon: "🎬",
    color: "from-[#ec4899] to-[#f59e0b]",
  },
];

const skillGroups = [
  {
    category: "Programming Languages",
    icon: Terminal,
    color: "text-[#38bdf8]",
    bg: "bg-[#38bdf8]/10",
    border: "border-[#38bdf8]/20",
    skills: ["Python", "JavaScript"],
  },
  {
    category: "Machine Learning",
    icon: Activity,
    color: "text-[#7c3aed]",
    bg: "bg-[#7c3aed]/10",
    border: "border-[#7c3aed]/20",
    skills: ["Regression", "SVM", "Decision Trees", "K-Means", "KNN"],
  },
  {
    category: "Deep Learning",
    icon: Brain,
    color: "text-[#ec4899]",
    bg: "bg-[#ec4899]/10",
    border: "border-[#ec4899]/20",
    skills: ["CNN", "RNN", "LSTMs", "Data Augmentation", "Model Optimization"],
  },
  {
    category: "Generative AI",
    icon: Sparkles,
    color: "text-[#f59e0b]",
    bg: "bg-[#f59e0b]/10",
    border: "border-[#f59e0b]/20",
    skills: [
      "LLMs",
      "LangGraph",
      "LangChain",
      "CrewAI",
      "GPT-4",
      "Claude",
      "Llama",
      "RAG",
      "MCP",
    ],
  },
  {
    category: "NLP",
    icon: Layers,
    color: "text-[#10b981]",
    bg: "bg-[#10b981]/10",
    border: "border-[#10b981]/20",
    skills: ["Transformers", "Hugging Face", "SpaCy", "Gensim"],
  },
  {
    category: "Backend & APIs",
    icon: GitBranch,
    color: "text-[#38bdf8]",
    bg: "bg-[#38bdf8]/10",
    border: "border-[#38bdf8]/20",
    skills: ["FastAPI", "Streamlit", "RESTful APIs"],
  },
  {
    category: "Frontend",
    icon: Code,
    color: "text-[#7c3aed]",
    bg: "bg-[#7c3aed]/10",
    border: "border-[#7c3aed]/20",
    skills: ["React", "Next.js"],
  },
  {
    category: "Deployment & Tools",
    icon: Activity,
    color: "text-[#ec4899]",
    bg: "bg-[#ec4899]/10",
    border: "border-[#ec4899]/20",
    skills: [
      "Git",
      "Microsoft Azure",
      "AWS SageMaker",
      "Docker",
      "Kubernetes",
      "MLflow",
    ],
  },
];

const achievements = [
  {
    title: "Data Science Lead",
    org: "ACM Chapter IUB",
    icon: "🏆",
    color: "from-[#f59e0b] to-[#ef4444]",
    description:
      "Led the Data Science vertical at ACM Chapter, organizing workshops, competitions, and mentoring fellow students.",
  },
  {
    title: "Ranked 72nd",
    org: "MIT Informatics Tournament Winter Contest",
    icon: "🥇",
    color: "from-[#38bdf8] to-[#7c3aed]",
    description:
      "Achieved a top-100 global ranking in the prestigious MIT Informatics Tournament Winter Contest.",
  },
  {
    title: "Ranked 102nd Globally",
    org: "UC Berkeley CALICO Coding Competition",
    icon: "🌍",
    color: "from-[#10b981] to-[#38bdf8]",
    description:
      "Secured a top-150 global position in UC Berkeley's CALICO Coding Competition.",
  },
  {
    title: "Hackathon Winner",
    org: "Stable Video 24-hour Hackathon",
    icon: "⚡",
    color: "from-[#7c3aed] to-[#ec4899]",
    description:
      "Won the Stable Video 24-hour Hackathon, building an innovative AI-powered video generation solution.",
  },
  {
    title: "Hackathon Winner",
    org: "Gemini Ultra 1.0 Hackathon",
    icon: "🚀",
    color: "from-[#ec4899] to-[#f59e0b]",
    description:
      "Won the Gemini Ultra 1.0 Hackathon, leveraging Google's cutting-edge multimodal AI capabilities.",
  },
];

const coursework = [
  "Programming Fundamentals",
  "Programming for AI",
  "Knowledge Representation & Reasoning",
  "Artificial Neural Networks",
  "Machine Learning",
  "Computer Vision",
  "Natural Language Processing",
];

// ─── Reusable section header ─────────────────────────────────────────────────

function SectionHeader({
  label,
  title,
  subtitle,
}: {
  label: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <motion.div
      variants={fadeInUp}
      className="text-center mb-14 space-y-3"
    >
      <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase bg-[#38bdf8]/10 text-[#38bdf8] border border-[#38bdf8]/20">
        {label}
      </span>
      <h2 className="text-3xl sm:text-4xl font-bold text-white">{title}</h2>
      {subtitle && (
        <p className="text-slate-400 max-w-xl mx-auto text-base leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

// ─── Contact form state type ──────────────────────────────────────────────────

type FormState = {
  name: string;
  email: string;
  message: string;
};

// ─── Main page ───────────────────────────────────────────────────────────────

export default function HomePage() {
  const shouldReduceMotion = useReducedMotion();

  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const motionProps = (variants: Variants) =>
    shouldReduceMotion
      ? {}
      : {
          variants,
          initial: "hidden" as const,
          whileInView: "visible" as const,
          viewport: { once: true, margin: "-80px" },
        };

  return (
    <main className="bg-[#0f172a] text-white overflow-x-hidden">
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-20"
      >
        {/* Background glows */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#7c3aed]/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#38bdf8]/15 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#7c3aed]/5 rounded-full blur-3xl" />
        </div>

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(#38bdf8 1px, transparent 1px), linear-gradient(90deg, #38bdf8 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative max-w-5xl mx-auto text-center space-y-8">
          <motion.div
            {...motionProps(staggerContainer)}
            className="space-y-6"
          >
            {/* Badge */}
            <motion.div variants={fadeInUp} className="flex justify-center">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-slate-300 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
                Available for opportunities
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              variants={fadeInUp}
              className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight"
            >
              <span className="text-white">Muhammad </span>
              <span className="bg-gradient-to-r from-[#38bdf8] via-[#7c3aed] to-[#ec4899] bg-clip-text text-transparent">
                Asad Ishfaq
              </span>
            </motion.h1>

            {/* Tagline */}
            <motion.p
              variants={fadeInUp}
              className="text-xl sm:text-2xl font-semibold text-slate-300"
            >
              AI/ML Engineer &nbsp;·&nbsp; Building Intelligent Systems
            </motion.p>

            {/* Description */}
            <motion.p
              variants={fadeInUp}
              className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed"
            >
              BS in Artificial Intelligence (CGPA 3.42/4.0) from IUB. Currently
              building AI-powered products at{" "}
              <span className="text-[#38bdf8] font-medium">Datics AI</span>{" "}
              with LangGraph, CopilotKit, FastAPI, and Next.js. Hackathon
              winner. Global competitive programmer.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap items-center justify-center gap-4 pt-2"
            >
              <motion.a
                href={`mailto:${brand.email}`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold bg-gradient-to-r from-[#38bdf8] to-[#7c3aed] text-white shadow-lg shadow-[#7c3aed]/30 hover:shadow-[#38bdf8]/30 transition-shadow duration-300"
              >
                <Mail className="w-4 h-4" />
                Get in Touch
              </motion.a>
              <motion.a
                href={brand.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-white/20 transition-all duration-200"
              >
                <Github className="w-4 h-4" />
                GitHub
              </motion.a>
              <motion.a
                href={brand.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-white/20 transition-all duration-200"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="flex justify-center pt-8"
          >
            <div className="flex flex-col items-center gap-1 text-slate-500 text-xs">
              <span>Scroll to explore</span>
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                className="w-5 h-8 rounded-full border border-slate-600 flex items-start justify-center pt-1.5"
              >
                <div className="w-1 h-2 rounded-full bg-[#38bdf8]" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── ABOUT ────────────────────────────────────────────────────────── */}
      <section
        id="about"
        className="relative py-24 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <motion.div
            {...motionProps(staggerContainer)}
            className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
          >
            {/* Left: text */}
            <motion.div variants={slideInLeft} className="space-y-6">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase bg-[#38bdf8]/10 text-[#38bdf8] border border-[#38bdf8]/20">
                About Me
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
                Passionate about building{" "}
                <span className="bg-gradient-to-r from-[#38bdf8] to-[#7c3aed] bg-clip-text text-transparent">
                  intelligent systems
                </span>{" "}
                that matter
              </h2>
              <p className="text-slate-400 leading-relaxed">
                I'm an AI/ML Engineer with a Bachelor's degree in Artificial
                Intelligence from The Islamia University of Bahawalpur (CGPA
                3.42/4.0). My expertise spans the full AI stack — from classical
                ML algorithms to cutting-edge LLMs, agentic frameworks, and
                production-grade deployments.
              </p>
              <p className="text-slate-400 leading-relaxed">
                Currently at Datics AI, I integrate CopilotKit, LangGraph, and
                AWS Strands to build next-generation AI-powered products. I'm
                driven by the challenge of turning research into real-world
                impact.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 pt-2">
                {[
                  { value: "3.42", label: "CGPA / 4.0" },
                  { value: "5+", label: "AI Projects" },
                  { value: "2×", label: "Hackathon Winner" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="text-center p-4 rounded-xl bg-white/5 border border-white/10"
                  >
                    <div className="text-2xl font-bold bg-gradient-to-r from-[#38bdf8] to-[#7c3aed] bg-clip-text text-transparent">
                      {stat.value}
                    </div>
                    <div className="text-xs text-slate-400 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right: education card */}
            <motion.div variants={slideInRight} className="space-y-6">
              {/* Education */}
              <div className="rounded-2xl bg-white/5 border border-white/10 p-6 space-y-4 hover:border-[#38bdf8]/30 transition-colors duration-300">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#38bdf8] to-[#7c3aed] flex items-center justify-center flex-shrink-0 text-xl">
                    🎓
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-lg">
                      The Islamia University of Bahawalpur
                    </h3>
                    <p className="text-[#38bdf8] text-sm font-medium">
                      BS in Artificial Intelligence · CGPA 3.42/4.0
                    </p>
                    <p className="text-slate-500 text-sm">
                      Feb 2021 – Jan 2025 · Bahawalpur, Pakistan
                    </p>
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                    Relevant Coursework
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {coursework.map((c) => (
                      <span
                        key={c}
                        className="px-2.5 py-1 rounded-lg text-xs bg-[#7c3aed]/10 text-[#a78bfa] border border-[#7c3aed]/20"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quick info */}
              <div className="grid grid-cols-1 gap-3">
                {[
                  { icon: "📍", label: "Location", value: "Lahore, Pakistan" },
                  { icon: "💼", label: "Current Role", value: "Associate Software Engineer (AI) @ Datics AI" },
                  { icon: "📧", label: "Email", value: brand.email },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10"
                  >
                    <span className="text-lg">{item.icon}</span>
                    <div>
                      <p className="text-xs text-slate-500">{item.label}</p>
                      <p className="text-sm text-slate-200">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── EXPERIENCE ───────────────────────────────────────────────────── */}
      <section
        id="experience"
        className="relative py-24 px-4 sm:px-6 lg:px-8 bg-white/[0.02]"
      >
        <div className="max-w-4xl mx-auto">
          <motion.div {...motionProps(staggerContainer)}>
            <SectionHeader
              label="Experience"
              title="Where I've Worked"
              subtitle="Building production AI systems and contributing to cutting-edge agentic platforms."
            />

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[#38bdf8] via-[#7c3aed] to-transparent hidden sm:block" />

              <div className="space-y-8">
                {experiences.map((exp, i) => (
                  <motion.div
                    key={i}
                    variants={fadeInUp}
                    className="relative sm:pl-16"
                  >
                    {/* Timeline dot */}
                    <div className="absolute left-3.5 top-6 w-5 h-5 rounded-full bg-gradient-to-br from-[#38bdf8] to-[#7c3aed] border-2 border-[#0f172a] hidden sm:block" />

                    <div className="rounded-2xl bg-white/5 border border-white/10 p-6 hover:border-[#38bdf8]/30 hover:bg-white/[0.07] transition-all duration-300 group">
                      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-white group-hover:text-[#38bdf8] transition-colors duration-200">
                            {exp.role}
                          </h3>
                          <p className="text-[#38bdf8] font-semibold">{exp.company}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-slate-400">{exp.period}</p>
                          <p className="text-sm text-slate-500">{exp.location}</p>
                        </div>
                      </div>
                      <ul className="space-y-2">
                        {exp.bullets.map((b, j) => (
                          <li key={j} className="flex items-start gap-2 text-slate-400 text-sm leading-relaxed">
                            <ChevronRight className="w-4 h-4 text-[#38bdf8] flex-shrink-0 mt-0.5" />
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── PROJECTS ─────────────────────────────────────────────────────── */}
      <section
        id="projects"
        className="relative py-24 px-4 sm:px-6 lg:px-8"
      >
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#7c3aed]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-6xl mx-auto">
          <motion.div {...motionProps(staggerContainer)}>
            <SectionHeader
              label="Projects"
              title="Things I've Built"
              subtitle="A selection of AI/ML projects spanning agentic systems, NLP, computer vision, and data analytics."
            />

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {projects.map((project, i) => (
                <motion.div
                  key={i}
                  variants={scaleIn}
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ duration: 0.25 }}
                  className="group rounded-2xl bg-white/5 border border-white/10 p-6 hover:border-white/20 hover:bg-white/[0.08] transition-colors duration-300 flex flex-col gap-4 cursor-default"
                >
                  {/* Icon + gradient bar */}
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${project.color} flex items-center justify-center text-2xl shadow-lg`}
                    >
                      {project.icon}
                    </div>
                    <div
                      className={`h-1 flex-1 rounded-full bg-gradient-to-r ${project.color} opacity-40 group-hover:opacity-70 transition-opacity duration-300`}
                    />
                  </div>

                  <h3 className="font-bold text-white text-base leading-snug group-hover:text-[#38bdf8] transition-colors duration-200">
                    {project.title}
                  </h3>

                  <p className="text-slate-400 text-sm leading-relaxed flex-1">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-md text-xs bg-white/5 border border-white/10 text-slate-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── SKILLS ───────────────────────────────────────────────────────── */}
      <section
        id="skills"
        className="relative py-24 px-4 sm:px-6 lg:px-8 bg-white/[0.02]"
      >
        <div className="max-w-6xl mx-auto">
          <motion.div {...motionProps(staggerContainer)}>
            <SectionHeader
              label="Skills"
              title="Technical Expertise"
              subtitle="A comprehensive toolkit spanning the full AI/ML lifecycle — from data to deployment."
            />

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
            >
              {skillGroups.map((group, i) => {
                const Icon = group.icon;
                return (
                  <motion.div
                    key={i}
                    variants={fadeInUp}
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2 }}
                    className={`rounded-2xl border ${group.border} ${group.bg} p-5 space-y-4 hover:shadow-lg transition-all duration-300`}
                  >
                    <div className="flex items-center gap-2">
                      <Icon className={`w-5 h-5 ${group.color}`} />
                      <h3 className="font-semibold text-white text-sm">
                        {group.category}
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2 py-0.5 rounded-md text-xs bg-white/5 border border-white/10 text-slate-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── ACHIEVEMENTS ─────────────────────────────────────────────────── */}
      <section
        id="achievements"
        className="relative py-24 px-4 sm:px-6 lg:px-8"
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/3 right-0 w-72 h-72 bg-[#f59e0b]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/3 left-0 w-72 h-72 bg-[#ec4899]/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-6xl mx-auto">
          <motion.div {...motionProps(staggerContainer)}>
            <SectionHeader
              label="Achievements"
              title="Recognition & Awards"
              subtitle="Competing globally and winning — from MIT to UC Berkeley, from hackathons to leadership roles."
            />

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {achievements.map((ach, i) => (
                <motion.div
                  key={i}
                  variants={scaleIn}
                  whileHover={{ y: -5, scale: 1.02 }}
                  transition={{ duration: 0.25 }}
                  className="group rounded-2xl bg-white/5 border border-white/10 p-6 hover:border-white/20 hover:bg-white/[0.08] transition-all duration-300 space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${ach.color} flex items-center justify-center text-2xl shadow-lg`}
                    >
                      {ach.icon}
                    </div>
                    <Trophy className="w-4 h-4 text-[#f59e0b] ml-auto opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-lg">{ach.title}</h3>
                    <p className={`text-sm font-medium bg-gradient-to-r ${ach.color} bg-clip-text text-transparent`}>
                      {ach.org}
                    </p>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {ach.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── CONTACT ──────────────────────────────────────────────────────── */}
      <section
        id="contact"
        className="relative py-24 px-4 sm:px-6 lg:px-8 bg-white/[0.02]"
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#7c3aed]/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-5xl mx-auto">
          <motion.div
            {...motionProps(staggerContainer)}
            className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start"
          >
            {/* Left: info */}
            <motion.div variants={slideInLeft} className="space-y-8">
              <div className="space-y-3">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase bg-[#38bdf8]/10 text-[#38bdf8] border border-[#38bdf8]/20">
                  Contact
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-white">
                  Let's build something{" "}
                  <span className="bg-gradient-to-r from-[#38bdf8] to-[#7c3aed] bg-clip-text text-transparent">
                    intelligent
                  </span>{" "}
                  together
                </h2>
                <p className="text-slate-400 leading-relaxed">
                  Whether you have a project in mind, want to collaborate on AI
                  research, or just want to say hello — my inbox is always open.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  {
                    icon: Mail,
                    label: "Email",
                    value: brand.email,
                    href: `mailto:${brand.email}`,
                  },
                  {
                    icon: Github,
                    label: "GitHub",
                    value: "github.com/asad",
                    href: brand.github,
                  },
                  {
                    icon: Linkedin,
                    label: "LinkedIn",
                    value: "linkedin.com/in/asad",
                    href: brand.linkedin,
                  },
                ].map((contact) => {
                  const Icon = contact.icon;
                  return (
                    <motion.a
                      key={contact.label}
                      href={contact.href}
                      target={contact.href.startsWith("http") ? "_blank" : undefined}
                      rel={contact.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      whileHover={{ x: 4 }}
                      className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-[#38bdf8]/30 hover:bg-white/[0.08] transition-all duration-200 group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#38bdf8]/20 to-[#7c3aed]/20 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-[#38bdf8]" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">{contact.label}</p>
                        <p className="text-sm text-slate-200 group-hover:text-[#38bdf8] transition-colors duration-200">
                          {contact.value}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-[#38bdf8] ml-auto transition-colors duration-200" />
                    </motion.a>
                  );
                })}
              </div>

              {/* Download resume */}
              <motion.a
                href="#"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold bg-gradient-to-r from-[#38bdf8] to-[#7c3aed] text-white shadow-lg shadow-[#7c3aed]/25 hover:shadow-[#38bdf8]/30 transition-shadow duration-300"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </motion.a>
            </motion.div>

            {/* Right: form */}
            <motion.div variants={slideInRight}>
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="rounded-2xl bg-white/5 border border-[#10b981]/30 p-10 text-center space-y-4"
                >
                  <div className="w-16 h-16 rounded-full bg-[#10b981]/20 flex items-center justify-center mx-auto">
                    <Check className="w-8 h-8 text-[#10b981]" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Message Sent!</h3>
                  <p className="text-slate-400">
                    Thanks for reaching out. I'll get back to you as soon as
                    possible.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: "", email: "", message: "" });
                    }}
                    className="text-sm text-[#38bdf8] hover:underline"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="rounded-2xl bg-white/5 border border-white/10 p-8 space-y-5"
                >
                  <h3 className="text-lg font-bold text-white">Send a Message</h3>

                  <div className="space-y-1">
                    <label className="text-xs text-slate-400 font-medium" htmlFor="name">
                      Your Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-[#38bdf8]/50 focus:bg-white/[0.08] transition-all duration-200"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs text-slate-400 font-medium" htmlFor="email">
                      Email Address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-[#38bdf8]/50 focus:bg-white/[0.08] transition-all duration-200"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs text-slate-400 font-medium" htmlFor="message">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project or idea..."
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-[#38bdf8]/50 focus:bg-white/[0.08] transition-all duration-200 resize-none"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full py-3 rounded-xl font-semibold bg-gradient-to-r from-[#38bdf8] to-[#7c3aed] text-white shadow-lg shadow-[#7c3aed]/25 hover:shadow-[#38bdf8]/30 transition-shadow duration-300 flex items-center justify-center gap-2"
                  >
                    <Mail className="w-4 h-4" />
                    Send Message
                  </motion.button>
                </form>
              )}
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}