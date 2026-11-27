'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import { lockScroll, unlockScroll } from '@/lib/lenis';
import { X, Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';

export default function CartDrawer() {
  const { items, removeItem, updateQuantity, clearCart, cartTotal, isCartOpen, setIsCartOpen } =
    useCart();

  useEffect(() => {
    if (!isCartOpen) return;

    lockScroll();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsCartOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      unlockScroll();
    };
  }, [isCartOpen, setIsCartOpen]);

  if (!isCartOpen) return null;

  const formatPrice = (val: number) => {
    return val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  const handleCheckoutWhatsApp = () => {
    if (items.length === 0) return;

    const now = new Date();
    const dateFormatted = now.toLocaleDateString('pt-BR');
    const timeFormatted = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

    let message = '================================\n';
    message += '     MANTENA TATTOO - PEDIDO    \n';
    message += '================================\n';
    message += `DATA: ${dateFormatted} ${timeFormatted}\n`;
    message += 'ENDERECO: R. Jacutinga, 655 - BH/MG\n';
    message += 'TEL: (31) 97542-5077\n';
    message += '--------------------------------\n';
    message += 'ITENS DO PEDIDO:\n';

    items.forEach((item, index) => {
      const itemNum = String(index + 1).padStart(2, '0');
      const subtotal = item.price * item.quantity;
      message += `${itemNum}. ${item.title.toUpperCase()}\n`;
      message += `    ${item.quantity} un x ${formatPrice(item.price)} = ${formatPrice(subtotal)}\n`;
    });

    const totalQty = items.reduce((sum, i) => sum + i.quantity, 0);

    message += '--------------------------------\n';
    message += `TOTAL DE ITENS: ${totalQty}\n`;
    message += `VALOR TOTAL: ${formatPrice(cartTotal)}\n`;
    message += '================================\n';
    message += 'Ola Mantena Tattoo! Gostaria de confirmar a disponibilidade e retirada/entrega deste pedido.';

    const url = `https://wa.me/5531975425077?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#18181b] border-l border-white/10 shadow-2xl flex flex-col justify-between">
          {/* Header */}
          <div className="p-6 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ShoppingBag className="w-6 h-6 text-[#F8133C]" />
              <h2 className="text-lg font-black uppercase text-white tracking-wider">
                Carrinho de Compras
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setIsCartOpen(false)}
              className="text-neutral-400 hover:text-white p-1"
              aria-label="Fechar carrinho"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Items List */}
          <div
            className="flex-1 overflow-y-auto p-6 space-y-4 divide-y divide-white/5"
            data-lenis-prevent
          >
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <ShoppingBag className="w-16 h-16 text-neutral-600 mb-4" />
                <p className="text-base font-bold text-white uppercase mb-2">Seu carrinho está vazio</p>
                <p className="text-xs text-neutral-400 max-w-xs">
                  Adicione pomadas, sabonetes ou camisetas da loja para montar seu pedido.
                </p>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="pt-4 first:pt-0 flex items-center gap-4">
                  <div className="w-16 h-16 bg-[#121213] border border-white/10 relative shrink-0 p-1">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="64px"
                      className="object-contain"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="text-xs font-black text-white uppercase truncate mb-1">
                      {item.title}
                    </h3>
                    <div className="text-xs text-[#F8133C] font-black">
                      {formatPrice(item.price)}
                    </div>

                    <div className="flex items-center gap-2 mt-2">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, -1)}
                        className="w-6 h-6 bg-white/5 hover:bg-white/15 text-white flex items-center justify-center text-xs border border-white/10"
                        aria-label="Diminuir quantidade"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold text-white px-2">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, 1)}
                        className="w-6 h-6 bg-white/5 hover:bg-white/15 text-white flex items-center justify-center text-xs border border-white/10"
                        aria-label="Aumentar quantidade"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-xs font-black text-white mb-2">
                      {formatPrice(item.price * item.quantity)}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="text-neutral-500 hover:text-red-400 p-1"
                      aria-label="Remover item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Receipt Summary */}
          {items.length > 0 && (
            <div className="p-6 border-t border-white/10 bg-[#121213]">
              {/* Receipt Preview box */}
              <div className="bg-[#18181b] border border-dashed border-white/20 p-4 font-mono text-xs text-neutral-300 space-y-1.5 mb-5 rounded">
                <div className="text-center font-bold text-white pb-1 border-b border-white/10">
                  --- NOTA DE PEDIDO ---
                </div>
                <div className="flex justify-between pt-1">
                  <span>Subtotal:</span>
                  <span>{formatPrice(cartTotal)}</span>
                </div>
                <div className="flex justify-between font-bold text-white pt-1 border-t border-white/10 text-sm">
                  <span>TOTAL GERAL:</span>
                  <span className="text-[#F8133C]">{formatPrice(cartTotal)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCheckoutWhatsApp}
                className="w-full bg-[#F8133C] hover:bg-[#d90e32] text-white font-extrabold text-xs uppercase tracking-widest py-4 transition duration-200 shadow-xl shadow-[#F8133C]/25 text-center flex items-center justify-center gap-2"
              >
                <span>Enviar Pedido para o WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={clearCart}
                className="w-full mt-2 text-center text-neutral-500 hover:text-neutral-300 text-[11px] uppercase tracking-wider py-1.5"
              >
                Limpar carrinho
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
