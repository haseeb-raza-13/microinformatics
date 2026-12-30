import Image from "next/image";

const partners = [
  { name: "NIC Faisalabad", logo: "/nicf-logo.png" },
  { name: "Beaconhouse", logo: "/beaconhouse-logo.png" },
  { name: "IGNITE", logo: "/ignite-logo.png" },
  { name: "Founders Institute", logo: "/founders-institute-logo.png" },
  { name: "Tech Nation Pakistan", logo: "/tech-nation-pakistan-logo.png" },
  { name: "FFC", logo: "/ffc-logo.png" },
  { name: "CM Punjab", logo: "/cm-logo.png" },
];

export function PartnerLogos() {
  return (
    <section className="py-14 bg-white border-y border-[#e2e8f0]">
      <div className="container-wide">
        <p className="text-center text-xs font-semibold text-[#94a3b8] uppercase tracking-widest mb-8">
          Backed, Incubated & Recognized By
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {partners.map(({ name, logo }) => (
            <div
              key={name}
              className="group flex items-center justify-center h-10 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
              title={name}
            >
              <Image
                src={logo}
                alt={name}
                width={120}
                height={40}
                className="h-8 w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
