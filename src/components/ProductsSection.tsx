'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

export default function ProductsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const products = [
    {
      title: 'TATTOO INK (100ML)',
      description: 'Tanisl egestas amer netus lectus Malesuada diamrper',
      price: '$ 50.00 USD',
      image: '/images/product-ink-100ml.png',
    },
    {
      title: 'TATTOO INK (500ML)',
      description: 'Tanisl egestas amer netus lectus Malesuada diamrper',
      price: '$ 150.00 USD',
      image: '/images/product-ink-500ml.png',
    },
    {
      title: 'TATTOO INK (100ML COLOR PACK)',
      description: 'Tanisl egestas amer netus lectus Malesuada diamrper',
      price: '$ 500.00 USD',
      image: '/images/product-ink-colorpack.png',
    },
    {
      title: 'TATTOO MACHINE (MODEL X)',
      description: 'Tanisl egestas amer netus lectus Malesuada diamrper',
      price: '$ 250.00 USD',
      image: '/images/product-machine-modelx.png',
    },
  ];

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);

      if (gridRef.current) {
        const cards = gridRef.current.children;
        gsap.from(cards, {
          opacity: 0,
          y: 50,
          scale: 0.94,
          duration: 0.8,
          stagger: 0.12,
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
    <section
      id="shop"
      ref={containerRef}
      className="py-24 lg:py-32 border-b border-white/10 bg-[#0e0e0f]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 lg:mb-20">
          <div className="inline-flex items-center justify-center gap-2 mb-4">
            <Image
              src="/images/icon-diamond.svg"
              alt="Diamond"
              width={32}
              height={23}
              className="w-6 h-auto"
            />
            <span className="text-xs sm:text-sm font-black tracking-[0.2em] uppercase text-[#F8133C]">
              MERCH & SUPPLIES
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white uppercase tracking-tight mb-5">
            OUR PRODUCTS
          </h2>
          <p className="text-base text-neutral-400 leading-relaxed">
            Magna nisl egestas amet netus lectus malesuada diam et ullamcorper et inurna maecenas
            praesent ut vitae tempus sollicitudi malesuada diam et ullamcorper.
          </p>
        </div>

        {/* 4 Products Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-16"
        >
          {products.map((item, index) => (
            <div
              key={index}
              className="bg-[#18181b] border border-white/10 p-6 flex flex-col justify-between hover:border-[#F8133C]/60 hover:bg-[#1f1f23] transition-all duration-300 group will-change-transform"
            >
              <div>
                {/* Product Image Box */}
                <div className="w-full aspect-square bg-[#121213] border border-white/5 flex items-center justify-center p-6 mb-6 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={227}
                    height={227}
                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <h3 className="text-lg font-black text-white uppercase tracking-wide mb-2 group-hover:text-[#F8133C] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-neutral-400 leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-base font-black text-white tracking-tight">
                  {item.price}
                </span>
                <span className="text-xs uppercase font-extrabold text-[#F8133C] group-hover:translate-x-1 transition-transform">
                  Buy now &rarr;
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <Link
            href="#shop"
            className="inline-block bg-[#F8133C] hover:bg-[#d90e32] text-white font-extrabold text-sm uppercase tracking-widest px-9 py-5 transition duration-200 shadow-xl shadow-[#F8133C]/20"
          >
            Browse all products
          </Link>
        </div>
      </div>
    </section>
  );
}
