import { DESTINATIONS } from "@/lib/data";

const ORIGIN = { x: 80, y: 300, label: "Addis Ababa" };
const ROUTE_COLORS = ["#D7A33B", "#E2613D", "#1C6E6E", "#D7A33B", "#E2613D"];

function quadPoint(
  p0: { x: number; y: number },
  pc: { x: number; y: number },
  p1: { x: number; y: number },
  t: number
) {
  const x = (1 - t) ** 2 * p0.x + 2 * (1 - t) * t * pc.x + t ** 2 * p1.x;
  const y = (1 - t) ** 2 * p0.y + 2 * (1 - t) * t * pc.y + t ** 2 * p1.y;
  const dx = 2 * (1 - t) * (pc.x - p0.x) + 2 * t * (p1.x - pc.x);
  const dy = 2 * (1 - t) * (pc.y - p0.y) + 2 * t * (p1.y - pc.y);
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
  return { x, y, angle };
}

export default function RouteMap({ className = "", destinations = DESTINATIONS }: { className?: string, destinations?: typeof DESTINATIONS }) {
  return (
    <svg
      viewBox="0 0 780 540"
      className={className}
      role="img"
      aria-label="Map of recruitment routes from Addis Ababa to Gulf countries"
    >
      {destinations.map((dest, i) => {
        const control = {
          x: (ORIGIN.x + dest.x) / 2 + 20,
          y: (ORIGIN.y + dest.y) / 2 - 70,
        };
        const path = `M ${ORIGIN.x} ${ORIGIN.y} Q ${control.x} ${control.y} ${dest.x} ${dest.y}`;
        const plane = quadPoint(ORIGIN, control, dest, 0.56);
        const color = ROUTE_COLORS[i % ROUTE_COLORS.length];

        return (
          <g key={dest.name}>
            <path
              d={path}
              fill="none"
              stroke={color}
              strokeWidth="2"
              strokeDasharray="2 10"
              strokeLinecap="round"
              opacity="0.85"
              className="animate-dash-flow"
            />
            <g transform={`translate(${plane.x} ${plane.y}) rotate(${plane.angle})`}>
              <path d="M -6 0 L 6 0 M 6 0 L 1 -4 M 6 0 L 1 4" stroke={color} strokeWidth="2" strokeLinecap="round" />
            </g>
            <circle cx={dest.x} cy={dest.y} r="5" fill={color} className="animate-pulse-soft" />
            <text
              x={dest.x + (dest.x > 700 ? -12 : 12)}
              y={dest.y + 4}
              textAnchor={dest.x > 700 ? "end" : "start"}
              fill="#FFFFFF"
              style={{ fontSize: "14px", fontWeight: 700, fontFamily: "var(--font-inter)" }}
            >
              {dest.name}
            </text>
          </g>
        );
      })}

      <circle cx={ORIGIN.x} cy={ORIGIN.y} r="16" fill="none" stroke="#F4B942" strokeWidth="1" opacity="0.4" />
      <circle cx={ORIGIN.x} cy={ORIGIN.y} r="6" fill="#F4B942" />
      <text
        x={ORIGIN.x}
        y={ORIGIN.y + 36}
        textAnchor="middle"
        fill="#FFFFFF"
        style={{ fontSize: "14px", fontWeight: 700, fontFamily: "var(--font-inter)" }}
      >
        Addis Ababa
      </text>
    </svg>
  );
}
