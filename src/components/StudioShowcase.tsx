import Image from 'next/image';

export default function StudioShowcase() {
  return (
    <section className="relative w-full h-[380px] sm:h-[480px] lg:h-[600px] border-b border-white/10 overflow-hidden flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/video-bg.jpg"
          alt="Studio Sketching and Process"
          fill
          className="object-cover object-center filter grayscale contrast-125 brightness-75 hover:scale-105 transition-transform duration-1000"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Center Play Button Action */}
      <div className="relative z-10 flex flex-col items-center">
        <button
          type="button"
          className="w-24 h-24 sm:w-32 sm:h-32 rounded-full flex items-center justify-center transition-transform hover:scale-110 active:scale-95 group focus:outline-none"
          aria-label="Play video"
        >
          <Image
            src="/images/icon-play.svg"
            alt="Play Video"
            width={180}
            height={181}
            className="w-full h-auto drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
          />
        </button>
      </div>
    </section>
  );
}
