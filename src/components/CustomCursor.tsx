import { useEffect } from 'react';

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

    if (!isFinePointer || isReducedMotion || 'ontouchstart' in window) {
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

    function tick() {
      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;
      const offset = cursor.classList.contains('is-view')
        ? 34
        : cursor.classList.contains('is-hovering')
          ? 23
          : 17;
      cursor.style.transform = `translate3d(${currentX - offset}px, ${currentY - offset}px, 0)`;
      rafId = window.requestAnimationFrame(tick);
    }

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!hasMoved) {
        hasMoved = true;
        currentX = targetX;
        currentY = targetY;
        document.body.classList.add('custom-cursor-active');
        cursor.classList.add('is-visible');
        if (!rafId) {
          rafId = window.requestAnimationFrame(tick);
        }
      }
    };

    const handleMouseLeave = () => {
      cursor.classList.remove('is-visible');
    };

    const handleMouseEnter = () => {
      if (hasMoved) {
        cursor.classList.add('is-visible');
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest("[data-cursor='view']")) {
        cursor.classList.add('is-view');
        cursor.classList.remove('is-hovering');
      } else if (target.closest('a, button, input, textarea')) {
        cursor.classList.add('is-hovering');
        cursor.classList.remove('is-view');
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest("[data-cursor='view']")) {
        cursor.classList.remove('is-view');
      }
      if (target.closest('a, button, input, textarea')) {
        cursor.classList.remove('is-hovering');
      }
    };

    document.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      document.body.classList.remove('custom-cursor-active');
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
      cursor.remove();
    };
  }, []);

  return null;
}
