export default function ThreadDivider() {
  return (
    <div className="mx-auto my-4 w-full max-w-2xl px-6" aria-hidden="true">
      <svg viewBox="0 0 720 36" className="h-auto w-full overflow-visible">
        {/* Soft golden shadow thread */}
        <path
          d="M 10 18 Q 55 4, 100 18 T 190 18 T 280 18 T 360 18 T 440 18 T 530 18 T 620 18 T 710 18"
          fill="none"
          stroke="#f59e0b"
          strokeOpacity="0.32"
          strokeWidth="4"
          strokeLinecap="round"
        />

        {/* Animated stitched maroon running seam */}
        <path
          d="M 10 18 Q 55 4, 100 18 T 190 18 T 280 18 T 360 18 T 440 18 T 530 18 T 620 18 T 710 18"
          fill="none"
          stroke="#9f1239"
          strokeWidth="2"
          strokeDasharray="8 6"
          strokeLinecap="round"
          className="animate-thread-dash"
        />

        {/* Delicate gold cross-stitch nodes along the wave */}
        {[100, 190, 280, 440, 530, 620].map((cx) => (
          <g key={cx} transform={`translate(${cx}, 18)`}>
            <circle r="3" fill="#fffbeb" stroke="#d97706" strokeWidth="1.5" />
          </g>
        ))}

        {/* Central lotus diamond embroidery medallion */}
        <g transform="translate(360, 18)">
          <path
            d="M 0 -10 L 10 0 L 0 10 L -10 0 Z"
            fill="#fffbeb"
            stroke="#9f1239"
            strokeWidth="1.8"
          />
          <circle r="3.5" fill="#f59e0b" />
        </g>
      </svg>
    </div>
  );
}
