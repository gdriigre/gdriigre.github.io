'use client';

import { useEffect, useRef, useState } from 'react';

type MetricItem = {
  id: string;
  target: number;
  suffix: string;
  secondaryNumber?: number;
  secondarySuffix?: string;
  label: string;
  detail: string;
};

const metrics: MetricItem[] = [
  {
    id: 'projects',
    target: 14,
    suffix: '+',
    label: '真实落地项目',
    detail: '5 网页 · 3 小程序 · 3 套 Skills · 工具',
  },
  {
    id: 'videos',
    target: 11,
    suffix: ' 条',
    label: '即梦 AI 成片',
    detail: '国风 3D · 体育大片 · 写实对话',
  },
  {
    id: 'automation',
    target: 15,
    suffix: ' 图 + ',
    secondaryNumber: 4,
    secondarySuffix: ' 脚本',
    label: '每日内容自动化',
    detail: '包装核对 · 排版归档可复用流',
  },
  {
    id: 'accounts',
    target: 8,
    suffix: ' 账号',
    label: '自研桌面工作台',
    detail: '6 抖音 + 2 视频号独立防串号',
  },
];

export function ImpactMetrics() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    let rafId = 0;
    const startCount = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      const startTime = performance.now();
      const duration = 1050;

      const tick = (now: number) => {
        const t = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        setProgress(eased);
        if (t < 1) {
          rafId = window.requestAnimationFrame(tick);
        }
      };

      rafId = window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startCount();
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section className="impact-section container" ref={sectionRef} aria-label="核心实战成果数据">
      <div className="impact-grid">
        {metrics.map((metric) => {
          const currentMain = progress === 0 ? metric.target : Math.max(1, Math.round(metric.target * progress));
          const currentSecondary =
            metric.secondaryNumber !== undefined
              ? progress === 0
                ? metric.secondaryNumber
                : Math.max(1, Math.round(metric.secondaryNumber * progress))
              : undefined;

          return (
            <article className="impact-card" key={metric.id}>
              <p className="impact-value">
                <span>{currentMain}</span>
                <small>{metric.suffix}</small>
                {currentSecondary !== undefined && (
                  <>
                    <span>{currentSecondary}</span>
                    <small>{metric.secondarySuffix}</small>
                  </>
                )}
              </p>
              <h3>{metric.label}</h3>
              <p className="impact-detail">{metric.detail}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
