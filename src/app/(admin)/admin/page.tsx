import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import {
  Users, BookOpen, GraduationCap, DollarSign,
  MessageSquare, FileText, Briefcase, ArrowRight, TrendingUp
} from "lucide-react";
import { formatCurrency, formatDateShort } from "@/lib/utils";

export default async function AdminDashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session) return null;

  const [
    totalUsers,
    totalCourses,
    publishedCourses,
    totalEnrollments,
    revenueData,
    totalInquiries,
    newInquiries,
    publishedPosts,
    recentEnrollments,
    recentInquiries,
  ] = await Promise.all([
    prisma.user.count(),
    prisma.course.count(),
    prisma.course.count({ where: { status: "PUBLISHED" } }),
    prisma.enrollment.count(),
    prisma.enrollment.aggregate({ _sum: { paidAmount: true }, where: { status: { not: "REFUNDED" } } }),
    prisma.inquiry.count(),
    prisma.inquiry.count({ where: { status: "NEW" } }),
    prisma.blogPost.count({ where: { status: "PUBLISHED" } }),
    prisma.enrollment.findMany({
      take: 5,
      orderBy: { enrolledAt: "desc" },
      include: {
        user: { select: { name: true, email: true } },
        course: { select: { title: true } },
      },
    }),
    prisma.inquiry.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      where: { status: "NEW" },
    }),
  ]);

  const totalRevenue = revenueData._sum.paidAmount ?? 0;

  const stats = [
    { label: "Total Users", value: totalUsers, icon: Users, color: "#D44500", href: "/admin/users" },
    { label: "Courses", value: `${publishedCourses}/${totalCourses}`, icon: BookOpen, color: "#F07000", href: "/admin/courses", sub: "published" },
    { label: "Enrollments", value: totalEnrollments, icon: GraduationCap, color: "#7c3aed", href: "/admin/enrollments" },
    { label: "Revenue", value: formatCurrency(totalRevenue), icon: DollarSign, color: "#f59e0b", href: "/admin/enrollments" },
    { label: "Inquiries", value: totalInquiries, icon: MessageSquare, color: "#ef4444", href: "/admin/inquiries", badge: newInquiries > 0 ? newInquiries : undefined },
    { label: "Blog Posts", value: publishedPosts, icon: FileText, color: "#D44500", href: "/admin/blog", sub: "published" },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-ink">Admin Dashboard</h1>
        <p className="text-muted mt-1">Welcome back, {session.user.name}</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {stats.map(({ label, value, icon: Icon, color, href, badge, sub }) => (
          <Link key={label} href={href}>
            <div className="rounded-xl border border-[#1f2937] bg-[#111827] p-5 hover:border-[#D44500]/30 transition-all group">
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: `${color}15`, border: `1px solid ${color}25` }}>
                  <Icon className="w-5 h-5" style={{ color }} />
                </div>
                {badge !== undefined && (
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-[#ef4444]/20 text-[#ef4444]">
                    {badge} new
                  </span>
                )}
              </div>
              <div className="text-2xl font-bold text-white">{value}</div>
              <div className="flex items-center gap-1 mt-1">
                <span className="text-xs text-[#6b7280]">{label}</span>
                {sub && <span className="text-xs text-[#9ca3af]">· {sub}</span>}
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Recent enrollments */}
        <div className="rounded-xl border border-[#1f2937] bg-[#111827] p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-[#D44500]" /> Recent Enrollments
            </h2>
            <Link href="/admin/enrollments" className="text-xs text-[#D44500] hover:text-[#60a5fa] flex items-center gap-1">
              View all <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {recentEnrollments.length === 0 ? (
              <p className="text-sm text-[#6b7280] text-center py-4">No enrollments yet</p>
            ) : (
              recentEnrollments.map((e) => (
                <div key={e.id} className="flex items-center gap-3 py-2 border-b border-[#1f2937] last:border-0">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">{e.user.name}</p>
                    <p className="text-xs text-[#9ca3af] truncate">{e.course.title}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs text-[#F07000] font-medium">{formatCurrency(e.paidAmount)}</p>
                    <p className="text-xs text-[#6b7280]">{formatDateShort(e.enrolledAt)}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* New inquiries */}
        <div className="rounded-xl border border-[#1f2937] bg-[#111827] p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-white flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-[#ef4444]" /> New Inquiries
            </h2>
            <Link href="/admin/inquiries" className="text-xs text-[#D44500] hover:text-[#60a5fa] flex items-center gap-1">
              View all <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {recentInquiries.length === 0 ? (
              <p className="text-sm text-[#6b7280] text-center py-4">No new inquiries</p>
            ) : (
              recentInquiries.map((inq) => (
                <div key={inq.id} className="py-2 border-b border-[#1f2937] last:border-0">
                  <div className="flex items-center justify-between mb-0.5">
                    <p className="text-sm font-medium text-white">{inq.name}</p>
                    <p className="text-xs text-[#6b7280]">{formatDateShort(inq.createdAt)}</p>
                  </div>
                  <p className="text-xs text-[#9ca3af] truncate">{inq.subject}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div>
        <h2 className="font-bold text-ink mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: "New Course", href: "/admin/courses/new", icon: BookOpen, color: "#F07000" },
            { label: "New Blog Post", href: "/admin/blog/new", icon: FileText, color: "#D44500" },
            { label: "New Service", href: "/admin/services/new", icon: Briefcase, color: "#7c3aed" },
            { label: "New Team Member", href: "/admin/team/new", icon: Users, color: "#f59e0b" },
          ].map(({ label, href, icon: Icon, color }) => (
            <Link key={label} href={href}>
              <div className="rounded-xl border border-[#1f2937] bg-[#0a0f1e] p-4 hover:border-[#D44500]/30 transition-all text-center group">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-2"
                  style={{ background: `${color}15`, border: `1px solid ${color}25` }}>
                  <Icon className="w-5 h-5" style={{ color }} />
                </div>
                <p className="text-sm font-medium text-white group-hover:text-[#60a5fa] transition-colors">{label}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
