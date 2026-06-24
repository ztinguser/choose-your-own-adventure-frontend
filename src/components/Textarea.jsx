import React from 'react';

const STYLE_ID = 'qiyu-textarea-styles';
function ensureStyles() {
  if (typeof document === 'undefined' || document.getElementById(STYLE_ID)) return;
  const el = document.createElement('style');
  el.id = STYLE_ID;
  el.textContent = `
.qiyu-ta{display:flex;flex-direction:column;gap:7px;font-family:var(--font-body);}
.qiyu-ta__label{font-size:14px;font-weight:700;color:var(--text-strong);padding-left:2px;}
.qiyu-ta__wrap{
  position:relative;background:var(--surface-card);border:1.5px solid var(--border-default);
  border-radius:var(--radius-lg);transition:border-color var(--dur-fast) var(--ease-out),
  box-shadow var(--dur-fast) var(--ease-out);
}
.qiyu-ta__wrap:hover{border-color:var(--border-strong);}
.qiyu-ta__wrap--focus{border-color:var(--brand);box-shadow:var(--ring-focus);}
.qiyu-ta__field{
  width:100%;border:none;outline:none;background:transparent;resize:vertical;display:block;
  font-family:var(--font-body);font-size:16px;font-weight:500;line-height:1.6;color:var(--text-strong);
  padding:14px 16px;border-radius:var(--radius-lg);min-height:96px;
}
.qiyu-ta__field::placeholder{color:var(--text-subtle);font-weight:400;}
.qiyu-ta__foot{display:flex;justify-content:space-between;align-items:center;padding:0 2px;}
.qiyu-ta__hint{font-size:12px;color:var(--text-muted);}
.qiyu-ta__count{font-size:12px;color:var(--text-subtle);font-variant-numeric:tabular-nums;}
.qiyu-ta__count--over{color:var(--danger);font-weight:700;}
`;
  document.head.appendChild(el);
}

export function Textarea({
  label,
  hint,
  maxLength,
  value,
  defaultValue,
  rows = 4,
  className = '',
  id,
  onChange,
  ...rest
}) {
  ensureStyles();
  const [focus, setFocus] = React.useState(false);
  const [len, setLen] = React.useState((value ?? defaultValue ?? '').length);
  const autoId = React.useId();
  const fieldId = id || autoId;
  const over = maxLength != null && len > maxLength;

  return (
    <div className={`qiyu-ta ${className}`.trim()}>
      {label && <label className="qiyu-ta__label" htmlFor={fieldId}>{label}</label>}
      <div className={`qiyu-ta__wrap ${focus ? 'qiyu-ta__wrap--focus' : ''}`.trim()}>
        <textarea
          id={fieldId}
          className="qiyu-ta__field"
          rows={rows}
          value={value}
          defaultValue={defaultValue}
          onFocus={(e) => { setFocus(true); rest.onFocus && rest.onFocus(e); }}
          onBlur={(e) => { setFocus(false); rest.onBlur && rest.onBlur(e); }}
          onChange={(e) => { setLen(e.target.value.length); onChange && onChange(e); }}
          {...rest}
        />
      </div>
      {(hint || maxLength != null) && (
        <div className="qiyu-ta__foot">
          <span className="qiyu-ta__hint">{hint}</span>
          {maxLength != null && (
            <span className={`qiyu-ta__count ${over ? 'qiyu-ta__count--over' : ''}`.trim()}>{len}/{maxLength}</span>
          )}
        </div>
      )}
    </div>
  );
}
