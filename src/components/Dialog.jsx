import React from 'react';

const STYLE_ID = 'qiyu-dialog-styles';
function ensureStyles() {
  if (typeof document === 'undefined' || document.getElementById(STYLE_ID)) return;
  const el = document.createElement('style');
  el.id = STYLE_ID;
  el.textContent = `
.qiyu-dialog__overlay{
  position:fixed;inset:0;z-index:var(--z-modal);background:var(--surface-overlay);
  backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);
  display:flex;align-items:center;justify-content:center;padding:24px;
  animation:qiyu-dialog-fade var(--dur-med) var(--ease-out);
}
.qiyu-dialog{
  background:var(--surface-card);border-radius:var(--radius-xl);box-shadow:var(--shadow-xl);
  width:100%;max-width:440px;padding:28px;position:relative;
  animation:qiyu-dialog-pop var(--dur-slow) var(--ease-bounce);
}
.qiyu-dialog--sm{max-width:360px;}
.qiyu-dialog--lg{max-width:560px;}
.qiyu-dialog__close{
  position:absolute;top:16px;right:16px;width:36px;height:36px;border:none;cursor:pointer;
  border-radius:999px;background:var(--ink-100);color:var(--text-muted);font-size:18px;
  display:inline-flex;align-items:center;justify-content:center;line-height:0;
  transition:transform var(--dur-fast) var(--ease-bounce),background var(--dur-fast) var(--ease-out),color var(--dur-fast) var(--ease-out);
}
.qiyu-dialog__close:hover{background:var(--brand-soft);color:var(--brand-active);transform:rotate(90deg) scale(1.05);}
.qiyu-dialog__icon{
  width:56px;height:56px;border-radius:var(--radius-lg);display:inline-flex;align-items:center;justify-content:center;
  font-size:28px;margin-bottom:16px;background:var(--brand-soft);color:var(--brand);
}
.qiyu-dialog__title{font-family:var(--font-display);font-weight:600;font-size:22px;color:var(--text-strong);margin:0 0 8px;line-height:1.25;}
.qiyu-dialog__body{font-family:var(--font-body);font-size:15px;line-height:1.6;color:var(--text-muted);}
.qiyu-dialog__foot{display:flex;gap:12px;justify-content:flex-end;margin-top:24px;flex-wrap:wrap;}
@keyframes qiyu-dialog-fade{from{opacity:0;}to{opacity:1;}}
@keyframes qiyu-dialog-pop{from{opacity:0;transform:translateY(16px) scale(.92);}to{opacity:1;transform:none;}}
@media (prefers-reduced-motion:reduce){.qiyu-dialog,.qiyu-dialog__overlay{animation-duration:.01ms;}}
`;
  document.head.appendChild(el);
}

export function Dialog({
  open = false,
  onClose,
  title,
  icon = null,
  children,
  footer = null,
  size = 'md',
  showClose = true,
  className = '',
  ...rest
}) {
  ensureStyles();
  if (!open) return null;
  return (
    <div className="qiyu-dialog__overlay" onClick={onClose}>
      <div
        className={`qiyu-dialog qiyu-dialog--${size} ${className}`.trim()}
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        {...rest}
      >
        {showClose && (
          <button className="qiyu-dialog__close" aria-label="关闭" onClick={onClose}>
            <i className="ph-bold ph-x"></i>
          </button>
        )}
        {icon && <div className="qiyu-dialog__icon">{icon}</div>}
        {title && <h3 className="qiyu-dialog__title">{title}</h3>}
        {children && <div className="qiyu-dialog__body">{children}</div>}
        {footer && <div className="qiyu-dialog__foot">{footer}</div>}
      </div>
    </div>
  );
}
