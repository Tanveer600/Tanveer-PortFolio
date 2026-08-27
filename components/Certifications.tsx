"use client";

import { motion } from "framer-motion";
import { Award, Briefcase, ExternalLink, GraduationCap } from "lucide-react";

const certifications = [
  {
    title: "Full-Stack Web Development & .NET Architecture",
    org: "Professional Certification",
    year: "2025",
    icon: "💻",
    color: "from-purple-500 to-violet-600",
  },
  {
    title: "Advanced React & State Management",
    org: "Frontend Specialization",
    year: "2025",
    icon: "⚛️",
    color: "from-blue-500 to-cyan-600",
  },
  {
    title: "ASP.NET Core Web API & Entity Framework Core",
    org: "Backend Engineering",
    year: "2024",
    icon: "⚡",
    color: "from-emerald-500 to-teal-600",
  },
];

const experience = [
  {
    role: "Software Developer",
    company: "Mcode Technologies",
    period: "Present",
    desc: "Developing enterprise web applications and food delivery application reporting systems using ASP.NET Core Web API and React.",
  },
  {
    role: "Software Developer",
    company: "Techgenix Solution",
    period: "1.5 Years",
    desc: "Designed and implemented robust backend services and full-stack features utilizing C#, SQL Server, and React architecture.",
  },
  {
    role: "Software Developer",
    company: "Code 5 Technologies",
    period: "1 Year",
    desc: "Built scalable web components and contributed to full-stack application development following formal education completion.",
  },
];

const education = [
  {
    degree: "Bachelor's Degree in Computer Science",
    institution: "University / Institution",
    period: "Completed 2023",
    desc: "Comprehensive study of software engineering principles, algorithms, database management, and web technologies.",
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-12 md:py-16 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-600/4 rounded-full blur-[100px]" />
        <div className="dot-pattern absolute inset-0 opacity-30" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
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
            <Award className="h-3.5 w-3.5" />
            Education & Certifications
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
            Credentials &{" "}
            <span className="gradient-text-cool">Learning</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Academic background and professional certifications
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Left Column: Certifications */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                  <Award className="h-5 w-5 text-blue-400" />
                </div>
                <h3 className="text-xl font-semibold">Certifications</h3>
              </div>
              <div className="space-y-3">
                {certifications.map((cert, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="glass-card rounded-xl p-5 group relative overflow-hidden"
                  >
                    <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${cert.color}`} />
                    <div className="flex items-start gap-3 pl-1">
                      <span className="text-2xl">{cert.icon}</span>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm group-hover:text-blue-400 transition-colors">
                          {cert.title}
                        </h4>
                        <p className="text-xs text-muted-foreground mt-0.5">{cert.org}</p>
                        <span className="text-xs font-medium text-blue-400 mt-1 inline-block">{cert.year}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Education */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center">
                <GraduationCap className="h-5 w-5 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold">Education</h3>
            </div>
            <div className="space-y-3">
              {education.map((edu, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="glass-card rounded-xl p-5 group"
                >
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-semibold text-sm">{edu.degree}</h4>
                    <span className="text-xs text-muted-foreground flex-shrink-0 ml-2">{edu.period}</span>
                  </div>
                  <p className="text-xs text-purple-400 mb-1">{edu.institution}</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">{edu.desc}</p>
                </motion.div>
              ))}

              {/* CV Link */}
              <motion.a
                href="https://drive.google.com/file/d/1CgiCAF7Vu6qtKUCbAJJVfiSftsMqvjx1/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.4 }}
                className="glass-card rounded-xl p-4 flex items-center justify-between group hover:border-purple-500/30 transition-all mt-3"
              >
                <span className="text-sm font-medium">View Full CV</span>
                <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-purple-400 transition-colors" />
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Work Experience */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-5xl mx-auto mt-8"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
              <Briefcase className="h-5 w-5 text-emerald-400" />
            </div>
            <h3 className="text-xl font-semibold">Work Experience</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {experience.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="glass-card rounded-xl p-4 group"
              >
                <h4 className="font-semibold text-sm">{exp.role}</h4>
                <p className="text-xs text-emerald-400 mt-0.5">{exp.company}</p>
                <p className="text-[11px] text-muted-foreground/70 mt-0.5">{exp.period}</p>
                <p className="text-xs text-muted-foreground leading-relaxed mt-2">{exp.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}