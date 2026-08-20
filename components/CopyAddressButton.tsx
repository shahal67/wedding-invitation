"use client";

import { useState } from "react";

export default function CopyAddressButton({ address }: { address: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button 
      onClick={handleCopy}
      className="px-8 py-3 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#2C2B29] border border-[#2C2B29] hover:bg-[#2C2B29] hover:text-white transition-colors text-center min-w-[160px]"
    >
      {copied ? "Copied!" : "Copy Address"}
    </button>
  );
}
