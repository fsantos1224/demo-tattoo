'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

export default function TestimonialsSection() {
  const [activeTab, setActiveTab] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const heartRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  const testimonials = [
    {
      name: 'Lucas Mendes',
      role: 'Músico em BH',
      avatar: '/images/avatar-1.webp',
      artwork: '/images/testimonial-1.webp',
      headline: '“MELHOR ESTÚDIO DE BH”',
      quote:
        'Atendimento impecável e traço perfeito. Já fiz 4 tatuagens com o Agnaldo Junior na Mantena Tattoo no Padre Eustáquio e recomendo de olhos fechados. Profissionalismo e respeito total.',
    },
    {
      name: 'Camila Silveira',
      role: 'Designer Gráfica',
      avatar: '/images/avatar-2.webp',
      artwork: '/images/testimonial-2.webp',
      headline: '“TRAÇO FINO E DELICADO”',
      quote:
        'Ambiente acolhedor e biossegurança exemplar. Minha tatuagem fineline cicatrizou super rápido e exatamente com os detalhes delicados que imaginei. Virei cliente fiel.',
    },
    {
      name: 'Rodrigo Santos',
      role: 'Produtor Cultural',
      avatar: '/images/avatar-3.webp',
      artwork: '/images/testimonial-3.webp',
      headline: '“COBERTURA PERFEITA”',
      quote:
        'Trabalho de altíssimo nível artístico. O Agnaldo fez uma cobertura (cover-up) no meu braço que superou qualquer expectativa. Transformou uma tatuagem antiga numa obra-prima.',
    },
  ];

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);

      // Heart parallax (idle float is CSS on the image)
      gsap.to(heartRef.current, {
        y: 110,
        rotate: -5,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        },
      });

      // Review box entrance
      gsap.set(boxRef.current, { opacity: 0, y: 40 });
      let boxPlayed = false;
      const revealBox = () => {
        if (boxPlayed) return;
        boxPlayed = true;
        gsap.fromTo(
          boxRef.current,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' },
        );
      };
      const boxTrigger = ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top 75%',
        once: true,
        onEnter: revealBox,
      });
      if (boxTrigger.progress > 0) revealBox();
    },
    { scope: containerRef },
  );

  return (
    <section
      ref={containerRef}
      className="relative py-24 lg:py-32 border-b border-white/10 bg-[#121213] overflow-hidden"
    >
      {/* Floating Heart Graphic with Parallax */}
      <div
        ref={heartRef}
        aria-hidden="true"
        className="absolute right-[-40px] top-10 w-[240px] sm:w-[320px] pointer-events-none z-10 opacity-70 select-none will-change-transform"
      >
        <Image
          src="/images/floating-heart.webp"
          alt=""
          width={362}
          height={800}
          className="float-heart w-full h-auto drop-shadow-[0_20px_45px_rgba(0,0,0,0.85)]"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        {/* Section Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-2.5 h-2.5 rounded-full bg-[#F8133C]" />
            <span className="text-xs sm:text-sm font-black tracking-[0.2em] uppercase text-neutral-400">
              DEPOIMENTOS REAIS
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white uppercase tracking-tight max-w-xl">
            O QUE OS CLIENTES DIZEM
          </h2>
        </div>

        {/* Content Box */}
        <div
          ref={boxRef}
          className="bg-[#18181b] border border-white/10 p-6 sm:p-10 lg:p-14 shadow-2xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left: Client Artwork Photo */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] border border-white/10 overflow-hidden bg-black shadow-2xl">
                <Image
                  src={testimonials[activeTab].artwork}
                  alt={testimonials[activeTab].name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover transition-all duration-700 hover:scale-105"
                />
              </div>
            </div>

            {/* Right: Quote and Client Details */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white uppercase tracking-tight mb-6 text-[#F8133C]">
                  {testimonials[activeTab].headline}
                </h3>
                <p className="text-base sm:text-lg text-neutral-300 leading-relaxed mb-12 italic">
                  {testimonials[activeTab].quote}
                </p>
              </div>

              {/* Client Selector Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-white/10">
                {testimonials.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveTab(idx)}
                    className={`flex items-center gap-3 p-3 text-left transition-all cursor-pointer ${
                      activeTab === idx
                        ? 'bg-[#222225] border-l-4 border-[#F8133C]'
                        : 'hover:bg-white/5 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0 border border-white/20">
                      <Image
                        src={item.avatar}
                        alt={item.name}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white uppercase tracking-wide">
                        {item.name}
                      </div>
                      <div className="text-xs text-neutral-400 font-medium">
                        {item.role}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
