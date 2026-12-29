/**
 * Multi-layered atmospheric midnight clouds drifting gently across the sky.
 * Uses soft volumetric SVG cloud banks with turbulence displacement and
 * subtle moonlit edges so they feel organic without hurting mobile frame rates.
 */
export default function RealisticClouds() {
  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-[1]"
      aria-hidden="true"
    >
      {/* Hidden SVG filter for organic wispy cloud texture */}
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <defs>
          <filter id="midnight-cloud-soft" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.012 0.025"
              numOctaves="4"
              seed="7"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="38"
              xChannelSelector="R"
              yChannelSelector="G"
            />
            <feGaussianBlur stdDeviation="14" />
          </filter>

          <filter id="midnight-cloud-wisp" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.016 0.032"
              numOctaves="3"
              seed="19"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="28"
              xChannelSelector="R"
              yChannelSelector="G"
            />
            <feGaussianBlur stdDeviation="10" />
          </filter>
        </defs>
      </svg>

      {/* Upper high-altitude cloud bank */}
      <div className="cloud-drift-1 absolute -top-[4%] -left-[25%] w-[155%] h-[36vh] opacity-35 will-change-transform">
        <svg viewBox="0 0 1200 320" preserveAspectRatio="none" className="w-full h-full">
          <g filter="url(#midnight-cloud-soft)">
            <ellipse cx="260" cy="145" rx="220" ry="62" fill="rgba(26, 38, 68, 0.72)" />
            <ellipse cx="420" cy="120" rx="190" ry="54" fill="rgba(38, 54, 92, 0.6)" />
            <ellipse cx="590" cy="150" rx="240" ry="58" fill="rgba(20, 30, 56, 0.75)" />
            <ellipse cx="880" cy="130" rx="210" ry="52" fill="rgba(32, 46, 82, 0.62)" />
            <ellipse cx="1040" cy="155" rx="180" ry="48" fill="rgba(24, 34, 62, 0.7)" />
          </g>
        </svg>
      </div>

      {/* Mid-sky moonlit wispy cloud layer */}
      <div className="cloud-drift-2 absolute top-[24%] -left-[20%] w-[150%] h-[34vh] opacity-30 will-change-transform">
        <svg viewBox="0 0 1200 300" preserveAspectRatio="none" className="w-full h-full">
          <g filter="url(#midnight-cloud-wisp)">
            <ellipse cx="200" cy="150" rx="180" ry="45" fill="rgba(42, 58, 96, 0.45)" />
            <ellipse cx="360" cy="132" rx="150" ry="40" fill="rgba(64, 84, 130, 0.35)" />
            <ellipse cx="720" cy="165" rx="240" ry="55" fill="rgba(30, 44, 78, 0.55)" />
            <ellipse cx="890" cy="142" rx="170" ry="42" fill="rgba(56, 76, 120, 0.32)" />
          </g>
        </svg>
      </div>

      {/* Lower horizon mist / deep cloud bank */}
      <div className="cloud-drift-3 absolute bottom-[-6%] -left-[25%] w-[160%] h-[38vh] opacity-45 will-change-transform">
        <svg viewBox="0 0 1200 340" preserveAspectRatio="none" className="w-full h-full">
          <g filter="url(#midnight-cloud-soft)">
            <ellipse cx="190" cy="215" rx="260" ry="75" fill="rgba(16, 24, 48, 0.85)" />
            <ellipse cx="480" cy="230" rx="300" ry="82" fill="rgba(24, 34, 66, 0.78)" />
            <ellipse cx="790" cy="205" rx="270" ry="72" fill="rgba(18, 28, 56, 0.82)" />
            <ellipse cx="1050" cy="235" rx="240" ry="78" fill="rgba(14, 21, 42, 0.88)" />
          </g>
        </svg>
      </div>
    </div>
  );
}
