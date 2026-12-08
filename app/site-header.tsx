'use client';

import { ArrowUpRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import GooeyNav from './gooey-nav';

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const sync = () => {
      rafId = 0;
      setScrolled(window.scrollY > 24);
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(sync);
    };
    sync();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className={`site-header-bar${scrolled ? ' is-scrolled' : ''}`}>
      <header className="site-header container">
        <a href="#home" className="wordmark" aria-label="谢达，返回首页">XD<span>.</span></a>
        <GooeyNav />
        <a href="#contact" className="availability" aria-label="正在寻找工作机会，联系谢达">
          <span className="status-dot" />
          寻找工作机会
          <ArrowUpRight size={14} />
        </a>
      </header>
    </div>
  );
}
