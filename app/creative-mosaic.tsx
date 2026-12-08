'use client';

import { ArrowUpRight, Bot, CodeXml, Film, Image as ImageIcon } from 'lucide-react';

type CollectionKey = 'web' | 'automation' | 'product' | 'visual' | 'video';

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
          aria-label="查看自研 AI Agent Skills 与自动化工具作品"
        >
          <div className="card-topline"><span>01 / AGENTS &amp; SKILLS</span><Bot size={20} /></div>
          <div className="card-bottom">
            <h3>AI Agents<br />&amp; Skills<span className="card-dot">.</span></h3>
            <div className="card-footer-row">
              <p>自研 Skills 与自动化</p>
              <span className="card-jump" aria-hidden="true"><b>查看作品</b><ArrowUpRight size={13} /></span>
            </div>
          </div>
        </button>

        <button
          type="button"
          className="creative-card content-card"
          onClick={() => openCollection('web')}
          aria-label="查看网页制作与在线体验作品"
        >
          <div className="card-topline"><span>02 / WEB &amp; APP</span><CodeXml size={20} /></div>
          <div className="card-bottom">
            <h3>Web &amp;<br />Mini App</h3>
            <div className="card-footer-row">
              <p>网页制作与小程序</p>
              <span className="card-jump" aria-hidden="true"><b>在线体验</b><ArrowUpRight size={13} /></span>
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
