import Link from "next/link";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white relative overflow-hidden px-4">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(#D44500 1px, transparent 1px), linear-gradient(90deg, #D44500 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#D44500]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[300px] bg-[#F07000]/5 rounded-full blur-3xl" />
      </div>

      {/* Logo */}
      <Link href="/" className="flex items-center gap-2 mb-8 relative z-10">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#D44500] to-[#F07000] flex items-center justify-center shadow-lg">
          <span className="text-white font-bold text-lg">M</span>
        </div>
        <span className="text-[#0f172a] font-bold text-xl">Microinformatics</span>
      </Link>

      <div className="relative z-10 w-full max-w-md">{children}</div>

      <p className="relative z-10 mt-8 text-xs text-[#94a3b8]">
        © {new Date().getFullYear()} Microinformatics. All rights reserved.
      </p>
    </div>
  );
}
