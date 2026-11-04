"use client";

import { motion } from "framer-motion";
import { Trophy, Sparkles } from "lucide-react";

const achievements = [
  "Developed Nexa ERP, a comprehensive enterprise resource planning software using ASP.NET Core Web API and React",
  "Engineered food delivery and restaurant reporting systems at Mcode Technologies with optimized SQL Server database architectures",
  "Built robust backend services, controllers, and Entity Framework Core repositories across multiple commercial projects",
  "Implemented advanced state management architectures using Redux, Redux-Saga, Formik, and Yup form validation",
  "Designed responsive frontend user interfaces using Tailwind CSS, CoreUI React templates, and Framer Motion",
  "Configured local development environments with Docker containers, ngrok network tunneling, and Kestrel endpoints",
  "Executed complex LINQ queries and data aggregation operations for high-performance reporting modules",
  "Full-stack software developer with professional experience spanning Mcode Technologies, Techgenix Solution, and Code 5 Technologies",
  "Completed a bachelor's degree in Information Technology with a strong foundation in software engineering principles",
  "Continually advancing technical expertise in modern full-stack web technologies and cloud system architecture",
];

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-12 md:py-16 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-amber-600/4 rounded-full blur-[100px]" />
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
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card text-sm font-medium text-amber-400 mb-6"
          >
            <Trophy className="h-3.5 w-3.5" />
            Achievements & Highlights
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
            Milestones &{" "}
            <span className="gradient-text-warm">Recognition</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Key accomplishments in my software engineering and development journey
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {achievements.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="glass-card rounded-xl p-5 flex items-start gap-4 group hover:border-purple-500/30 transition-all"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500/20 to-orange-500/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <Sparkles className="h-4 w-4 text-amber-400" />
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed group-hover:text-white/80 transition-colors">
                {item}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}