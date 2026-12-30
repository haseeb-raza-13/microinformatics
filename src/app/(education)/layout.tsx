import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export default function EducationLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="pt-18">{children}</main>
      <Footer />
    </>
  );
}
