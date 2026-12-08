import { ArrowDown, ArrowRight, ArrowUpRight, Bot, CodeXml, Film, GraduationCap, Image as ImageIcon, MapPin, Sparkles } from 'lucide-react';
import { PrintResume } from './print-resume';
import { GazePortrait } from './gaze-portrait';
import GooeyNav from './gooey-nav';
import { ProjectShowcase } from './project-showcase';
import { RotatingTagline } from './rotating-tagline';
import { StrokeText } from './stroke-text';
import { EntryIntro } from './entry-intro';
import { AiVideoGallery } from './ai-video-gallery';
import { MotionEffects } from './motion-effects';
import { ContactCards } from './contact-cards';

const interests = ['AI 应用与智能体', '小程序 / 网页制作', 'AIGC 视觉与视频', 'AI 工作流自动化'];
const aiTools = ['GPT / Claude', 'AI Coding', '微信小程序', '网页制作', '即梦 AI', '剪映', '自动化工作流', 'Coze / Dify'];
const designTools = ['Photoshop', 'AutoCAD', 'SketchUp', '3ds Max', 'Revit'];
const experiences = [
  {
    date: '2025.07 — 至今',
    company: '长沙雨花区宠物电商团队',
    role: 'AI 内容落地与效率工具实践 / 短视频制作',
    description:
      '负责宠物健康产品的 AIGC 视觉与短视频内容落地，使用即梦 AI 完成首帧图、视频生成与运镜调整，配合剪映输出竖屏成片；同时结合业务痛点搭建「每日 15 图 + 4 条脚本」内容自动化生产流程，并独立通过 AI 协同开发 Windows 多账号工作台统一管理 8 个平台账号（6 抖音 + 2 视频号），显著降低多账号切换与重复登录成本。',
  },
  {
    date: '此前经历 · 4 个月',
    company: '长沙家装设计公司',
    role: '家装设计助理',
    description: '参与住宅空间方案整理与家装设计协助，积累了空间尺度、材质配色与客户需求沟通基础。',
  },
  {
    date: '4 个月',
    company: '长沙别墅改造公司',
    role: '别墅空间改造设计',
    description: '参与乡村及住宅别墅外观与室内改造方案支持，锻炼了从现状梳理到整体视觉呈现的推进能力。',
  },
  {
    date: '6 个月',
    company: '长沙灯光设计公司',
    role: '空间灯光设计',
    description: '参与商业与居住空间照明方案配合，建立了对光影层次、氛围营造与画面质感的敏感度。',
  },
];

