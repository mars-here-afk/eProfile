import { useEffect } from 'react';

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, label, [role="button"], [role="tab"]';

export function CustomCursor() {
  useEffect(() => {
    const isFinePointer =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const isReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasTouch =
      typeof window !== 'undefined' &&
      ('ontouchstart' in window || navigator.maxTouchPoints > 0);

    if (!isFinePointer || isReducedMotion || hasTouch) {
      return;
    }

    const cursor = document.createElement('div');
    cursor.id = 'ref-cursor';
    cursor.setAttribute('aria-hidden', 'true');
    cursor.innerHTML = '<span class="cursor-dot"></span><span class="cursor-label">VIEW</span>';
    document.body.appendChild(cursor);

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let hasMoved = false;
    let rafId: number | null = null;

    const updateHoverState = (clientX: number, clientY: number, fallbackTarget?: EventTarget | null) => {
      const topEl =
        (document.elementFromPoint(clientX, clientY) as HTMLElement | null) ??
        (fallbackTarget as HTMLElement | null);

      if (!topEl) {
        cursor.classList.remove('is-view', 'is-hovering');
        return;
      }

      if (topEl.closest("[data-cursor='view']")) {
        cursor.classList.add('is-view');
        cursor.classList.remove('is-hovering');
      } else if (topEl.closest(INTERACTIVE_SELECTOR)) {
        cursor.classList.add('is-hovering');
        cursor.classList.remove('is-view');
      } else {
        cursor.classList.remove('is-view', 'is-hovering');
      }
    };

    const ensureVisible = () => {
      if (!hasMoved) return;
      document.body.classList.add('custom-cursor-active');
      cursor.classList.add('is-visible');
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    function tick() {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;
      const offset = cursor.classList.contains('is-view')
        ? 34
        : cursor.classList.contains('is-hovering')
          ? 23
          : 17;
      cursor.style.transform = `translate3d(${currentX - offset}px, ${currentY - offset}px, 0)`;
      rafId = window.requestAnimationFrame(tick);
    }

    const handlePointerMove = (e: MouseEvent | PointerEvent) => {
      if ('pointerType' in e && e.pointerType === 'touch') {
        cursor.classList.remove('is-visible');
        document.body.classList.remove('custom-cursor-active');
        return;
      }
      targetX = e.clientX;
      targetY = e.clientY;
      if (!hasMoved) {
        hasMoved = true;
        currentX = targetX;
        currentY = targetY;
      }
      ensureVisible();
      updateHoverState(targetX, targetY, e.target);
    };

    // Keep cursor visible and synced during clicks, press, release, and focus changes
    const handlePointerInteraction = (e: MouseEvent | PointerEvent) => {
      if ('pointerType' in e && e.pointerType === 'touch') return;
      if (typeof e.clientX === 'number' && typeof e.clientY === 'number' && (e.clientX !== 0 || e.clientY !== 0)) {
        targetX = e.clientX;
        targetY = e.clientY;
        hasMoved = true;
      }
      ensureVisible();
      updateHoverState(targetX, targetY, e.target);
    };

    const handleFocusIn = () => {
      if (hasMoved) {
        ensureVisible();
        updateHoverState(targetX, targetY);
      }
    };

    const handleDocumentMouseLeave = (e: MouseEvent) => {
      // Only hide when pointer actually exits the browser viewport
      if (e.relatedTarget === null) {
        cursor.classList.remove('is-visible');
      }
    };

    const handleDocumentMouseEnter = () => {
      ensureVisible();
    };

    const handleWindowFocus = () => {
      if (hasMoved) {
        ensureVisible();
        updateHoverState(targetX, targetY);
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerInteraction, { passive: true });
    window.addEventListener('mousedown', handlePointerInteraction, { passive: true });
    window.addEventListener('mouseup', handlePointerInteraction, { passive: true });
    window.addEventListener('click', handlePointerInteraction, { passive: true });
    window.addEventListener('focus', handleWindowFocus, { passive: true });
    document.addEventListener('focusin', handleFocusIn, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleDocumentMouseLeave);
    document.documentElement.addEventListener('mouseenter', handleDocumentMouseEnter);

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerInteraction);
      window.removeEventListener('mousedown', handlePointerInteraction);
      window.removeEventListener('mouseup', handlePointerInteraction);
      window.removeEventListener('click', handlePointerInteraction);
      window.removeEventListener('focus', handleWindowFocus);
      document.removeEventListener('focusin', handleFocusIn);
      document.documentElement.removeEventListener('mouseleave', handleDocumentMouseLeave);
      document.documentElement.removeEventListener('mouseenter', handleDocumentMouseEnter);
      cursor.remove();
    };
  }, []);

  return null;
}
