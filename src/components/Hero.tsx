import { type ReactNode } from 'react';
import clsx from 'clsx';

export type HeroVariant = 'image' | 'solid';

export interface HeroProps {
  /** 베리언트: image(배경 이미지) | solid(단색 배경) */
  variant?: HeroVariant;
  /** 배경 이미지 src (variant="image"일 때) */
  src?: string;
  /** 히어로 타이틀 */
  title?: string;
  /** 히어로 서브타이틀 */
  subtitle?: string;
  /** 버튼 그룹 등 추가 콘텐츠 */
  children?: ReactNode;
  /** 추가 클래스 */
  className?: string;
}

export default function Hero({
  variant = 'image',
  src,
  title = 'Hero Title',
  subtitle = 'Hero subtitle description',
  children,
  className,
}: HeroProps) {
  return (
    <section
      className={clsx(
        'relative flex flex-col items-center justify-center w-full overflow-hidden',
        'py-[var(--sds-size-space-2400)] px-[var(--sds-size-space-800)]',
        variant === 'image' && 'min-h-[480px]',
        variant === 'solid' &&
          'bg-[var(--sds-color-background-default-secondary)]',
        className,
      )}
    >
      {/* 배경 이미지 */}
      {variant === 'image' && src && (
        <img
          src={src}
          alt=""
          className="absolute inset-0 size-full object-cover"
        />
      )}

      {/* 콘텐츠 */}
      <div className="relative z-10 flex flex-col items-center gap-[var(--sds-size-space-800)] text-center max-w-[960px]">
        {/* 타이틀 + 서브타이틀 */}
        <div className="flex flex-col items-center gap-[var(--sds-size-space-400)]">
          <h1
            className={clsx(
              "font-[family-name:var(--sds-typography-title-hero-font-family,'Inter',sans-serif)]",
              'font-[var(--sds-typography-title-hero-font-weight)]',
              'text-[length:var(--sds-typography-title-hero-size)]',
              'leading-[1.2]',
              'tracking-[-3px]',
              'text-[color:var(--sds-color-text-default-default)]',
            )}
          >
            {title}
          </h1>
          <p
            className={clsx(
              "font-[family-name:var(--sds-typography-subtitle-font-family,'Inter',sans-serif)]",
              'font-[var(--sds-typography-subtitle-font-weight)]',
              'text-[length:var(--sds-typography-subtitle-size-base)]',
              'leading-[1.2]',
              'text-[color:var(--sds-color-text-default-default)]',
            )}
          >
            {subtitle}
          </p>
        </div>

        {/* 버튼 그룹 슬롯 */}
        {children}
      </div>
    </section>
  );
}
