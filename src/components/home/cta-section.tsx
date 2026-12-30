import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden bg-white">
      <div className="absolute inset-0 bg-gradient-to-br from-[#D44500]/5 via-white to-[#F07000]/5" />
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-[#D44500]/8 to-[#F07000]/8 rounded-full blur-3xl" />
      </div>

      <div className="container-wide relative text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D44500]/10 border border-[#D44500]/20 text-[#D44500] text-sm font-medium mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-[#D44500] animate-pulse" />
          Join the community
        </div>

        <h2 className="text-4xl md:text-5xl font-bold text-[#0f172a] mb-6 leading-tight">
          Ready to Transform Your{" "}
          <span className="gradient-text">Career in Science & Tech?</span>
        </h2>

        <p className="text-lg text-[#64748b] max-w-2xl mx-auto mb-10">
          Whether you want to master data science, understand bioinformatics, or build AI-powered products —
          Microinformatics has the courses, mentorship, and community to get you there.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button variant="gradient" size="xl" asChild className="group">
            <Link href="/courses">
              Start Learning Today
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
          <Button variant="outline" size="xl" asChild>
            <Link href="/contact">
              <MessageCircle className="w-5 h-5" />
              Talk to an Expert
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
