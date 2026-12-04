import React, { useEffect, useRef } from 'react';

export const ImmersiveEnvironment: React.FC = () => {
  const environmentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const environment = environmentRef.current;
    if (!environment) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    let frame = 0;

    const updateCamera = () => {
      frame = 0;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(window.scrollY / maxScroll, 1) : 0;
      environment.style.setProperty('--camera-scroll-y', `${(-progress * 140).toFixed(1)}px`);
      environment.style.setProperty('--camera-grid-y', `${(progress * 54).toFixed(1)}px`);
      environment.style.setProperty('--camera-turn', `${(progress * 3.5).toFixed(2)}deg`);
    };

    const scheduleCameraUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateCamera);
    };

    updateCamera();
    window.addEventListener('scroll', scheduleCameraUpdate, { passive: true });
    window.addEventListener('resize', scheduleCameraUpdate);

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const x = (event.clientX / window.innerWidth - 0.5) * 2;
      const y = (event.clientY / window.innerHeight - 0.5) * 2;
      environment.style.setProperty('--camera-shift-x', `${(x * -16).toFixed(1)}px`);
      environment.style.setProperty('--camera-shift-y', `${(y * -10).toFixed(1)}px`);
      environment.style.setProperty('--camera-pitch', `${(y * 2.4).toFixed(2)}deg`);
      environment.style.setProperty('--camera-yaw', `${(x * -3.2).toFixed(2)}deg`);
      environment.style.setProperty('--orbit-shift-x', `${(x * 10).toFixed(1)}px`);
      environment.style.setProperty('--orbit-shift-y', `${(y * 6).toFixed(1)}px`);
    };

    if (!reducedMotion && finePointer) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
    }

    const sections = document.querySelectorAll('main section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        const activeSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (activeSection) environment.dataset.world = activeSection.target.id;
      },
      { rootMargin: '-28% 0px -28% 0px', threshold: [0.1, 0.35, 0.6, 0.85] },
    );
    sections.forEach((section) => observer.observe(section));

    return () => {
      window.removeEventListener('scroll', scheduleCameraUpdate);
      window.removeEventListener('resize', scheduleCameraUpdate);
      window.removeEventListener('pointermove', handlePointerMove);
      window.cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={environmentRef} className="immersive-environment" aria-hidden="true">
      <div className="immersive-world">
        <div className="immersive-atmosphere" />
        <div className="immersive-stars" />
        <div className="immersive-orbit">
          <div className="immersive-ring immersive-ring--wide" />
          <div className="immersive-ring immersive-ring--tilted" />
          <div className="immersive-ring immersive-ring--vertical" />
          <div className="immersive-core">
            <div className="immersive-core-light" />
          </div>
          <div className="immersive-satellite immersive-satellite--near" />
          <div className="immersive-satellite immersive-satellite--far" />
        </div>
        <div className="immersive-grid-plane" />
        <div className="immersive-horizon" />
      </div>
      <div className="immersive-vignette" />
      <div className="immersive-frame" />
    </div>
  );
};
