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
  const galleryRef = useRef<HTMLDivElement>(null);

  const galleryPhotos = [
    {
      src: '/images/portfolio/02.webp',
      alt: 'Tatuagem realista de águia em preto e cinza no antebraço',
    },
    {
      src: '/images/portfolio/03.webp',
      alt: 'Tatuagem de personagem de anime com escorpião em sombreado',
    },
    {
      src: '/images/portfolio/04.webp',
      alt: 'Fechamento de braço em blackwork com navio pirata, caveira e tubarão',
    },
    {
      src: '/images/portfolio/05.webp',
      alt: 'Tatuagem realista de leão com cruz e mãos em oração no braço',
    },
    {
      src: '/images/portfolio/06.webp',
      alt: 'Fechamento de braço com retrato feminino em preto e cinza',
    },
    {
      src: '/images/portfolio/07.webp',
      alt: 'Tatuagem de personagens de mangá em preto e cinza no peito',
    },
    {
      src: '/images/portfolio/08.webp',
      alt: 'Tatuagem de lobo com flores em traço fino no antebraço',
    },
    {
      src: '/images/portfolio/09.webp',
      alt: 'Tatuagem de samurai mascarado com espada no braço',
    },
    {
      src: '/images/portfolio/10.webp',
      alt: 'Tatuagem realista de aranha com marca vermelha na nuca',
    },
    {
      src: '/images/portfolio/11.webp',
      alt: 'Tatuagem blackwork com personagens de animação stop motion no braço',
    },
  ];

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);

      // Dragon parallax (idle float is CSS on the image)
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
      gsap.set(textRef.current, { opacity: 0, x: -40 });
      let textPlayed = false;
      const revealText = () => {
        if (textPlayed) return;
        textPlayed = true;
        gsap.fromTo(
          textRef.current,
          { opacity: 0, x: -40 },
          { opacity: 1, x: 0, duration: 0.9, ease: 'power3.out' },
        );
      };
      const textTrigger = ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top 70%',
        once: true,
        onEnter: revealText,
      });
      if (textTrigger.progress > 0) revealText();

      // Featured Card reveal
      gsap.set(cardRef.current, { opacity: 0, scale: 0.92, y: 50 });
      let cardPlayed = false;
      const revealCard = () => {
        if (cardPlayed) return;
        cardPlayed = true;
        gsap.fromTo(
          cardRef.current,
          { opacity: 0, scale: 0.92, y: 50 },
          { opacity: 1, scale: 1, y: 0, duration: 1, ease: 'power3.out' },
        );
      };
      const cardTrigger = ScrollTrigger.create({
        trigger: cardRef.current,
        start: 'top 80%',
        once: true,
        onEnter: revealCard,
      });
      if (cardTrigger.progress > 0) revealCard();

      // Gallery stagger reveal
      if (galleryRef.current) {
        const photos = Array.from(galleryRef.current.children);
        let galleryPlayed = false;
        const revealGallery = () => {
          if (galleryPlayed) return;
          galleryPlayed = true;
          gsap.fromTo(
            photos,
            { opacity: 0, y: 40, scale: 0.94 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.8,
              stagger: 0.08,
              ease: 'power3.out',
            },
          );
        };
        gsap.set(photos, { opacity: 0, y: 40, scale: 0.94 });
        const galleryTrigger = ScrollTrigger.create({
          trigger: galleryRef.current,
          start: 'top 85%',
          once: true,
          onEnter: revealGallery,
        });
        if (galleryTrigger.progress > 0) revealGallery();
      }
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
        aria-hidden="true"
        className="absolute -left-20 top-1/4 w-[220px] sm:w-[280px] lg:w-[360px] pointer-events-none z-10 opacity-75 select-none will-change-transform"
      >
        <Image
          src="/images/floating-dragon.webp"
          alt=""
          width={372}
          height={800}
          className="float-dragon w-full h-auto drop-shadow-[0_20px_40px_rgba(0,0,0,0.85)]"
        />
      </div>

      {/* Floating Razor with Counter-Parallax */}
      <div
        ref={razorRef}
        aria-hidden="true"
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
              CONFIRA O PORTFÓLIO DE TATUAGENS
            </h2>
            <p className="text-base sm:text-lg text-neutral-400 leading-relaxed mb-10 max-w-lg">
              Veja algumas das artes que Agnaldo Junior criou no estúdio em Belo Horizonte. Cada
              linha, sombra e cor reflete dedicação total à arte na pele.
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
              <div className="relative aspect-[3/4] overflow-hidden bg-black">
                <Image
                  src="/images/portfolio/01.webp"
                  alt="Tatuagem tribal blackwork com padrões polinésios no braço"
                  width={330}
                  height={440}
                  className="w-full h-full object-cover hover:scale-108 transition-transform duration-700"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Real Work Gallery */}
        <div
          ref={galleryRef}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 mt-16 lg:mt-20"
        >
          {galleryPhotos.map((photo) => (
            <div
              key={photo.src}
              className="relative aspect-[3/4] overflow-hidden border border-white/10 bg-black group will-change-transform"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={330}
                height={440}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
