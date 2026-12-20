"use client";

import { useEffect, useRef } from "react";
import type { ServiceSlug } from "@/data/content";

interface ServiceAnimationStageProps {
  slug: ServiceSlug;
  videoSrc: string;
  imageSrc: string;
  alt: string;
  compact?: boolean;
}

/**
 * Mobil-sicherer Video-Loop-Player (iOS Safari & Android Chrome):
 * - Cache-Buster (?v=3) erzwingt die neuen tonlosen H.264-Main-Dateien
 * - Pausiert Off-Screen-Videos, damit mobile Hardware-Decoder nicht blockieren
 * - Setzt muted/playsinline explizit am DOM-Node + Retry bei Scroll/Touch
 */
export function ServiceAnimationStage({
  slug,
  videoSrc,
  imageSrc,
  alt,
  compact = false,
}: ServiceAnimationStageProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");

    let isVisible = true;

    const tryPlay = () => {
      if (!isVisible) return;
      video.muted = true;
      video.defaultPlaybackRate = 1.0;
      video.playbackRate = 1.0;
      if (
        slug === "website-redesign" &&
        video.currentTime < 0.35 &&
        Number.isFinite(video.duration) &&
        video.duration > 1
      ) {
        video.currentTime = 0.35;
      }
      if (video.paused) {
        void video.play().catch(() => {});
      }
    };

    tryPlay();
    video.addEventListener("loadeddata", tryPlay);
    video.addEventListener("canplay", tryPlay);

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          isVisible = entry.isIntersecting;
          if (isVisible) {
            tryPlay();
          } else if (compact && !video.paused) {
            video.pause();
          }
        }
      },
      { threshold: 0.1 }
    );
    io.observe(video);

    const onUserAction = () => {
      if (isVisible && video.paused) tryPlay();
    };
    window.addEventListener("touchstart", onUserAction, { passive: true });
    window.addEventListener("scroll", onUserAction, { passive: true });
    document.addEventListener("visibilitychange", onUserAction);

    return () => {
      io.disconnect();
      video.removeEventListener("loadeddata", tryPlay);
      video.removeEventListener("canplay", tryPlay);
      window.removeEventListener("touchstart", onUserAction);
      window.removeEventListener("scroll", onUserAction);
      document.removeEventListener("visibilitychange", onUserAction);
    };
  }, [slug, compact]);

  const wrapperClass = compact
    ? "relative aspect-[16/10] w-full overflow-hidden bg-[#0a1a3a]"
    : "relative mx-auto aspect-video w-full max-w-[min(100%,calc(52vh*16/9))] overflow-hidden bg-[#0a1a3a]";

  const bustedSrc = `${videoSrc}?v=3`;

  return (
    <div className={wrapperClass}>
      <video
        ref={videoRef}
        src={bustedSrc}
        poster={imageSrc}
        autoPlay
        loop
        muted
        playsInline
        preload={compact ? "metadata" : "auto"}
        aria-label={alt}
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
      />
    </div>
  );
}
