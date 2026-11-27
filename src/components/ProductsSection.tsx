'use client';

import { useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useCart } from '@/context/CartContext';
import { ShoppingBag, Plus } from 'lucide-react';

export default function ProductsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const { addItem, setIsCartOpen } = useCart();

  const products = [
    {
      id: 'pomada-cicatrizante-100g',
      title: 'POMADA CICATRIZANTE (100G)',
      description: 'Fórmula calmante natural com vitamina E para cicatrização perfeita.',
      price: 45.0,
      priceFormatted: 'R$ 45,00',
      image: '/images/product-ink-100ml.webp',
    },
    {
      id: 'sabonete-antisseptico-250ml',
      title: 'SABONETE ANTISSÉPTICO (250ML)',
      description: 'Higienização profunda com pH fisiológico para pele recém tatuada.',
      price: 38.0,
      priceFormatted: 'R$ 38,00',
      image: '/images/product-ink-500ml.webp',
    },
    {
      id: 'kit-cuidado-completo',
      title: 'KIT CUIDADO COMPLETO',
      description: 'Pomada, sabonete especial e filme protetor respirável.',
      price: 95.0,
      priceFormatted: 'R$ 95,00',
      image: '/images/product-ink-colorpack.webp',
    },
    {
      id: 'camiseta-mantena-tattoo',
      title: 'CAMISETA MANTENA TATTOO',
      description: 'Algodão premium 100% com arte autoral silkada nas costas.',
      price: 89.0,
      priceFormatted: 'R$ 89,00',
      image: '/images/product-machine-modelx.webp',
    },
  ];

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);

      // Staggered reveal of product cards (fromTo: never locks the hidden from-state)
      if (gridRef.current) {
        const cards = Array.from(gridRef.current.children);
        let played = false;
        const reveal = () => {
          if (played) return;
          played = true;
          gsap.fromTo(
            cards,
            { opacity: 0, y: 50, scale: 0.94 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.8,
              stagger: 0.12,
              ease: 'power3.out',
            },
          );
        };

        gsap.set(cards, { opacity: 0, y: 50, scale: 0.94 });
        const trigger = ScrollTrigger.create({
          trigger: gridRef.current,
          start: 'top 80%',
          once: true,
          onEnter: reveal,
        });
        // Page may mount already scrolled past the start (anchor/refresh)
        if (trigger.progress > 0) reveal();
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
            Monte seu carrinho e envie seu pedido formatado diretamente para o atendimento no
            WhatsApp como uma nota fiscal impressa.
          </p>
        </div>

        {/* 4 Products Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-16"
        >
          {products.map((item) => (
            <div
              key={item.id}
              className="bg-[#18181b] border border-white/10 p-6 flex flex-col justify-between hover:border-[#F8133C]/60 hover:bg-[#1f1f23] transition-colors duration-300 group will-change-transform"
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

              <div className="pt-4 border-t border-white/10">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-base font-black text-white tracking-tight">
                    {item.priceFormatted}
                  </span>
                  <span className="text-[11px] text-neutral-400 font-semibold uppercase">
                    Em estoque
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    addItem({
                      id: item.id,
                      title: item.title,
                      price: item.price,
                      priceFormatted: item.priceFormatted,
                      image: item.image,
                    })
                  }
                  className="w-full bg-[#F8133C] hover:bg-[#d90e32] text-white font-extrabold text-xs uppercase tracking-wider py-3 px-4 transition flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#F8133C]/20"
                >
                  <Plus className="w-4 h-4" />
                  <span>Adicionar ao Carrinho</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button to open Cart */}
        <div className="text-center">
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="inline-flex items-center gap-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-extrabold text-sm uppercase tracking-widest px-9 py-5 transition duration-200 cursor-pointer"
          >
            <ShoppingBag className="w-5 h-5 text-[#F8133C]" />
            <span>Ver Carrinho de Compras</span>
          </button>
        </div>
      </div>
    </section>
  );
}
