'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

export default function WhyUsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const backImageRef = useRef<HTMLDivElement>(null);
  const frontImageRef = useRef<HTMLDivElement>(null);
  const textContentRef = useRef<HTMLDivElement>(null);
  const feature1Ref = useRef<HTMLDivElement>(null);
  const feature2Ref = useRef<HTMLDivElement>(null);

  const whatsappUrl =
    'https://wa.me/5531975425077?text=Ol%C3%A1!%20Gostaria%20de%20saber%20mais%20sobre%20o%20Mantena%20Tattoo';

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
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
        defaults: { ease: 'power3.out' },
      });

      tl.from(textContentRef.current, {
        opacity: 0,
        y: 40,
        duration: 0.8,
      })
        .from(
          feature1Ref.current,
          {
            opacity: 0,
            x: -30,
            duration: 0.6,
          },
          '-=0.4',
        )
        .from(
          feature2Ref.current,
          {
            opacity: 0,
            x: -30,
            duration: 0.6,
          },
          '-=0.3',
        );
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
                POR QUE NOS ESCOLHER
              </h2>
              <p className="text-base sm:text-lg text-neutral-400 leading-relaxed mb-10 max-w-xl">
                Com tradição e excelência desde 2001, nosso estúdio em Belo Horizonte combina
                técnicas refinadas, esterilização de ponta e materiais 100% descartáveis para você
                tatuar com total segurança e tranquilidade.
              </p>
            </div>

            {/* Feature 1 */}
            <div ref={feature1Ref} className="flex items-start gap-5 mb-8">
              <div className="shrink-0 w-14 h-14 bg-white/5 border border-white/10 flex items-center justify-center p-3">
                <Image
                  src="/images/icon-artists.svg"
                  alt="Tatuadores Profissionais"
                  width={40}
                  height={40}
                  className="w-8 h-8 object-contain"
                />
              </div>
              <div>
                <h3 className="text-lg font-black uppercase text-white mb-1.5 tracking-wide">
                  TATUADORES PROFISSIONAIS
                </h3>
                <p className="text-sm text-neutral-400 leading-relaxed max-w-md">
                  Equipe qualificada com domínio dos estilos mais procurados: Blackwork, Fineline,
                  Realismo, Geek e Tradicional.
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
                  Criamos sua arte do zero, ajustando proporções e detalhes para harmonizar
                  perfeitamente com o seu corpo.
                </p>
              </div>
            </div>

            <Link
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#F8133C] hover:bg-[#d90e32] text-white font-extrabold text-sm uppercase tracking-widest px-9 py-5 transition duration-200 shadow-xl shadow-[#F8133C]/20"
            >
              Falar com nossa equipe
            </Link>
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
                  src="/images/why-us-up.jpg"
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
                  src="/images/why-us-down.jpg"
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
