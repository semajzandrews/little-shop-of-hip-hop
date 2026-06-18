"use client";

import { useEffect, useRef } from "react";

/* A visibility-gated reveal. Content is visible by default; only when <html>
   carries `reveal-armed` (set pre-hydration when the tab is visible and motion
   is allowed) does it start hidden and rise in on view. IntersectionObserver
   adds `.in`; if it never fires, `.reveal-armed .reveal` simply stays at its
   armed state, so we also add `.in` after a short fallback timer. */
export default function Reveal({
  children,
  delay = 0,
  as = "div",
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  as?: "div" | "span" | "li";
  className?: string;
}) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!document.documentElement.classList.contains("reveal-armed")) {
      el.classList.add("in");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            el.classList.add("in");
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    const t = window.setTimeout(() => el.classList.add("in"), 1600);
    return () => {
      io.disconnect();
      window.clearTimeout(t);
    };
  }, []);

  const Tag = as as React.ElementType;
  return (
    <Tag
      ref={ref as React.Ref<HTMLElement>}
      className={`reveal ${className}`}
      style={{ ["--d" as string]: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}
