import React from 'react';

const STYLE_ID = 'qiyu-progressdots-styles';
function ensureStyles() {
  if (typeof document === 'undefined' || document.getElementById(STYLE_ID)) return;
  const el = document.createElement('style');
  el.id = STYLE_ID;
  el.textContent = `
.qiyu-pdots{display:inline-flex;align-items:center;gap:8px;}
.qiyu-pdots__dot{
  width:9px;height:9px;border-radius:999px;background:var(--ink-200);flex:none;
  transition:all var(--dur-med) var(--ease-bounce);
}
.qiyu-pdots__dot--done{background:var(--coral-300);}
.qiyu-pdots__dot--current{
  width:26px;border-radius:999px;background:var(--brand);box-shadow:var(--shadow-brand);
}
.qiyu-pdots__line{flex:1;height:3px;border-radius:999px;background:var(--ink-150);min-width:10px;}
.qiyu-pdots--line .qiyu-pdots__dot{position:relative;z-index:1;}
.qiyu-pdots__label{font-family:var(--font-body);font-size:12px;font-weight:700;color:var(--text-muted);margin-left:4px;font-variant-numeric:tabular-nums;}
`;
  document.head.appendChild(el);
}

export function ProgressDots({
  total = 5,
  value = 1,
  showCount = false,
  className = '',
  ...rest
}) {
  ensureStyles();
  const dots = [];
  for (let i = 1; i <= total; i++) {
    const state = i < value ? 'done' : i === value ? 'current' : 'todo';
    dots.push(
      <span key={i} className={`qiyu-pdots__dot ${state === 'done' ? 'qiyu-pdots__dot--done' : ''}${state === 'current' ? 'qiyu-pdots__dot--current' : ''}`.trim()} />
    );
  }
  return (
    <div className={`qiyu-pdots ${className}`.trim()} role="progressbar" aria-valuenow={value} aria-valuemin={1} aria-valuemax={total} {...rest}>
      {dots}
      {showCount && <span className="qiyu-pdots__label">第 {value} / {total} 段</span>}
    </div>
  );
}
