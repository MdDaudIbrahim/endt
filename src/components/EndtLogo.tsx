import React from "react";
import logoImage from "../assets/images/LOGO white PNG.png";

interface EndtLogoProps {
  className?: string;
  showText?: boolean;
  textColor?: string;
  size?: number; // width and height of the emblem
}

export default function EndtLogo({
  className = "",
  showText = false,
  textColor = "text-white",
  size = 80,
}: EndtLogoProps) {
  return (
    <div className={`flex items-center gap-4 ${className} select-none`}>
      <img
        src={logoImage}
        alt="ENDT logo"
        width={size}
        height={size}
        className="flex-shrink-0 object-contain"
        draggable={false}
      />

      {/* Styled Brand Typography to match Balenciaga/Zara style bold geometric text */}
      {showText && (
        <span
          className={`font-nexa font-black text-3xl sm:text-4xl tracking-[-0.02em] uppercase ${textColor}`}
          style={{ fontFamily: '"Nexa Bold", "Nexa Heavy", "Nexa", sans-serif', fontWeight: 900 }}
        >
          ENDT
        </span>
      )}
    </div>
  );
}
