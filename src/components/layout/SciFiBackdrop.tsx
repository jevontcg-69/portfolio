"use client";

export function SciFiBackdrop() {
  return (
    <div
      aria-hidden="true"
      data-platformer-ignore
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#060918]"
    >
      {/* Ambient radial sci-fi nebula glows */}
      <div
        className="absolute -top-40 left-1/2 -translate-x-1/2 h-[640px] w-[1100px] rounded-full opacity-35 blur-[120px]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(6,182,212,0.42) 0%, rgba(59,130,246,0.22) 45%, transparent 75%)",
        }}
      />
      <div
        className="absolute top-[42%] -left-48 h-[520px] w-[520px] rounded-full opacity-25 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(124,58,237,0.45) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute -bottom-40 -right-32 h-[580px] w-[620px] rounded-full opacity-25 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(16,185,129,0.35) 0%, rgba(14,165,233,0.18) 50%, transparent 75%)",
        }}
      />

      {/* Precision cyber-grid with radial vignette mask */}
      <div
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(56,189,248,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.28) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 85% 75% at 50% 35%, black 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 75% at 50% 35%, black 35%, transparent 100%)",
        }}
      />

      {/* Fine micro-dot matrix */}
      <div
        className="absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(148,163,184,0.45) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Subtle SVG circuit traces & HUD corner reticles */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.12]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="scifi-hex"
            width="120"
            height="104"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M30 0 L90 0 L120 52 L90 104 L30 104 L0 52 Z"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="0.6"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#scifi-hex)" opacity="0.35" />

        {/* Subtle horizontal HUD scan accent lines */}
        <line
          x1="0"
          y1="18%"
          x2="100%"
          y2="18%"
          stroke="rgba(56,189,248,0.25)"
          strokeWidth="1"
          strokeDasharray="6 14"
        />
        <line
          x1="0"
          y1="82%"
          x2="100%"
          y2="82%"
          stroke="rgba(167,139,250,0.22)"
          strokeWidth="1"
          strokeDasharray="4 18"
        />
      </svg>

      {/* Soft slow-moving top orbital beam (compositor-only CSS animation) */}
      <div
        className="absolute top-0 left-0 right-0 h-[1px] opacity-40"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(56,189,248,0.8) 50%, transparent 100%)",
        }}
      />
    </div>
  );
}
