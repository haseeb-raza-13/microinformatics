import Image from "next/image";
import Link from "next/link";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-sand px-4 py-12">
      <Link href="/" className="mb-8">
        <Image src="/micro-final.png" alt="Microinformatics home" width={461} height={158} className="h-20 w-auto" priority />
      </Link>
      <div className="w-full max-w-md">{children}</div>
    </main>
  );
}
