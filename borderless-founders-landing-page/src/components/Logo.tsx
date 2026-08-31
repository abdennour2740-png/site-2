/**
 * Logo Components — BF monogram badge and Hero logo with orbits.
 * All SVG uses inline gold gradients. Orbit rings are clipped
 * to prevent horizontal overflow on mobile screens.
 */

export function LogoBadge({ size = 48 }: { size?: number }) {
  return (
    <div
      className="logo-badge shrink-0"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <div
        className="relative flex items-center justify-center rounded-full"
        style={{
          width: size,
          height: size,
          background:
            "linear-gradient(135deg, rgba(212,175,55,0.12) 0%, rgba(10,13,20,0.9) 50%, rgba(212,175,55,0.08) 100%)",
          border: "1.5px solid rgba(212,175,55,0.35)",
        }}
      >
        <svg
          width={size * 0.58}
          height={size * 0.58}
          viewBox="0 0 40 40"
          fill="none"
        >
          <circle cx="16" cy="16" r="11" stroke="url(#goldGradNav)" strokeWidth="0.8" opacity="0.5" />
          <ellipse cx="16" cy="16" rx="5" ry="11" stroke="url(#goldGradNav)" strokeWidth="0.5" opacity="0.4" />
          <path d="M5 16h22" stroke="url(#goldGradNav)" strokeWidth="0.5" opacity="0.4" />
          <text x="8" y="28" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="900" fontSize="18" fill="url(#goldGradNav)">B</text>
          <text x="22" y="28" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="900" fontSize="18" fill="url(#goldGradNav)">F</text>
          <path d="M18 10 L25 7 L32 5 L28 8 L24 10 L18 10Z" fill="url(#goldGradNav)" opacity="0.7" />
          <path d="M20 12 L27 9 L34 7 L30 10 L26 12 L20 12Z" fill="url(#goldGradNav)" opacity="0.5" />
          <circle cx="33" cy="10" r="1.2" fill="#F3E5AB" className="sparkle" />
          <defs>
            <linearGradient id="goldGradNav" x1="0" y1="0" x2="40" y2="40">
              <stop offset="0%" stopColor="#D4AF37" />
              <stop offset="45%" stopColor="#F3E5AB" />
              <stop offset="70%" stopColor="#EAB308" />
              <stop offset="100%" stopColor="#D4AF37" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

export function HeroLogo() {
  return (
    // overflow-hidden on outer wrapper prevents orbit rings from causing horizontal scroll
    <div className="mx-auto mb-8 overflow-hidden px-8 py-8">
      <div
        className="hero-globe-luxury relative mx-auto flex h-36 w-36 items-center justify-center sm:h-44 sm:w-44 lg:h-52 lg:w-52"
        aria-hidden="true"
      >
        {/* Outer ring */}
        <div className="absolute inset-0 rounded-full border-[1.5px] border-gold/30" />

        {/* Orbit rings — contained within overflow-hidden parent */}
        <div className="orbit-ring absolute inset-[-12px] rounded-full border border-dashed border-gold/10" />
        <div className="orbit-ring-reverse absolute inset-[-24px] rounded-full border border-dashed border-gold/[0.06]" />

        {/* Inner glow */}
        <div className="absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.12)_0%,transparent_70%)]" />

        {/* Main circle with BF monogram */}
        <div
          className="relative flex h-28 w-28 items-center justify-center rounded-full sm:h-36 sm:w-36 lg:h-40 lg:w-40"
          style={{
            background:
              "linear-gradient(135deg, rgba(212,175,55,0.08) 0%, #0A0D14 40%, rgba(212,175,55,0.05) 100%)",
            border: "2px solid rgba(212,175,55,0.4)",
            boxShadow:
              "0 0 60px rgba(212,175,55,0.15), inset 0 0 40px rgba(212,175,55,0.05)",
          }}
        >
          <svg
            className="h-16 w-16 sm:h-20 sm:w-20 lg:h-24 lg:w-24"
            viewBox="0 0 80 80"
            fill="none"
          >
            <circle cx="32" cy="30" r="20" stroke="url(#heroGold)" strokeWidth="1" opacity="0.4" />
            <ellipse cx="32" cy="30" rx="9" ry="20" stroke="url(#heroGold)" strokeWidth="0.7" opacity="0.3" />
            <path d="M12 30h40" stroke="url(#heroGold)" strokeWidth="0.7" opacity="0.3" />
            <path d="M12 22h40" stroke="url(#heroGold)" strokeWidth="0.4" opacity="0.2" />
            <path d="M12 38h40" stroke="url(#heroGold)" strokeWidth="0.4" opacity="0.2" />
            <text x="14" y="58" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="900" fontSize="32" fill="url(#heroGold)">B</text>
            <text x="42" y="58" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="900" fontSize="32" fill="url(#heroGold)">F</text>
            <path d="M34 18 L48 12 L62 8 L54 14 L46 18 L34 18Z" fill="url(#heroGold)" opacity="0.6" />
            <path d="M36 22 L50 16 L66 11 L58 17 L50 22 L36 22Z" fill="url(#heroGold)" opacity="0.4" />
            <circle cx="64" cy="16" r="2.5" fill="#F3E5AB" className="sparkle" />
            <circle cx="58" cy="10" r="1.2" fill="#F3E5AB" className="sparkle" style={{ animationDelay: "0.5s" }} />
            <defs>
              <linearGradient id="heroGold" x1="0" y1="0" x2="80" y2="80">
                <stop offset="0%" stopColor="#D4AF37" />
                <stop offset="40%" stopColor="#F3E5AB" />
                <stop offset="65%" stopColor="#EAB308" />
                <stop offset="100%" stopColor="#D4AF37" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
    </div>
  );
}
