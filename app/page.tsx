import Image from "next/image";
import Schedule from "@/components/Schedule";
import CopyAddressButton from "@/components/CopyAddressButton";
import CountdownTimer from "@/components/CountdownTimer";
import RSVPForm from "@/components/RSVPForm";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#FCFBF8] overflow-hidden text-[#2C2B29]">
      <div 
        className="fixed inset-0 z-0 opacity-60 mix-blend-multiply pointer-events-none"
        style={{ backgroundImage: "url('/floral-bg.jpg')", backgroundSize: '400px', backgroundRepeat: 'repeat' }}
      />
      
      {/* Navigation Bar */}
      <header className="absolute top-0 left-0 w-full flex items-center justify-between px-8 md:px-12 py-8 z-50">
        <div className="font-cormorant-garamond text-3xl italic text-[#2C2B29]">
          K & A
        </div>
        <nav className="flex items-center gap-8">
          <a href="#schedule" className="text-[10px] font-medium tracking-[0.25em] uppercase text-[#7A7571] hover:text-[#2C2B29] transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[1px] after:bg-[#2C2B29] hover:after:w-full after:transition-all after:duration-300">
            Schedule
          </a>
          <a href="#details" className="text-[10px] font-medium tracking-[0.25em] uppercase text-[#7A7571] hover:text-[#2C2B29] transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[1px] after:bg-[#2C2B29] hover:after:w-full after:transition-all after:duration-300">
            Details
          </a>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="relative flex min-h-screen flex-col items-center justify-center pt-24 px-4 w-full max-w-5xl mx-auto">
        <p className="text-[8px] sm:text-[9px] md:text-[11px] tracking-[0.4em] uppercase text-[#9A958E] mb-4 sm:mb-6 text-center">
          Together with their families
        </p>

        <h1 className="font-cormorant-garamond text-[50px] sm:text-[70px] md:text-[90px] leading-[1.1] text-[#1C1A17] text-center italic mb-6 sm:mb-8">
          Kenz & Afrooz Shahana
        </h1>

        <div className="w-[1px] h-10 sm:h-12 bg-[#B87A65] mb-6 sm:mb-8 opacity-80"></div>

        <p className="text-[8px] sm:text-[9px] md:text-[10px] tracking-[0.3em] uppercase text-[#9A958E] mb-4 sm:mb-6 text-center max-w-[300px] sm:max-w-none">
          Invite you to join our Nikkah ceremony on
        </p>

        <p className="font-cormorant-garamond text-[18px] sm:text-[20px] md:text-[24px] text-[#2C2B29] mb-3 sm:mb-4 text-center">
          Thursday, August 27, 2026 &bull; 11:30 AM
        </p>

        <p className="text-[8px] sm:text-[9px] md:text-[10px] tracking-[0.2em] uppercase text-[#5C5955] text-center">
          Cholakkal Auditorium, Thiruvegappura
        </p>
      </main>

      {/* Story Section */}
      <section className="relative w-full max-w-6xl mx-auto px-8 md:px-12 py-24 flex flex-col md:flex-row items-center gap-12 md:gap-20">
        <div className="w-full md:w-1/2 relative h-[500px] md:h-[700px] overflow-hidden rounded-t-full shadow-lg">
          <Image
            src="/couple.jpg"
            alt="Couple"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover hover:scale-105 transition-transform duration-1000 ease-in-out"
          />
        </div>

        <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left">
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#9A958E] mb-4">
            Our Journey
          </p>
          <h2 className="font-cormorant-garamond text-5xl md:text-6xl text-[#1C1A17] italic mb-8">
            How it all began
          </h2>

          <div className="w-[1px] h-12 bg-[#B87A65] mb-8 md:hidden opacity-80"></div>

          <p className="text-[#5C5955] leading-loose text-sm md:text-base tracking-wide mb-10 max-w-lg">
            It started with a simple hello, and somehow became our favorite story. Along the way came endless conversations, unforgettable memories, laughter, and a love we never imagined we&apos;d find.

            Today, we&apos;re grateful for every moment that brought us here — and excited for everything that lies ahead.
          </p>

          <button className="text-[10px] font-medium tracking-[0.25em] uppercase text-[#7A7571] hover:text-[#2C2B29] transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[1px] after:bg-[#2C2B29] hover:after:w-full after:transition-all after:duration-300">
            Read More
          </button>
        </div>
      </section>

      <Schedule />

      {/* Details / Location Section */}
      <section id="details" className="relative w-full max-w-6xl mx-auto px-8 md:px-12 py-24 flex flex-col md:flex-row gap-16 md:gap-24">
        {/* Left Column */}
        <div className="flex-1 flex flex-col">
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#9A958E] mb-4">
            The Nikkah
          </p>
          <div className="w-full h-[1px] bg-[#E5E0D8] mb-10"></div>

          <h2 className="font-cormorant-garamond text-4xl md:text-5xl text-[#1C1A17] mb-6">
            Cholakkal Auditorium
          </h2>

          <p className="text-[#5C5955] text-sm md:text-base leading-relaxed mb-10 max-w-sm">
            Thursday, 27 August 2026 at 11:30 AM.<br />
            Thiruvegappura, Kerala. Lunch will be served after the ceremony.
          </p>

          <a 
            href="https://maps.google.com/?q=Cholakkal+Auditorium,+Thiruvegappura,+Kerala" 
            target="_blank" 
            rel="noopener noreferrer"
            className="self-start text-[10px] font-semibold tracking-[0.2em] uppercase text-[#2C2B29] border-b border-[#2C2B29] pb-1 hover:text-[#B87A65] hover:border-[#B87A65] transition-colors"
          >
            View on Map
          </a>
        </div>

        {/* Right Column */}
        <div className="flex-1 flex flex-col">
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#9A958E] mb-4">
            Getting There
          </p>
          <div className="w-full h-[1px] bg-[#E5E0D8] mb-10"></div>

          <h2 className="font-cormorant-garamond text-4xl md:text-5xl text-[#1C1A17] mb-6">
            Thiruvegappura
          </h2>

          <p className="text-[#5C5955] text-sm md:text-base leading-relaxed mb-10 max-w-md">
            The auditorium is in Thiruvegappura, Palakkad district, with parking available on site. Nearest railway station: Pattambi. Nearest airport: Calicut International.
          </p>

          <a 
            href="https://maps.google.com/?q=Cholakkal+Auditorium,+Thiruvegappura,+Kerala" 
            target="_blank" 
            rel="noopener noreferrer"
            className="self-start text-[10px] font-semibold tracking-[0.2em] uppercase text-[#2C2B29] border-b border-[#2C2B29] pb-1 hover:text-[#B87A65] hover:border-[#B87A65] transition-colors"
          >
            Get Directions
          </a>
        </div>
      </section>

      {/* Map Section */}
      <section className="relative w-full max-w-6xl mx-auto px-8 md:px-12 pb-24 flex flex-col items-center">
        <p className="text-[10px] tracking-[0.4em] uppercase text-[#9A958E] mb-16 text-center">
          Find Your Way
        </p>

        <div className="w-full flex flex-col md:flex-row gap-12 md:gap-20 items-center">
          {/* Map Left Side */}
          <div className="w-full md:w-1/2 h-[400px] md:h-[500px] bg-[#E5E0D8] relative overflow-hidden">
            <iframe
              src="https://maps.google.com/maps?q=Cholakkal%20Auditorium,%20Thiruvegappura&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full opacity-90"
            ></iframe>
          </div>

          {/* Details Right Side */}
          <div className="w-full md:w-1/2 flex flex-col items-start text-left">
            <h2 className="font-cormorant-garamond text-4xl md:text-5xl text-[#1C1A17] italic mb-6">
              Cholakkal Auditorium
            </h2>
            
            <p className="text-[#5C5955] text-sm md:text-base leading-relaxed mb-10">
              Koppam - Valanchery Road<br />
              Opposite GUP School<br />
              Thiruvegappura, Koppam<br />
              Kerala 679304, India
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <CopyAddressButton address="Cholakkal Auditorium, Koppam - Valanchery Road, Opposite GUP School, Thiruvegappura, Koppam, Kerala 679304, India" />
              <a 
                href="https://maps.google.com/?q=Cholakkal+Auditorium,+Thiruvegappura,+Kerala" 
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#F7F5F0] bg-[#1C1A17] border border-[#1C1A17] hover:bg-[#3C3A37] transition-colors text-center flex items-center justify-center min-w-[160px]"
              >
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </section>

      <CountdownTimer />

      {/* RSVP Section */}
      <section id="rsvp" className="w-full bg-[#1C1A17] text-[#F7F5F0] py-32 px-8 flex flex-col items-center justify-center text-center">
        <p className="text-[10px] tracking-[0.4em] uppercase text-[#9A958E] mb-6">
          Be our guest
        </p>
        <h2 className="font-cormorant-garamond text-5xl md:text-7xl italic mb-8">
          Kindly RSVP
        </h2>
        <p className="text-[#9A958E] text-sm md:text-base leading-relaxed mb-10 max-w-md">
          We would be absolutely thrilled to have you join us. Please let us know if you can make it by July 27th, 2026.
        </p>
        <RSVPForm />
      </section>

      {/* Footer */}
      <footer className="w-full bg-[#1C1A17] py-12 flex flex-col items-center justify-center border-t border-[#2C2B29]">
        <div className="font-cormorant-garamond text-2xl italic text-[#F7F5F0] mb-4">
          K & A
        </div>
        <p className="text-[9px] tracking-[0.2em] uppercase text-[#9A958E]">
          We look forward to celebrating with you
        </p>
      </footer>
    </div>
  );
}
