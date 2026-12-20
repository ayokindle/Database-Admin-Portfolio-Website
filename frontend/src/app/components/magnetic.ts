import type { PointerEvent } from "react";

/** Pulls a button slightly towards the mouse. Does nothing on touch or with reduced motion. */
export const magnetic = {
  onPointerMove(e: PointerEvent<HTMLElement>) {
    if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left - box.width / 2) * 0.18;
    const y = (e.clientY - box.top - box.height / 2) * 0.3;
    e.currentTarget.style.translate = `${x}px ${y}px`;
  },
  onPointerLeave(e: PointerEvent<HTMLElement>) {
    e.currentTarget.style.translate = "";
  },
};
