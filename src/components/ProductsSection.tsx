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

  const whatsappBase =
    'https://wa.me/5531975425077?text=Ol%C3%A1!%20Gostaria%20de%20comprar%20o%20produto:%20';

  const products = [
    {
      title: 'POMADA CICATRIZANTE (100G)',
      description: 'Fórmula calmante natural com vitamina E para cicatrização perfeita.',
      price: 'R$ 45,00',
      image: '/images/product-ink-100ml.png',
    },
    {
      title: 'SABONETE ANTISSÉPTICO (250ML)',
      description: 'Higienização profunda com pH fisiológico para pele recém tatuada.',
      price: 'R$ 38,00',
      image: '/images/product-ink-500ml.png',
    },
    {
      title: 'KIT CUIDADO COMPLETO',
      description: 'Pomada, sabonete especial e filme protetor respirável.',
      price: 'R$ 95,00',
      image: '/images/product-ink-colorpack.png',
    },
    {
      title: 'CAMISETA MANTENA TATTOO',
      description: 'Algodão premium 100% com arte autoral silkada nas costas.',
      price: 'R$ 89,00',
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
      id="produtos"
      ref={containerRef}
      className="py-24 lg:py-32 border-b border-white/10 bg-[#0e0e0f]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 lg:mb-20">
          <div className="inline-flex items-center justify-center gap-2 mb-4">
            <Image
              src="/images/icon-diamond.svg"
              alt="Diamante"
              width={32}
              height={23}
              className="w-6 h-auto"
            />
            <span className="text-xs sm:text-sm font-black tracking-[0.2em] uppercase text-[#F8133C]">
              LOJA & CUIDADOS
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white uppercase tracking-tight mb-5">
            PRODUTOS DO ESTÚDIO
          </h2>
          <p className="text-base text-neutral-400 leading-relaxed">
            Produtos profissionais selecionados para a cicatrização perfeita da sua tatuagem e
            merch exclusivo do Mantena Tattoo.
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
                <Link
                  href={`${whatsappBase}${encodeURIComponent(item.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs uppercase font-extrabold text-[#F8133C] group-hover:translate-x-1 transition-transform"
                >
                  Pedir no Whats &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <Link
            href="https://wa.me/5531975425077?text=Ol%C3%A1!%20Gostaria%20de%20consultar%20os%20produtos%20dispon%C3%ADveis%20na%20loja%20do%20Mantena%20Tattoo"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#F8133C] hover:bg-[#d90e32] text-white font-extrabold text-sm uppercase tracking-widest px-9 py-5 transition duration-200 shadow-xl shadow-[#F8133C]/20"
          >
            Consultar disponibilidade no WhatsApp
          </Link>
        </div>
      </div>
    </section>
  );
}
