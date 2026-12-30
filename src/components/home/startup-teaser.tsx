import Link from "next/link";

const steps = [
  { title: "Blood sample", text: "A small sample is taken from the patient." },
  { title: "DNA sequencing", text: "A portable Oxford Nanopore MinION reads the DNA in it." },
  { title: "AI analysis", text: "Our software looks for organisms that can cause sepsis." },
  { title: "Report", text: "The aim is an answer within hours, to support the doctor's decision." },
];

export function StartupTeaser() {
  return (
    <section className="bg-gold text-ink">
      <div className="container-wide py-20">
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-5xl">Our research: finding sepsis sooner</h2>
          <p className="mt-5 text-lg">
            SepDX is our diagnostics spin-off. It is at the research stage and is not yet a
            medical product.
          </p>
        </div>
        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <li key={s.title} className="reveal border-t-4 border-ink pt-4">
              <h3 className="text-2xl">{s.title}</h3>
              <p className="mt-2 text-lg">{s.text}</p>
            </li>
          ))}
        </ol>
        <Link href="/startup" className="mt-10 inline-block font-bold text-lg underline underline-offset-4">Read about SepDX</Link>
      </div>
    </section>
  );
}
