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
      name: 'John Carter',
      role: 'Guitarist',
      avatar: '/images/avatar-1.png',
      artwork: '/images/testimonial-1.jpg',
      headline: '“GREAT TATTOO ARTISTS”',
      quote:
        'Magna nisl egestas amet netus lectus malesuada diam et ullamcorper et inurna maecenas praesent ut vitae tempus sollicitudi malesuada diam et ullamcorper pellentesque non nunc placerat mi quis vitae cursus ornare.',
    },
    {
      name: 'Sophie Moore',
      role: 'Graphic artist',
      avatar: '/images/avatar-2.png',
      artwork: '/images/testimonial-2.jpg',
      headline: '“BEAUTIFUL TATTOO ARTWORKS”',
      quote:
        'Magna nisl egestas amet netus lectus malesuada diam et ullamcorper et inurna maecenas praesent ut vitae tempus sollicitudi malesuada diam et ullamcorper pellentesque non nunc placerat mi quis vitae cursus ornare.',
    },
    {
      name: 'Tomas Smith',
      role: 'Music producer',
      avatar: '/images/avatar-3.png',
      artwork: '/images/testimonial-3.jpg',
      headline: '“ONE OF THE BEST TATTOO STUDIOS”',
      quote:
        'Magna nisl egestas amet netus lectus malesuada diam et ullamcorper et inurna maecenas praesent ut vitae tempus sollicitudi malesuada diam et ullamcorper pellentesque non nunc placerat mi quis vitae cursus ornare.',
    },
  ];

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);

      // Heart float & parallax
      gsap.to(heartRef.current, {
        y: '-=12',
        rotate: '-=2',
        duration: 3.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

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
      gsap.from(boxRef.current, {
        opacity: 0,
        y: 40,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      });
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
        className="absolute right-[-40px] top-10 w-[240px] sm:w-[320px] pointer-events-none z-10 opacity-70 select-none will-change-transform"
      >
        <Image
          src="/images/floating-heart.png"
          alt=""
          width={362}
          height={800}
          className="w-full h-auto drop-shadow-[0_20px_45px_rgba(0,0,0,0.85)]"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        {/* Section Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-2.5 h-2.5 rounded-full bg-[#F8133C]" />
            <span className="text-xs sm:text-sm font-black tracking-[0.2em] uppercase text-neutral-400">
              REVIEWS
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white uppercase tracking-tight max-w-xl">
            WHAT OUR CLIENTS SAY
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
