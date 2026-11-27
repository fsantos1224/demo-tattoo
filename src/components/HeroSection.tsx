'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const machineRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);

  const whatsappUrl =
    'https://wa.me/5531975425077?text=Ol%C3%A1!%20Gostaria%20de%20fazer%20um%20or%C3%A7amento%20e%20agendar%20minha%20tatuagem%20no%20Mantena%20Tattoo';

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);

      // Entrance timeline
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from(taglineRef.current, {
        opacity: 0,
        y: -15,
        duration: 0.8,
        delay: 0.1,
      })
        .from(
          logoRef.current,
          {
            opacity: 0,
            y: 35,
            scale: 0.94,
            duration: 1.1,
          },
          '-=0.5',
        )
        .from(
          contentRef.current,
          {
            opacity: 0,
            y: 25,
            duration: 0.9,
          },
          '-=0.6',
        )
        .from(
          featuresRef.current,
          {
            opacity: 0,
            y: 30,
            duration: 0.9,
          },
          '-=0.5',
        );

      // Machine ambient floating idle animation
      gsap.to(machineRef.current, {
        y: '-=16',
        rotate: '+=2.5',
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Machine scroll-linked parallax scrub
      gsap.to(machineRef.current, {
        y: 160,
        rotate: -8,
        scale: 0.95,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.4,
        },
      });
    },
    { scope: containerRef },
  );

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden pt-12 pb-24 md:pt-16 md:pb-32 border-b border-white/10"
    >
      {/* Background Lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-neutral-900/40 via-[#121213] to-[#121213] pointer-events-none" />

      {/* Floating Tattoo Machine with GSAP Parallax & Float */}
      <div
        ref={machineRef}
        className="absolute right-[-60px] top-[10%] lg:right-[4%] lg:top-[12%] w-[260px] sm:w-[320px] md:w-[420px] lg:w-[480px] pointer-events-none z-10 opacity-70 lg:opacity-90 select-none will-change-transform"
      >
        <Image
          src="/images/floating-tattoo-machine.svg"
          alt="Máquina de Tatuagem"
          width={480}
          height={650}
          className="w-full h-auto drop-shadow-[0_25px_60px_rgba(0,0,0,0.85)]"
          priority
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        {/* Top Tagline */}
        <div ref={taglineRef} className="mb-6 inline-flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#F8133C] animate-pulse" />
          <span className="text-xs sm:text-sm font-black tracking-[0.25em] uppercase text-neutral-400">
            ESTÚDIO DE TATUAGEM NO PADRE EUSTÁQUIO, BELO HORIZONTE - MG
          </span>
        </div>

        {/* Hero Logo - Custom Mantena 2001 Tattoo Studio (WebP) */}
        <div
          ref={logoRef}
          className="max-w-[340px] sm:max-w-[480px] md:max-w-[620px] mb-8 will-change-transform"
        >
          <Image
            src="/images/hero-logo-mantena.webp"
            alt="Mantena 2001 Tattoo Studio"
            width={626}
            height={481}
            className="w-full h-auto object-contain drop-shadow-[0_15px_35px_rgba(248,19,60,0.25)]"
            priority
          />
        </div>

        {/* Description & Buttons Area */}
        <div ref={contentRef}>
          <p className="max-w-2xl text-base sm:text-lg text-neutral-400 leading-relaxed mb-10 font-normal">
            Desde 2001 transformando ideias e sentimentos em arte autoral na pele. Tatuagens
            exclusivas, biossegurança rigorosa e os melhores artistas de BH no coração do Padre
            Eustáquio.
          </p>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6 mb-16 sm:mb-24">
            <Link
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#F8133C] hover:bg-[#d90e32] text-white font-extrabold text-sm uppercase tracking-widest px-9 py-5 transition duration-200 shadow-xl shadow-[#F8133C]/25"
            >
              Agendar no WhatsApp
            </Link>
            <Link
              href="#sobre"
              className="border border-white/20 hover:border-white text-white font-extrabold text-sm uppercase tracking-widest px-9 py-5 bg-transparent hover:bg-white/5 transition duration-200"
            >
              Conhecer o estúdio
            </Link>
          </div>
        </div>

        {/* Highlights Row */}
        <div
          ref={featuresRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-10 border-t border-white/10 max-w-4xl"
        >
          <div className="flex items-start gap-5">
            <div className="shrink-0 w-16 h-16 bg-white/5 border border-white/10 flex items-center justify-center p-3">
              <Image
                src="/images/icon-artists.svg"
                alt="Tatuadores Profissionais"
                width={50}
                height={50}
                className="w-10 h-10 object-contain"
              />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase text-white mb-2 tracking-wide">
                TATUADORES PROFISSIONAIS
              </h2>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Artistas experientes prontos para desenvolver sua ideia do traço fino ao realismo.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-5">
            <div className="shrink-0 w-16 h-16 bg-white/5 border border-white/10 flex items-center justify-center p-3">
              <Image
                src="/images/icon-designs.svg"
                alt="Desenhos Exclusivos"
                width={50}
                height={50}
                className="w-10 h-10 object-contain"
              />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase text-white mb-2 tracking-wide">
                DESENHOS EXCLUSIVOS
              </h2>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Projetos autorais e personalizados criados especialmente para o seu estilo.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
