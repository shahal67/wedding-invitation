"use client";

import { useRef } from "react";
import { motion, useScroll } from "framer-motion";

export default function Schedule() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track scroll progress within this container.
  // "start center" means animation starts when the top of container hits center of viewport.
  // "end center" means animation ends when bottom of container hits center of viewport.
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  return (
    <section id="schedule" className="relative w-full max-w-4xl mx-auto px-8 md:px-12 py-24 flex flex-col items-center">
      <p className="text-[10px] tracking-[0.4em] uppercase text-[#9A958E] mb-20 text-center">
        Order of the Day
      </p>

      <div ref={containerRef} className="relative w-full max-w-xl mx-auto">
        {/* Background faint line on the left */}
        <div className="absolute top-2 bottom-0 left-[16px] md:left-[24px] w-[1px] bg-[#E5E0D8]"></div>

        {/* Foreground animated filling line */}
        <motion.div
          style={{ scaleY: scrollYProgress }}
          className="absolute top-2 bottom-0 left-[16px] md:left-[24px] w-[2px] bg-[#B87A65] origin-top"
        />

        {/* Event 1 */}
        <div className="relative pl-[48px] md:pl-[64px] mb-16 w-full text-left flex flex-col items-start">
          <div className="absolute left-[12px] md:left-[20px] top-2 w-[9px] h-[9px] rounded-full bg-[#F7F5F0] border border-[#B87A65] z-10"></div>
          <span className="font-cormorant-garamond text-2xl md:text-3xl text-[#1C1A17] italic mb-2">10:30 AM</span>
          <h3 className="text-[#2C2B29] font-semibold text-lg md:text-xl mb-3 tracking-wide">Guest Arrival</h3>
          <p className="text-[#5C5955] text-sm leading-relaxed max-w-sm">
            Doors open at Cholakkal Auditorium, Thiruvegappura. Please be seated before the ceremony begins.
          </p>
        </div>

        {/* Event 2 */}
        <div className="relative pl-[48px] md:pl-[64px] mb-16 w-full text-left flex flex-col items-start">
          <div className="absolute left-[12px] md:left-[20px] top-2 w-[9px] h-[9px] rounded-full bg-[#F7F5F0] border border-[#B87A65] z-10"></div>
          <span className="font-cormorant-garamond text-2xl md:text-3xl text-[#1C1A17] italic mb-2">11:30 AM</span>
          <h3 className="text-[#2C2B29] font-semibold text-lg md:text-xl mb-3 tracking-wide">Nikkah Ceremony</h3>
          <p className="text-[#5C5955] text-sm leading-relaxed max-w-sm">
            The Nikkah is solemnised in the presence of both families, followed by duas and blessings.
          </p>
        </div>

        {/* Event 3 */}
        <div className="relative pl-[48px] md:pl-[64px] w-full text-left flex flex-col items-start">
          <div className="absolute left-[12px] md:left-[20px] top-2 w-[9px] h-[9px] rounded-full bg-[#F7F5F0] border border-[#B87A65] z-10"></div>
          <span className="font-cormorant-garamond text-2xl md:text-3xl text-[#1C1A17] italic mb-2">12:30 PM</span>
          <h3 className="text-[#2C2B29] font-semibold text-lg md:text-xl mb-3 tracking-wide">Lunch & Celebration</h3>
          <p className="text-[#5C5955] text-sm leading-relaxed max-w-sm">
            Lunch is served for all guests as we celebrate the beginning of our new life together.
          </p>
        </div>
      </div>
    </section>
  );
}
