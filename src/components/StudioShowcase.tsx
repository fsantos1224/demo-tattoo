'use client';

import { useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

export default function StudioShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgImageRef = useRef<HTMLDivElement>(null);
  const playButtonRef = useRef<HTMLButtonElement>(null);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);

      // Background parallax zoom & translation scrub
      gsap.fromTo(
        bgImageRef.current,
        { scale: 1.2, yPercent: -10 },
        {
          scale: 1.05,
          yPercent: 10,
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2,
          },
        },
      );

      // Play button pulse
      gsap.to(playButtonRef.current, {
        scale: 1.08,
        duration: 1.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    },
    { scope: containerRef },
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full h-[380px] sm:h-[480px] lg:h-[600px] border-b border-white/10 overflow-hidden flex items-center justify-center"
    >
      {/* Background Image with GSAP Parallax */}
      <div ref={bgImageRef} className="absolute inset-[-10%] will-change-transform">
        <Image
          src="/images/video-bg.jpg"
          alt="Studio Sketching and Process"
          fill
          className="object-cover object-center filter grayscale contrast-125 brightness-75"
        />
        <div className="absolute inset-0 bg-black/45" />
      </div>

      {/* Center Play Button Action */}
      <div className="relative z-10 flex flex-col items-center">
        <button
          ref={playButtonRef}
          type="button"
          className="w-24 h-24 sm:w-32 sm:h-32 rounded-full flex items-center justify-center transition-transform hover:scale-115 active:scale-95 group focus:outline-none cursor-pointer"
          aria-label="Play video"
        >
          <Image
            src="/images/icon-play.svg"
            alt="Play Video"
            width={180}
            height={181}
            className="w-full h-auto drop-shadow-[0_10px_35px_rgba(0,0,0,0.85)]"
          />
        </button>
      </div>
    </section>
  );
}
