"use client";

import { motion } from "framer-motion";
import { Cloud, Code2, PanelsTopLeft, Server } from "lucide-react";

const skillCategories = [
  {
    icon: Server,
    title: "Backend & .NET Architecture",
    color: "from-purple-500 to-indigo-600",
    barColor: "bg-gradient-to-r from-purple-500 to-indigo-500",
    skills: [
      { name: "ASP.NET Core Web API", pct: 95 },
      { name: "C# Programming", pct: 95 },
      { name: "Entity Framework Core", pct: 90 },
      { name: "Clean Architecture", pct: 90 },
      { name: "Repository Pattern & DI", pct: 90 },
      { name: "LINQ & SQL Optimization", pct: 88 },
      { name: "RESTful Services", pct: 90 },
      { name: "Python / FastAPI", pct: 85 },
    ],
  },
  {
    icon: PanelsTopLeft,
    title: "Frontend Development",
    color: "from-blue-500 to-cyan-600",
    barColor: "bg-gradient-to-r from-blue-500 to-cyan-500",
    skills: [
      { name: "React.js", pct: 95 },
      { name: "Redux & Redux-Saga", pct: 90 },
      { name: "TypeScript / JavaScript", pct: 90 },
      { name: "CoreUI", pct: 88 },
      { name: "Formik & Yup", pct: 88 },
      { name: "Tailwind CSS", pct: 90 },
      { name: "HTML5 & CSS3", pct: 95 },
      { name: "Responsive Design", pct: 92 },
    ],
  },
  {
    icon: Cloud,
    title: "Cloud, DevOps & Databases",
    color: "from-emerald-500 to-teal-600",
    barColor: "bg-gradient-to-r from-emerald-500 to-teal-500",
    skills: [
      { name: "Microsoft SQL Server", pct: 92 },
      { name: "Docker & Docker Desktop", pct: 88 },
      { name: "Microsoft Azure", pct: 85 },
      { name: "Kubernetes", pct: 80 },
      { name: "Git & GitHub Desktop", pct: 90 },
      { name: "Stored Procedures", pct: 88 },
      { name: "Postman & ngrok", pct: 88 },
      { name: "Visual Studio", pct: 92 },
    ],
  },
];

function SkillBar({ name, pct, barColor }: { name: string; pct: number; barColor: string }) {
  return (
    <div className="group/skill">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm font-medium text-muted-foreground group-hover/skill:text-white transition-colors">
          {name}
        </span>
        <span className="text-xs font-semibold text-muted-foreground/60 tabular-nums">
          {pct}%
        </span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${barColor}`}
          initial={{ width: 0 }}
          whileInView={{ width: `${pct}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-12 md:py-16 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-blue-600/4 rounded-full blur-[120px]" />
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
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card text-sm font-medium text-blue-400 mb-6"
          >
            <Code2 className="h-3.5 w-3.5" />
            Technical Skills
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
            Expertise &{" "}
            <span className="gradient-text">Capabilities</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A comprehensive toolkit across full-stack .NET development, React architecture, cloud deployment, and DevOps
          </p>
        </motion.div>

        {/* Skill grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass-card rounded-2xl p-6 group"
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-5">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cat.color} bg-opacity-10 flex items-center justify-center`}>
                  <cat.icon className="h-5 w-5 text-emerald-300" />
                </div>
                <h3 className="font-semibold">{cat.title}</h3>
              </div>

              {/* Skill bars */}
              <div className="space-y-4">
                {cat.skills.map((skill) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    pct={skill.pct}
                    barColor={cat.barColor}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 max-w-3xl mx-auto"
        >
          <div className="glass-card rounded-2xl p-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 text-center">
            {[
              { value: "7+", label: "Years Experience" },
              { value: "20+", label: "Enterprise Projects" },
              { value: "20+", label: "E-commerce Projects" },
              { value: "10+", label: "Core Technologies" },
              { value: "100%", label: "Clean Architecture" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-2xl font-bold gradient-text">{s.value}</div>
                <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}