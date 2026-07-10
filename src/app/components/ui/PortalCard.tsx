"use client";

import React from "react";
import Image from "next/image";

interface PortalCardProps {
  title: string;
  description: string;
  imageSrc: string;
  icon: React.ReactNode;
  actionElement?: React.ReactNode;
}

export default function PortalCard({
  title,
  description,
  imageSrc,
  icon,
  actionElement,
}: PortalCardProps) {
  return (
    <div className="bg-white rounded-[32px] border border-gray-100 shadow-[0_10px_30px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.05)] hover:border-[#FFCC00]/40 transition-all duration-300 overflow-hidden group flex flex-col justify-between">
      <div>
        {/* تصویر رندر شده با متریال Clay از کتابخانه ۳ */}
        <div className="h-52 w-full relative bg-gray-50 overflow-hidden">
          <Image
            src={imageSrc}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-w-768px) 100vw, 400px"
          />
        </div>
        {/* محتوای متنی و آیکون ثابت */}
        <div className="p-8">
          <div className="w-12 h-12 bg-gray-50 rounded-[16px] flex items-center justify-center mb-6 text-[#0F0F11] border border-gray-100 group-hover:bg-[#FFCC00] group-hover:border-transparent transition-all duration-300">
            {icon}
          </div>
          <h3 className="text-2xl font-black text-[#0F0F11] mb-3 tracking-tight">
            {title}
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
        </div>
      </div>
      {actionElement && <div className="px-8 pb-8">{actionElement}</div>}
    </div>
  );
}
