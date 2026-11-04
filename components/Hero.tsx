"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, BriefcaseBusiness, Linkedin, MapPin } from "lucide-react";

export default function Hero() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[92vh] items-center overflow-hidden pt-24"
    >
      <div className="absolute inset-0 cyber-grid opacity-50" />
      <div className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full bg-emerald-500/[0.07] blur-[120px]" />

      <div className="container relative z-10 mx-auto px-5 py-14 md:px-8 lg:py-20">
        <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="space-y-7"
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-4 py-2 text-sm text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Full-stack developer · Open to opportunities
            </div>

            <div>
              <p className="mb-3 text-lg text-muted-foreground">Hello, I&apos;m</p>
              <h1 className="max-w-3xl text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl xl:text-7xl">
                Tanveer
                <br />
                <span className="gradient-text">Ahmed.</span>
              </h1>
            </div>

            <div>
              <h2 className="text-xl font-medium text-foreground sm:text-2xl">
                Software Developer
              </h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
                I build dependable, scalable web applications—from clean
                backend APIs with <span className="text-emerald-300">ASP.NET Core and C#</span> to
                intuitive interfaces with <span className="text-emerald-300">React</span>.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <button
                onClick={() => scrollToSection("projects")}
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-emerald-500 px-5 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
              >
                View my work
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="inline-flex h-12 items-center rounded-xl border border-white/10 px-5 text-sm font-medium text-foreground transition-colors hover:border-emerald-400/40 hover:bg-white/[0.03]"
              >
                Get in touch
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-emerald-400" />
                Lahore, Pakistan
              </span>
              <span className="inline-flex items-center gap-2">
                <BriefcaseBusiness className="h-4 w-4 text-emerald-400" />
                7+ years of experience
              </span>
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.15, ease: "easeOut" }}
            className="mx-auto w-full max-w-[410px] lg:max-w-[460px]"
          >
            <div className="relative">
              <div className="absolute -inset-3 rounded-[2rem] border border-emerald-300/15" />
              <div className="absolute -inset-6 rounded-[2.4rem] border border-white/[0.04]" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-900 shadow-2xl shadow-black/40">
                <Image
                  src="/tanveer-ahmed.jpg"
                  alt="Tanveer Ahmed, full-stack software developer"
                  fill
                  priority
                  sizes="(max-width: 1024px) 85vw, 460px"
                  className="object-cover object-[center_24%]"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <button
        onClick={() => scrollToSection("about")}
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-muted-foreground transition-colors hover:text-emerald-300 md:block"
      >
        <ArrowDown className="h-5 w-5" />
      </button>
    </section>
  );
}
