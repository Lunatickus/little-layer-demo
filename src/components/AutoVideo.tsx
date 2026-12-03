"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

// A silent looping clip that starts when it scrolls into view and pauses
// when it leaves, so off-screen videos don't use battery or data.
export default function AutoVideo({
  src,
  poster,
  className = "",
  eager = false,
}: {
  src: string;
  poster: string;
  className?: string;
  /** Load right away (for the first screen) instead of when it comes near. */
  eager?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const v = ref.current;
    if (!v || reduce) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (v.preload !== "auto") {
            v.preload = "auto";
            v.load();
          }
          v.play().catch(() => {
            /* Autoplay can be blocked (e.g. low-power mode); the poster stays. */
          });
        } else {
          v.pause();
        }
      },
      { threshold: 0.3 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduce]);

  return (
    <video
      ref={ref}
      className={className}
      poster={poster}
      muted
      loop
      playsInline
      preload={eager ? "auto" : "none"}
      aria-hidden
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
