import React from 'react';

const STYLE_ID = 'qiyu-card-styles';
function ensureStyles() {
  if (typeof document === 'undefined' || document.getElementById(STYLE_ID)) return;
  const el = document.createElement('style');
  el.id = STYLE_ID;
  el.textContent = `
.qiyu-card{
  background:var(--surface-card);border-radius:var(--radius-card);
  box-shadow:var(--shadow-sm);border:1.5px solid transparent;position:relative;
  transition:transform var(--dur-med) var(--ease-bounce),box-shadow var(--dur-med) var(--ease-out),border-color var(--dur-fast) var(--ease-out);
}
.qiyu-card--outline{box-shadow:none;border-color:var(--border-default);}
.qiyu-card--flat{box-shadow:none;background:var(--surface-sunken);}
.qiyu-card--raised{box-shadow:var(--shadow-lg);}

.qiyu-card--soft-brand{background:var(--brand-tint);}
.qiyu-card--soft-mint{background:var(--mint-50);}
.qiyu-card--soft-sky{background:var(--sky-50);}
.qiyu-card--soft-lavender{background:var(--lavender-50);}
.qiyu-card--soft-butter{background:var(--butter-50);}

.qiyu-card--p-sm{padding:16px;}
.qiyu-card--p-md{padding:24px;}
.qiyu-card--p-lg{padding:32px;}
.qiyu-card--p-none{padding:0;}

.qiyu-card--interactive{cursor:pointer;}
.qiyu-card--interactive:hover{transform:translateY(-3px);box-shadow:var(--shadow-lg);}
.qiyu-card--interactive:active{transform:translateY(-1px) scale(.99);}
.qiyu-card--interactive:focus-visible{outline:none;box-shadow:var(--ring-focus);}
`;
  document.head.appendChild(el);
}

export function Card({
  children,
  variant = 'plain',
  soft = null,
  padding = 'md',
  interactive = false,
  as = 'div',
  className = '',
  ...rest
}) {
  ensureStyles();
  const Tag = as;
  const cls = [
    'qiyu-card',
    variant !== 'plain' ? `qiyu-card--${variant}` : '',
    soft ? `qiyu-card--soft-${soft}` : '',
    `qiyu-card--p-${padding}`,
    interactive ? 'qiyu-card--interactive' : '',
    className,
  ].filter(Boolean).join(' ');
  const extra = interactive && as !== 'button' ? { tabIndex: 0, role: 'button' } : {};
  return (
    <Tag className={cls} {...extra} {...rest}>
      {children}
    </Tag>
  );
}
