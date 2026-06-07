"use client";

import { useEffect, useState } from "react";

type ProfilePhotoProps = {
  src: string;
  alt: string;
};

export function ProfilePhoto({ src, alt }: ProfilePhotoProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(false);

    const image = new window.Image();
    image.onload = () => setIsLoaded(true);
    image.onerror = () => setIsLoaded(false);
    image.src = src;
  }, [src]);

  return (
    <div className="relative mx-auto flex aspect-[4/5] w-full max-w-[280px] items-center justify-center overflow-hidden rounded-lg border border-neutral-200 bg-neutral-100 shadow-soft">
      {isLoaded ? (
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-neutral-100 text-neutral-700">
          <span className="flex h-24 w-24 items-center justify-center rounded-full border border-neutral-300 bg-white text-5xl font-semibold">
            R
          </span>
          <span className="mt-4 text-sm font-medium">Foto Profil</span>
        </div>
      )}
    </div>
  );
}
