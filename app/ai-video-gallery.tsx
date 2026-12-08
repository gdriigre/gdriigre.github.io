'use client';

/* oxlint-disable jsx-a11y/media-has-caption -- AI showcase videos are short visual demos or include burned-in captions. */
import { useRef, useState, type SyntheticEvent } from 'react';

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
  const galleryRef = useRef<HTMLDivElement>(null);
  const [activeGroup, setActiveGroup] = useState<VideoGroup>('全部');

  const visibleVideos = activeGroup === '全部' ? videos : videos.filter((video) => video.group === activeGroup);

  function pauseOtherVideos(event: SyntheticEvent<HTMLVideoElement>) {
    galleryRef.current?.querySelectorAll('video').forEach((video) => {
      if (video !== event.currentTarget) video.pause();
    });
  }

  function handleFilterChange(group: VideoGroup) {
    galleryRef.current?.querySelectorAll('video').forEach((video) => video.pause());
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

      <div className="ai-video-grid" ref={galleryRef} aria-label={`共 ${visibleVideos.length} 条 AI 视频作品`}>
        {visibleVideos.map((video, index) => (
          <article className="ai-video-card" key={video.file}>
            <div className="ai-video-frame">
              {video.badge && <span className="ai-video-badge">{video.badge}</span>}
              <video
                controls
                playsInline
                preload="metadata"
                poster={`/projects/ai-video/${video.file}.jpg`}
                aria-label={`播放${video.title}`}
                onPlay={pauseOtherVideos}
              >
                <source src={`/projects/ai-video/${video.file}.mp4`} type="video/mp4" />
                你的浏览器暂不支持视频播放。
              </video>
            </div>
            <div className="ai-video-info">
              <div className="ai-video-meta">
                <span>{String(index + 1).padStart(2, '0')} / {video.type}</span>
                <span>{video.duration}</span>
              </div>
              <h3>{video.title}</h3>
              <p>{video.description}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
