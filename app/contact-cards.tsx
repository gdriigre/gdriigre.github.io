'use client';

import { ArrowUpRight, Check, Copy, Mail, Phone } from 'lucide-react';
import { useState, type MouseEvent } from 'react';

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

export function ContactCards() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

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
    <div className="contact-links">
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
  );
}
