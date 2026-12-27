"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const ContactScene = dynamic(() => import("./ContactScene"), {
  ssr: false,
  loading: () => null,
});

/**
 * Lazily mounts the Contact Three.js scene only at `lg+`. Below that
 * breakpoint (and without JS) the CSS orbit fallback is all that renders,
 * so mobile never downloads the chunk or opens a second WebGL context.
 */
export function ContactSceneWrapper() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const update = () => setEnabled(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return (
    <div className="relative h-full w-full" aria-hidden="true">
      {/* Static CSS fallback: loading, no-JS, WebGL failure, or pre-hydration */}
      <div className="absolute inset-0 grid place-items-center">
        <div className="relative h-[72%] w-[72%]">
          <div className="absolute inset-0 rounded-full border border-amber/30 bg-[radial-gradient(circle_at_35%_30%,rgba(241,205,138,0.32),rgba(217,164,65,0.08)_46%,transparent_70%)]" />
          <div className="absolute inset-[13%] rounded-full border border-iris/30" />
          <div className="absolute inset-[26%] rounded-full border border-aqua/25" />
          <div className="spin-slow absolute inset-[-4%] rounded-full border border-transparent border-r-aqua/50 border-t-amber/80" />
          <div className="absolute left-1/2 top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-gradient-to-br from-amber-soft to-amber shadow-[0_0_24px_rgba(217,164,65,0.8)]" />
        </div>
      </div>

      {enabled ? (
        <div className="absolute inset-0">
          <ContactScene />
        </div>
      ) : null}
    </div>
  );
}
