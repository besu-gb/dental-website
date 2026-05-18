"use client";
import { useState } from "react";
import Link from "next/link";
import { Phone, X, MessageCircle, Calendar } from "lucide-react";

export default function FloatingActions() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Action items */}
      {open && (
        <div className="flex flex-col gap-3 items-end">
          <a
            href="tel:+15551234567"
            className="flex items-center gap-3 bg-white text-[#0A1628] font-semibold px-5 py-3 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-0.5 border border-gray-100"
          >
            <Phone size={18} className="text-[#00C9A7]" />
            <span className="text-sm">Call Us Now</span>
          </a>
          <Link
            href="/book"
            className="flex items-center gap-3 bg-[#0A1628] text-white font-semibold px-5 py-3 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-0.5"
          >
            <Calendar size={18} className="text-[#00C9A7]" />
            <span className="text-sm">Book Appointment</span>
          </Link>
          <Link
            href="/contact"
            className="flex items-center gap-3 bg-white text-[#0A1628] font-semibold px-5 py-3 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-0.5 border border-gray-100"
          >
            <MessageCircle size={18} className="text-[#00C9A7]" />
            <span className="text-sm">Send a Message</span>
          </Link>
        </div>
      )}

      {/* Main FAB */}
      <button
        onClick={() => setOpen(!open)}
        className="w-14 h-14 rounded-2xl bg-[#00C9A7] text-[#0A1628] flex items-center justify-center fab-shadow hover:bg-[#00E5C0] transition-all duration-300 hover:scale-110 animate-pulse-mint"
        aria-label="Quick actions"
      >
        {open ? <X size={22} /> : <Phone size={22} />}
      </button>
    </div>
  );
}
