"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, FileText, ExternalLink, Download } from "lucide-react";

const experience = [
  {
    title: "Software Developer",
    company: "Mcode Technologies",
    period: "2022 – 2026",
    desc: "Built reporting modules and backend services for food delivery analytics, processing 50,000+ daily order records. Improved reporting query performance by 45%.",
  },
  {
    title: "Software Developer",
    company: "Techgenix Solution",
    period: "2019 – 2022",
    desc: "Developed enterprise applications and ERP modules with ASP.NET Core and React, supporting 5,000+ active users.",
  },
  {
    title: "Software Developer",
    company: "Code 5 Technologies",
    period: "Earlier",
    desc: "Designed and maintained 15+ production backend APIs and .NET MVC applications, and optimized SQL procedures for core transactional modules.",
  },
];

const education = [
  {
    degree: "Bachelor of Science in Information Technology",
    institution: "The University of Lahore",
    period: "Completed 2023",
    desc: "Graduated in 2023 with a CGPA of 3.2 / 4.0.",
  },
];

export default function Resume() {
  return (
    <section id="resume" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/4 rounded-full blur-[120px]" />
        <div className="dot-pattern absolute inset-0 opacity-30" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card text-sm font-medium text-purple-400 mb-6"
          >
            <FileText className="h-3.5 w-3.5" />
            Resume
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
            Experience &{" "}
            <span className="gradient-text">Education</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-6">
            My professional journey and academic background
          </p>
          <motion.a
            href="/Tanveer-Ahmed-Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl glass-card hover:border-purple-500/30 text-sm font-medium transition-all"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            View CV in new tab
          </motion.a>
          <a
            href="/Tanveer-Ahmed-Resume.pdf"
            download="Tanveer-Ahmed-Resume.pdf"
            className="ml-3 inline-flex items-center gap-2 rounded-xl border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:border-emerald-500/40 hover:bg-emerald-500/5"
          >
            <Download className="h-3.5 w-3.5" />
            Download CV
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-12 max-w-5xl overflow-hidden rounded-2xl border border-border bg-white shadow-xl"
        >
          <iframe
            src="/Tanveer-Ahmed-Resume.pdf#view=FitH"
            title="Tanveer Ahmed resume"
            className="h-[75vh] min-h-[600px] w-full"
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Experience */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center">
                <Briefcase className="h-5 w-5 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold">Work Experience</h3>
            </div>

            <div className="space-y-4">
              {experience.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="glass-card rounded-xl p-5 group"
                >
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-semibold">{item.title}</h4>
                    <span className="text-xs text-muted-foreground flex-shrink-0 ml-2">{item.period}</span>
                  </div>
                  <p className="text-sm text-purple-400 mb-2">{item.company}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Education */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                <GraduationCap className="h-5 w-5 text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold">Education</h3>
            </div>

            <div className="space-y-4">
              {education.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="glass-card rounded-xl p-5 group"
                >
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-semibold">{item.degree}</h4>
                    <span className="text-xs text-muted-foreground flex-shrink-0 ml-2">{item.period}</span>
                  </div>
                  <p className="text-sm text-blue-400 mb-2">{item.institution}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}