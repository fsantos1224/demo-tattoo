'use client';

import { useState, useEffect } from 'react';
import { useCart } from '@/context/CartContext';
import { lockScroll, unlockScroll } from '@/lib/lenis';
import { X, Send, AlertCircle } from 'lucide-react';

export default function TriageModal() {
  const { isTriageOpen, setIsTriageOpen, triageInitialSubject } = useCart();

  const [nome, setNome] = useState('');
  const [assunto, setAssunto] = useState('orcamento');
  const [localCorpo, setLocalCorpo] = useState('Antebraço');
  const [outroLocal, setOutroLocal] = useState('');
  const [tamanho, setTamanho] = useState('Média (5 a 15 cm)');
  const [outroTamanho, setOutroTamanho] = useState('');
  const [detalhes, setDetalhes] = useState('');
  const [erro, setErro] = useState('');

  useEffect(() => {
    if (triageInitialSubject) {
      setAssunto(triageInitialSubject);
    }
  }, [triageInitialSubject]);

  useEffect(() => {
    if (!isTriageOpen) return;

    lockScroll();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsTriageOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      unlockScroll();
    };
  }, [isTriageOpen, setIsTriageOpen]);

  if (!isTriageOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!nome.trim()) {
      setErro('Por favor, informe seu nome para iniciarmos o atendimento');
      return;
    }

    setErro('');

    const localFinal = localCorpo === 'Outro' ? outroLocal.trim() || 'Não especificado' : localCorpo;
    const tamanhoFinal =
      tamanho === 'Outro' ? outroTamanho.trim() || 'Não especificado' : tamanho;

    let assuntoFormatado = 'Orçamento de Tatuagem';
    if (assunto === 'piercing') assuntoFormatado = 'Aplicação de Piercing';
    if (assunto === 'cobertura') assuntoFormatado = 'Cobertura ou Reforma (Cover-up)';
    if (assunto === 'duvidas') assuntoFormatado = 'Dúvidas Gerais / Outros';

    let message = '================================\n';
    message += ' MANTENA TATTOO - TRIAGEM CONTATO\n';
    message += '================================\n';
    message += `NOME: ${nome.trim()}\n`;
    message += `ASSUNTO: ${assuntoFormatado}\n`;

    if (assunto === 'orcamento' || assunto === 'cobertura') {
      message += `LOCAL NO CORPO: ${localFinal}\n`;
      message += `TAMANHO ESTIMADO: ${tamanhoFinal}\n`;
    }

    if (detalhes.trim()) {
      message += `DETALHES / IDEIA: ${detalhes.trim()}\n`;
    }

    message += '--------------------------------\n';
    message += 'Olá Mantena Tattoo! Acabei de preencher a triagem no site e gostaria de saber os próximos passos e disponibilidade de horários.';

    const url = `https://wa.me/5531975425077?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
    setIsTriageOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={() => setIsTriageOpen(false)}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-xl max-h-[calc(100dvh-4rem)] bg-[#18181b] border border-white/15 shadow-2xl z-10 flex flex-col">
        <div className="shrink-0 flex items-center justify-between px-6 py-4 sm:px-8 border-b border-white/10">
          <div>
            <span className="text-xs font-bold text-[#F8133C] tracking-widest uppercase block mb-1">
              Atendimento Especializado
            </span>
            <h2 className="text-xl sm:text-2xl font-black uppercase text-white tracking-tight">
              Triagem de Contato
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsTriageOpen(false)}
            className="text-neutral-400 hover:text-white p-1"
            aria-label="Fechar modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto p-6 sm:p-8" data-lenis-prevent>
          {erro && (
            <div className="mb-6 bg-red-900/30 border border-red-500/50 p-3 text-red-200 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
              <span>{erro}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5 text-sm">
          {/* Nome */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
              Seu Nome Completo *
            </label>
            <input
              type="text"
              required
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Ex: João da Silva"
              className="w-full bg-[#121213] border border-white/10 px-4 py-3 text-white placeholder-neutral-500 focus:outline-none focus:border-[#F8133C]"
            />
          </div>

          {/* Assunto */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
              Qual o seu interesse principal? *
            </label>
            <select
              value={assunto}
              onChange={(e) => setAssunto(e.target.value)}
              className="w-full bg-[#121213] border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-[#F8133C]"
            >
              <option value="orcamento">Orçamento de Tatuagem</option>
              <option value="cobertura">Cobertura ou Reforma (Cover-up)</option>
              <option value="piercing">Aplicação de Piercing</option>
              <option value="duvidas">Dúvidas Gerais / Outros</option>
            </select>
          </div>

          {/* Condicional de Orçamento ou Cobertura */}
          {(assunto === 'orcamento' || assunto === 'cobertura') && (
            <div className="space-y-5 pt-3 border-t border-white/10">
              {/* Local do Corpo */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                  Local da Tatuagem no Corpo *
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    'Braço',
                    'Antebraço',
                    'Perna',
                    'Panturrilha',
                    'Costas',
                    'Peito',
                    'Costela',
                    'Pescoço',
                    'Outro',
                  ].map((loc) => (
                    <button
                      key={loc}
                      type="button"
                      onClick={() => setLocalCorpo(loc)}
                      className={`py-2 px-3 text-xs font-semibold border transition text-center ${
                        localCorpo === loc
                          ? 'bg-[#F8133C] text-white border-[#F8133C]'
                          : 'bg-[#121213] text-neutral-300 border-white/10 hover:border-white/30'
                      }`}
                    >
                      {loc}
                    </button>
                  ))}
                </div>

                {localCorpo === 'Outro' && (
                  <input
                    type="text"
                    value={outroLocal}
                    onChange={(e) => setOutroLocal(e.target.value)}
                    placeholder="Especifique o local do corpo (ex: mão, tornozelo, clavícula...)"
                    className="w-full mt-2.5 bg-[#121213] border border-white/10 px-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#F8133C]"
                  />
                )}
              </div>

              {/* Tamanho da Tatuagem */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                  Tamanho Aproximado *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {[
                    'Pequena (até 5 cm)',
                    'Média (5 a 15 cm)',
                    'Grande (15 a 30 cm)',
                    'Fechamento de membro',
                    'Outro',
                  ].map((tam) => (
                    <button
                      key={tam}
                      type="button"
                      onClick={() => setTamanho(tam)}
                      className={`py-2 px-3 text-xs font-semibold border transition text-left ${
                        tamanho === tam
                          ? 'bg-[#F8133C] text-white border-[#F8133C]'
                          : 'bg-[#121213] text-neutral-300 border-white/10 hover:border-white/30'
                      }`}
                    >
                      {tam}
                    </button>
                  ))}
                </div>

                {tamanho === 'Outro' && (
                  <input
                    type="text"
                    value={outroTamanho}
                    onChange={(e) => setOutroTamanho(e.target.value)}
                    placeholder="Especifique o tamanho desejado (ex: 8x12 cm, mini tattoo...)"
                    className="w-full mt-2.5 bg-[#121213] border border-white/10 px-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#F8133C]"
                  />
                )}
              </div>
            </div>
          )}

          {/* Ideia / Detalhes */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
              Descreva sua Ideia ou Dúvida
            </label>
            <textarea
              rows={3}
              value={detalhes}
              onChange={(e) => setDetalhes(e.target.value)}
              placeholder="Descreva o desenho, estilo desejado (ex: traço fino, sombreado, geek, frase) ou detalhes do que precisa..."
              className="w-full bg-[#121213] border border-white/10 px-4 py-3 text-white placeholder-neutral-500 focus:outline-none focus:border-[#F8133C] resize-none"
            />
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full bg-[#F8133C] hover:bg-[#d90e32] text-white font-extrabold text-xs uppercase tracking-widest py-4 transition duration-200 shadow-xl shadow-[#F8133C]/25 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Enviar Triagem para o WhatsApp</span>
            </button>
            <p className="text-[11px] text-neutral-400 text-center mt-2.5">
              Seus dados serão enviados formatados para agilizar seu atendimento direto no estúdio.
            </p>
          </div>
          </form>
        </div>
      </div>
    </div>
  );
}
