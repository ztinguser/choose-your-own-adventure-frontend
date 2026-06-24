import React from 'react';

const STYLE_ID = 'qiyu-input-styles';
function ensureStyles() {
  if (typeof document === 'undefined' || document.getElementById(STYLE_ID)) return;
  const el = document.createElement('style');
  el.id = STYLE_ID;
  el.textContent = `
.qiyu-field{display:flex;flex-direction:column;gap:7px;font-family:var(--font-body);}
.qiyu-field__label{font-size:14px;font-weight:700;color:var(--text-strong);padding-left:2px;}
.qiyu-field__req{color:var(--brand);margin-left:2px;}
.qiyu-field__wrap{
  display:flex;align-items:center;gap:10px;background:var(--surface-card);
  border:1.5px solid var(--border-default);border-radius:var(--radius-field);
  padding:0 16px;transition:border-color var(--dur-fast) var(--ease-out),
  box-shadow var(--dur-fast) var(--ease-out),background var(--dur-fast) var(--ease-out);
}
.qiyu-field__wrap:hover{border-color:var(--border-strong);}
.qiyu-field__wrap--focus{border-color:var(--brand);box-shadow:var(--ring-focus);}
.qiyu-field__wrap--error{border-color:var(--danger);}
.qiyu-field__wrap--error.qiyu-field__wrap--focus{box-shadow:0 0 0 4px rgba(237,79,79,.28);}
.qiyu-field__wrap--disabled{background:var(--ink-100);border-color:var(--border-subtle);opacity:.7;cursor:not-allowed;}

.qiyu-field--sm .qiyu-field__wrap{min-height:38px;}
.qiyu-field--md .qiyu-field__wrap{min-height:46px;}
.qiyu-field--lg .qiyu-field__wrap{min-height:56px;border-radius:var(--radius-lg);padding:0 20px;}

.qiyu-field__input{
  flex:1;border:none;outline:none;background:transparent;width:100%;
  font-family:var(--font-body);color:var(--text-strong);font-size:16px;font-weight:500;
  padding:11px 0;
}
.qiyu-field--lg .qiyu-field__input{font-size:18px;padding:15px 0;}
.qiyu-field--sm .qiyu-field__input{font-size:14px;padding:8px 0;}
.qiyu-field__input::placeholder{color:var(--text-subtle);font-weight:400;}
.qiyu-field__ico{display:inline-flex;color:var(--text-subtle);font-size:20px;line-height:0;}
.qiyu-field__wrap--focus .qiyu-field__ico{color:var(--brand);}
.qiyu-field__hint{font-size:12px;color:var(--text-muted);padding-left:2px;}
.qiyu-field__hint--error{color:var(--danger);font-weight:600;}
`;
  document.head.appendChild(el);
}

export function Input({
  label,
  hint,
  error,
  iconLeft = null,
  iconRight = null,
  size = 'md',
  required = false,
  disabled = false,
  className = '',
  id,
  ...rest
}) {
  ensureStyles();
  const [focus, setFocus] = React.useState(false);
  const autoId = React.useId();
  const fieldId = id || autoId;
  const wrap = [
    'qiyu-field__wrap',
    focus ? 'qiyu-field__wrap--focus' : '',
    error ? 'qiyu-field__wrap--error' : '',
    disabled ? 'qiyu-field__wrap--disabled' : '',
  ].filter(Boolean).join(' ');

  return (
    <div className={`qiyu-field qiyu-field--${size} ${className}`.trim()}>
      {label && (
        <label className="qiyu-field__label" htmlFor={fieldId}>
          {label}{required && <span className="qiyu-field__req">*</span>}
        </label>
      )}
      <div className={wrap}>
        {iconLeft && <span className="qiyu-field__ico">{iconLeft}</span>}
        <input
          id={fieldId}
          className="qiyu-field__input"
          disabled={disabled}
          onFocus={(e) => { setFocus(true); rest.onFocus && rest.onFocus(e); }}
          onBlur={(e) => { setFocus(false); rest.onBlur && rest.onBlur(e); }}
          {...rest}
        />
        {iconRight && <span className="qiyu-field__ico">{iconRight}</span>}
      </div>
      {(hint || error) && (
        <span className={`qiyu-field__hint ${error ? 'qiyu-field__hint--error' : ''}`.trim()}>
          {error || hint}
        </span>
      )}
    </div>
  );
}
