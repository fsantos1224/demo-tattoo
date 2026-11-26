import Image from 'next/image';
import Link from 'next/link';

export default function PortfolioSection() {
  return (
    <section id="portfolio" className="relative py-24 lg:py-32 border-b border-white/10 bg-[#121213] overflow-hidden">
      {/* Floating Dragon on Left Edge */}
      <div className="absolute -left-20 top-1/4 w-[220px] sm:w-[280px] lg:w-[360px] pointer-events-none z-10 opacity-75 select-none">
        <Image
          src="/images/floating-dragon.png"
          alt=""
          width={372}
          height={800}
          className="w-full h-auto drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)]"
        />
      </div>

      {/* Floating Razor on Right Edge */}
      <div className="absolute -right-10 bottom-10 w-[140px] sm:w-[180px] lg:w-[220px] pointer-events-none z-10 opacity-60 select-none">
        <Image
          src="/images/floating-razor.svg"
          alt=""
          width={205}
          height={338}
          className="w-full h-auto drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-2.5 h-2.5 rounded-full bg-[#F8133C]" />
              <span className="text-xs sm:text-sm font-black tracking-[0.2em] uppercase text-neutral-400">
                LATEST WORKS
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white uppercase tracking-tight mb-6 leading-[1.05]">
              TAKE A LOOK AT OUR TATTOO PORTFOLIO
            </h2>
            <p className="text-base sm:text-lg text-neutral-400 leading-relaxed mb-10 max-w-lg">
              Magna nisl egestas amet netus lectus malesuada diam et ullamcorper et in urna maecenas praesent ut vitae tempus sollicitudin pharetra ipsum molestie urna scelerisque.
            </p>
            <Link
              href="#portfolio"
              className="inline-block bg-[#F8133C] hover:bg-[#d90e32] text-white font-extrabold text-sm uppercase tracking-widest px-9 py-5 transition duration-200 shadow-xl shadow-[#F8133C]/20"
            >
              Browse portfolio
            </Link>
          </div>

          {/* Right Main Showcase Image */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative border-2 border-white/15 p-3 bg-neutral-900/60 backdrop-blur-sm max-w-[480px] w-full shadow-2xl">
              <div className="relative aspect-[485/531] overflow-hidden bg-black">
                <Image
                  src="/images/portfolio-main.png"
                  alt="Tattoo Portfolio Feature"
                  width={485}
                  height={531}
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
