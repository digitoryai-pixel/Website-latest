"use client";

interface LogoProps {
  variant?: "dark" | "light" | "mono-white";
  showText?: boolean;
  className?: string;
  size?: number;
}

export default function Logo({
  variant = "dark",
  showText = true,
  className = "",
  size = 32,
}: LogoProps) {
  const orangeColor = "#E8692A";
  const navyColor = variant === "mono-white" ? "#ffffff" : "#1E2D4F";
  const textColor = variant === "light" ? "#1E2D4F" : variant === "mono-white" ? "#ffffff" : "#1E2D4F";

  // The Digitory "d" icon - pixel/block style from brand kit
  const iconSize = size;
  const unit = iconSize / 5;

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Icon Mark */}
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Top small block */}
        <rect x="12" y="2" width="8" height="8" rx="1" fill={orangeColor} />
        {/* Middle-right large block */}
        <rect x="18" y="10" width="16" height="16" rx="1" fill={orangeColor} />
        {/* Bottom-left block */}
        <rect x="4" y="18" width="16" height="16" rx="1" fill={orangeColor} />
        {/* Center cutout (negative space) */}
        <rect x="18" y="18" width="8" height="8" rx="1" fill={variant === "mono-white" ? "#1E2D4F" : variant === "dark" ? "#0a0f1a" : "#ffffff"} />
      </svg>

      {/* Wordmark */}
      {showText && (
        <span
          className="text-xl font-bold tracking-tight"
          style={{ color: textColor, fontFamily: "var(--font-sans)" }}
        >
          Digitory
        </span>
      )}
    </div>
  );
}
