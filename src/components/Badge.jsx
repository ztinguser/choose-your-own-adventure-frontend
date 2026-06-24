import React from 'react';

const STYLE_ID = 'qiyu-badge-styles';
function ensureStyles() {
  if (typeof document === 'undefined' || document.getElementById(STYLE_ID)) return;
  const el = document.createElement('style');
  el.id = STYLE_ID;
  el.textContent = `
.qiyu-badge{
  display:inline-flex;align-items:center;gap:5px;font-family:var(--font-body);font-weight:700;
  font-size:12px;line-height:1;border-radius:var(--radius-pill);padding:5px 11px;white-space:nowrap;
  letter-spacing:0.01em;border:1.5px solid transparent;
}
.qiyu-badge--lg{font-size:14px;padding:7px 14px;}
.qiyu-badge__dot{width:7px;height:7px;border-radius:999px;background:currentColor;}
.qiyu-badge__ico{display:inline-flex;font-size:1.05em;line-height:0;}

/* soft (default): tinted bg + colored text */
.qiyu-badge--soft.qiyu-badge--brand{background:var(--brand-soft);color:var(--coral-700);}
.qiyu-badge--soft.qiyu-badge--success{background:var(--success-soft);color:var(--mint-600);}
.qiyu-badge--soft.qiyu-badge--danger{background:var(--danger-soft);color:var(--danger-600);}
.qiyu-badge--soft.qiyu-badge--warning{background:var(--warning-soft);color:var(--butter-500);}
.qiyu-badge--soft.qiyu-badge--info{background:var(--info-soft);color:var(--sky-600);}
.qiyu-badge--soft.qiyu-badge--lavender{background:var(--lavender-100);color:var(--lavender-500);}
.qiyu-badge--soft.qiyu-badge--neutral{background:var(--ink-100);color:var(--text-muted);}

/* solid */
.qiyu-badge--solid.qiyu-badge--brand{background:var(--brand);color:#fff;}
.qiyu-badge--solid.qiyu-badge--success{background:var(--success);color:#fff;}
.qiyu-badge--solid.qiyu-badge--danger{background:var(--danger);color:#fff;}
.qiyu-badge--solid.qiyu-badge--warning{background:var(--butter-400);color:var(--ink-900);}
.qiyu-badge--solid.qiyu-badge--info{background:var(--info);color:#fff;}
.qiyu-badge--solid.qiyu-badge--lavender{background:var(--lavender-400);color:#fff;}
.qiyu-badge--solid.qiyu-badge--neutral{background:var(--ink-600);color:#fff;}

/* outline */
.qiyu-badge--outline{background:var(--surface-card);}
.qiyu-badge--outline.qiyu-badge--brand{border-color:var(--coral-300);color:var(--coral-700);}
.qiyu-badge--outline.qiyu-badge--success{border-color:var(--mint-300);color:var(--mint-600);}
.qiyu-badge--outline.qiyu-badge--danger{border-color:var(--danger-300);color:var(--danger-600);}
.qiyu-badge--outline.qiyu-badge--neutral{border-color:var(--border-strong);color:var(--text-muted);}
`;
  document.head.appendChild(el);
}

export function Badge({
  children,
  tone = 'brand',
  variant = 'soft',
  size = 'md',
  dot = false,
  icon = null,
  className = '',
  ...rest
}) {
  ensureStyles();
  const cls = [
    'qiyu-badge',
    `qiyu-badge--${variant}`,
    `qiyu-badge--${tone}`,
    size === 'lg' ? 'qiyu-badge--lg' : '',
    className,
  ].filter(Boolean).join(' ');
  return (
    <span className={cls} {...rest}>
      {dot && <span className="qiyu-badge__dot"></span>}
      {icon && <span className="qiyu-badge__ico">{icon}</span>}
      {children}
    </span>
  );
}
