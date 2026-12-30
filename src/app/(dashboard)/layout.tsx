import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { DashboardSidebar } from "@/components/layout/dashboard-sidebar";
import { Navbar } from "@/components/layout/navbar";

// Private pages read the session and database on every request, never at build time.
export const dynamic = "force-dynamic";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login?callbackUrl=/dashboard");

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <Navbar />
      <div className="pt-18 md:flex">
        <DashboardSidebar />
        <main className="flex-1 md:ml-64 p-6">{children}</main>
      </div>
    </div>
  );
}
