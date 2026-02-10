import { type ReactNode, type ButtonHTMLAttributes } from 'react';
import clsx from 'clsx';

export type ButtonVariant = 'primary' | 'neutral' | 'subtle';
export type ButtonSize = 'medium' | 'small';

export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** 버튼 텍스트 */
  label?: string;
  /** 베리언트: primary | neutral | subtle */
  variant?: ButtonVariant;
  /** 크기: medium | small */
  size?: ButtonSize;
  /** 비활성화 */
  disabled?: boolean;
  /** 왼쪽 아이콘 표시 여부 */
  hasIconStart?: boolean;
  /** 오른쪽 아이콘 표시 여부 */
  hasIconEnd?: boolean;
  /** 왼쪽 커스텀 아이콘 */
  iconStart?: ReactNode;
  /** 오른쪽 커스텀 아이콘 */
  iconEnd?: ReactNode;
}

/* ── variant × state 별 배경/보더/텍스트 매핑 ──────────────────────── */
const variantStyles: Record<
  ButtonVariant,
  { base: string; hover: string; disabled: string; text: string; textDisabled: string }
> = {
  primary: {
    base: 'bg-[var(--sds-color-background-brand-default)] border-[var(--sds-color-border-brand-default)] border-solid',
    hover:
      'hover:bg-[var(--sds-color-background-brand-hover)] hover:border-[var(--sds-color-border-brand-default)]',
    disabled:
      'bg-[var(--sds-color-background-disabled-default)] border-[var(--sds-color-border-disabled-default)] border-solid',
    text: 'text-[color:var(--sds-color-text-brand-on-brand)]',
    textDisabled: 'text-[color:var(--sds-color-text-disabled-on-disabled)]',
  },
  neutral: {
    base: 'bg-[var(--sds-color-background-neutral-tertiary)] border-[var(--sds-color-border-neutral-secondary)] border-solid',
    hover:
      'hover:bg-[var(--sds-color-background-neutral-tertiary-hover)] hover:border-[var(--sds-color-border-neutral-secondary)]',
    disabled:
      'bg-[var(--sds-color-background-disabled-default)] border-[var(--sds-color-border-disabled-default)] border-solid',
    text: 'text-[color:var(--sds-color-text-default-default)]',
    textDisabled: 'text-[color:var(--sds-color-text-disabled-on-disabled)]',
  },
  subtle: {
    base: 'bg-transparent border-transparent',
    hover: 'hover:bg-[var(--sds-color-background-default-secondary)]',
    disabled: 'bg-transparent border-transparent',
    text: 'text-[color:var(--sds-color-text-neutral-default)]',
    textDisabled: 'text-[color:var(--sds-color-text-disabled-on-disabled)]',
  },
};

const sizeStyles: Record<ButtonSize, string> = {
  medium: 'p-[var(--sds-size-space-300)] text-[length:var(--sds-typography-body-size-medium)]',
  small: 'p-[var(--sds-size-space-200)] text-[length:var(--sds-typography-body-size-small)]',
};

const iconSize: Record<ButtonSize, string> = {
  medium: 'size-4',
  small: 'size-3.5',
};

export default function Button({
  label = 'Button',
  variant = 'primary',
  size = 'medium',
  disabled = false,
  hasIconStart = false,
  hasIconEnd = false,
  iconStart,
  iconEnd,
  className,
  ...rest
}: ButtonProps) {
  const v = variantStyles[variant];

  return (
    <button
      disabled={disabled}
      className={clsx(
        // 공통 레이아웃
        'inline-flex items-center justify-center gap-[var(--sds-size-space-200)]',
        'rounded-[var(--sds-size-radius-200)]',
        'border-[length:var(--sds-size-stroke-border)]',
        'overflow-clip leading-none cursor-pointer',
        "font-[family-name:var(--sds-typography-body-font-family,'Inter',sans-serif)]",
        'font-[var(--sds-typography-body-font-weight-regular)]',
        // 사이즈
        sizeStyles[size],
        // variant × state
        disabled
          ? [v.disabled, v.textDisabled, 'pointer-events-none cursor-not-allowed']
          : [v.base, v.hover, v.text, 'transition-colors'],
        className,
      )}
      {...rest}
    >
      {hasIconStart && (
        <span className={clsx('shrink-0', iconSize[size])}>
          {iconStart ?? <DefaultStarIcon />}
        </span>
      )}
      <span className="shrink-0">{label}</span>
      {hasIconEnd && (
        <span className={clsx('shrink-0', iconSize[size])}>
          {iconEnd ?? <DefaultXIcon />}
        </span>
      )}
    </button>
  );
}

/* ── 기본 아이콘 (Figma Star / X 아이콘 placeholder) ───────────────── */
function DefaultStarIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" className="size-full" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M8 1.333l1.885 3.82 4.215.614-3.05 2.973.72 4.194L8 10.847l-3.77 1.987.72-4.194-3.05-2.973 4.215-.614L8 1.333z"
        fill="currentColor"
      />
    </svg>
  );
}

function DefaultXIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" className="size-full" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 4L4 12M4 4l8 8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