export default function Home() {
  return (
    <div className="site-shell" id="home">
      <MotionEffects />
      <EntryIntro />
      <a className="skip-link" href="#main">跳转到主要内容</a>
      <header className="site-header container">
        <a href="#home" className="wordmark" aria-label="谢达，返回首页">XD<span>.</span></a>
        <GooeyNav />
        <a href="#contact" className="availability" aria-label="正在寻找工作机会，联系谢达"><span className="status-dot" />寻找工作机会<ArrowUpRight size={14} /></a>
      </header>

      <main id="main">
        <section className="hero container" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow"><span />CREATIVE MIND, AI POWERED</p>
            <p className="hello">Hello, I’m</p>
            <h1 id="hero-title" aria-label="谢达，XIE DA。">谢达<StrokeText className="latin-name" text="XIE DA." strokeColor="#a957ce" fillColor="#292b32" accentColor="#b95dde" accentLast strokeWidth={1.35} interactive /></h1>
            <RotatingTagline />
            <p className="hero-description is-stroke-description" aria-label="AI 协同开发小程序、网页与桌面工具，同时具备成熟 AIGC 视频落地经验。求职方向：AI 应用与智能体、小程序与网页制作、AIGC 创作。">
              <StrokeText className="hero-description-line" text="用 GPT / Claude 落地小程序、网页与自动化工具。" strokeColor="#a776bb" fillColor="#74717e" strokeWidth={0.65} drawDuration={0.85} stagger={0.025} delay={0.15} />
              <StrokeText className="hero-description-line" text="求职方向：AI 应用与智能体 · 小程序网页 · AIGC 视频" strokeColor="#a776bb" fillColor="#74717e" strokeWidth={0.65} drawDuration={0.85} stagger={0.025} delay={0.32} />
            </p>
            <div className="hero-actions">
              <a className="action primary-action" href="#contact">联系我<ArrowUpRight size={18} /></a>
              <a className="action secondary-action" href="#projects">精选项目<ArrowUpRight size={17} /></a>
              <a className="action secondary-action" href="#ai-work">AI 视频作品<ArrowUpRight size={17} /></a>
            </div>
            <div className="hero-school"><GraduationCap size={18} /><span>毕业于长沙环境保护职业技术学院 · 现居长沙</span></div>
          </div>

          <div className="hero-visual">
            <div className="portrait-glow" aria-hidden="true" />
            <GazePortrait />
            <span className="floating-icon icon-ai" aria-hidden="true"><Sparkles /></span>
            <span className="floating-icon icon-video" aria-hidden="true"><Film /></span>
            <span className="floating-icon icon-code" aria-hidden="true"><CodeXml /></span>
            <span className="floating-icon icon-visual" aria-hidden="true"><ImageIcon /></span>
            <div className="portrait-caption"><span className="caption-star">✳</span><span>让灵感，发生。<small>MADE OF IDEAS</small></span></div>
          </div>
          <a className="scroll-cue" href="#creative"><span>向下探索</span><ArrowDown size={13} /></a>
        </section>

        <div className="discipline-strip container" aria-label="创作领域">
          <div className="discipline-marquee">
            <div className="discipline-track">
              <span>AI AGENTS</span><i>✳</i><span>MINI PROGRAMS</span><i>✳</i><span>WEB &amp; TOOLS</span><i>✳</i><span>AIGC VIDEO</span><i>✳</i><span>GPT &amp; CLAUDE</span><i>✳</i><span>AI WORKFLOWS</span><i>✳</i>
            </div>
            <div className="discipline-track" aria-hidden="true">
              <span>AI AGENTS</span><i>✳</i><span>MINI PROGRAMS</span><i>✳</i><span>WEB &amp; TOOLS</span><i>✳</i><span>AIGC VIDEO</span><i>✳</i><span>GPT &amp; CLAUDE</span><i>✳</i><span>AI WORKFLOWS</span><i>✳</i>
            </div>
          </div>
        </div>

        <section className="creative-section container" id="creative" aria-labelledby="creative-title">
          <div className="creative-mosaic">
            <div className="mosaic-glow" aria-hidden="true" />
            <div className="mosaic-inner focus-mosaic">
              <article className="creative-card agent-card">
                <div className="card-topline"><span>01 / AGENTS</span><Bot size={20} /></div>
                <div><h3>AI Agents<span className="card-dot">.</span></h3><p>智能体与自动化</p></div>
              </article>
              <article className="creative-card content-card">
                <div className="card-topline"><span>02 / PRODUCT</span><CodeXml size={20} /></div>
                <div><h3>Mini App<br />&amp; Web</h3><p>小程序与网页</p></div>
              </article>
              <article className="creative-card visual-card">
                <div className="card-topline"><span>03 / VISUAL</span><ImageIcon size={20} /></div>
                <div><h3>AI Visual</h3><p>商业视觉与空间</p></div>
              </article>
              <article className="creative-card video-card">
                <div className="card-topline"><span>04 / VIDEO</span><Film size={20} /></div>
                <div><h3>AIGC<br />Video</h3><p>AI 视频与剪辑</p></div>
              </article>
            </div>
          </div>
          <div className="creative-copy">
            <p className="eyebrow">01 — CREATIVE FOCUS</p>
            <h2 id="creative-title">What I Do<span>.</span></h2>
            <h3>把想法直接做成可用产品。</h3>
            <p>结合环境艺术设计审美与 GPT、Claude 等前沿 AI 能力，独立推进小程序、网页、多账号桌面工具与内容自动化工作流落地，同时具备成熟的 AIGC 视频与短视频交付经验。</p>
            <div className="interest-tags">{interests.map((interest) => <span key={interest}>{interest}</span>)}</div>
            <a href="#projects" className="text-link">浏览 8 个落地作品<ArrowRight size={17} /></a>
          </div>
        </section>

        <ProjectShowcase />

        <section className="ai-work-section container" id="ai-work" aria-labelledby="ai-work-title">
          <div className="ai-work-copy">
            <p className="eyebrow">03 — AI VIDEO SHOWCASE</p>
            <h2 id="ai-work-title">AI 视频作品展<span>。</span></h2>
            <p>用即梦 AI 探索多元商业内容表达，覆盖国风 3D 连续动画、绿茵场创意大片、写实有声对话与产品视觉特效，完整呈现从首帧控制、角色一致性到成片节奏的实战能力。</p>
            <div className="tool-tags"><span>即梦 AI</span><span>国风 3D 动画</span><span>体育创意大片</span><span>写实有声对话</span><span>首帧一致性</span><span>视觉特效</span></div>
          </div>
          <AiVideoGallery />
        </section>

        <section className="about-section container" id="about" aria-labelledby="about-title">
          <div className="about-heading">
            <p className="eyebrow">04 — A LITTLE ABOUT ME</p>
            <h2 id="about-title">有设计审美，<br />也有把想法做上线的执行力<span>。</span></h2>
            <p>你好，我是谢达，毕业于长沙环境保护职业技术学院环境艺术设计专业。设计训练让我具备构图、色彩、交互与空间表现基础，也驱动我把前沿 AI 真正用到解决实际问题上。</p>
            <p>熟练使用 GPT、Claude 等国内外大模型进行需求拆解、AI 协同开发与工作流搭建，已独立推进多款微信小程序、响应式个人网页与 Windows 桌面效率工具落地；同时具备一年多短视频剪辑与即梦 AI 视频交付经验。</p>
            <div className="resume-actions">
              <a className="action secondary-action" href="#projects">查看项目作品<ArrowUpRight size={16} /></a>
              <a className="action secondary-action" href="#ai-work">查看 AI 视频<ArrowUpRight size={16} /></a>
              <PrintResume />
            </div>
          </div>
          <div className="resume-card">
            <div className="resume-card-heading"><span>个人简介</span><span className="resume-number">PROFILE / XD</span></div>
            <dl>
              <div><dt>姓名</dt><dd className="resume-name">谢达 <span>XIE DA</span></dd></div>
              <div><dt>毕业院校</dt><dd>长沙环境保护职业技术学院</dd></div>
              <div><dt>专业学历</dt><dd>环境艺术设计 · 大专<br /><span className="education-detail">2023 — 2025</span></dd></div>
              <div><dt>所在城市</dt><dd className="resume-location"><MapPin size={16} />长沙</dd></div>
              <div><dt>求职方向</dt><dd className="resume-interests">{interests.map((interest) => <span key={interest}>{interest}</span>)}</dd></div>
              <div><dt>当前状态</dt><dd className="resume-status"><span className="status-dot" />正在寻找工作机会</dd></div>
            </dl>
            <div className="resume-note"><Sparkles size={16} /><span>让每一个想法，都有落地的可能。</span></div>
          </div>
        </section>

        <section className="experience-section container" id="experience" aria-labelledby="experience-title">
          <div className="experience-column">
            <p className="eyebrow">05 — EXPERIENCE & SKILLS</p>
            <h2 id="experience-title">经历，塑造做事的方式<span>。</span></h2>
            <ol className="experience-list">
              {experiences.map((experience) => (
                <li key={experience.company}>
                  <p className="experience-date">{experience.date}</p>
                  <h3>{experience.company}<span>{experience.role}</span></h3>
                  <p className="experience-description">{experience.description}</p>
                </li>
              ))}
            </ol>
          </div>
          <aside className="skills-card" aria-labelledby="skills-title">
            <div className="skills-card-heading"><Sparkles size={19} /><h3 id="skills-title">AI 应用落地与创作工具链</h3></div>
            <p><strong>AI 协同开发：</strong>熟练使用 GPT、Claude 等国内外大模型进行需求拆解与 AI Coding，推进微信小程序（微信原生 / CloudBase）、网页与 Windows 桌面效率工具落地。</p>
            <p><strong>AI 工作流与智能体：</strong>具备搭建日产 15 图+4 脚本内容自动化流程及多账号工作台的实战经验，持续深化 Coze / Dify 等智能体编排应用。</p>
            <p><strong>AIGC 视觉与视频：</strong>熟练运用即梦 AI 与剪映完成首帧图、视频生成、运镜控制、商业视觉及竖屏成片输出。</p>
            <div className="tool-tags">{aiTools.map((tool) => <span key={tool}>{tool}</span>)}</div>
            <div className="skills-note"><span>设计基础</span><p>环境艺术设计专业，具备构图、光影、色彩与空间表现基础，为网页与小程序 UI 提供审美支撑。</p><div className="tool-tags">{designTools.map((tool) => <span key={tool}>{tool}</span>)}</div></div>
            <div className="skills-note"><span>持续深化方向</span><p>AI 智能体编排（Coze / Dify / MCP）、可灵、Midjourney 及更完整的全栈产品部署与迭代能力。</p></div>
          </aside>
        </section>

        <section className="contact-section container" id="contact" aria-labelledby="contact-title">
          <div className="contact-heading">
            <p className="eyebrow">06 — LET’S CONNECT</p>
            <h2 id="contact-title">聊聊下一次合作<span>。</span></h2>
            <p>如果有 AI 应用、智能体、小程序/网页制作或 AIGC 创作相关岗位与合作，欢迎联系我。</p>
          </div>
          <ContactCards />
          <a className="resume-file-card" href="#ai-work" aria-label="查看 AI 视频作品">
            <span className="resume-folder-icon" aria-hidden="true"><Film size={88} strokeWidth={1.35} /></span>
            <span className="resume-file-info"><span className="resume-file-type">AI VIDEO</span><strong>谢达 · AI 视频作品展</strong><span className="resume-file-meta">11 条精选视频 · 国风 3D / 体育大片 / 写实对话 / 视觉特效</span></span>
            <span className="resume-file-open" aria-hidden="true"><ArrowUpRight size={25} /></span>
          </a>
        </section>
      </main>

      <footer className="site-footer container">
        <a href="#home" className="wordmark" aria-label="谢达，返回首页">XD<span>.</span></a>
        <p>谢达 · AI 应用落地、小程序与 AIGC 创作</p>
        <a href="#home" className="back-to-top">回到顶部<ArrowUpRight size={15} /></a>
      </footer>
    </div>
  );
}
