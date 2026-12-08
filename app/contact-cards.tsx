'use client';

/* oxlint-disable next/no-img-element */
import { ArrowUpRight, Check, Copy, Download, Mail, Phone, QrCode, X } from 'lucide-react';
import { useEffect, useState, type MouseEvent } from 'react';

type ContactItem = {
  id: 'phone' | 'email';
  label: string;
  value: string;
  href: string;
  ariaLabel: string;
};

const contacts: ContactItem[] = [
  {
    id: 'phone',
    label: '电话 · 点击拨打或复制',
    value: '18075909903',
    href: 'tel:18075909903',
    ariaLabel: '拨打谢达的电话 18075909903',
  },
  {
    id: 'email',
    label: '邮箱 · 点击写信或复制',
    value: '2031124397@qq.com',
    href: 'mailto:2031124397@qq.com',
    ariaLabel: '发送邮件至 2031124397@qq.com',
  },
];

function WechatIcon({ size = 21 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M9.5 4C5.36 4 2 6.84 2 10.35c0 2.02 1.12 3.82 2.86 4.98l-.72 2.15 2.5-1.26c.9.25 1.86.38 2.86.38.3 0 .6-.02.89-.05a5.6 5.6 0 0 1-.27-1.72c0-3.27 3.04-5.92 6.8-5.92.26 0 .52.01.77.04C16.95 6.08 13.55 4 9.5 4Zm-2.65 5.1a1.05 1.05 0 1 1 0-2.1 1.05 1.05 0 0 1 0 2.1Zm5.3 0a1.05 1.05 0 1 1 0-2.1 1.05 1.05 0 0 1 0 2.1Z" />
      <path d="M16.92 10.1c-3.36 0-6.08 2.28-6.08 5.08s2.72 5.08 6.08 5.08c.78 0 1.53-.13 2.22-.35l2.06 1.03-.58-1.76c1.45-.94 2.38-2.38 2.38-4 0-2.8-2.72-5.08-6.08-5.08Zm-2.1 4.18a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Zm4.2 0a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Z" />
    </svg>
  );
}

export function ContactCards() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [wechatOpen, setWechatOpen] = useState(false);

  useEffect(() => {
    if (!wechatOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setWechatOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [wechatOpen]);

  const handleCopy = async (event: MouseEvent<HTMLButtonElement>, item: ContactItem) => {
    event.preventDefault();
    event.stopPropagation();
    try {
      await navigator.clipboard.writeText(item.value);
      setCopiedId(item.id);
      window.setTimeout(() => setCopiedId((prev) => (prev === item.id ? null : prev)), 2000);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  return (
    <>
      <div className="contact-links">
        <div className="contact-card-wrap is-wechat-wrap">
          <button
            type="button"
            className="contact-card contact-card-wechat"
            onClick={() => setWechatOpen(true)}
            aria-haspopup="dialog"
            aria-label="打开谢达的微信二维码"
          >
            <span className="contact-icon is-wechat"><WechatIcon size={22} /></span>
            <span className="contact-detail">
              <span className="contact-label">微信 · 点击弹出二维码</span>
              <strong>扫码添加微信</strong>
            </span>
          </button>
          <button
            type="button"
            className="contact-copy-btn is-wechat"
            onClick={() => setWechatOpen(true)}
            aria-haspopup="dialog"
            aria-label="查看谢达微信二维码"
          >
            <QrCode size={14} />
            <span>二维码</span>
          </button>
        </div>

        {contacts.map((item) => {
          const isCopied = copiedId === item.id;
          return (
            <div className="contact-card-wrap" key={item.id}>
              <a className="contact-card" href={item.href} aria-label={item.ariaLabel}>
                <span className="contact-icon">{item.id === 'phone' ? <Phone size={21} /> : <Mail size={21} />}</span>
                <span className="contact-detail">
                  <span className="contact-label">{item.label}</span>
                  <strong>{item.value}</strong>
                </span>
                <ArrowUpRight size={18} className="contact-arrow" />
              </a>
              <button
                type="button"
                className={`contact-copy-btn${isCopied ? ' is-copied' : ''}`}
                onClick={(event) => handleCopy(event, item)}
                aria-label={`复制${item.id === 'phone' ? '电话号码' : '邮箱地址'} ${item.value}`}
              >
                {isCopied ? <Check size={14} /> : <Copy size={14} />}
                <span>{isCopied ? '已复制' : '复制'}</span>
              </button>
            </div>
          );
        })}
      </div>

      {wechatOpen && (
        <dialog className="project-modal wechat-qr-modal" open aria-modal="true" aria-labelledby="wechat-qr-title">
          <button className="project-modal-backdrop" type="button" onClick={() => setWechatOpen(false)} aria-label="关闭微信二维码弹窗" />
          <article className="project-modal-panel wechat-qr-panel">
            <header className="project-modal-header wechat-qr-header">
              <div>
                <p>WECHAT / 微信沟通</p>
                <h2 id="wechat-qr-title">添加谢达微信</h2>
              </div>
              <button className="project-modal-close" type="button" onClick={() => setWechatOpen(false)} aria-label="关闭微信二维码弹窗">
                <X size={20} />
              </button>
            </header>
            <div className="wechat-qr-body">
              <div className="wechat-qr-frame">
                <img src="/images/wechat-qr.jpg" alt="谢达的微信二维码，扫一扫添加为朋友" />
              </div>
              <p className="wechat-qr-hint">打开微信「扫一扫」添加好友，手机端也可点击下方保存二维码后相册识别。</p>
              <div className="wechat-qr-actions">
                <a className="action primary-action wechat-qr-download" href="/images/wechat-qr.jpg" download="谢达-微信二维码.jpg">
                  <Download size={16} />
                  <span>保存二维码</span>
                </a>
                <button type="button" className="action secondary-action wechat-qr-dismiss" onClick={() => setWechatOpen(false)}>
                  关闭
                </button>
              </div>
            </div>
          </article>
        </dialog>
      )}
    </>
  );
}
