// src/components/ui/Button.tsx
"use client";

import React from "react";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
}

export default function Button({
  children,
  variant = "primary",
  icon,
  iconPosition = "right",
  className = "",
  disabled,
  ...props
}: ButtonProps) {
  // ۱. قوانین ثابت طراحی: ارتفاع ۵۶ پیکسل (h-14) و ریclientYس ۲۰ پیکسل (rounded-[20px])
  const baseStyle =
    "h-14 px-6 rounded-[20px] font-semibold text-base transition-all duration-200 flex items-center justify-center gap-3 select-none outline-none";

  // ۲. مدیریت انواع حالت‌ها (Variants) بر اساس هویت بصری HiTaxi
  const variants: Record<ButtonVariant, string> = {
    primary:
      "bg-[#FFCC00] text-[#0F0F11] hover:bg-[#E6B800] active:scale-[0.98] shadow-[0_4px_20px_rgba(255,204,0,0.15)] disabled:bg-gray-200 disabled:text-gray-400 disabled:scale-100 disabled:shadow-none",
    secondary:
      "bg-[#0F0F11] text-white hover:bg-gray-800 active:scale-[0.98] shadow-[0_4px_20px_rgba(15,15,17,0.1)] disabled:bg-gray-200 disabled:text-gray-400",
    outline:
      "bg-transparent text-[#0F0F11] border-2 border-gray-200 hover:bg-gray-50 hover:border-gray-300 active:scale-[0.98] disabled:border-gray-100 disabled:text-gray-300",
    ghost:
      "bg-transparent text-[#0F0F11] hover:bg-gray-100 active:bg-gray-200 disabled:text-gray-300",
  };

  return (
    <button
      className={`${baseStyle} ${variants[variant]} ${className}`}
      disabled={disabled}
      {...props}
    >
      {icon && iconPosition === "left" && (
        <span className="flex-shrink-0">{icon}</span>
      )}
      <span>{children}</span>
      {icon && iconPosition === "right" && (
        <span className="flex-shrink-0">{icon}</span>
      )}
    </button>
  );
}
