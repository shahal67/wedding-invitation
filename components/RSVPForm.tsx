"use client";

import { useState } from "react";

export default function RSVPForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    
    // Simulate a network request (e.g. sending to an API route or Formspree)
    setTimeout(() => {
      setStatus("success");
    }, 1500);
  };

  if (status === "success") {
    return (
      <div className="w-full max-w-md bg-[#23211E] p-10 text-center border border-[#3C3A37]">
        <h3 className="font-cormorant-garamond text-3xl italic text-[#F7F5F0] mb-4">Thank You!</h3>
        <p className="text-[#9A958E] text-sm leading-relaxed">
          Your response has been received. We deeply appreciate it and can&apos;t wait to celebrate with you!
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md flex flex-col gap-8 text-left mt-4">
      <div className="flex flex-col gap-3">
        <label htmlFor="name" className="text-[10px] tracking-[0.2em] uppercase text-[#9A958E]">
          Full Name(s)
        </label>
        <input 
          type="text" 
          id="name"
          name="name"
          required
          className="bg-transparent border-b border-[#3C3A37] py-2 text-[#F7F5F0] focus:outline-none focus:border-[#F7F5F0] transition-colors placeholder:text-[#5C5955]"
          placeholder="Enter your name"
        />
      </div>
      
      <div className="flex flex-col gap-5">
        <span className="text-[10px] tracking-[0.2em] uppercase text-[#9A958E]">
          Will you be attending?
        </span>
        <div className="flex flex-col sm:flex-row gap-6">
          <label className="flex items-center gap-3 cursor-pointer group">
            <input type="radio" name="attendance" value="yes" required className="accent-[#F7F5F0] w-4 h-4 cursor-pointer" />
            <span className="text-sm text-[#E5E0D8] group-hover:text-[#F7F5F0] transition-colors">Joyfully Accept</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer group">
            <input type="radio" name="attendance" value="no" required className="accent-[#F7F5F0] w-4 h-4 cursor-pointer" />
            <span className="text-sm text-[#E5E0D8] group-hover:text-[#F7F5F0] transition-colors">Regretfully Decline</span>
          </label>
        </div>
      </div>

      <button 
        type="submit"
        disabled={status === "submitting"}
        className="mt-4 w-full px-10 py-4 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#1C1A17] bg-[#F7F5F0] hover:bg-[#E5E0D8] disabled:opacity-70 disabled:cursor-not-allowed transition-colors"
      >
        {status === "submitting" ? "Sending..." : "Send RSVP"}
      </button>
    </form>
  );
}
