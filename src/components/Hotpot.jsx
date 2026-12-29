/** A little bubbling two-flavour hotpot for the last page. */
export default function Hotpot() {
  return (
    <svg viewBox="0 0 160 110" className="relative z-10 w-36 shrink-0 landscape:hidden" role="img" aria-label="Hotpot">
      {[52, 80, 108].map((x, i) => (
        <path key={x} className="steam" style={{ animationDelay: `${i * 0.7}s` }}
          d={`M${x} 40 q-9 -9 0 -18 t0 -18`} fill="none" stroke="#e0f2fe" strokeWidth="3" strokeLinecap="round" />
      ))}
      <path d="M22 58 H138 C134 92 112 104 80 104 S26 92 22 58Z" fill="#b45309" />
      <ellipse cx="80" cy="58" rx="60" ry="17" fill="#fbbf24" />
      <ellipse cx="80" cy="58" rx="52" ry="12.5" fill="#fde68a" />
      <path d="M80 45.5 C48 46 28 52 28 58 S48 70 80 70.5 C68 62 92 54 80 45.5Z" fill="#dc2626" />
      <circle cx="52" cy="57" r="4" fill="#fef3c7" /><circle cx="66" cy="63" r="3" fill="#86efac" />
      <circle cx="102" cy="55" r="4.5" fill="#fff7ed" /><circle cx="115" cy="62" r="3.5" fill="#4ade80" />
      <path d="M70 84 c-5-6 3-12 10-5 c7-7 15-1 10 5 l-10 10z" fill="#fecdd3" />
    </svg>
  );
}
