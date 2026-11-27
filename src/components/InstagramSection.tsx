'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

export default function InstagramSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const photos = [
    { src: '/images/insta-1.jpg', alt: 'Tatuagem Mantena Tattoo 1' },
    { src: '/images/insta-2.jpg', alt: 'Tatuagem Mantena Tattoo 2' },
    { src: '/images/insta-3.jpg', alt: 'Tatuagem Mantena Tattoo 3' },
    { src: '/images/insta-4.jpg', alt: 'Tatuagem Mantena Tattoo 4' },
  ];

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);

      if (gridRef.current) {
        const items = gridRef.current.children;
        gsap.from(items, {
          opacity: 0,
          scale: 0.88,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        });
      }
    },
    { scope: containerRef },
  );

  return (
    <section ref={containerRef} className="py-24 border-b border-white/10 bg-[#0e0e0f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <Link
            href="https://www.instagram.com/mantenatattoo"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 px-5 py-2.5 rounded-full mb-6 transition group"
          >
            <Image
              src="/images/icon-instagram.png"
              alt="Instagram"
              width={20}
              height={20}
              className="w-5 h-5 object-contain"
            />
            <span className="text-sm font-bold text-white tracking-wider group-hover:text-[#F8133C] transition-colors">
              @mantenatattoo
            </span>
          </Link>
          <h2 className="text-4xl sm:text-5xl font-black text-white uppercase tracking-tight mb-4">
            SIGA A MANTENA TATTOO NO INSTAGRAM
          </h2>
          <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
            Acompanhe nossos flashes diários, artes autorais exclusivas e o dia a dia do nosso
            estúdio no bairro Padre Eustáquio em Belo Horizonte.
          </p>
        </div>

        {/* 4 Photo Grid with Stagger Animation */}
        <div ref={gridRef} className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {photos.map((photo, i) => (
            <Link
              key={i}
              href="https://www.instagram.com/mantenatattoo"
              target="_blank"
              rel="noopener noreferrer"
              className="relative aspect-square overflow-hidden border border-white/10 group cursor-pointer bg-black will-change-transform block"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover group-hover:scale-110 group-hover:opacity-80 transition duration-500"
              />
              <div className="absolute inset-0 bg-[#F8133C]/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Image
                  src="/images/icon-instagram.png"
                  alt=""
                  width={36}
                  height={36}
                  className="w-9 h-9 drop-shadow-lg"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
