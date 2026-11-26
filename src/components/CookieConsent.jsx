import React, { useEffect, useRef, useState } from 'react';
import { acceptConsent, denyConsent, readConsent } from '../lib/cookie-consent';

export default function CookieConsent() {
  // App só renderiza no navegador (sem SSR): sem escolha guardada o aviso nasce visível, sem flash para quem já escolheu.
  const [visible, setVisible] = useState(() => readConsent() === null);
  const ref = useRef(null);

  // Reserva espaço no fim da página para o aviso não tapar botões do quiz.
  useEffect(() => {
    if (!visible || !ref.current) return undefined;
    const el = ref.current;
    const apply = () => {
      document.body.style.paddingBottom = `${el.offsetHeight + 24}px`;
    };
    apply();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(apply) : null;
    if (ro) ro.observe(el);
    return () => {
      if (ro) ro.disconnect();
      document.body.style.paddingBottom = '';
    };
  }, [visible]);

  if (!visible) return null;

  const accept = () => {
    acceptConsent();
    setVisible(false);
  };
  const deny = () => {
    denyConsent();
    setVisible(false);
  };

  return (
    <div
      ref={ref}
      role="region"
      aria-label="Aviso de cookies"
      data-cookie-notice
      className="fixed bottom-3 left-3 right-3 sm:right-auto sm:bottom-4 sm:left-4 sm:max-w-[27rem] z-40 rounded-2xl border border-gray-200 bg-white p-4 shadow-lg motion-safe:animate-[cookie-in_.25s_ease-out]"
      style={{ fontFamily: 'var(--font-main)' }}
    >
      <p className="text-sm leading-snug text-gray-700">
        Usamos cookies para medir a audiência do site e melhorar sua experiência.
      </p>
      <div className="mt-3 flex items-center gap-3">
        <button
          type="button"
          onClick={accept}
          className="inline-flex h-10 items-center justify-center rounded-xl bg-[#4CAF50] px-6 text-sm font-medium text-white shadow-md transition-colors hover:bg-green-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4CAF50] focus-visible:ring-offset-2"
        >
          Aceitar
        </button>
        <button
          type="button"
          onClick={deny}
          className="inline-flex h-10 items-center justify-center rounded-lg bg-transparent px-2 text-[13px] text-gray-600 underline underline-offset-2 hover:text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4CAF50] focus-visible:ring-offset-2"
        >
          Recusar
        </button>
      </div>
    </div>
  );
}
