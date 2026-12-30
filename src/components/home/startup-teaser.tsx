import Link from "next/link";
import { ArrowRight, Dna, Cpu, FlaskConical } from "lucide-react";

const pipeline = [
  { icon: FlaskConical, label: "Blood Sample", color: "#ef4444" },
  { icon: Dna, label: "MinION Sequencing", color: "#f59e0b" },
  { icon: Cpu, label: "AI Analysis", color: "#D44500" },
  { label: "Diagnosis", color: "#F07000", emoji: "✓" },
];

export function StartupTeaser() {
  return (
    <section className="py-24 bg-[#f8fafc] relative overflow-hidden">
      <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-[#F07000]/3 to-transparent" />
      <div className="container-wide relative">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F07000]/10 border border-[#F07000]/20 text-[#F07000] text-sm font-medium mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F07000] animate-pulse" />
              Our Research Startup
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0f172a] mb-4 leading-tight">
              Diagnosing Sepsis with{" "}
              <span className="text-[#F07000]">Next-Gen Sequencing</span>
            </h2>
            <p className="text-[#64748b] leading-relaxed mb-6">
              Our portable diagnostic device uses Oxford Nanopore MinION technology to sequence
              DNA from blood samples in real-time — then our AI pipelines identify sepsis-causing
              pathogens within hours instead of days.
            </p>

            <div className="flex items-center gap-3 mb-8">
              <div className="px-3 py-1.5 rounded-lg bg-white border border-[#e2e8f0] text-xs font-medium text-[#64748b]">
                NIC Faisalabad
              </div>
              <div className="px-3 py-1.5 rounded-lg bg-white border border-[#e2e8f0] text-xs font-medium text-[#64748b]">
                BIC
              </div>
            </div>

            <Link
              href="/startup"
              className="inline-flex items-center gap-2 text-[#F07000] font-semibold hover:gap-3 transition-all duration-200"
            >
              Learn more about our research <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Pipeline Visualization */}
          <div className="relative">
            <div className="bg-white rounded-2xl border border-[#e2e8f0] shadow-sm p-6 md:p-8">
              <p className="text-xs font-semibold text-[#94a3b8] uppercase tracking-wider mb-6">
                Diagnostic Pipeline
              </p>
              <div className="space-y-4">
                {pipeline.map(({ icon: Icon, label, color, emoji }, i) => (
                  <div key={label}>
                    <div className="flex items-center gap-4">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 font-bold"
                        style={{ background: `${color}15`, border: `1px solid ${color}25`, color }}
                      >
                        {Icon ? <Icon className="w-5 h-5" /> : <span className="text-lg">{emoji}</span>}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-[#334155]">{label}</span>
                          <span className="text-xs text-[#94a3b8]">Step {i + 1}</span>
                        </div>
                        <div className="mt-1.5 h-1 bg-[#e2e8f0] rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-1000"
                            style={{ width: "100%", background: color }}
                          />
                        </div>
                      </div>
                    </div>
                    {i < pipeline.length - 1 && (
                      <div className="ml-5 mt-1 w-0.5 h-4 bg-[#e2e8f0]" />
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-[#e2e8f0]">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#F07000] animate-pulse" />
                  <span className="text-xs text-[#94a3b8]">
                    Powered by Oxford Nanopore Technology + ML/DL
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
