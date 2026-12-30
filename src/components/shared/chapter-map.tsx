import { chapters } from "@/constants/programs";

const SCALE = 50;
// One degree of longitude is about 0.87 of a degree of latitude in Pakistan.
const place = (lat: number, lon: number) => ({
  x: (lon - 66) * 0.87 * SCALE + 20,
  y: (34.5 - lat) * SCALE + 20,
});

/** Chapters at their true relative positions. It is a diagram, not a border map. */
export function ChapterMap({ className }: { className?: string }) {
  const dots = chapters.map((c) => ({ ...c, ...place(c.lat, c.lon) }));
  const find = (city: string) => dots.find((d) => d.city === city)!;
  const hub = find("Faisalabad");

  return (
    <svg viewBox="0 0 500 550" role="img" aria-label="Microinformatics chapters in Islamabad, Lahore, Faisalabad and Karachi" className={className}>
      <defs>
        <pattern id="chapter-grid" width="25" height="25" patternUnits="userSpaceOnUse">
          <circle cx="12.5" cy="12.5" r="1.8" fill="#fff" opacity=".22" />
        </pattern>
      </defs>
      <rect width="500" height="550" fill="url(#chapter-grid)" />
      {dots.filter((d) => d !== hub).map((d) => {
        const dx = d.x - hub.x;
        const dy = d.y - hub.y;
        const bend = (s: number) =>
          `M${hub.x} ${hub.y}C${hub.x + dx * 0.33 - dy * 0.22 * s} ${hub.y + dy * 0.33 + dx * 0.22 * s} ${hub.x + dx * 0.67 + dy * 0.22 * s} ${hub.y + dy * 0.67 - dx * 0.22 * s} ${d.x} ${d.y}`;
        return (
          <g key={d.city} fill="none" strokeWidth="5" strokeLinecap="round">
            <path d={bend(1)} stroke="#E8C010" />
            <path d={bend(-1)} stroke="#E06000" />
          </g>
        );
      })}
      {dots.map((d, i) => {
        const left = d.city === "Faisalabad";
        return (
          <g key={d.city}>
            <circle cx={d.x} cy={d.y} r="12" fill="#E8C010" className="chapter-pulse" style={{ animationDelay: `${i * 0.6}s` }} />
            <circle cx={d.x} cy={d.y} r="11" fill="#fff" stroke="#E06000" strokeWidth="5" />
            <text
              x={d.x + (left ? -24 : 24)}
              y={d.y + 7}
              textAnchor={left ? "end" : "start"}
              fill="#fff"
              className="font-display font-bold"
              fontSize="22"
            >
              {d.city}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
