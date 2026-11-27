'use client';

import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Phone } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function Footer() {
  const { openTriage } = useCart();

  return (
    <footer id="contato" className="bg-[#0b0b0c] text-neutral-400 pt-20 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand info */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-6">
              <Image
                src="/images/mini-logo.webp"
                alt="Mantena Tattoo"
                width={194}
                height={60}
                className="h-9 w-auto"
              />
            </Link>
            <p className="text-sm leading-relaxed text-neutral-400 max-w-sm mb-6">
              Estúdio do tatuador Agnaldo Junior. Desde 2001 transformando pele em tela com
              identidade, precisão e arte autoral no coração de Belo Horizonte.
            </p>

            {/* Address & Phone Badges */}
            <div className="space-y-3 mb-6 text-sm text-neutral-300">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#F8133C] shrink-0 mt-0.5" />
                <span>Rua Jacutinga, 655, Padre Eustáquio, Belo Horizonte - MG</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#F8133C] shrink-0" />
                <button
                  type="button"
                  onClick={() => openTriage('orcamento')}
                  className="hover:text-white transition text-left cursor-pointer"
                >
                  (31) 97542-5077
                </button>
              </div>
              <div className="flex items-center gap-3">
                <Image
                  src="/images/icon-instagram.webp"
                  alt="Instagram"
                  width={20}
                  height={20}
                  className="w-5 h-5 object-contain shrink-0"
                />
                <Link
                  href="https://www.instagram.com/mantenatattoo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition"
                >
                  @mantenatattoo
                </Link>
              </div>
            </div>

            {/* Social icon link */}
            <div className="flex items-center gap-4 text-white">
              <Link
                href="https://www.instagram.com/mantenatattoo"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#F8133C] hover:border-[#F8133C] transition"
              >
                ig
              </Link>
              <button
                type="button"
                onClick={() => openTriage('orcamento')}
                aria-label="Atendimento"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#F8133C] hover:border-[#F8133C] transition cursor-pointer"
              >
                wz
              </button>
            </div>
          </div>

          {/* Menu column */}
          <div>
            <h3 className="text-sm font-black uppercase tracking-widest text-white mb-6">
              Navegação
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition">
                  Início
                </Link>
              </li>
              <li>
                <Link href="#sobre" className="hover:text-white transition">
                  Sobre o Artista
                </Link>
              </li>
              <li>
                <Link href="#servicos" className="hover:text-white transition">
                  Serviços
                </Link>
              </li>
              <li>
                <Link href="#portfolio" className="hover:text-white transition">
                  Portfólio
                </Link>
              </li>
              <li>
                <Link href="#produtos" className="hover:text-white transition">
                  Loja & Cuidados
                </Link>
              </li>
              <li>
                <Link href="#contato" className="hover:text-white transition">
                  Localização
                </Link>
              </li>
            </ul>
          </div>

          {/* Horários e Atendimento */}
          <div>
            <h3 className="text-sm font-black uppercase tracking-widest text-white mb-6">
              Atendimento
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <span className="text-white block font-bold">Segunda a Sexta:</span>
                <span>10h às 19h</span>
              </li>
              <li>
                <span className="text-white block font-bold">Sábado:</span>
                <span>10h às 16h</span>
              </li>
              <li>
                <span className="text-white block font-bold">Domingo:</span>
                <span>Fechado (Flash Days sob aviso)</span>
              </li>
              <li className="pt-2">
                <span className="text-xs text-[#F8133C] font-bold uppercase tracking-wider">
                  Sessões com hora marcada
                </span>
              </li>
            </ul>
          </div>

          {/* Agendamento com Triagem Obrigatória */}
          <div>
            <h3 className="text-sm font-black uppercase tracking-widest text-white mb-6">
              Triagem de Contato
            </h3>
            <p className="text-xs text-neutral-400 mb-4 leading-relaxed">
              Preencha o formulário para enviar os detalhes do seu projeto antes de iniciar o
              atendimento.
            </p>
            <button
              type="button"
              onClick={() => openTriage('orcamento')}
              className="w-full text-center bg-[#F8133C] hover:bg-[#d90e32] text-white font-extrabold text-xs uppercase tracking-widest py-3.5 transition cursor-pointer"
            >
              Iniciar Triagem
            </button>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500 gap-4">
          <p>
            Copyright © Mantena Tattoo - Rua Jacutinga, 655, Padre Eustáquio, Belo Horizonte - MG
          </p>
          <div className="flex items-center gap-6">
            <span>Telefone: (31) 97542-5077</span>
            <span>Instagram: @mantenatattoo</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
