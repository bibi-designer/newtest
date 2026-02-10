import { type ReactNode, type ButtonHTMLAttributes } from 'react';
import clsx from 'clsx';

export type ButtonDangerVariant = 'primary' | 'subtle';
export type ButtonDangerSize = 'medium' | 'small';

export interface ButtonDangerProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** 버튼 텍스트 */
  label?: string;
  /** 베리언트: primary | subtle */
  variant?: ButtonDangerVariant;
  /** 크기: medium | small */
  size?: ButtonDangerSize;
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

const variantStyles: Record<
  ButtonDangerVariant,
  { base: string; hover: string; disabled: string; text: string; textDisabled: string }
> = {
  primary: {
    base: 'bg-[var(--sds-color-background-danger-default)] border-[var(--sds-color-border-danger-secondary)] border-solid',
    hover:
      'hover:bg-[var(--sds-color-background-danger-hover)] hover:border-[var(--sds-color-border-danger-default)]',
    disabled:
      'bg-[var(--sds-color-background-disabled-default)] border-[var(--sds-color-border-disabled-default)] border-solid',
    text: 'text-[color:var(--sds-color-text-danger-on-danger)]',
    textDisabled: 'text-[color:var(--sds-color-text-disabled-on-disabled)]',
  },
  subtle: {
    base: 'bg-transparent border-transparent',
    hover: 'hover:bg-[var(--sds-color-background-danger-tertiary)]',
    disabled: 'bg-transparent border-transparent',
    text: 'text-[color:var(--sds-color-text-danger-default)]',
    textDisabled: 'text-[color:var(--sds-color-text-disabled-on-disabled)]',
  },
};

const sizeStyles: Record<ButtonDangerSize, string> = {
  medium: 'p-[var(--sds-size-space-300)] text-[length:var(--sds-typography-body-size-medium)]',
  small: 'p-[var(--sds-size-space-200)] text-[length:var(--sds-typography-body-size-small)]',
};

const iconSizeMap: Record<ButtonDangerSize, string> = {
  medium: 'size-4',
  small: 'size-3.5',
};

export default function ButtonDanger({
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
}: ButtonDangerProps) {
  const v = variantStyles[variant];

  return (
    <button
      disabled={disabled}
      className={clsx(
        'inline-flex items-center justify-center gap-[var(--sds-size-space-200)]',
        'rounded-[var(--sds-size-radius-200)]',
        'border-[length:var(--sds-size-stroke-border)]',
        'overflow-clip leading-none cursor-pointer',
        "font-[family-name:var(--sds-typography-body-font-family,'Inter',sans-serif)]",
        'font-[var(--sds-typography-body-font-weight-regular)]',
        sizeStyles[size],
        disabled
          ? [v.disabled, v.textDisabled, 'pointer-events-none cursor-not-allowed']
          : [v.base, v.hover, v.text, 'transition-colors'],
        className,
      )}
      {...rest}
    >
      {hasIconStart && (
        <span className={clsx('shrink-0', iconSizeMap[size])}>
          {iconStart ?? <DefaultStarIcon />}
        </span>
      )}
      <span className="shrink-0">{label}</span>
      {hasIconEnd && (
        <span className={clsx('shrink-0', iconSizeMap[size])}>
          {iconEnd ?? <DefaultXIcon />}
        </span>
      )}
    </button>
  );
}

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
