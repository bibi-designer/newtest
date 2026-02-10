import { type ReactNode, type ButtonHTMLAttributes } from 'react';
import clsx from 'clsx';

export type IconButtonVariant = 'primary' | 'neutral' | 'subtle';
export type IconButtonSize = 'medium' | 'small';

export interface IconButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** 아이콘 ReactNode */
  icon?: ReactNode;
  /** 베리언트: primary | neutral | subtle */
  variant?: IconButtonVariant;
  /** 크기: medium | small */
  size?: IconButtonSize;
  /** 비활성화 */
  disabled?: boolean;
  /** 접근성 라벨 */
  ariaLabel?: string;
}

const variantStyles: Record<
  IconButtonVariant,
  { base: string; hover: string; disabled: string }
> = {
  primary: {
    base: 'bg-[var(--sds-color-background-brand-default)] border-[var(--sds-color-border-brand-default)] border-solid text-[color:var(--sds-color-icon-brand-on-brand)]',
    hover: 'hover:bg-[var(--sds-color-background-brand-hover)]',
    disabled:
      'bg-[var(--sds-color-background-disabled-default)] border-[var(--sds-color-border-disabled-default)] border-solid text-[color:var(--sds-color-icon-disabled-default)]',
  },
  neutral: {
    base: 'bg-[var(--sds-color-background-neutral-tertiary)] border-[var(--sds-color-border-neutral-secondary)] border-solid text-[color:var(--sds-color-icon-default-default)]',
    hover: 'hover:bg-[var(--sds-color-background-neutral-tertiary-hover)]',
    disabled:
      'bg-[var(--sds-color-background-disabled-default)] border-[var(--sds-color-border-disabled-default)] border-solid text-[color:var(--sds-color-icon-disabled-default)]',
  },
  subtle: {
    base: 'bg-transparent border-transparent text-[color:var(--sds-color-icon-neutral-default)]',
    hover: 'hover:bg-[var(--sds-color-background-default-secondary)]',
    disabled:
      'bg-transparent border-transparent text-[color:var(--sds-color-icon-disabled-default)]',
  },
};

const sizeStyles: Record<IconButtonSize, { wrapper: string; icon: string }> = {
  medium: {
    wrapper: 'p-[var(--sds-size-space-300)] size-11',
    icon: 'size-5',
  },
  small: {
    wrapper: 'p-[var(--sds-size-space-200)] size-9',
    icon: 'size-4',
  },
};

export default function IconButton({
  icon,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  ariaLabel,
  className,
  ...rest
}: IconButtonProps) {
  const v = variantStyles[variant];
  const s = sizeStyles[size];

  return (
    <button
      disabled={disabled}
      aria-label={ariaLabel}
      className={clsx(
        'inline-flex items-center justify-center',
        'rounded-full',
        'border-[length:var(--sds-size-stroke-border)]',
        'overflow-clip cursor-pointer',
        s.wrapper,
        disabled
          ? [v.disabled, 'pointer-events-none cursor-not-allowed']
          : [v.base, v.hover, 'transition-colors'],
        className,
      )}
      {...rest}
    >
      <span className={clsx('shrink-0', s.icon)}>
        {icon ?? <DefaultStarIcon />}
      </span>
    </button>
  );
}

function DefaultStarIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="size-full" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M10 1.667l2.356 4.775 5.269.767-3.813 3.717.9 5.241L10 13.56l-4.712 2.407.9-5.241-3.813-3.717 5.269-.767L10 1.667z"
        fill="currentColor"
      />
    </svg>
  );
}
