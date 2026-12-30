"use client";

import { useEffect, useRef, useState } from "react";
import { Users, MapPin, Building2 } from "lucide-react";
import { siteConfig } from "@/constants/site";

const stats = [
  { icon: Users, value: siteConfig.studentsTrained, suffix: "+", label: "Students Trained", color: "#D44500" },
  { icon: MapPin, value: siteConfig.chapters.length, suffix: "", label: "City Chapters", color: "#F07000" },
  { icon: Building2, value: siteConfig.incubators.length, suffix: "", label: "Incubation Partners", color: "#7c3aed" },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1500;
          const steps = 60;
          const increment = value / steps;
          let current = 0;
          const timer = setInterval(() => {
            current = Math.min(current + increment, value);
            setCount(Math.round(current));
            if (current >= value) clearInterval(timer);
          }, duration / steps);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="text-4xl md:text-5xl font-bold">
      {count}{suffix}
    </div>
  );
}

export function StatsSection() {
  return (
    <section className="py-20 bg-[#f8fafc] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-[#D44500]/3 via-transparent to-[#F07000]/3" />
      <div className="container-wide relative">
        <div className="grid sm:grid-cols-3 gap-8">
          {stats.map(({ icon: Icon, value, suffix, label, color }) => (
            <div key={label} className="text-center group">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-transform group-hover:scale-110"
                style={{ background: `${color}10`, border: `1px solid ${color}20` }}
              >
                <Icon className="w-7 h-7" style={{ color }} />
              </div>
              <div style={{ color }} className="font-bold">
                <AnimatedCounter value={value} suffix={suffix} />
              </div>
              <p className="text-[#64748b] text-sm mt-2 font-medium">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
