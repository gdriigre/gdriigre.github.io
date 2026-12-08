'use client';

/* oxlint-disable next/no-img-element */
/* oxlint-disable jsx-a11y/media-has-caption -- AI showcase videos are short visual demos or include burned-in captions. */
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import { useEffect, useState } from 'react';

type VideoGroup = '全部' | '国风 3D' | '创意大片' | '情景对话' | '视觉特效';

type AiVideoItem = {
  file: string;
  title: string;
  description: string;
  type: string;
  group: Exclude<VideoGroup, '全部'>;
  duration: string;
  badge?: string;
};

const videos: AiVideoItem[] = [
  {
    file: 'guofeng-3d-2',
    title: '国风 3D · 萌宠痛点剧情',
    description: '国风 3D 动画风格，塑造古风角色与比熊犬表情细节，自然切入宠物肠胃痛点。',
    type: '国风 3D',
    group: '国风 3D',
    duration: '15 秒',
    badge: 'NEW',
  },
  {
    file: 'guofeng-3d-3',
    title: '国风 3D · 角色产品种草',
    description: '延续同一国风 3D 人物与场景光影，完成自然连贯的产品手持展示与口播镜头。',
    type: '国风 3D',
    group: '国风 3D',
    duration: '15 秒',
    badge: 'NEW',
  },
  {
    file: 'guofeng-3d-1',
    title: '国风 3D · 暖光静物特写',
    description: '中式窗棂丁达尔光影与木桌质感，结合冻干产品包装与颗粒细节呈现电影级特写。',
    type: '国风 3D',
    group: '国风 3D',
    duration: '15 秒',
    badge: 'NEW',
  },
  {
    file: 'football-match-1',
    title: '萌宠绿茵足球赛',
    description: '大型球场高速跟拍镜头，穿球衣的萌宠激烈拼抢创意产品瓶，节奏感与冲击力强。',
    type: '体育大片',
    group: '创意大片',
    duration: '15 秒',
    badge: 'NEW',
  },
  {
    file: 'football-match-2',
    title: '绿茵场球员创意大片',
    description: '写实足球赛事转播质感，将比赛用球创意替换为产品瓶，探索高吸睛广告开头。',
    type: '体育大片',
    group: '创意大片',
    duration: '15 秒',
    badge: 'NEW',
  },
  {
    file: 'pet-shop-dialogue',
    title: '宠物店写实有声对话',
    description: '以参考图为首帧生成 12 秒写实宠物店双人对话，兼顾人物口型、宠物同框与产品露出。',
    type: '写实对话',
    group: '情景对话',
    duration: '12 秒',
    badge: 'NEW',
  },
  {
    file: 'park-commercial',
    title: '公园里的产品短片',
    description: '人物与宠物互动，结合产品特写和悬浮运镜。',
    type: '场景广告',
    group: '情景对话',
    duration: '10 秒',
  },
  {
    file: 'crystal-dog',
    title: '水晶小狗的奇幻旅程',
    description: '透明机械质感、镜头推进与立体视觉特效。',
    type: '创意特效',
    group: '视觉特效',
    duration: '7 秒',
  },
  {
    file: 'warehouse-scene',
    title: '仓库里的惊喜发现',
    description: '多人场景中的人物互动与产品展示。',
    type: '人物情景',
    group: '情景对话',
    duration: '11 秒',
  },
  {
    file: 'pet-dialogue',
    title: '两只小狗的对话',
    description: '双角色互动、表情变化与宠物趣味表达。',
    type: '角色互动',
    group: '情景对话',
    duration: '9 秒',
  },
  {
    file: 'product-particles',
    title: '成分光影 · 产品动画',
    description: '粒子流动、光影变化与产品镜头设计。',
    type: '产品视觉',
    group: '视觉特效',
    duration: '5 秒',
  },
];

const filterGroups: VideoGroup[] = ['全部', '国风 3D', '创意大片', '情景对话', '视觉特效'];

