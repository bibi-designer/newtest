import { type ReactNode } from 'react';
import clsx from 'clsx';

export type CardGridIconPlatform = 'desktop' | 'mobile';

export interface CardItem {
  /** 카드 제목 */
  title: string;
  /** 카드 설명 */
  description: string;
  /** 카드 아이콘 */
  icon?: ReactNode;
}

export interface CardGridIconProps {
  /** 플랫폼: desktop | mobile */
  platform?: CardGridIconPlatform;
  /** 섹션 헤딩 */
  heading?: string;
  /** 섹션 서브헤딩 */
  subheading?: string;
  /** 카드 데이터 */
  cards?: CardItem[];
  /** 추가 클래스 */
  className?: string;
}

const defaultCards: CardItem[] = [
  {
    title: 'Customizable',
    description: 'Lookscout is an all-in-one Customer Service platform that helps you balance everything.',
  },
  {
    title: 'Fast',
    description: 'Lookscout is an all-in-one Customer Service platform that helps you balance everything.',
  },
  {
    title: 'Secure',
    description: 'Lookscout is an all-in-one Customer Service platform that helps you balance everything.',
  },
  {
    title: 'Reliable',
    description: 'Lookscout is an all-in-one Customer Service platform that helps you balance everything.',
  },
  {
    title: 'Scalable',
    description: 'Lookscout is an all-in-one Customer Service platform that helps you balance everything.',
  },
  {
    title: 'Modern',
    description: 'Lookscout is an all-in-one Customer Service platform that helps you balance everything.',
  },
];

export default function CardGridIcon({
  platform = 'desktop',
  heading = 'Lookscout is all about helping your coaches',
  subheading = 'Organize across all apps by hand? Meet Lookscout.',
  cards = defaultCards,
  className,
}: CardGridIconProps) {
  const isMobile = platform === 'mobile';

  return (
    <section
      className={clsx(
        'flex flex-col items-center gap-[var(--sds-size-space-1600)]',
        'p-[var(--sds-size-space-2000)]',
        'bg-[var(--sds-color-background-default-default)]',
        isMobile && 'w-[375px] p-[var(--sds-size-space-800)]',
        className,
      )}
    >
      {/* 헤딩 영역 */}
      <div className="flex flex-col items-center gap-[var(--sds-size-space-400)] text-center max-w-[768px]">
        <h2
          className={clsx(
            "font-[family-name:var(--sds-typography-body-font-family,'Inter',sans-serif)]",
            'font-[var(--sds-typography-body-font-weight-strong)]',
            isMobile
              ? 'text-[length:var(--sds-typography-heading-size-base)]'
              : 'text-[length:var(--sds-typography-subtitle-size-base)]',
            'leading-[1.2]',
            'text-[color:var(--sds-color-text-default-default)]',
          )}
        >
          {heading}
        </h2>
        <p
          className={clsx(
            "font-[family-name:var(--sds-typography-body-font-family,'Inter',sans-serif)]",
            'font-[var(--sds-typography-body-font-weight-regular)]',
            'text-[length:var(--sds-typography-body-size-medium)]',
            'leading-[1.4]',
            'text-[color:var(--sds-color-text-default-secondary)]',
          )}
        >
          {subheading}
        </p>
      </div>

      {/* 카드 그리드 */}
      <div
        className={clsx(
          'grid gap-[var(--sds-size-space-800)]',
          isMobile ? 'grid-cols-1' : 'grid-cols-3',
          'w-full max-w-[1120px]',
        )}
      >
        {cards.map((card, idx) => (
          <div
            key={idx}
            className={clsx(
              'flex flex-col items-start gap-[var(--sds-size-space-400)]',
              'p-[var(--sds-size-space-200)]',
            )}
          >
            {/* 아이콘 */}
            <div
              className={clsx(
                'size-12 shrink-0 flex items-center justify-center',
                'rounded-[var(--sds-size-radius-200)]',
                'bg-[var(--sds-color-background-brand-tertiary)]',
                'text-[color:var(--sds-color-icon-brand-on-brand-secondary)]',
              )}
            >
              {card.icon ?? <DefaultGridIcon />}
            </div>

            {/* 텍스트 */}
            <div className="flex flex-col gap-[var(--sds-size-space-200)]">
              <h3
                className={clsx(
                  "font-[family-name:var(--sds-typography-body-font-family,'Inter',sans-serif)]",
                  'font-[var(--sds-typography-body-font-weight-strong)]',
                  'text-[length:var(--sds-typography-heading-size-base)]',
                  'leading-[1.3]',
                  'text-[color:var(--sds-color-text-default-default)]',
                )}
              >
                {card.title}
              </h3>
              <p
                className={clsx(
                  "font-[family-name:var(--sds-typography-body-font-family,'Inter',sans-serif)]",
                  'font-[var(--sds-typography-body-font-weight-regular)]',
                  'text-[length:var(--sds-typography-body-size-medium)]',
                  'leading-[1.4]',
                  'text-[color:var(--sds-color-text-default-secondary)]',
                )}
              >
                {card.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function DefaultGridIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
        fill="currentColor"
      />
    </svg>
  );
}
