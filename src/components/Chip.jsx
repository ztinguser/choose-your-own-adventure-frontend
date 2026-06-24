import React from 'react';

const STYLE_ID = 'qiyu-chip-styles';
function ensureStyles() {
  if (typeof document === 'undefined' || document.getElementById(STYLE_ID)) return;
  const el = document.createElement('style');
  el.id = STYLE_ID;
  el.textContent = `
.qiyu-chip{
  display:inline-flex;align-items:center;gap:7px;font-family:var(--font-body);font-weight:600;
  font-size:14px;line-height:1;cursor:pointer;border-radius:var(--radius-pill);
  background:var(--surface-card);color:var(--text-body);border:1.5px solid var(--border-default);
  padding:9px 16px;-webkit-tap-highlight-color:transparent;
  transition:transform var(--dur-fast) var(--ease-bounce),background var(--dur-fast) var(--ease-out),
  border-color var(--dur-fast) var(--ease-out),color var(--dur-fast) var(--ease-out),box-shadow var(--dur-fast) var(--ease-out);
}
.qiyu-chip:focus-visible{outline:none;box-shadow:var(--ring-focus);}
.qiyu-chip:not(:disabled):hover{border-color:var(--coral-300);color:var(--brand-active);background:var(--brand-tint);transform:translateY(-1px) scale(1.03);}
.qiyu-chip:not(:disabled):active{transform:scale(0.95);}
.qiyu-chip--selected{background:var(--brand);border-color:var(--brand);color:var(--brand-on);box-shadow:var(--shadow-brand);}
.qiyu-chip--selected:not(:disabled):hover{background:var(--brand-hover);border-color:var(--brand-hover);color:var(--brand-on);}
.qiyu-chip:disabled{opacity:.45;cursor:not-allowed;}
.qiyu-chip__ico{display:inline-flex;font-size:16px;line-height:0;}
.qiyu-chip--sm{font-size:13px;padding:7px 13px;}
.qiyu-chip--lg{font-size:15px;padding:11px 20px;}
`;
  document.head.appendChild(el);
}

export function Chip({
  children,
  selected = false,
  icon = null,
  size = 'md',
  disabled = false,
  className = '',
  ...rest
}) {
  ensureStyles();
  const cls = [
    'qiyu-chip',
    `qiyu-chip--${size}`,
    selected ? 'qiyu-chip--selected' : '',
    className,
  ].filter(Boolean).join(' ');
  return (
    <button type="button" className={cls} aria-pressed={selected} disabled={disabled} {...rest}>
      {icon && <span className="qiyu-chip__ico">{icon}</span>}
      {children}
    </button>
  );
}
