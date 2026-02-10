import { type InputHTMLAttributes } from 'react';
import clsx from 'clsx';

export type InputFieldState = 'default' | 'error' | 'disabled';

export interface InputFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** 라벨 텍스트 */
  label?: string;
  /** 라벨 표시 여부 */
  hasLabel?: boolean;
  /** 설명 텍스트 */
  description?: string;
  /** 설명 표시 여부 */
  hasDescription?: boolean;
  /** 에러 메시지 */
  error?: string;
  /** 에러 표시 여부 */
  hasError?: boolean;
  /** 인풋 상태 */
  state?: InputFieldState;
  /** 추가 wrapper 클래스 */
  wrapperClassName?: string;
}

const inputStateStyles: Record<InputFieldState, string> = {
  default:
    'bg-[var(--sds-color-background-default-default)] border-[var(--sds-color-border-default-default)] text-[color:var(--sds-color-text-default-default)] focus:border-[var(--sds-color-border-default-tertiary)]',
  error:
    'bg-[var(--sds-color-background-default-default)] border-[var(--sds-color-border-danger-tertiary)] text-[color:var(--sds-color-text-default-default)] focus:border-[var(--sds-color-border-danger-secondary)]',
  disabled:
    'bg-[var(--sds-color-background-disabled-default)] border-[var(--sds-color-border-disabled-default)] text-[color:var(--sds-color-text-disabled-default)] cursor-not-allowed',
};

export default function InputField({
  label = 'Label',
  hasLabel = true,
  description,
  hasDescription = false,
  error = 'Error',
  hasError = false,
  state = 'default',
  placeholder,
  wrapperClassName,
  className,
  disabled,
  ...rest
}: InputFieldProps) {
  // state prop 또는 disabled prop 으로 disabled 판별
  const isDisabled = state === 'disabled' || disabled;
  const effectiveState = isDisabled ? 'disabled' : state;

  return (
    <div
      className={clsx(
        'flex flex-col gap-[var(--sds-size-space-200)] items-start w-full',
        wrapperClassName,
      )}
    >
      {/* 라벨 */}
      {hasLabel && (
        <label
          className={clsx(
            "font-[family-name:var(--sds-typography-body-font-family,'Inter',sans-serif)]",
            'font-[var(--sds-typography-body-font-weight-regular)]',
            'text-[length:var(--sds-typography-body-size-medium)]',
            'leading-[1.4]',
            'text-[color:var(--sds-color-text-default-default)]',
          )}
        >
          {label}
        </label>
      )}

      {/* 설명 */}
      {hasDescription && description && (
        <p
          className={clsx(
            "font-[family-name:var(--sds-typography-body-font-family,'Inter',sans-serif)]",
            'font-[var(--sds-typography-body-font-weight-regular)]',
            'text-[length:var(--sds-typography-body-size-medium)]',
            'leading-[1.4]',
            'text-[color:var(--sds-color-text-default-secondary)]',
          )}
        >
          {description}
        </p>
      )}

      {/* 인풋 */}
      <input
        disabled={isDisabled}
        placeholder={placeholder}
        className={clsx(
          'w-full min-w-[120px]',
          'border-[length:var(--sds-size-stroke-border)] border-solid',
          'rounded-[var(--sds-size-radius-200)]',
          'px-[var(--sds-size-space-400)] py-[var(--sds-size-space-300)]',
          "font-[family-name:var(--sds-typography-body-font-family,'Inter',sans-serif)]",
          'font-[var(--sds-typography-body-font-weight-regular)]',
          'text-[length:var(--sds-typography-body-size-medium)]',
          'leading-none outline-none transition-colors',
          'placeholder:text-[color:var(--sds-color-text-default-tertiary)]',
          inputStateStyles[effectiveState],
          className,
        )}
        {...rest}
      />

      {/* 에러 메시지 */}
      {hasError && effectiveState === 'error' && (
        <p
          className={clsx(
            "font-[family-name:var(--sds-typography-body-font-family,'Inter',sans-serif)]",
            'font-[var(--sds-typography-body-font-weight-regular)]',
            'text-[length:var(--sds-typography-body-size-medium)]',
            'leading-[1.4]',
            'text-[color:var(--sds-color-text-danger-default)]',
          )}
        >
          {error}
        </p>
      )}
    </div>
  );
}
