"use client";

import { useEffect, useRef } from "react";

export function GlobeVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true;
    const play = () => {
      const pending = video.play();
      if (pending) pending.catch(() => undefined);
    };
    play();
    video.addEventListener("loadeddata", play);
    const onVisible = () => {
      if (document.visibilityState === "visible") play();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      video.removeEventListener("loadeddata", play);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  return (
    <video
      ref={ref}
      className="absolute inset-0 h-full w-full object-cover"
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      poster="/brand/globe-poster.jpg"
      aria-hidden="true"
    >
      <source src="/brand/globe.mp4" type="video/mp4" />
    </video>
  );
}
