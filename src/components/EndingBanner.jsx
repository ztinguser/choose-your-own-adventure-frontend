import React from 'react';

const STYLE_ID = 'qiyu-endingbanner-styles';
function ensureStyles() {
  if (typeof document === 'undefined' || document.getElementById(STYLE_ID)) return;
  const el = document.createElement('style');
  el.id = STYLE_ID;
  el.textContent = `
.qiyu-ending{
  position:relative;overflow:hidden;border-radius:var(--radius-2xl);padding:40px 32px;text-align:center;
  font-family:var(--font-body);display:flex;flex-direction:column;align-items:center;gap:6px;
  border:1.5px solid transparent;
}
.qiyu-ending--win{background:var(--mint-50);border-color:var(--mint-200);}
.qiyu-ending--lose{background:var(--brand-tint);border-color:var(--coral-200);}
.qiyu-ending__icon{
  width:84px;height:84px;border-radius:var(--radius-xl);display:inline-flex;align-items:center;justify-content:center;
  font-size:44px;margin-bottom:10px;color:#fff;position:relative;z-index:1;
  animation:qiyu-ending-pop var(--dur-slow) var(--ease-bounce);
}
.qiyu-ending--win .qiyu-ending__icon{background:var(--mint-400);box-shadow:var(--shadow-mint);}
.qiyu-ending--lose .qiyu-ending__icon{background:var(--coral-400);box-shadow:var(--shadow-brand);}
.qiyu-ending__kicker{font-size:12px;font-weight:800;letter-spacing:0.1em;text-transform:uppercase;position:relative;z-index:1;}
.qiyu-ending--win .qiyu-ending__kicker{color:var(--mint-600);}
.qiyu-ending--lose .qiyu-ending__kicker{color:var(--coral-600);}
.qiyu-ending__title{font-family:var(--font-display);font-weight:600;font-size:30px;color:var(--text-strong);line-height:1.2;position:relative;z-index:1;margin:2px 0 0;}
.qiyu-ending__msg{font-size:16px;line-height:1.65;color:var(--text-muted);max-width:420px;position:relative;z-index:1;margin-top:6px;}
.qiyu-ending__actions{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:20px;position:relative;z-index:1;}

/* confetti for win */
.qiyu-ending__confetti{position:absolute;inset:0;z-index:0;pointer-events:none;}
.qiyu-ending__confetti span{position:absolute;width:10px;height:10px;border-radius:3px;opacity:.85;animation:qiyu-ending-float 3.5s var(--ease-in-out) infinite;}
@keyframes qiyu-ending-pop{from{transform:scale(.4) rotate(-12deg);opacity:0;}to{transform:none;opacity:1;}}
@keyframes qiyu-ending-float{0%,100%{transform:translateY(0) rotate(0);}50%{transform:translateY(-12px) rotate(18deg);}}
@media (prefers-reduced-motion:reduce){.qiyu-ending__icon,.qiyu-ending__confetti span{animation:none;}}
`;
  document.head.appendChild(el);
}

const CONFETTI = [
  { left: '8%', top: '18%', bg: 'var(--coral-300)', d: '0s' },
  { left: '20%', top: '60%', bg: 'var(--sky-300)', d: '.4s' },
  { left: '82%', top: '22%', bg: 'var(--butter-300)', d: '.8s' },
  { left: '90%', top: '64%', bg: 'var(--lavender-300)', d: '.2s' },
  { left: '68%', top: '12%', bg: 'var(--mint-300)', d: '.6s' },
  { left: '40%', top: '14%', bg: 'var(--peach-300)', d: '1s' },
];

export function EndingBanner({
  won = true,
  kicker,
  title,
  children,
  icon = null,
  actions = null,
  className = '',
  ...rest
}) {
  ensureStyles();
  const defIcon = won
    ? <i className="ph-fill ph-trophy"></i>
    : <i className="ph-bold ph-compass"></i>;
  const defTitle = won ? '你做到了！' : '故事在这里停下了';
  const defKicker = won ? 'Winning ending · 通关' : 'The end · 一种结局';
  return (
    <div className={`qiyu-ending ${won ? 'qiyu-ending--win' : 'qiyu-ending--lose'} ${className}`.trim()} {...rest}>
      {won && (
        <div className="qiyu-ending__confetti" aria-hidden="true">
          {CONFETTI.map((c, i) => (
            <span key={i} style={{ left: c.left, top: c.top, background: c.bg, animationDelay: c.d }} />
          ))}
        </div>
      )}
      <div className="qiyu-ending__icon">{icon || defIcon}</div>
      <div className="qiyu-ending__kicker">{kicker || defKicker}</div>
      <h2 className="qiyu-ending__title">{title || defTitle}</h2>
      {children && <p className="qiyu-ending__msg">{children}</p>}
      {actions && <div className="qiyu-ending__actions">{actions}</div>}
    </div>
  );
}
