export default function ServiceIcon({
  name,
  className = "size-8",
}: {
  name: string;
  className?: string;
}) {
  if (name === "shears") {
    return (
      <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
        <circle cx="12" cy="29" r="5" fill="none" stroke="#9f1239" strokeWidth="2.2" />
        <circle cx="28" cy="29" r="5" fill="none" stroke="#9f1239" strokeWidth="2.2" />
        <path
          d="M15 25 L27 7 M25 25 L13 7"
          stroke="#b45309"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="20" cy="17" r="2" fill="#f59e0b" />
      </svg>
    );
  }

  if (name === "mannequin") {
    return (
      <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
        <path
          d="M15 8 L20 11 L25 8 L24 17 L30 33 Q20 36 10 33 L16 17 Z"
          fill="#9f1239"
          fillOpacity="0.14"
          stroke="#9f1239"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M16 17 Q20 19 24 17" stroke="#f59e0b" strokeWidth="2" fill="none" />
        <path d="M20 4 V8" stroke="#b45309" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  if (name === "lace") {
    return (
      <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
        <path
          d="M6 20 Q13 10 20 20 T34 20"
          fill="none"
          stroke="#9f1239"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M6 27 Q13 17 20 27 T34 27"
          fill="none"
          stroke="#f59e0b"
          strokeWidth="2"
          strokeDasharray="3 3"
          strokeLinecap="round"
        />
        <circle cx="13" cy="14" r="2" fill="#f59e0b" />
        <circle cx="27" cy="14" r="2" fill="#f59e0b" />
      </svg>
    );
  }

  // Default: Needle & Spool
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect x="14" y="10" width="12" height="20" rx="2" fill="#f59e0b" fillOpacity="0.3" stroke="#b45309" strokeWidth="1.8" />
      <path d="M12 10 H28 M12 30 H28" stroke="#9f1239" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M8 31 L32 7" stroke="#9f1239" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="30" cy="9" r="1.5" fill="#fffbeb" stroke="#9f1239" strokeWidth="1.2" />
    </svg>
  );
}
