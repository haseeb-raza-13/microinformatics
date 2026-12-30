import { prisma } from "@/lib/prisma";
import { formatDateShort } from "@/lib/utils";

// shortcut: only the newest 200 are listed, add page links when there are more users than that.
const LIMIT = 200;

export default async function AdminUsersPage() {
  const [total, users] = await Promise.all([
    prisma.user.count(),
    prisma.user.findMany({
      take: LIMIT,
      orderBy: { createdAt: "desc" },
      select: { id: true, name: true, email: true, role: true, createdAt: true, _count: { select: { enrollments: true } } },
    }),
  ]);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink">Users</h1>
        <p className="text-muted mt-1">
          {total} total users{total > users.length && `, showing the newest ${users.length}`}
        </p>
      </div>

      <div className="rounded-xl border border-[#1f2937] bg-[#111827] overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[#1f2937] text-[#9ca3af] text-xs uppercase tracking-wider">
              <th className="text-left px-5 py-3">User</th>
              <th className="text-left px-4 py-3">Role</th>
              <th className="text-right px-4 py-3">Enrollments</th>
              <th className="text-right px-5 py-3">Joined</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1f2937]">
            {users.map((user) => (
              <tr key={user.id}>
                <td className="px-5 py-4">
                  <p className="font-medium text-white">{user.name}</p>
                  <p className="text-xs text-[#9ca3af] mt-0.5">{user.email}</p>
                </td>
                <td className="px-4 py-4 text-[#9ca3af]">{user.role}</td>
                <td className="px-4 py-4 text-right text-[#9ca3af]">{user._count.enrollments}</td>
                <td className="px-5 py-4 text-right text-xs text-[#9ca3af] whitespace-nowrap">{formatDateShort(user.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
