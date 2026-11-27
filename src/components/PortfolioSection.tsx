'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

export default function PortfolioSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const dragonRef = useRef<HTMLDivElement>(null);
  const razorRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);

      // Dragon float & parallax
      gsap.to(dragonRef.current, {
        y: '-=15',
        rotate: '+=2',
        duration: 3.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to(dragonRef.current, {
        y: 130,
        rotate: 6,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.6,
        },
      });

      // Razor counter parallax
      gsap.to(razorRef.current, {
        y: -100,
        rotate: -8,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.4,
        },
      });

      // Text reveal
      gsap.from(textRef.current, {
        opacity: 0,
        x: -40,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
      });

      // Featured Card reveal
      gsap.from(cardRef.current, {
        opacity: 0,
        scale: 0.92,
        y: 50,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: cardRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      });
    },
    { scope: containerRef },
  );

  return (
    <section
      id="portfolio"
      ref={containerRef}
      className="relative py-24 lg:py-32 border-b border-white/10 bg-[#121213] overflow-hidden"
    >
      {/* Floating Dragon with Parallax */}
      <div
        ref={dragonRef}
        className="absolute -left-20 top-1/4 w-[220px] sm:w-[280px] lg:w-[360px] pointer-events-none z-10 opacity-75 select-none will-change-transform"
      >
        <Image
          src="/images/floating-dragon.png"
          alt=""
          width={372}
          height={800}
          className="w-full h-auto drop-shadow-[0_20px_40px_rgba(0,0,0,0.85)]"
        />
      </div>

      {/* Floating Razor with Counter-Parallax */}
      <div
        ref={razorRef}
        className="absolute -right-10 bottom-10 w-[140px] sm:w-[180px] lg:w-[220px] pointer-events-none z-10 opacity-60 select-none will-change-transform"
      >
        <Image
          src="/images/floating-razor.svg"
          alt=""
          width={205}
          height={338}
          className="w-full h-auto drop-shadow-[0_15px_30px_rgba(0,0,0,0.85)]"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Text Column */}
          <div ref={textRef} className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-2.5 h-2.5 rounded-full bg-[#F8133C]" />
              <span className="text-xs sm:text-sm font-black tracking-[0.2em] uppercase text-neutral-400">
                TRABALHOS RECENTES
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white uppercase tracking-tight mb-6 leading-[1.05]">
              CONFIRA NOSSO PORTFÓLIO DE TATUAGENS
            </h2>
            <p className="text-base sm:text-lg text-neutral-400 leading-relaxed mb-10 max-w-lg">
              Veja algumas das artes que saíram das bancadas do nosso estúdio em Belo Horizonte.
              Cada linha, sombra e cor reflete dedicação total à arte na pele.
            </p>
            <Link
              href="https://www.instagram.com/mantenatattoo"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#F8133C] hover:bg-[#d90e32] text-white font-extrabold text-sm uppercase tracking-widest px-9 py-5 transition duration-200 shadow-xl shadow-[#F8133C]/20"
            >
              Ver mais no Instagram
            </Link>
          </div>

          {/* Right Main Showcase Image with 3D Border & Scale Effect */}
          <div className="lg:col-span-6 flex justify-center">
            <div
              ref={cardRef}
              className="relative border-2 border-white/15 p-3 bg-neutral-900/60 backdrop-blur-sm max-w-[480px] w-full shadow-2xl will-change-transform"
            >
              <div className="relative aspect-[485/531] overflow-hidden bg-black">
                <Image
                  src="/images/portfolio-main.png"
                  alt="Destaque do Portfólio Mantena Tattoo"
                  width={485}
                  height={531}
                  className="w-full h-auto object-cover hover:scale-108 transition-transform duration-700"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
