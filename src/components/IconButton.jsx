import React from 'react';

const STYLE_ID = 'qiyu-iconbutton-styles';
function ensureStyles() {
  if (typeof document === 'undefined' || document.getElementById(STYLE_ID)) return;
  const el = document.createElement('style');
  el.id = STYLE_ID;
  el.textContent = `
.qiyu-iconbtn{
  display:inline-flex;align-items:center;justify-content:center;
  border:1.5px solid transparent;border-radius:var(--radius-pill);cursor:pointer;
  color:var(--text-body);background:transparent;-webkit-tap-highlight-color:transparent;
  transition:transform var(--dur-fast) var(--ease-bounce),
             box-shadow var(--dur-med) var(--ease-out),
             background var(--dur-fast) var(--ease-out),
             color var(--dur-fast) var(--ease-out);
}
.qiyu-iconbtn:focus-visible{outline:none;box-shadow:var(--ring-focus);}
.qiyu-iconbtn:not(:disabled):active{transform:scale(0.92);}
.qiyu-iconbtn:disabled{cursor:not-allowed;opacity:.4;}

.qiyu-iconbtn--sm{width:34px;height:34px;font-size:18px;}
.qiyu-iconbtn--md{width:42px;height:42px;font-size:20px;}
.qiyu-iconbtn--lg{width:50px;height:50px;font-size:24px;}

.qiyu-iconbtn--solid{background:var(--brand);color:var(--brand-on);box-shadow:var(--shadow-brand);}
.qiyu-iconbtn--solid:not(:disabled):hover{background:var(--brand-hover);transform:translateY(-2px) scale(1.05);}

.qiyu-iconbtn--soft{background:var(--brand-soft);color:var(--brand-active);}
.qiyu-iconbtn--soft:not(:disabled):hover{background:var(--coral-200);transform:scale(1.08);}

.qiyu-iconbtn--outline{background:var(--surface-card);border-color:var(--border-default);color:var(--text-body);box-shadow:var(--shadow-sm);}
.qiyu-iconbtn--outline:not(:disabled):hover{border-color:var(--border-strong);color:var(--text-strong);transform:scale(1.06);box-shadow:var(--shadow-md);}

.qiyu-iconbtn--ghost{background:transparent;color:var(--text-muted);}
.qiyu-iconbtn--ghost:not(:disabled):hover{background:var(--ink-100);color:var(--text-strong);}
.qiyu-iconbtn__ico{display:inline-flex;line-height:0;}
`;
  document.head.appendChild(el);
}

export function IconButton({
  icon,
  label,
  variant = 'ghost',
  size = 'md',
  disabled = false,
  type = 'button',
  className = '',
  ...rest
}) {
  ensureStyles();
  const cls = [
    'qiyu-iconbtn',
    `qiyu-iconbtn--${variant}`,
    `qiyu-iconbtn--${size}`,
    className,
  ].filter(Boolean).join(' ');

  return (
    <button type={type} className={cls} disabled={disabled} aria-label={label} title={label} {...rest}>
      <span className="qiyu-iconbtn__ico">{icon}</span>
    </button>
  );
}
