import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ServiceForm } from "@/components/admin/service-form";

interface PageProps { params: Promise<{ id: string }> }

export default async function EditServicePage({ params }: PageProps) {
  const { id } = await params;
  const service = await prisma.service.findUnique({ where: { id } });
  if (!service) notFound();

  return (
    <ServiceForm
      service={{
        id: service.id,
        title: service.title,
        description: service.description,
        longDescription: service.longDescription,
        category: service.category,
        featured: service.featured,
        order: service.order,
      }}
    />
  );
}
