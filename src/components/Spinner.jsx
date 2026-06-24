import React from 'react';

const STYLE_ID = 'qiyu-spinner-styles';
function ensureStyles() {
  if (typeof document === 'undefined' || document.getElementById(STYLE_ID)) return;
  const el = document.createElement('style');
  el.id = STYLE_ID;
  el.textContent = `
.qiyu-spin{display:inline-flex;flex-direction:column;align-items:center;gap:12px;font-family:var(--font-body);color:var(--text-muted);}
.qiyu-spin__dots{display:inline-flex;gap:7px;}
.qiyu-spin__dots i{border-radius:999px;background:var(--brand);display:block;animation:qiyu-spin-bounce 1s var(--ease-in-out) infinite;}
.qiyu-spin__dots i:nth-child(2){animation-delay:.15s;background:var(--accent-lavender);}
.qiyu-spin__dots i:nth-child(3){animation-delay:.3s;background:var(--accent-sky);}
@keyframes qiyu-spin-bounce{0%,80%,100%{transform:translateY(0) scale(.85);opacity:.55;}40%{transform:translateY(-9px) scale(1);opacity:1;}}

.qiyu-spin__spark{display:block;animation:qiyu-spin-spark 1.4s var(--ease-in-out) infinite;transform-origin:center;}
@keyframes qiyu-spin-spark{0%,100%{transform:rotate(0deg) scale(.85);}50%{transform:rotate(180deg) scale(1.08);}}

.qiyu-spin__label{font-size:14px;font-weight:600;}
.qiyu-spin--sm .qiyu-spin__label{font-size:12px;}
@media (prefers-reduced-motion:reduce){.qiyu-spin__dots i,.qiyu-spin__spark{animation-duration:2.4s;}}
`;
  document.head.appendChild(el);
}

const SIZES = { sm: 7, md: 10, lg: 14 };
const SPARK = { sm: 22, md: 34, lg: 52 };

export function Spinner({
  variant = 'dots',
  size = 'md',
  label = null,
  className = '',
  ...rest
}) {
  ensureStyles();
  const d = SIZES[size] || SIZES.md;
  const s = SPARK[size] || SPARK.md;
  return (
    <div className={`qiyu-spin qiyu-spin--${size} ${className}`.trim()} role="status" {...rest}>
      {variant === 'spark' ? (
        <svg className="qiyu-spin__spark" width={s} height={s} viewBox="0 0 24 24" aria-hidden="true">
          <path fill="var(--brand)" d="M12 0C12 6.627 6.627 12 0 12C6.627 12 12 17.373 12 24C12 17.373 17.373 12 24 12C17.373 12 12 6.627 12 0Z"/>
        </svg>
      ) : (
        <span className="qiyu-spin__dots">
          <i style={{ width: d, height: d }}></i>
          <i style={{ width: d, height: d }}></i>
          <i style={{ width: d, height: d }}></i>
        </span>
      )}
      {label && <span className="qiyu-spin__label">{label}</span>}
    </div>
  );
}
