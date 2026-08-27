"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, Star, Lock } from "lucide-react";
import { useState } from "react";

const projectCategories = [
  {
    icon: "💼",
    category: "Enterprise ERP & Business Systems",
    desc: "Scalable enterprise resource planning and reporting platforms",
    color: "from-purple-500 to-indigo-600",
    projects: [
      {
        title: "Nexa ERP",
        description: "Comprehensive Enterprise Resource Planning platform built with Clean Architecture and advanced LINQ queries",
        tags: ["ASP.NET Core", "C#", "React", "SQL Server", "Entity Framework"],
        demo: "https://github.com/Tanveer600",
        featured: true,
      },
      {
        title: "Food Delivery Reporting System",
        description: "Real-time reporting dashboards and analytics pipeline styled for high-volume food delivery platforms",
        tags: ["ASP.NET Core Web API", "SQL Server", "React", "CoreUI"],
        isPrivate: true,
        featured: true,
      },
      {
        title: "ERP Employee Management System",
        description: "Corporate HR records, attendance tracking, and internal data administration platform",
        tags: ["ASP.NET Core", "SQL Server", "C#"],
        demo: "https://localhost:44309/",
        featured: true,
      },
      {
        title: "Digital Data Logistics (DDL)",
        description: "Employee enrollment records, data entry, tracking, and management system",
        tags: ["ASP.NET Core", "Web API", "SQL Server"],
        demo: "https://localhost:44382/Home/Login",
      },
    ],
  },
  {
    icon: "🌐",
    category: "Full-Stack Web Applications",
    desc: "Modern web applications with robust backends and dynamic frontends",
    color: "from-blue-500 to-cyan-600",
    projects: [
      {
        title: "E-Commerce Web Project",
        description: "Dynamic e-commerce features with interactive frontend components and robust backend API endpoints",
        tags: ["ASP.NET MVC", "AngularJS", "Web API", "SQL Server"],
        demo: "https://github.com/Tanveer600",
        featured: true,
      },
      {
        title: "Professional Portfolio",
        description: "Modern developer portfolio website showcasing full-stack expertise and projects",
        tags: ["React", "TypeScript", "Tailwind CSS"],
        demo: "https://github.com/Tanveer600",
      },
    ],
  },
  {
    icon: "⚙️",
    category: "Backend & Database Architecture",
    desc: "RESTful APIs, database optimization, and scalable backend services",
    color: "from-emerald-500 to-teal-600",
    projects: [
      {
        title: "Clean Architecture Web API",
        description: "Enterprise backend service implementation utilizing Repository Pattern and Dependency Injection",
        tags: ["C#", "ASP.NET Core", "EF Core", "JWT Auth"],
        demo: "https://github.com/Tanveer600",
        featured: true,
      },
      {
        title: "SQL Server Query Optimizer",
        description: "Complex LINQ query aggregations, stored procedures, and performance tuning scripts",
        tags: ["SQL Server", "LINQ", "Stored Procedures"],
        demo: "https://github.com/Tanveer600",
      },
    ],
  },
];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);

  const displayedCategories = selectedCategory
    ? projectCategories.filter((cat) => cat.category === selectedCategory)
    : showAll
    ? projectCategories
    : projectCategories.slice(0, 3);

  const totalProjects = projectCategories.reduce((sum, cat) => sum + cat.projects.length, 0);

  return (
    <section id="projects" className="relative py-12 md:py-16">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-purple-600/4 rounded-full blur-[120px]" />
        <div className="dot-pattern absolute inset-0 opacity-30" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-9"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card text-sm font-medium text-emerald-400 mb-6"
          >
            <Star className="h-3.5 w-3.5" />
            {totalProjects}+ Projects & Portfolio
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
            My{" "}
            <span className="gradient-text">Work</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A curated selection of enterprise solutions, ERP systems, and full-stack web applications.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap gap-2 justify-center mb-8"
        >
          <button
            onClick={() => { setSelectedCategory(null); setShowAll(false); }}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              selectedCategory === null && !showAll
                ? "bg-purple-600 text-white shadow-lg shadow-purple-500/20"
                : "glass-card text-muted-foreground hover:text-white hover:border-purple-500/30"
            }`}
          >
            Highlights
          </button>
          {projectCategories.map((cat) => (
            <button
              key={cat.category}
              onClick={() => { setSelectedCategory(cat.category); setShowAll(false); }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                selectedCategory === cat.category
                  ? "bg-purple-600 text-white shadow-lg shadow-purple-500/20"
                  : "glass-card text-muted-foreground hover:text-white hover:border-purple-500/30"
              }`}
            >
              {cat.icon} {cat.category}
            </button>
          ))}
        </motion.div>

        {/* Project Categories */}
        {displayedCategories.map((catGroup) => (
          <motion.div
            key={catGroup.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-9"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl">{catGroup.icon}</span>
              <div>
                <h3 className="text-xl font-semibold">{catGroup.category}</h3>
                <p className="text-sm text-muted-foreground">
                  {catGroup.desc} <span className="text-purple-400">({catGroup.projects.length} projects)</span>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {catGroup.projects.map((project, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="glass-card rounded-2xl p-5 group flex flex-col"
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h4 className="font-semibold group-hover:text-purple-400 transition-colors">
                      {project.title}
                    </h4>
                    {project.isPrivate && (
                      <span className="flex-shrink-0 inline-flex items-center gap-1 bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[10px] font-semibold px-2 py-0.5 rounded-full">
                        <Lock size={9} />
                        Private
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-muted-foreground mb-4 flex-1">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs bg-white/5 border border-white/5 rounded-full px-2.5 py-1 text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full py-2 rounded-lg bg-white/5 hover:bg-purple-500/10 text-sm font-medium text-muted-foreground hover:text-purple-400 border border-white/5 hover:border-purple-500/30 transition-all"
                    >
                      <Github size={14} />
                      View Project / Repository
                      <ExternalLink size={12} className="opacity-40" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center justify-center gap-2 w-full py-2 rounded-lg bg-white/5 text-sm text-muted-foreground/50 border border-white/5 cursor-not-allowed">
                      <Lock size={14} />
                      Private Repository
                    </span>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mt-8"
        >
          <a
            href="https://github.com/Tanveer600"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass-card hover:border-purple-500/30 text-sm font-medium transition-all group"
          >
            <Github className="h-4 w-4" />
            Explore All Repositories on GitHub (Tanveer600)
            <ExternalLink size={12} className="opacity-40 group-hover:opacity-100 transition-opacity" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}