import React from 'react';
import { ArrowRight, ArrowUpRight, Hexagon } from 'lucide-react';

export function BrandMark({ small = false }) {
  return (
    <span className={`brand-mark ${small ? 'brand-mark--small' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 40 40" fill="none">
        <path d="M20 3.5 35.5 12.4v15.2L20 36.5 4.5 27.6V12.4L20 3.5Z" stroke="currentColor" strokeWidth="1.5" />
        <path d="m20 10 8.8 5.1v9.8L20 30l-8.8-5.1v-9.8L20 10Z" stroke="currentColor" strokeWidth="1.5" />
        <path d="M20 10v20M11.2 15.1 28.8 24.9M28.8 15.1 11.2 24.9" stroke="currentColor" strokeWidth="1.25" opacity=".78" />
        <circle cx="20" cy="20" r="2.5" fill="currentColor" />
      </svg>
    </span>
  );
}

export function Brand({ footer = false }) {
  return (
    <a className={`brand ${footer ? 'brand--footer' : ''}`} href="/" aria-label="ORVANTA home">
      <BrandMark />
      <span>ORVANTA</span>
    </a>
  );
}

export function Eyebrow({ children, dot = true }) {
  return <div className="eyebrow">{dot && <span className="eyebrow-dot" />}{children}</div>;
}

export function SectionIntro({ eyebrow, title, text, align = 'left', narrow = false }) {
  return (
    <div className={`section-intro section-intro--${align} ${narrow ? 'section-intro--narrow' : ''}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export function Button({ children, href, variant = 'primary', size = 'md', icon = false, onClick, type = 'button', disabled = false }) {
  const className = `button button--${variant} button--${size}`;
  const content = <>{children}{icon && <ArrowUpRight size={16} strokeWidth={1.8} />}</>;
  if (href) return <a className={className} href={href}>{content}</a>;
  return <button className={className} type={type} disabled={disabled} onClick={onClick}>{content}</button>;
}

export function TextLink({ children, href = '#', onClick }) {
  return <a className="text-link" href={href} onClick={onClick}>{children}<ArrowRight size={15} /></a>;
}

export function StatusPill({ children, tone = 'green' }) {
  return <span className={`status-pill status-pill--${tone}`}><span />{children}</span>;
}

export function IconTile({ children, tone = 'green' }) {
  return <span className={`icon-tile icon-tile--${tone}`}>{children}</span>;
}

export function Divider() {
  return <div className="divider" />;
}
