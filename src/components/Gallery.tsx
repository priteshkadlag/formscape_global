"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

type Photo = { src: string; alt: string; caption?: string };

// Photo grid with a keyboard-accessible lightbox (native <dialog>).
export default function Gallery({
  photos,
  aspect = "aspect-[4/3]",
  contain = false,
  columns = "sm:grid-cols-2 lg:grid-cols-3",
}: {
  photos: Photo[];
  aspect?: string;
  contain?: boolean;
  columns?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();
  const step = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + photos.length) % photos.length)),
    [photos.length],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, step]);

  const current = index === null ? null : photos[index];

  return (
    <>
      <ul className={`grid gap-3 ${columns}`}>
        {photos.map((p, i) => (
          <li key={p.src}>
            <button
              type="button"
              onClick={() => open(i)}
              className={`group relative block w-full overflow-hidden bg-navy ${aspect}`}
              aria-label={`Open image: ${p.caption ?? p.alt}`}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className={`${contain ? "object-contain bg-white p-2" : "object-cover"} transition-transform duration-700 ease-out group-hover:scale-105`}
              />
            </button>
            {p.caption && <p className="mt-2 text-sm opacity-70">{p.caption}</p>}
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        onClose={() => setIndex(null)}
        onClick={(e) => e.target === dialog.current && close()}
        className="m-0 h-full max-h-none w-full max-w-none bg-ink/95 p-0 text-cream backdrop:bg-ink/80"
      >
        {current && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between px-5 py-4 font-mono text-xs uppercase tracking-[0.2em]">
              <span>
                {index! + 1} / {photos.length}
              </span>
              <button type="button" onClick={close} className="h-11 px-3 hover:text-lime" autoFocus>
                Close ✕
              </button>
            </div>
            <div className="relative flex-1">
              <Image src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" />
            </div>
            <div className="flex items-center justify-between gap-4 px-5 py-4">
              <button type="button" onClick={() => step(-1)} className="h-11 px-3 font-semibold hover:text-lime">
                ← Previous
              </button>
              <p className="truncate text-sm text-cream/70">{current.caption ?? current.alt}</p>
              <button type="button" onClick={() => step(1)} className="h-11 px-3 font-semibold hover:text-lime">
                Next →
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
