import React from 'react';

const STYLE_ID = 'qiyu-choicecard-styles';
function ensureStyles() {
  if (typeof document === 'undefined' || document.getElementById(STYLE_ID)) return;
  const el = document.createElement('style');
  el.id = STYLE_ID;
  el.textContent = `
.qiyu-choice{
  --c:var(--coral-400);--c-soft:var(--coral-100);--c-tint:var(--coral-50);
  display:flex;align-items:center;gap:16px;width:100%;text-align:left;cursor:pointer;
  background:var(--surface-card);border:1.5px solid var(--border-default);border-radius:var(--radius-lg);
  padding:18px 20px;font-family:var(--font-body);-webkit-tap-highlight-color:transparent;
  box-shadow:var(--shadow-sm);
  transition:transform var(--dur-med) var(--ease-bounce),box-shadow var(--dur-med) var(--ease-out),
  border-color var(--dur-fast) var(--ease-out),background var(--dur-fast) var(--ease-out);
}
.qiyu-choice:focus-visible{outline:none;box-shadow:var(--ring-focus);}
.qiyu-choice:not(:disabled):hover{transform:translateY(-3px);box-shadow:var(--shadow-lg);border-color:var(--c);background:var(--c-tint);}
.qiyu-choice:not(:disabled):active{transform:translateY(-1px) scale(.99);}
.qiyu-choice:disabled{opacity:.55;cursor:not-allowed;}

.qiyu-choice__badge{
  flex:none;width:42px;height:42px;border-radius:var(--radius-md);background:var(--c-soft);color:var(--c);
  display:inline-flex;align-items:center;justify-content:center;
  font-family:var(--font-display);font-weight:700;font-size:19px;line-height:0;
  transition:transform var(--dur-med) var(--ease-bounce),background var(--dur-fast) var(--ease-out),color var(--dur-fast) var(--ease-out);
}
.qiyu-choice:not(:disabled):hover .qiyu-choice__badge{background:var(--c);color:#fff;transform:scale(1.08) rotate(-4deg);}
.qiyu-choice__badge i{font-size:21px;}

.qiyu-choice__text{flex:1;font-size:16px;font-weight:600;color:var(--text-strong);line-height:1.45;}
.qiyu-choice__arrow{
  flex:none;color:var(--ink-300);font-size:20px;line-height:0;display:inline-flex;
  transition:transform var(--dur-med) var(--ease-bounce),color var(--dur-fast) var(--ease-out);
}
.qiyu-choice:not(:disabled):hover .qiyu-choice__arrow{color:var(--c);transform:translateX(5px);}

.qiyu-choice--picked{border-color:var(--c);background:var(--c-tint);}
.qiyu-choice--picked .qiyu-choice__badge{background:var(--c);color:#fff;}
`;
  document.head.appendChild(el);
}

const PALETTE = [
  ['--coral-400', '--coral-100', '--coral-50'],
  ['--sky-400', '--sky-100', '--sky-50'],
  ['--mint-400', '--mint-100', '--mint-50'],
  ['--lavender-400', '--lavender-100', '--lavender-50'],
  ['--butter-400', '--butter-100', '--butter-50'],
  ['--peach-400', '--peach-100', '--peach-100'],
];
const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

export function ChoiceCard({
  children,
  index = 0,
  icon = null,
  picked = false,
  disabled = false,
  className = '',
  ...rest
}) {
  ensureStyles();
  const [c, soft, tint] = PALETTE[index % PALETTE.length];
  const style = { '--c': `var(${c})`, '--c-soft': `var(${soft})`, '--c-tint': `var(${tint})` };
  const cls = ['qiyu-choice', picked ? 'qiyu-choice--picked' : '', className].filter(Boolean).join(' ');
  return (
    <button type="button" className={cls} style={style} disabled={disabled} {...rest}>
      <span className="qiyu-choice__badge">
        {icon ? icon : LETTERS[index % LETTERS.length]}
      </span>
      <span className="qiyu-choice__text">{children}</span>
      <span className="qiyu-choice__arrow"><i className="ph-bold ph-arrow-right"></i></span>
    </button>
  );
}
