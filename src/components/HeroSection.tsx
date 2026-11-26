import Image from 'next/image';
import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-12 pb-24 md:pt-16 md:pb-32 border-b border-white/10">
      {/* Decorative background grid and lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-neutral-900/40 via-[#121213] to-[#121213] pointer-events-none" />

      {/* Floating Tattoo Machine Background Graphic */}
      <div className="absolute right-[-60px] top-[10%] lg:right-[4%] lg:top-[12%] w-[260px] sm:w-[320px] md:w-[420px] lg:w-[480px] pointer-events-none z-10 opacity-70 lg:opacity-90 select-none transition-transform duration-700 hover:rotate-3">
        <Image
          src="/images/floating-tattoo-machine.svg"
          alt="Tattoo Machine"
          width={480}
          height={650}
          className="w-full h-auto drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
          priority
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        {/* Top Tagline */}
        <div className="mb-6 inline-flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#F8133C] animate-pulse" />
          <span className="text-xs sm:text-sm font-black tracking-[0.25em] uppercase text-neutral-400">
            WE ARE AN INDIE TATTOO STUDIO IN LOS ANGELES, CA
          </span>
        </div>

        {/* Hero Logo - Custom Mantena 2001 Tattoo Studio (WebP) */}
        <div className="max-w-[340px] sm:max-w-[480px] md:max-w-[620px] mb-8">
          <Image
            src="/images/hero-logo-mantena.webp"
            alt="Mantena 2001 Tattoo Studio"
            width={626}
            height={481}
            className="w-full h-auto object-contain drop-shadow-[0_15px_35px_rgba(248,19,60,0.25)]"
            priority
          />
        </div>

        {/* Description Text */}
        <p className="max-w-2xl text-base sm:text-lg text-neutral-400 leading-relaxed mb-10 font-normal">
          Magna nisl egestas amet netus lectus malesuada diam et ullamcorper et inurna maecenas praesent ut vitae tempus sollicitudin pharetra ipsum molestie scelerisque aliquam vitae magna.
        </p>

        {/* CTA Actions */}
        <div className="flex flex-wrap items-center gap-4 sm:gap-6 mb-16 sm:mb-24">
          <Link
            href="#contact"
            className="bg-[#F8133C] hover:bg-[#d90e32] text-white font-extrabold text-sm uppercase tracking-widest px-9 py-5 transition duration-200 shadow-xl shadow-[#F8133C]/25"
          >
            Book now
          </Link>
          <Link
            href="#about"
            className="border border-white/20 hover:border-white text-white font-extrabold text-sm uppercase tracking-widest px-9 py-5 bg-transparent hover:bg-white/5 transition duration-200"
          >
            About our studio
          </Link>
        </div>

        {/* Highlights Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-10 border-t border-white/10 max-w-4xl">
          <div className="flex items-start gap-5">
            <div className="shrink-0 w-16 h-16 bg-white/5 border border-white/10 flex items-center justify-center p-3">
              <Image
                src="/images/icon-artists.svg"
                alt="Professional Tattoo Artists"
                width={50}
                height={50}
                className="w-10 h-10 object-contain"
              />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase text-white mb-2 tracking-wide">
                PROFESSIONAL TATTOO ARTISTS
              </h2>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Magna nisl egestas amet netus lectus Malesuada diamrper et in lorem ist.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-5">
            <div className="shrink-0 w-16 h-16 bg-white/5 border border-white/10 flex items-center justify-center p-3">
              <Image
                src="/images/icon-designs.svg"
                alt="Premium Designs"
                width={50}
                height={50}
                className="w-10 h-10 object-contain"
              />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase text-white mb-2 tracking-wide">
                PREMIUM DESIGNS
              </h2>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Magna nisl egestas amet netus lectus Malesuada diamrper et in lorem ist.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
