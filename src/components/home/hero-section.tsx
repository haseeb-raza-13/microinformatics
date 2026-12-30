"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play, Dna, Brain, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";

const floatingIcons = [
  { icon: Dna, label: "Bioinformatics", color: "#F07000", delay: 0, x: "-15%", y: "20%" },
  { icon: Brain, label: "AI", color: "#D44500", delay: 0.3, x: "110%", y: "15%" },
  { icon: BarChart3, label: "Data Science", color: "#7c3aed", delay: 0.6, x: "105%", y: "60%" },
];

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-white">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#D44500 1px, transparent 1px), linear-gradient(90deg, #D44500 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Gradient orbs */}
      <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-[#D44500]/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-20 right-1/4 w-[400px] h-[400px] bg-[#F07000]/5 rounded-full blur-[120px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-[#F5B800]/3 rounded-full blur-[100px]" />

      {/* Floating icons */}
      {floatingIcons.map(({ icon: Icon, label, color, delay, x, y }) => (
        <motion.div
          key={label}
          className="absolute hidden lg:flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/80 backdrop-blur-sm border border-[#e2e8f0] shadow-sm"
          style={{ left: x, top: y }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay, duration: 0.6 }}
        >
          <Icon className="w-5 h-5" style={{ color }} />
          <span className="text-sm font-medium text-[#334155]">{label}</span>
        </motion.div>
      ))}

      <div className="container-wide relative z-10 pt-20 pb-16">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#D44500]/10 border border-[#D44500]/20 text-[#D44500] text-sm font-medium mb-8"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="w-2 h-2 rounded-full bg-[#D44500] animate-pulse" />
            Incubated at NIC Faisalabad & BIC
          </motion.div>

          {/* Headline */}
          <motion.h1
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#0f172a] leading-[1.1] mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            Advancing{" "}
            <span className="gradient-text">Science</span>
            {" "}Through{" "}
            <span className="gradient-text">Data & AI</span>
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            className="text-lg md:text-xl text-[#64748b] max-w-2xl mx-auto mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            World-class training in Data Science, AI & Bioinformatics.
            Pioneering next-generation sepsis diagnostics. Building the future of intelligent automation.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <Button variant="gradient" size="lg" asChild className="group">
              <Link href="/courses">
                Explore Courses
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild className="group">
              <Link href="/startup">
                <Play className="w-4 h-4 text-[#F07000]" />
                Our Startup Story
              </Link>
            </Button>
          </motion.div>

          {/* Stats strip */}
          <motion.div
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            {[
              { value: "500+", label: "Students Trained" },
              { value: "4", label: "Subject Domains" },
              { value: "2", label: "Incubation Centers" },
              { value: "4", label: "City Chapters" },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <div className="text-2xl md:text-3xl font-bold gradient-text">{value}</div>
                <div className="text-xs text-[#94a3b8] mt-1">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <span className="text-xs text-[#94a3b8]">Scroll to explore</span>
        <motion.div
          className="w-5 h-8 rounded-full border border-[#cbd5e1] flex items-start justify-center p-1"
          animate={{ y: [0, 4, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <div className="w-1 h-1.5 rounded-full bg-[#D44500]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
