'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useCart } from '@/context/CartContext';

export default function WhyUsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const backImageRef = useRef<HTMLDivElement>(null);
  const frontImageRef = useRef<HTMLDivElement>(null);
  const textContentRef = useRef<HTMLDivElement>(null);
  const feature1Ref = useRef<HTMLDivElement>(null);
  const feature2Ref = useRef<HTMLDivElement>(null);

  const { openTriage } = useCart();

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);

      // Parallax on Dual Images
      gsap.to(backImageRef.current, {
        y: -35,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2,
        },
      });

      gsap.to(frontImageRef.current, {
        y: 45,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        },
      });

      // Text and Features Reveal
      gsap.set(textContentRef.current, { opacity: 0, y: 40 });
      gsap.set([feature1Ref.current, feature2Ref.current], { opacity: 0, x: -30 });
      let played = false;
      const reveal = () => {
        if (played) return;
        played = true;
        gsap
          .timeline({ defaults: { ease: 'power3.out' } })
          .fromTo(
            textContentRef.current,
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, duration: 0.8 },
          )
          .fromTo(
            feature1Ref.current,
            { opacity: 0, x: -30 },
            { opacity: 1, x: 0, duration: 0.6 },
            '-=0.4',
          )
          .fromTo(
            feature2Ref.current,
            { opacity: 0, x: -30 },
            { opacity: 1, x: 0, duration: 0.6 },
            '-=0.3',
          );
      };
      const trigger = ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top 75%',
        once: true,
        onEnter: reveal,
      });
      if (trigger.progress > 0) reveal();
    },
    { scope: containerRef },
  );

  return (
    <section
      id="sobre"
      ref={containerRef}
      className="py-24 lg:py-32 border-b border-white/10 bg-[#121213] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Content */}
          <div className="lg:col-span-7">
            <div ref={textContentRef}>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white uppercase tracking-tight mb-6">
                POR QUE TATUAR COM O AGNALDO
              </h2>
              <p className="text-base sm:text-lg text-neutral-400 leading-relaxed mb-10 max-w-xl">
                Com tradição e excelência desde 2001, o estúdio de Agnaldo Junior em Belo Horizonte
                combina técnicas refinadas, esterilização de ponta e materiais 100% descartáveis
                para você tatuar com total segurança e tranquilidade.
              </p>
            </div>

            {/* Feature 1 */}
            <div ref={feature1Ref} className="flex items-start gap-5 mb-8">
              <div className="shrink-0 w-14 h-14 bg-white/5 border border-white/10 flex items-center justify-center p-3">
                <Image
                  src="/images/icon-artists.svg"
                  alt="Tatuador Profissional"
                  width={40}
                  height={40}
                  className="w-8 h-8 object-contain"
                />
              </div>
              <div>
                <h3 className="text-lg font-black uppercase text-white mb-1.5 tracking-wide">
                  TATUADOR PROFISSIONAL
                </h3>
                <p className="text-sm text-neutral-400 leading-relaxed max-w-md">
                  Agnaldo Junior domina os estilos mais procurados: Blackwork, Fineline, Realismo,
                  Geek e Tradicional.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div ref={feature2Ref} className="flex items-start gap-5 mb-10">
              <div className="shrink-0 w-14 h-14 bg-white/5 border border-white/10 flex items-center justify-center p-3">
                <Image
                  src="/images/icon-designs.svg"
                  alt="Desenhos Exclusivos"
                  width={40}
                  height={40}
                  className="w-8 h-8 object-contain"
                />
              </div>
              <div>
                <h3 className="text-lg font-black uppercase text-white mb-1.5 tracking-wide">
                  DESENHOS EXCLUSIVOS
                </h3>
                <p className="text-sm text-neutral-400 leading-relaxed max-w-md">
                  Crio sua arte do zero, ajustando proporções e detalhes para harmonizar
                  perfeitamente com o seu corpo.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => openTriage('orcamento')}
              className="inline-block bg-[#F8133C] hover:bg-[#d90e32] text-white font-extrabold text-sm uppercase tracking-widest px-9 py-5 transition duration-200 shadow-xl shadow-[#F8133C]/20 cursor-pointer"
            >
              Falar com o Agnaldo
            </button>
          </div>

          {/* Right Column: Dual Images Composition with Depth Parallax */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[420px]">
              {/* Image 1 - Top/Back */}
              <div
                ref={backImageRef}
                className="relative z-10 w-[78%] border-2 border-white/15 overflow-hidden shadow-2xl will-change-transform"
              >
                <Image
                  src="/images/why-us-up.webp"
                  alt="Processo criativo Mantena Tattoo"
                  width={341}
                  height={439}
                  className="w-full h-auto object-cover hover:scale-105 transition duration-500"
                />
              </div>

              {/* Image 2 - Bottom/Front overlapping */}
              <div
                ref={frontImageRef}
                className="relative z-20 w-[78%] ml-auto -mt-24 sm:-mt-32 border-2 border-[#121213] outline outline-2 outline-white/15 overflow-hidden shadow-2xl will-change-transform"
              >
                <Image
                  src="/images/why-us-down.webp"
                  alt="Tatuador em atendimento"
                  width={341}
                  height={439}
                  className="w-full h-auto object-cover hover:scale-105 transition duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
