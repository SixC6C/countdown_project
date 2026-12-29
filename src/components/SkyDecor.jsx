/** Crescent moon and the occasional shooting star. */
export default function SkyDecor({ moon = true }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-[1] overflow-hidden" aria-hidden="true">
      {moon && <div className="absolute right-6 top-14 h-11 w-11 rounded-full"
        style={{ boxShadow: '-11px 8px 0 0 #fef3c7', filter: 'drop-shadow(0 0 14px rgba(253,230,138,0.7))' }} />}
      <span className="shooting-star" style={{ top: '14%', left: '4%', animationDelay: '2s' }} />
      <span className="shooting-star" style={{ top: '38%', left: '38%', animationDelay: '6.5s' }} />
    </div>
  );
}
