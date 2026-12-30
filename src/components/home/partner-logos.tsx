import Image from "next/image";

const partners = [
  { name: "National Incubation Center Faisalabad", logo: "/nicf-logo.png" },
  { name: "Beaconhouse", logo: "/beaconhouse-logo.png" },
  { name: "Ignite National Technology Fund", logo: "/ignite-logo.png" },
  { name: "Founders Institute", logo: "/founders-institute-logo.png" },
  { name: "Tech Nation Pakistan", logo: "/tech-nation-pakistan-logo.png" },
  { name: "Fauji Fertilizer Company", logo: "/ffc-logo.png" },
  { name: "Chief Minister Punjab", logo: "/cm-logo.png" },
];

export function PartnerLogos() {
  return (
    <section className="bg-white">
      <div className="container-wide py-14">
        <h2 className="text-2xl">Incubators, partners and supporters</h2>
        <ul className="mt-6 grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-7 gap-x-6 gap-y-4 items-center">
          {partners.map(({ name, logo }) => (
            <li key={name} className="flex items-center justify-center h-28">
              <Image src={logo} alt={name} width={225} height={225} className="max-h-24 w-auto object-contain" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
