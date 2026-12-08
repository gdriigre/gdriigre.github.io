'use client';

import { useEffect, useState } from 'react';

export function MotionEffects() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;

    let progressRaf = 0;
    const updateProgress = () => {
      progressRaf = 0;
      const scrollTop = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0);
    };
    const onScroll = () => {
      if (!progressRaf) progressRaf = window.requestAnimationFrame(updateProgress);
    };
    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    // Scroll-triggered staggered reveal for sections and cards
    const revealTargets = Array.from(
      document.querySelectorAll<HTMLElement>(
        '.impact-card, .creative-card, .creative-copy, .ai-work-copy, .ai-video-card, .about-heading, .resume-card, .experience-column, .experience-list li, .skills-card, .contact-heading, .contact-card, .resume-file-card',
      ),
    );

    let revealObserver: IntersectionObserver | null = null;
    if (!reducedMotion && revealTargets.length > 0) {
      revealTargets.forEach((el, index) => {
        el.classList.add('fx-reveal');
        const parent = el.parentElement;
        const siblingIndex = parent ? Array.from(parent.children).indexOf(el) : index;
        el.style.setProperty('--reveal-delay', `${Math.min(siblingIndex, 5) * 70}ms`);
      });

      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              revealObserver?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
      );
      revealTargets.forEach((el) => revealObserver?.observe(el));
    }

    // Interactive 3D tilt + cursor-following spotlight glow on cards
    const cleanupFns: Array<() => void> = [];
    if (!reducedMotion && finePointer) {
      const tiltCards = Array.from(
        document.querySelectorAll<HTMLElement>(
          '.impact-card, .creative-card, .resume-card, .skills-card, .contact-card, .resume-file-card, .ai-video-card',
        ),
      );

      tiltCards.forEach((card) => {
        card.classList.add('fx-spotlight-card');
        const isLarge = card.classList.contains('resume-card') || card.classList.contains('skills-card') || card.classList.contains('resume-file-card');
        const maxTilt = isLarge ? 3.5 : 7;

        const handleMove = (event: PointerEvent) => {
          const rect = card.getBoundingClientRect();
          const x = event.clientX - rect.left;
          const y = event.clientY - rect.top;
          const px = x / rect.width;
          const py = y / rect.height;
          const rotY = (px - 0.5) * maxTilt * 2;
          const rotX = (0.5 - py) * maxTilt * 2;

          card.style.setProperty('--spot-x', `${x}px`);
          card.style.setProperty('--spot-y', `${y}px`);
          card.style.setProperty('--tilt-x', `${rotX.toFixed(2)}deg`);
          card.style.setProperty('--tilt-y', `${rotY.toFixed(2)}deg`);
          card.classList.add('is-tilting');
        };

        const handleLeave = () => {
          card.classList.remove('is-tilting');
          card.style.setProperty('--tilt-x', '0deg');
          card.style.setProperty('--tilt-y', '0deg');
        };

        card.addEventListener('pointermove', handleMove);
        card.addEventListener('pointerleave', handleLeave);
        cleanupFns.push(() => {
          card.removeEventListener('pointermove', handleMove);
          card.removeEventListener('pointerleave', handleLeave);
        });
      });

      // Subtle magnetic hover pull on primary / secondary CTA buttons
      const magneticButtons = Array.from(document.querySelectorAll<HTMLElement>('.hero-actions .action, .availability'));
      magneticButtons.forEach((btn) => {
        const handleMove = (event: PointerEvent) => {
          const rect = btn.getBoundingClientRect();
          const dx = (event.clientX - (rect.left + rect.width / 2)) * 0.18;
          const dy = (event.clientY - (rect.top + rect.height / 2)) * 0.22;
          btn.style.setProperty('--mag-x', `${dx.toFixed(1)}px`);
          btn.style.setProperty('--mag-y', `${dy.toFixed(1)}px`);
          btn.classList.add('is-magnetic');
        };
        const handleLeave = () => {
          btn.classList.remove('is-magnetic');
          btn.style.setProperty('--mag-x', '0px');
          btn.style.setProperty('--mag-y', '0px');
        };
        btn.addEventListener('pointermove', handleMove);
        btn.addEventListener('pointerleave', handleLeave);
        cleanupFns.push(() => {
          btn.removeEventListener('pointermove', handleMove);
          btn.removeEventListener('pointerleave', handleLeave);
        });
      });
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (progressRaf) window.cancelAnimationFrame(progressRaf);
      revealObserver?.disconnect();
      cleanupFns.forEach((fn) => fn());
    };
  }, []);

  return (
    <div className="scroll-progress-track" aria-hidden="true">
      <div className="scroll-progress-bar" style={{ transform: `scaleX(${progress})` }} />
    </div>
  );
}
