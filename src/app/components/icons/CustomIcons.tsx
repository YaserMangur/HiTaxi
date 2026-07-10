import React from "react";

interface IconProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
}

// استایل ثابت مشترک: 2px stroke, Rounded joints, soft custom look
const baseSvgClasses =
  "stroke-[#0F0F11] fill-none transition-colors duration-300";

export function TaxiIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={baseSvgClasses}
      {...props}
    >
      <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
      <circle cx="7" cy="17" r="2" className="fill-[#FFCC00]" />
      <circle cx="17" cy="17" r="2" className="fill-[#FFCC00]" />
      <path d="M6 10V8c0-.6.4-1 1-1h1c.6 0 1 .4 1 1v2M14 10V7" />
    </svg>
  );
}

export function UserPortalIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={baseSvgClasses}
      {...props}
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle
        cx="12"
        cy="7"
        r="4"
        className="group-hover:fill-[#FFCC00]/20 transition-all"
      />
    </svg>
  );
}
