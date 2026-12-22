"use client";

import { useEffect } from "react";

export function RevealObserver() {
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const els = document.querySelectorAll(".fade-in");
    if (!els.length) return;

    els.forEach((el) => {
      const htmlEl = el as HTMLElement;
      const isDelayed = htmlEl.classList.contains("fade-in--delayed");
      const delay = isDelayed ? "150ms" : "0ms";
      htmlEl.style.opacity = "0";
      htmlEl.style.transform = "translateY(16px)";
      htmlEl.style.transition = `opacity 0.6s var(--ease-out-quart) ${delay}, transform 0.6s var(--ease-out-quart) ${delay}`;
      htmlEl.style.animationName = "none";
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}
