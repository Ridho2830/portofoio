'use client';

import { STUDIO_EASE } from '@/lib/motion';
import {
  motion,
  useInView,
  useReducedMotion,
  type MotionStyle
} from 'framer-motion';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

interface ProjectMediaPreviewProps {
  image: string;
  imageAlt: string;
  demoVideo?: string;
  isCardHovered: boolean;
  onOpenDetails: () => void;
  title: string;
  viewTransitionName?: string;
}

/**
 * Effect #2 (Image Clip Reveal) + Optional Video Preview:
 * - Unmasks project screenshot smoothly via clip-path when entering the viewport.
 * - Hover video preview (muted, loop, lazy-loaded) on desktop; explicit Play/Pause button on touch/mobile.
 * - Strictly honors prefers-reduced-motion.
 */
export function ProjectMediaPreview({
  image,
  imageAlt,
  demoVideo,
  isCardHovered,
  onOpenDetails,
  title,
  viewTransitionName
}: ProjectMediaPreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const isNearViewport = useInView(containerRef, {
    once: true,
    margin: '200px'
  });
  const prefersReducedMotion = useReducedMotion();

  const [canHover, setCanHover] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    setCanHover(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setCanHover(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const hasValidVideo = Boolean(demoVideo) && !videoFailed;

  useEffect(() => {
    if (!hasValidVideo || !canHover || prefersReducedMotion) return;
    const video = videoRef.current;
    if (!video) return;

    if (isCardHovered) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  }, [isCardHovered, hasValidVideo, canHover, prefersReducedMotion]);

  const handleMobileTogglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const vtStyle: MotionStyle | undefined = viewTransitionName
    ? { viewTransitionName }
    : undefined;

  return (
    <motion.div
      ref={containerRef}
      style={vtStyle}
      initial={
        prefersReducedMotion
          ? false
          : { clipPath: 'inset(10% 0% 0% 0% round 12px)', opacity: 0.2 }
      }
      whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 12px)', opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.72, ease: STUDIO_EASE }}
      className="relative aspect-[16/10] w-full overflow-hidden rounded-[12px] border border-line bg-bg"
    >
      <button
        type="button"
        onClick={onOpenDetails}
        aria-label={`Read ${title} case study`}
        className="relative block h-full w-full cursor-pointer text-left"
      >
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 660px"
          className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />

        {hasValidVideo && isNearViewport && (
          <video
            ref={videoRef}
            src={demoVideo}
            muted
            loop
            playsInline
            preload="none"
            poster={image}
            onCanPlay={() => setVideoReady(true)}
            onError={() => {
              setVideoFailed(true);
              setIsPlaying(false);
            }}
            className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-300 ${
              isPlaying && videoReady ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}
      </button>

      {hasValidVideo && (!canHover || prefersReducedMotion) && (
        <button
          type="button"
          onClick={handleMobileTogglePlay}
          aria-label={
            isPlaying
              ? `Pause ${title} preview video`
              : `Play ${title} preview video`
          }
          className="absolute right-3 bottom-3 z-10 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-line bg-surface/95 px-4 py-2 text-xs font-medium text-primary shadow-sm backdrop-blur-sm"
        >
          <span
            aria-hidden="true"
            className="inline-block h-2 w-2 rounded-full bg-accent"
          />
          <span>{isPlaying ? 'Pause preview' : 'Play preview'}</span>
        </button>
      )}
    </motion.div>
  );
}
