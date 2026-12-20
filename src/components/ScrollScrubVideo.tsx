"use client";

import { useEffect, useRef, useState } from "react";

interface ScrollScrubVideoProps {
  src: string;
  poster: string;
  fallbackImage: string;
  alt: string;
  playbackRate?: number;
}

/**
 * Ruhiger, barrierefreier Video-Loop-Player (analog zu Alpha Inspiration).
 * Fällt bei prefers-reduced-motion oder noch nicht generiertem Video sauber
 * auf das statische Bild bzw. eine architektonische Grafik zurück.
 */
export function ScrollScrubVideo({
  src,
  poster,
  fallbackImage,
  alt,
  playbackRate = 0.6,
}: ScrollScrubVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reducedMotion || videoFailed) return;

    const applyRate = () => {
      video.defaultPlaybackRate = playbackRate;
      video.playbackRate = playbackRate;
    };

    applyRate();
    video.addEventListener("loadedmetadata", applyRate);
    video.addEventListener("play", applyRate);
    return () => {
      video.removeEventListener("loadedmetadata", applyRate);
      video.removeEventListener("play", applyRate);
    };
  }, [playbackRate, reducedMotion, videoFailed]);

  return (
    <div className="mx-auto w-full max-w-[min(100%,calc(56vh*16/9))] overflow-hidden bg-[#102859]">
      {reducedMotion || videoFailed ? (
        <img
          src={fallbackImage}
          alt={alt}
          width={1280}
          height={720}
          className="aspect-video w-full object-cover"
        />
      ) : (
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-label={alt}
          onError={() => setVideoFailed(true)}
          className="aspect-video w-full object-cover"
        />
      )}
    </div>
  );
}
