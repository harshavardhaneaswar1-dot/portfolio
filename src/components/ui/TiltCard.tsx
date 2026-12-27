"use client";

import {
  useEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
} from "react";

type TiltCardProps = {
  children: ReactNode;
  className?: string;
  /** Maximum rotation in degrees on each axis. */
  maxTilt?: number;
  style?: CSSProperties;
};

/**
 * Pointer-driven 3D tilt + glare for desktop mouse input only.
 * Disabled for touch, coarse pointers and `prefers-reduced-motion`.
 */
export function TiltCard({
  children,
  className = "",
  maxTilt = 5,
  style,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let frame = 0;
    let rect: DOMRect | null = null;
    let pending: { x: number; y: number } | null = null;

    const canTilt = () => finePointer.matches && !reducedMotion.matches;

    const reset = () => {
      if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
      pending = null;
      rect = null;
      element.removeAttribute("data-tilting");
      element.style.transform = "";
      element.style.removeProperty("--glare-opacity");
    };

    const apply = () => {
      frame = 0;
      if (!pending || !rect) return;
      const px = Math.min(Math.max(pending.x, 0), 1) - 0.5;
      const py = Math.min(Math.max(pending.y, 0), 1) - 0.5;
      const rotateX = (-py * 2 * maxTilt).toFixed(2);
      const rotateY = (px * 2 * maxTilt).toFixed(2);
      element.style.transform = `perspective(950px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      element.style.setProperty("--glare-x", `${((pending.x + 0.5) * 100).toFixed(1)}%`);
      element.style.setProperty("--glare-y", `${((pending.y + 0.5) * 100).toFixed(1)}%`);
      element.style.setProperty("--glare-opacity", "1");
    };

    const onPointerEnter = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !canTilt()) return;
      rect = element.getBoundingClientRect();
      element.setAttribute("data-tilting", "true");
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !canTilt()) return;
      if (!rect) rect = element.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pending = {
        x: (event.clientX - rect.left) / rect.width - 0.5,
        y: (event.clientY - rect.top) / rect.height - 0.5,
      };
      if (!frame) frame = requestAnimationFrame(apply);
    };

    const onPointerLeave = () => reset();

    element.addEventListener("pointerenter", onPointerEnter);
    element.addEventListener("pointermove", onPointerMove, { passive: true });
    element.addEventListener("pointerleave", onPointerLeave);
    element.addEventListener("pointercancel", onPointerLeave);
    finePointer.addEventListener("change", reset);
    reducedMotion.addEventListener("change", reset);

    return () => {
      reset();
      element.removeEventListener("pointerenter", onPointerEnter);
      element.removeEventListener("pointermove", onPointerMove);
      element.removeEventListener("pointerleave", onPointerLeave);
      element.removeEventListener("pointercancel", onPointerLeave);
      finePointer.removeEventListener("change", reset);
      reducedMotion.removeEventListener("change", reset);
    };
  }, [maxTilt]);

  return (
    <div ref={ref} className={`tilt-card ${className}`} style={style}>
      {children}
    </div>
  );
}
