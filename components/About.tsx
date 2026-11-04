"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Brain,
  Cpu,
  Sparkles,
  ArrowRight,
  Code2,
  Database,
  Bot,
  Clock,
  MapPin,
} from "lucide-react";

function Counter({ end, suffix = "", label }: { end: number; suffix?: string; label: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1800;
    const step = Math.ceil(end / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, end]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-3xl md:text-4xl font-bold gradient-text tabular-nums">
        {count}
        {suffix}
      </div>
      <div className="text-sm text-muted-foreground mt-1">{label}</div>
    </div>
  );
}

function AnimatedCounter({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix: string;
  label: string;
}) {
  return <Counter end={value} suffix={suffix} label={label} />;
}

const expertiseAreas = [
  {
    icon: Bot,
    title: "Backend Engineering",
    description: "ASP.NET Core Web API, C#, Entity Framework Core, Clean Architecture, Repository Pattern",
    gradient: "from-violet-500 to-purple-600",
    bgGradient: "from-violet-500/10 to-purple-600/5",
  },
  {
    icon: Brain,
    title: "Frontend Development",
    description: "React.js, Redux, Redux-Saga, CoreUI, Formik, Yup, Responsive UI design",
    gradient: "from-blue-500 to-cyan-600",
    bgGradient: "from-blue-500/10 to-cyan-600/5",
  },
  {
    icon: Code2,
    title: "Full-Stack Architecture",
    description: "End-to-end enterprise web application development, RESTful APIs, JWT Authentication",
    gradient: "from-emerald-500 to-teal-600",
    bgGradient: "from-emerald-500/10 to-teal-600/5",
  },
  {
    icon: Database,
    title: "Database & Tooling",
    description: "Microsoft SQL Server, Complex LINQ Queries, Docker Desktop, GitHub Desktop, ngrok",
    gradient: "from-orange-500 to-red-500",
    bgGradient: "from-orange-500/10 to-red-500/5",
  },
];

const journey = [
  {
    year: "Present",
    title: "Software Developer @ Mcode Technologies",
    desc: "Developing food delivery application reporting systems and optimizing complex backend analytics modules.",
  },
  {
    year: "Experience",
    title: "Software Developer @ Techgenix Solution",
    desc: "Engineered scalable enterprise applications and ERP systems utilizing ASP.NET Core Web API and React for 1.5 years.",
  },
  {
    year: "Experience",
    title: "Software Developer @ Code 5 Technologies",
    desc: "Designed and maintained robust backend APIs and MVC applications using .NET Framework and C# for 1 year.",
  },
  {
    year: "2023",
    title: "BSIT @ University Of Lahore",
    desc: "Completed formal education in Information Technology with a strong foundation in software engineering.",
  },
];

const techMarquee = [
  "C#", "ASP.NET Core", "Entity Framework Core", "LINQ", "SQL Server", "React.js",
  "Redux", "Redux-Saga", "CoreUI", "TypeScript", "JavaScript", "Clean Architecture",
  "Docker", "Git", "Postman", "HTML5", "CSS3", "RESTful APIs",
];

export default function About() {
  return (
    <section id="about" className="relative py-12 md:py-16 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-[100px]" />
        <div className="dot-pattern absolute inset-0 opacity-40" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-9 md:mb-10"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card text-sm font-medium text-purple-400 mb-6"
          >
            <Sparkles className="h-3.5 w-3.5" />
            About Me
          </motion.div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 tracking-tight">
            Building Robust{" "}
            <span className="gradient-text">Full-Stack Solutions</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            I&apos;m a Full Stack Software Developer specializing in building high-performance 
            enterprise applications with modern backend architectures and reactive user interfaces.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
          {/* Intro Card - spans 2 cols */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-2 glass-card rounded-2xl p-6 md:p-8 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl group-hover:bg-purple-500/20 transition-colors" />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center">
                  <Cpu className="h-5 w-5 text-purple-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Tanveer Ahmed</h3>
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    <MapPin className="h-3 w-3" /> Lahore, Pakistan
                  </p>
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                Full-Stack Software Developer with <span className="text-purple-400 font-semibold">7+ years</span> of
                professional experience specializing in robust backend engineering using <span className="text-purple-400 font-semibold">ASP.NET Core Web API, C#, Entity Framework Core</span>, 
                and modern frontend development using <span className="text-purple-400 font-semibold">React, Redux, and Redux-Saga</span>. 
                Experienced in architecting enterprise resource planning systems like <span className="text-purple-400 font-semibold">Nexa ERP</span> and food delivery analytics reporting modules.
              </p>
            </div>
          </motion.div>

          {/* Stats Cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass-card rounded-2xl p-6 flex flex-col justify-center"
          >
            <AnimatedCounter value={7} suffix="+" label="Years Experience" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="glass-card rounded-2xl p-6 flex flex-col justify-center"
          >
            <AnimatedCounter value={20} suffix="+" label="Enterprise Projects" />
          </motion.div>

          {/* Expertise cards - 2 cols each */}
          {expertiseAreas.map((area, i) => (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
              className="lg:col-span-2 glass-card rounded-2xl p-6 group"
            >
              <div className="flex items-start gap-4">
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${area.bgGradient} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}
                >
                  <area.icon className="h-6 w-6 text-purple-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-lg mb-1">{area.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {area.description}
                  </p>
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground/30 group-hover:text-purple-400 group-hover:translate-x-1 transition-all flex-shrink-0 mt-1" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Journey Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-9 max-w-6xl mx-auto"
        >
          <div className="glass-card rounded-2xl p-6 md:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                <Clock className="h-5 w-5 text-blue-400" />
              </div>
              <h3 className="font-semibold text-lg">My Professional Journey</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-fr">
              {journey.map((item, i) => (
                <div key={i} className="relative pl-6 border-l border-purple-500/20 hover:border-purple-500/50 transition-colors group">
                  <div className="absolute left-0 top-0 w-2.5 h-2.5 -translate-x-1/2 rounded-full bg-purple-500/30 border border-purple-500/50 group-hover:bg-purple-500 group-hover:shadow-[0_0_12px_rgba(168,85,247,0.5)] transition-all" />
                  <span className="text-xs font-semibold text-purple-400 tracking-wide">{item.year}</span>
                  <h4 className="font-medium text-sm mt-1">{item.title}</h4>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Tech Marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-9 max-w-6xl mx-auto"
        >
          <p className="text-center text-sm text-muted-foreground mb-4">Technologies I work with</p>
          <div className="relative overflow-hidden glass-card rounded-2xl py-5">
            <motion.div
              className="flex gap-6 px-6"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            >
              {[...techMarquee, ...techMarquee].map((tech, i) => (
                <span
                  key={i}
                  className="text-sm font-medium text-muted-foreground hover:text-purple-400 transition-colors whitespace-nowrap flex-shrink-0"
                >
                  {tech}
                </span>
              ))}
            </motion.div>
            {/* Fade edges */}
            <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#0a0a14] to-transparent pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#0a0a14] to-transparent pointer-events-none" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}