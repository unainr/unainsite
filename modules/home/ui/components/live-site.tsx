"use client";

import { useEffect, useRef, useState } from "react";

const DESKTOP_WIDTH = 1440;

// image and sizes are accepted so ShippedWork.tsx needs no change
type Props = { href: string; name: string; image?: string; sizes?: string };

export default function LiveFrame({ href, name }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ scale: 0, height: 0 });
  const [visible, setVisible] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const resize = new ResizeObserver(([entry]) => {
      const scale = entry.contentRect.width / DESKTOP_WIDTH;
      if (scale) setBox({ scale, height: entry.contentRect.height / scale });
    });

    // load shortly before the card scrolls in, then keep it
    const view = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        view.disconnect();
      },
      { rootMargin: "300px" },
    );

    resize.observe(el);
    view.observe(el);
    return () => {
      resize.disconnect();
      view.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      {!loaded && (
        <div className="flex size-full animate-pulse items-center justify-center text-lg font-medium text-muted-foreground">
          Loading {name}…
        </div>
      )}

      {visible && box.scale > 0 && (
        <iframe
          src={href}
          title={`${name} live preview`}
          tabIndex={-1}
          sandbox="allow-scripts allow-same-origin"
          onLoad={() => setLoaded(true)}
          style={{ width: DESKTOP_WIDTH, height: box.height, transform: `scale(${box.scale})` }}
          className={`pointer-events-none absolute left-0 top-0 max-w-none origin-top-left border-0 transition-opacity duration-500 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  );
}