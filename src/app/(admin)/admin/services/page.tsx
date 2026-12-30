import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Plus, Edit, Briefcase } from "lucide-react";

const categoryLabels: Record<string, string> = {
  AI_AUTOMATION: "AI Automation",
  WEB_DEVELOPMENT: "Web Development",
  APP_DEVELOPMENT: "App Development",
  CONSULTING: "Consulting",
  OTHER: "Other",
};

export default async function AdminServicesPage() {
  const services = await prisma.service.findMany({
    orderBy: [{ featured: "desc" }, { order: "asc" }],
  });

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Services</h1>
          <p className="text-[#9ca3af] mt-1">{services.length} services</p>
        </div>
        <Link
          href="/admin/services/new"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#D44500] text-white text-sm font-semibold hover:bg-[#B83C00] transition-colors"
        >
          <Plus className="w-4 h-4" /> New Service
        </Link>
      </div>

      {services.length === 0 ? (
        <div className="rounded-xl border border-[#1f2937] bg-[#111827] py-16 text-center">
          <Briefcase className="w-12 h-12 text-[#374151] mx-auto mb-4" />
          <h3 className="text-white font-semibold mb-2">No services yet</h3>
          <Link href="/admin/services/new" className="text-sm text-[#D44500] hover:underline">
            Add your first service
          </Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service) => (
            <div key={service.id} className="rounded-xl border border-[#1f2937] bg-[#111827] p-5">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <span className="text-xs text-[#6b7280]">{categoryLabels[service.category]}</span>
                  {service.featured && (
                    <span className="ml-2 text-xs text-[#f59e0b] font-medium">★ Featured</span>
                  )}
                </div>
                <Link
                  href={`/admin/services/${service.id}`}
                  className="p-1.5 rounded-lg text-[#6b7280] hover:text-[#60a5fa] hover:bg-[#1f2937] transition-colors"
                >
                  <Edit className="w-4 h-4" />
                </Link>
              </div>
              <h3 className="font-semibold text-white mb-2">{service.title}</h3>
              <p className="text-xs text-[#9ca3af] leading-relaxed line-clamp-3">{service.description}</p>
              <p className="text-xs text-[#6b7280] mt-3">Order: {service.order}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
