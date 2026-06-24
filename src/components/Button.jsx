import React from 'react';

const STYLE_ID = 'qiyu-button-styles';
function ensureStyles() {
  if (typeof document === 'undefined' || document.getElementById(STYLE_ID)) return;
  const el = document.createElement('style');
  el.id = STYLE_ID;
  el.textContent = `
.qiyu-btn{
  display:inline-flex;align-items:center;justify-content:center;gap:8px;
  font-family:var(--font-display);font-weight:600;line-height:1;white-space:nowrap;
  border:1.5px solid transparent;border-radius:var(--radius-pill);cursor:pointer;
  text-decoration:none;-webkit-tap-highlight-color:transparent;
  transition:transform var(--dur-fast) var(--ease-bounce),
             box-shadow var(--dur-med) var(--ease-out),
             background var(--dur-fast) var(--ease-out),
             border-color var(--dur-fast) var(--ease-out),
             color var(--dur-fast) var(--ease-out);
}
.qiyu-btn:focus-visible{outline:none;box-shadow:var(--ring-focus);}
.qiyu-btn:not(:disabled):active{transform:scale(0.96);}
.qiyu-btn:disabled{cursor:not-allowed;opacity:.45;box-shadow:none;}
.qiyu-btn--full{width:100%;}

.qiyu-btn--sm{font-size:14px;padding:0 16px;height:36px;}
.qiyu-btn--md{font-size:16px;padding:0 22px;height:44px;}
.qiyu-btn--lg{font-size:18px;padding:0 30px;height:54px;}

.qiyu-btn--primary{background:var(--brand);color:var(--brand-on);box-shadow:var(--shadow-brand);}
.qiyu-btn--primary:not(:disabled):hover{background:var(--brand-hover);transform:translateY(-2px) scale(1.02);box-shadow:0 16px 30px rgba(251,92,123,.38);}

.qiyu-btn--secondary{background:var(--surface-card);color:var(--text-strong);border-color:var(--border-default);box-shadow:var(--shadow-sm);}
.qiyu-btn--secondary:not(:disabled):hover{background:var(--surface-hover);border-color:var(--border-strong);transform:translateY(-2px) scale(1.02);box-shadow:var(--shadow-md);}

.qiyu-btn--soft{background:var(--brand-soft);color:var(--brand-active);}
.qiyu-btn--soft:not(:disabled):hover{background:var(--coral-200);transform:translateY(-2px) scale(1.02);}

.qiyu-btn--ghost{background:transparent;color:var(--text-body);}
.qiyu-btn--ghost:not(:disabled):hover{background:var(--ink-100);color:var(--text-strong);}

.qiyu-btn__ico{display:inline-flex;font-size:1.15em;line-height:0;}
.qiyu-btn__spin{display:inline-flex;gap:4px;}
.qiyu-btn__spin i{width:6px;height:6px;border-radius:999px;background:currentColor;display:block;animation:qiyu-btn-bounce 1s var(--ease-in-out) infinite;}
.qiyu-btn__spin i:nth-child(2){animation-delay:.15s;}
.qiyu-btn__spin i:nth-child(3){animation-delay:.3s;}
@keyframes qiyu-btn-bounce{0%,80%,100%{transform:translateY(0);opacity:.5;}40%{transform:translateY(-5px);opacity:1;}}
@media (prefers-reduced-motion:reduce){.qiyu-btn__spin i{animation:none;}}
`;
  document.head.appendChild(el);
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  iconLeft = null,
  iconRight = null,
  loading = false,
  fullWidth = false,
  disabled = false,
  type = 'button',
  className = '',
  ...rest
}) {
  ensureStyles();
  const cls = [
    'qiyu-btn',
    `qiyu-btn--${variant}`,
    `qiyu-btn--${size}`,
    fullWidth ? 'qiyu-btn--full' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <button type={type} className={cls} disabled={disabled || loading} {...rest}>
      {loading ? (
        <span className="qiyu-btn__spin" aria-label="加载中"><i></i><i></i><i></i></span>
      ) : (
        <>
          {iconLeft && <span className="qiyu-btn__ico">{iconLeft}</span>}
          {children}
          {iconRight && <span className="qiyu-btn__ico">{iconRight}</span>}
        </>
      )}
    </button>
  );
}
