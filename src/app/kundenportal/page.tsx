// src/app/kundenportal/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function BookingPage() {
  const [isLoggedIn] = useState(false); // در واقعیت این مقدار را از AuthContext می‌خوانیم
  const router = useRouter();

  const handleBooking = () => {
    if (!isLoggedIn) {
      // اگر وارد نشده بود، هدایت به صفحه ورود
      router.push("/login?redirect=/kundenportal");
    } else {
      // ادامه فرآیند رزرو
      alert("سفارش با موفقیت ثبت شد!");
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-16 px-6">
      <h1 className="text-3xl font-black mb-8">Fahrt buchen</h1>
      <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-4">
        <input
          type="text"
          placeholder="Abholort"
          className="w-full p-4 border rounded-xl"
        />
        <input
          type="text"
          placeholder="Zielort"
          className="w-full p-4 border rounded-xl"
        />
        <button
          onClick={handleBooking}
          className="w-full bg-[#FFCC00] py-4 rounded-xl font-bold hover:bg-yellow-400 transition"
        >
          Jetzt buchen
        </button>
      </div>
    </div>
  );
}