export function AiVideoGallery() {
  const [activeGroup, setActiveGroup] = useState<VideoGroup>('全部');
  const [activeVideoIndex, setActiveVideoIndex] = useState<number | null>(null);

  const visibleVideos = activeGroup === '全部' ? videos : videos.filter((video) => video.group === activeGroup);
  const activeVideo = activeVideoIndex !== null ? visibleVideos[activeVideoIndex] ?? null : null;

  useEffect(() => {
    if (activeVideoIndex === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveVideoIndex(null);
        return;
      }
      if (event.key === 'ArrowRight') {
        setActiveVideoIndex((prev) => (prev === null ? null : (prev + 1) % visibleVideos.length));
        return;
      }
      if (event.key === 'ArrowLeft') {
        setActiveVideoIndex((prev) => (prev === null ? null : (prev - 1 + visibleVideos.length) % visibleVideos.length));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeVideoIndex, visibleVideos.length]);

  function handleFilterChange(group: VideoGroup) {
    setActiveVideoIndex(null);
    setActiveGroup(group);
  }

  return (
    <div className="ai-video-shell">
      <nav className="ai-video-filters" aria-label="按风格筛选 AI 视频">
        {filterGroups.map((group) => {
          const count = group === '全部' ? videos.length : videos.filter((v) => v.group === group).length;
          const isActive = activeGroup === group;
          return (
            <button
              key={group}
              type="button"
              className={`ai-video-filter-pill${isActive ? ' is-active' : ''}`}
              aria-pressed={isActive}
              onClick={() => handleFilterChange(group)}
            >
              <span>{group}</span>
              <small>{count}</small>
            </button>
          );
        })}
      </nav>

      <div className="ai-video-grid" aria-label={`共 ${visibleVideos.length} 条 AI 视频作品`}>
        {visibleVideos.map((video, index) => (
          <article className="ai-video-card" key={video.file}>
            <button
              type="button"
              className="ai-video-trigger"
              onClick={() => setActiveVideoIndex(index)}
              aria-haspopup="dialog"
              aria-label={`播放 AI 视频：${video.title}（${video.duration}）`}
            >
              <span className="ai-video-frame">
                {video.badge && <span className="ai-video-badge">{video.badge}</span>}
                <span className="ai-video-duration-pill">{video.duration}</span>
                <img
                  src={`/projects/ai-video/${video.file}.jpg`}
                  alt={`${video.title} 视频首帧预览`}
                  loading="lazy"
                  width="540"
                  height="960"
                />
                <span className="ai-video-scrim" aria-hidden="true" />
                <span className="ai-video-play-btn" aria-hidden="true">
                  <Play size={22} fill="currentColor" />
                </span>
              </span>
              <span className="ai-video-info">
                <span className="ai-video-meta">
                  <span>{String(index + 1).padStart(2, '0')} / {video.type}</span>
                  <span className="ai-video-watch-cue">影院播放 ↗</span>
                </span>
                <strong>{video.title}</strong>
                <span className="ai-video-desc">{video.description}</span>
              </span>
            </button>
          </article>
        ))}
      </div>

      {activeVideo && activeVideoIndex !== null && (
        <dialog className="ai-video-lightbox" open aria-modal="true" aria-labelledby="ai-video-modal-title">
          <button
            className="ai-video-lightbox-backdrop"
            type="button"
            tabIndex={-1}
            onClick={() => setActiveVideoIndex(null)}
            aria-label="关闭视频影院播放"
          />
          <button
            className="ai-video-lightbox-close"
            type="button"
            onClick={() => setActiveVideoIndex(null)}
            aria-label="关闭视频影院播放"
          >
            <X size={21} />
          </button>
          {visibleVideos.length > 1 && (
            <button
              className="ai-video-lightbox-nav is-prev"
              type="button"
              onClick={() => setActiveVideoIndex((activeVideoIndex - 1 + visibleVideos.length) % visibleVideos.length)}
              aria-label="上一条视频"
            >
              <ChevronLeft size={24} />
            </button>
          )}
          <div className="ai-video-lightbox-shell">
            <div className="ai-video-cinema-card">
              <div className="ai-video-cinema-player">
                <video
                  key={activeVideo.file}
                  controls
                  autoPlay
                  playsInline
                  preload="auto"
                  poster={`/projects/ai-video/${activeVideo.file}.jpg`}
                  aria-label={`正在播放：${activeVideo.title}`}
                >
                  <source src={`/projects/ai-video/${activeVideo.file}.mp4`} type="video/mp4" />
                  你的浏览器暂不支持视频播放。
                </video>
              </div>
              <div className="ai-video-cinema-copy">
                <div className="ai-video-cinema-badges">
                  <span>{String(activeVideoIndex + 1).padStart(2, '0')} / {String(visibleVideos.length).padStart(2, '0')}</span>
                  <span>{activeVideo.type}</span>
                  <span>{activeVideo.duration}</span>
                  {activeVideo.badge && <span className="is-new">{activeVideo.badge}</span>}
                </div>
                <h3 id="ai-video-modal-title">{activeVideo.title}</h3>
                <p>{activeVideo.description}</p>
                <p className="ai-video-cinema-tip">即梦 AI 生成实拍 · 支持键盘 ← / → 切换上一条或下一条</p>
              </div>
            </div>
          </div>
          {visibleVideos.length > 1 && (
            <button
              className="ai-video-lightbox-nav is-next"
              type="button"
              onClick={() => setActiveVideoIndex((activeVideoIndex + 1) % visibleVideos.length)}
              aria-label="下一条视频"
            >
              <ChevronRight size={24} />
            </button>
          )}
        </dialog>
      )}
    </div>
  );
}
