'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useCart } from '@/context/CartContext';

export default function ServicesSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgMachineRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const { openTriage } = useCart();

  const services = [
    {
      title: 'TATUAGEM AUTORAL',
      description:
        'Criações exclusivas em traço fino, blackwork, realismo e sombreamento profissional.',
      price: 'A partir de R$ 150',
      icon: '/images/service-tattoo.svg',
    },
    {
      title: 'BODY PIERCING',
      description:
        'Aplicação rápida e segura com joalheria em titânio cirúrgico e assepsia completa.',
      price: 'A partir de R$ 80',
      icon: '/images/service-piercing.svg',
    },
    {
      title: 'COBERTURA E REFORMA',
      description:
        'Especialista em cover-up para transformar tatuagens antigas ou revitalizar cores e traços.',
      price: 'Avaliação personalizada',
      icon: '/images/service-removal.svg',
    },
  ];

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);

      // Background machine parallax
      gsap.to(bgMachineRef.current, {
        y: 100,
        rotate: 4,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        },
      });

      // Staggered reveal of service cards (fromTo: never locks the hidden from-state)
      if (cardsRef.current) {
        const cards = Array.from(cardsRef.current.children);
        let played = false;
        const reveal = () => {
          if (played) return;
          played = true;
          gsap.fromTo(
            cards,
            { opacity: 0, y: 60, scale: 0.95 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.9,
              stagger: 0.18,
              ease: 'power3.out',
            },
          );
        };

        gsap.set(cards, { opacity: 0, y: 60, scale: 0.95 });
        const trigger = ScrollTrigger.create({
          trigger: cardsRef.current,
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
      id="servicos"
      ref={containerRef}
      className="relative py-24 lg:py-32 border-b border-white/10 bg-[#0e0e0f] overflow-hidden"
    >
      {/* Decorative floating tattoo machine faint in background */}
      <div
        ref={bgMachineRef}
        className="absolute left-[-100px] bottom-[-50px] w-[350px] pointer-events-none opacity-10 select-none will-change-transform"
      >
        <Image
          src="/images/floating-tattoo-machine.svg"
          alt=""
          width={366}
          height={497}
          className="w-full h-auto"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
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
              ESPECIALIDADES DO ESTÚDIO
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white uppercase tracking-tight mb-5">
            SERVIÇOS DO ESTÚDIO
          </h2>
          <p className="text-base text-neutral-400 leading-relaxed">
            Do menor traço delicado ao fechamento completo, cada procedimento segue os mais
            rigorosos padrões de higiene, anestésicos tópicos seguros e cuidados pós-sessão.
          </p>
        </div>

        {/* 3 Services Cards Grid */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-[#18181b] border border-white/10 p-8 lg:p-10 flex flex-col justify-between hover:border-[#F8133C]/60 hover:bg-[#1f1f23] transition-colors duration-300 group will-change-transform cursor-pointer"
              onClick={() => openTriage('orcamento')}
            >
              <div>
                <div className="w-20 h-20 bg-white/5 border border-white/10 flex items-center justify-center mb-8 group-hover:scale-105 group-hover:border-[#F8133C] transition-all">
                  <Image
                    src={service.icon}
                    alt={service.title}
                    width={52}
                    height={52}
                    className="w-12 h-12 object-contain"
                  />
                </div>
                <h3 className="text-2xl font-black text-white uppercase tracking-wide mb-3 group-hover:text-[#F8133C] transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-neutral-400 leading-relaxed mb-8">
                  {service.description}
                </p>
              </div>

              <div className="pt-6 border-t border-white/10 flex items-baseline justify-between">
                <span className="text-xs uppercase tracking-wider text-neutral-400 font-semibold">
                  Investimento
                </span>
                <span className="text-xl font-black text-white tracking-tight">
                  {service.price}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Actions Row */}
        <div className="flex flex-wrap items-center justify-center gap-5">
          <button
            type="button"
            onClick={() => openTriage('orcamento')}
            className="bg-[#F8133C] hover:bg-[#d90e32] text-white font-extrabold text-sm uppercase tracking-widest px-9 py-5 transition duration-200 shadow-xl shadow-[#F8133C]/20 cursor-pointer"
          >
            Fazer Triagem de Orçamento
          </button>
          <Link
            href="#portfolio"
            className="border border-white/20 hover:border-white text-white font-extrabold text-sm uppercase tracking-widest px-9 py-5 bg-transparent hover:bg-white/5 transition duration-200"
          >
            Ver o portfólio
          </Link>
        </div>
      </div>
    </section>
  );
}
