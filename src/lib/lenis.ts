import type Lenis from 'lenis';

export const lenisStore: { current: Lenis | null } = { current: null };

let locks = 0;

export function lockScroll() {
  locks++;
  lenisStore.current?.stop();
}

export function unlockScroll() {
  locks = Math.max(0, locks - 1);
  if (locks === 0) lenisStore.current?.start();
}
