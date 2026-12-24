'use client';

import { RotateCw } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';

const VIDEO_SOURCES = ['/avatar/character-turn.mp4', '/avatar/character-turn-2.mp4'];
const FRAMES_PER_VIDEO = 64;

export default function AvatarVideoScrubber() {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<HTMLCanvasElement[]>([]);
  const [angleLabel, setAngleLabel] = useState('Front');
  const [loadedCount, setLoadedCount] = useState(0);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let cancelled = false;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const displayW = stage.clientWidth || 560;
    const displayH = stage.clientHeight || 480;
    canvas.width = Math.round(displayW * dpr);
    canvas.height = Math.round(displayH * dpr);

    const drawCroppedVideoFrame = (
      targetCtx: CanvasRenderingContext2D,
      source: HTMLVideoElement | HTMLCanvasElement,
      outW: number,
      outH: number
    ) => {
      const vw = source instanceof HTMLVideoElement ? source.videoWidth : source.width;
      const vh = source instanceof HTMLVideoElement ? source.videoHeight : source.height;
      if (!vw || !vh) return;

      if (source instanceof HTMLVideoElement) {
        // Crop central 56% width x 96% height to frame character + turntable disc and exclude corner watermark
        const sx = vw * 0.22;
        const sy = vh * 0.01;
        const sw = vw * 0.56;
        const sh = vh * 0.96;

        const srcAspect = sw / sh;
        const dstAspect = outW / outH;
        let drawW = outW;
        let drawH = outH;
        let dx = 0;
        let dy = 0;

        if (srcAspect > dstAspect) {
          drawH = outH;
          drawW = outH * srcAspect;
          dx = (outW - drawW) / 2;
        } else {
          drawW = outW;
          drawH = outW / srcAspect;
          dy = (outH - drawH) / 2;
        }

        targetCtx.clearRect(0, 0, outW, outH);
        targetCtx.drawImage(source, sx, sy, sw, sh, dx, dy, drawW, drawH);
      } else {
        targetCtx.clearRect(0, 0, outW, outH);
        targetCtx.drawImage(source, 0, 0, outW, outH);
      }
    };

    const syncHeroBackgroundGradient = () => {
      try {
        const sampleX = Math.round(canvas.width * 0.08);
        const topPx = ctx.getImageData(sampleX, Math.round(canvas.height * 0.08), 1, 1).data;
        const midPx = ctx.getImageData(sampleX, Math.round(canvas.height * 0.52), 1, 1).data;
        const floorPx = ctx.getImageData(sampleX, Math.round(canvas.height * 0.90), 1, 1).data;

        const heroEl = stage.closest('.hero-section') as HTMLElement | null;
        if (heroEl && topPx[3] > 200 && midPx[3] > 200 && floorPx[3] > 200) {
          heroEl.style.setProperty('--hero-top', `rgb(${topPx[0]}, ${topPx[1]}, ${topPx[2]})`);
          heroEl.style.setProperty('--hero-mid', `rgb(${midPx[0]}, ${midPx[1]}, ${midPx[2]})`);
          heroEl.style.setProperty('--hero-floor', `rgb(${floorPx[0]}, ${floorPx[1]}, ${floorPx[2]})`);
        }
      } catch {
        // Fallback CSS variables remain active
      }
    };

    const renderPhase = (phase: number) => {
      const norm = ((phase % 1) + 1) % 1;
      const frames = framesRef.current;
      if (frames.length === 0) return;

      const idx = Math.min(frames.length - 1, Math.floor(norm * frames.length));
      const cached = frames[idx];
      if (cached) {
        drawCroppedVideoFrame(ctx, cached, canvas.width, canvas.height);
      }
    };

    const bakeSingleVideo = (srcUrl: string, isFirst: boolean) =>
      new Promise<HTMLCanvasElement[]>((resolve) => {
        const video = document.createElement('video');
        video.src = srcUrl;
        video.muted = true;
        video.playsInline = true;
        video.preload = 'auto';
        video.crossOrigin = 'anonymous';

        const cleanup = () => {
          video.removeEventListener('loadeddata', onLoaded);
          video.removeEventListener('error', onError);
          video.src = '';
        };

        const onError = () => {
          cleanup();
          resolve([]);
        };

        const onLoaded = async () => {
          if (cancelled || !video.duration || !video.videoWidth) {
            cleanup();
            resolve([]);
            return;
          }

          if (isFirst && framesRef.current.length === 0) {
            drawCroppedVideoFrame(ctx, video, canvas.width, canvas.height);
            syncHeroBackgroundGradient();
          }

          const baked: HTMLCanvasElement[] = [];
          const seekTo = (t: number) =>
            new Promise<void>((res) => {
              let done = false;
              const finish = () => {
                if (done) return;
                done = true;
                video.removeEventListener('seeked', finish);
                res();
              };
              video.addEventListener('seeked', finish, { once: true });
              video.currentTime = Math.min(Math.max(t, 0), Math.max(video.duration - 0.03, 0));
              setTimeout(finish, 180);
            });

          for (let i = 0; i < FRAMES_PER_VIDEO; i++) {
            if (cancelled) break;
            const t = (i / FRAMES_PER_VIDEO) * Math.max(video.duration - 0.04, 0.1);
            await seekTo(t);
            if (cancelled) break;

            const frameCanvas = document.createElement('canvas');
            frameCanvas.width = canvas.width;
            frameCanvas.height = canvas.height;
            const fCtx = frameCanvas.getContext('2d');
            if (fCtx) {
              drawCroppedVideoFrame(fCtx, video, frameCanvas.width, frameCanvas.height);
              baked.push(frameCanvas);
            }
          }

          cleanup();
          resolve(baked);
        };

        video.addEventListener('loadeddata', onLoaded, { once: true });
        video.addEventListener('error', onError, { once: true });
        video.load();
      });

    const loadAllVideos = async () => {
      const joined: HTMLCanvasElement[] = [];
      for (let vIdx = 0; vIdx < VIDEO_SOURCES.length; vIdx++) {
        if (cancelled) return;
        const frames = await bakeSingleVideo(VIDEO_SOURCES[vIdx], vIdx === 0);
        if (cancelled) return;
        joined.push(...frames);
        framesRef.current = [...joined];
        setLoadedCount(vIdx + 1);
        if (vIdx === 0 && joined[0]) {
          drawCroppedVideoFrame(ctx, joined[0], canvas.width, canvas.height);
          syncHeroBackgroundGradient();
        }
      }
    };

    loadAllVideos();

    let targetPhase = 0;
    let currentPhase = 0;
    let isDragging = false;
    let dragStartX = 0;
    let dragBasePhase = 0;
    let manualSpinOffset = 0;
    let lastLabel = 'Front';

    const onPointerMove = (e: PointerEvent) => {
      if (isDragging) {
        const dx = (e.clientX - dragStartX) / 280;
        targetPhase = dragBasePhase + dx;
        return;
      }

      const rect = stage.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const normX = Math.max(-1, Math.min(1, (e.clientX - cx) / Math.max(window.innerWidth * 0.44, 240)));
      // Smoothly turns left/right across the joined video seam around 0 (Front)
      const videoSpan = framesRef.current.length > FRAMES_PER_VIDEO ? 0.13 : 0.24;
      targetPhase = manualSpinOffset + normX * videoSpan;
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragStartX = e.clientX;
      dragBasePhase = currentPhase;
    };

    const onPointerUp = () => {
      if (isDragging) {
        manualSpinOffset = currentPhase;
      }
      isDragging = false;
    };

    const onDoubleClick = () => {
      manualSpinOffset = 0;
      targetPhase = 0;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('dblclick', onDoubleClick);

    const onResize = () => {
      if (!stage || !canvas) return;
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = stage.clientWidth || 560;
      const h = stage.clientHeight || 480;
      canvas.width = Math.round(w * nextDpr);
      canvas.height = Math.round(h * nextDpr);
      renderPhase(currentPhase);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    let lastDrawnIdx = -1;

    const tick = () => {
      rafId = requestAnimationFrame(tick);

      currentPhase += (targetPhase - currentPhase) * 0.12;
      const wrapped = ((currentPhase % 1) + 1) % 1;

      const total = framesRef.current.length;
      if (total > 0) {
        const idx = Math.min(total - 1, Math.floor(wrapped * total));
        if (idx !== lastDrawnIdx) {
          lastDrawnIdx = idx;
          renderPhase(wrapped);
        }

        // Local phase within whichever of the joined 360° clips is active
        const localPhase = ((idx % FRAMES_PER_VIDEO) / FRAMES_PER_VIDEO);
        const nextLabel =
          localPhase < 0.14 || localPhase > 0.86
            ? 'Front'
            : localPhase >= 0.14 && localPhase < 0.38
              ? 'Right side'
              : localPhase >= 0.38 && localPhase < 0.62
                ? 'Back'
                : 'Left side';

        if (nextLabel !== lastLabel) {
          lastLabel = nextLabel;
          setAngleLabel(nextLabel);
        }
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('dblclick', onDoubleClick);
    };
  }, []);

  return (
    <div className="avatar-hero-direct">
      <div ref={stageRef} className="avatar-direct-stage" aria-label="Interactive 360 degree avatar of Aangi Shah">
        <canvas
          ref={canvasRef}
          className="avatar-video-canvas"
          title="Move cursor to turn · Drag to rotate 360° · Double-click to reset"
        />
      </div>
      <div className="avatar-direct-caption">
        <span className="avatar-angle-tag">{angleLabel}</span>
        <span className="avatar-quiet-caption">
          <RotateCw size={16} strokeWidth={1.5} />
          {loadedCount >= VIDEO_SOURCES.length
            ? 'Move cursor or drag 360°'
            : `Joining turnaround (${loadedCount}/${VIDEO_SOURCES.length})`}
        </span>
      </div>
    </div>
  );
}
