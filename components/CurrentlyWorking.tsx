"use client";

import { motion } from "framer-motion";
import { Cpu, Building2, Laptop, Rocket, Zap } from "lucide-react";

const companies = [
  {
    name: "Mcode Technologies",
    role: "Software Developer",
    period: "Present",
    description:
      "Developing enterprise web applications and food delivery application reporting systems using ASP.NET Core Web API, C#, and React.",
    color: "from-purple-500 to-indigo-600",
    icon: Rocket,
  },
  {
    name: "Techgenix Solution",
    role: "Software Developer",
    period: "1.5 Years",
    description:
      "Designed and implemented robust backend services and full-stack features utilizing C#, Entity Framework Core, SQL Server, and React architecture.",
    color: "from-blue-500 to-cyan-600",
    icon: Laptop,
  },
  {
    name: "Code 5 Technologies",
    role: "Software Developer",
    period: "1 Year",
    description:
      "Built scalable web components and contributed to full-stack application development following formal education completion.",
    color: "from-emerald-500 to-teal-600",
    icon: Zap,
  },
];

export default function CurrentlyWorking() {
  return (
    <section className="relative py-12 md:py-16 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-purple-600/4 rounded-full blur-[100px]" />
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
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card text-sm font-medium text-emerald-400 mb-6"
          >
            <Building2 className="h-3.5 w-3.5" />
            Currently Engaged
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
            Where I&apos;m{" "}
            <span className="gradient-text">Working</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Building enterprise applications and scalable web solutions
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {companies.map((company, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="glass-card rounded-2xl p-6 group relative overflow-hidden"
            >
              <div
                className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${company.color} opacity-0 group-hover:opacity-100 transition-opacity`}
              />
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-emerald-300 transition-transform group-hover:scale-105">
                  <company.icon className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-base">{company.name}</h3>
                    <span className="text-xs text-muted-foreground flex-shrink-0 ml-2">
                      {company.period}
                    </span>
                  </div>
                  <p className="text-sm text-purple-400 font-medium mb-2">{company.role}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {company.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-10 max-w-2xl mx-auto text-center"
        >
          <div className="glass-card rounded-2xl p-5 inline-flex items-center gap-3">
            <Cpu className="h-4 w-4 text-purple-400" />
            <span className="text-sm text-muted-foreground">
              Specializing in <span className="text-purple-400 font-medium">ASP.NET Core Web API, C#, and React</span> development
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}