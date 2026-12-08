'use client';

import { ArrowUpRight, Bot, CodeXml, Film, Image as ImageIcon } from 'lucide-react';

type CollectionKey = 'automation' | 'product' | 'visual' | 'video';

export function CreativeMosaic() {
  const openCollection = (theme: CollectionKey) => {
    const targetSection = document.getElementById(theme === 'video' ? 'ai-work' : 'projects');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (theme === 'video') {
      targetSection?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      return;
    }

    targetSection?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    window.dispatchEvent(new CustomEvent('open-project-collection', { detail: theme }));
  };

  return (
    <div className="creative-mosaic">
      <div className="mosaic-glow" aria-hidden="true" />
      <div className="mosaic-inner focus-mosaic">
        <button
          type="button"
          className="creative-card agent-card"
          onClick={() => openCollection('automation')}
          aria-label="查看智能体与自动化作品"
        >
          <div className="card-topline"><span>01 / AGENTS</span><Bot size={20} /></div>
          <div className="card-bottom">
            <h3>AI Agents<span className="card-dot">.</span></h3>
            <div className="card-footer-row">
              <p>智能体与自动化</p>
              <span className="card-jump" aria-hidden="true"><b>查看作品</b><ArrowUpRight size={13} /></span>
            </div>
          </div>
        </button>

        <button
          type="button"
          className="creative-card content-card"
          onClick={() => openCollection('product')}
          aria-label="查看小程序与网页作品"
        >
          <div className="card-topline"><span>02 / PRODUCT</span><CodeXml size={20} /></div>
          <div className="card-bottom">
            <h3>Mini App<br />&amp; Web</h3>
            <div className="card-footer-row">
              <p>小程序与网页</p>
              <span className="card-jump" aria-hidden="true"><b>查看作品</b><ArrowUpRight size={13} /></span>
            </div>
          </div>
        </button>

        <button
          type="button"
          className="creative-card visual-card"
          onClick={() => openCollection('visual')}
          aria-label="查看 AI 商业视觉与空间作品"
        >
          <div className="card-topline"><span>03 / VISUAL</span><ImageIcon size={20} /></div>
          <div className="card-bottom">
            <h3>AI Visual</h3>
            <div className="card-footer-row">
              <p>商业视觉与空间</p>
              <span className="card-jump" aria-hidden="true"><b>查看作品</b><ArrowUpRight size={13} /></span>
            </div>
          </div>
        </button>

        <button
          type="button"
          className="creative-card video-card"
          onClick={() => openCollection('video')}
          aria-label="跳转至 AI 视频作品展"
        >
          <div className="card-topline"><span>04 / VIDEO</span><Film size={20} /></div>
          <div className="card-bottom">
            <h3>AIGC<br />Video</h3>
            <div className="card-footer-row">
              <p>AI 视频与剪辑</p>
              <span className="card-jump" aria-hidden="true"><b>观看视频</b><ArrowUpRight size={13} /></span>
            </div>
          </div>
        </button>
      </div>
    </div>
  );
}
