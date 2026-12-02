const PETAL_SPECS = [
  { left: "6%", delay: "0s", dur: "11s", size: 22, fill: "#f59e0b", rot: 14 },
  { left: "14%", delay: "2.4s", dur: "13s", size: 18, fill: "#fb7185", rot: -20 },
  { left: "23%", delay: "1.1s", dur: "10s", size: 24, fill: "#fbbf24", rot: 35 },
  { left: "32%", delay: "4.2s", dur: "14s", size: 17, fill: "#e11d48", rot: -12 },
  { left: "41%", delay: "0.7s", dur: "12s", size: 20, fill: "#f59e0b", rot: 25 },
  { left: "52%", delay: "3.1s", dur: "11.5s", size: 22, fill: "#fb7185", rot: -30 },
  { left: "63%", delay: "1.8s", dur: "13.5s", size: 19, fill: "#fbbf24", rot: 18 },
  { left: "72%", delay: "4.8s", dur: "10.5s", size: 23, fill: "#be123c", rot: -18 },
  { left: "81%", delay: "0.4s", dur: "12.5s", size: 18, fill: "#f59e0b", rot: 28 },
  { left: "90%", delay: "2.9s", dur: "11s", size: 21, fill: "#fb7185", rot: -22 },
  { left: "95%", delay: "5.2s", dur: "14s", size: 16, fill: "#fbbf24", rot: 10 },
  { left: "47%", delay: "6.1s", dur: "12.8s", size: 20, fill: "#e11d48", rot: 40 },
];

export default function Petals() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {PETAL_SPECS.map((petal, idx) => (
        <svg
          key={idx}
          viewBox="0 0 32 32"
          width={petal.size}
          height={petal.size}
          className="animate-petal-fall absolute -top-10 opacity-0"
          style={{
            left: petal.left,
            animationDelay: petal.delay,
            animationDuration: petal.dur,
          }}
        >
          {/* Organic marigold / rose petal silhouette with inner vein */}
          <g transform={`rotate(${petal.rot} 16 16)`}>
            <path
              d="M16 3 C23 7, 27 16, 22 24 C19 28, 13 28, 10 24 C5 16, 9 7, 16 3 Z"
              fill={petal.fill}
              fillOpacity="0.62"
            />
            <path
              d="M16 6 C16.5 13, 16.5 19, 16 25"
              stroke="#fffbeb"
              strokeOpacity="0.45"
              strokeWidth="1"
              strokeLinecap="round"
            />
          </g>
        </svg>
      ))}
    </div>
  );
}
