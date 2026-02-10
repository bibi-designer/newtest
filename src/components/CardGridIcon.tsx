import { type ReactNode } from 'react';
import clsx from 'clsx';

export type CardGridIconPlatform = 'desktop' | 'mobile';
export type CardDirection = 'vertical' | 'horizontal';
export type HeadingAlign = 'center' | 'start';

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
  /** 카드 방향: vertical(기본) | horizontal */
  cardDirection?: CardDirection;
  /** 헤딩 정렬: center(기본) | start */
  headingAlign?: HeadingAlign;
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
  cardDirection = 'vertical',
  headingAlign = 'center',
  className,
}: CardGridIconProps) {
  const isMobile = platform === 'mobile';
  const isHorizontal = cardDirection === 'horizontal';
  const isStart = headingAlign === 'start';

  return (
    <section
      className={clsx(
        'flex flex-col gap-[var(--sds-size-space-1200)]',
        isStart ? 'items-stretch' : 'items-center',
        'py-[var(--sds-size-space-1200)] px-[var(--sds-size-space-800)]',
        'bg-[var(--sds-color-background-default-default)]',
        isMobile && 'w-[375px]',
        className,
      )}
    >
      {/* 헤딩 영역 */}
      <div
        className={clsx(
          'flex flex-col gap-[var(--sds-size-space-400)]',
          isStart ? 'items-start text-left' : 'items-center text-center',
          !isStart && 'max-w-[768px]',
        )}
      >
        <h2
          className={clsx(
            "font-[family-name:var(--sds-typography-heading-font-family,'Inter',sans-serif)]",
            'font-[var(--sds-typography-heading-font-weight)]',
            isMobile
              ? 'text-[length:var(--sds-typography-heading-size-base)]'
              : 'text-[length:var(--sds-typography-heading-size-base)]',
            'leading-[1.2]',
            'tracking-[-2px]',
            'text-[color:var(--sds-color-text-default-default)]',
          )}
        >
          {heading}
        </h2>
        <p
          className={clsx(
            "font-[family-name:var(--sds-typography-subheading-font-family,'Inter',sans-serif)]",
            'font-[var(--sds-typography-subheading-font-weight)]',
            'text-[length:var(--sds-typography-subheading-size-medium)]',
            'leading-[1.2]',
            'text-[color:var(--sds-color-text-default-secondary)]',
          )}
        >
          {subheading}
        </p>
      </div>

      {/* 카드 그리드 */}
      <div
        className={clsx(
          'grid w-full',
          isMobile ? 'grid-cols-1 gap-[var(--sds-size-space-800)]' : 'grid-cols-3 gap-[var(--sds-size-space-1200)]',
          'max-w-[1120px]',
          !isStart && 'mx-auto',
        )}
      >
        {cards.map((card, idx) => (
          <div
            key={idx}
            className={clsx(
              'flex items-start gap-[var(--sds-size-space-400)]',
              isHorizontal ? 'flex-row' : 'flex-col',
              'p-[var(--sds-size-space-200)]',
            )}
          >
            {/* 아이콘 */}
            <div
              className={clsx(
                'size-12 shrink-0 flex items-center justify-center',
                'rounded-[var(--sds-size-radius-200)]',
                'text-[color:var(--sds-color-icon-default-default)]',
              )}
            >
              {card.icon ?? <DefaultGridIcon />}
            </div>

            {/* 텍스트 */}
            <div className="flex flex-col gap-[var(--sds-size-space-200)]">
              <h3
                className={clsx(
                  "font-[family-name:var(--sds-typography-heading-font-family,'Inter',sans-serif)]",
                  'font-[var(--sds-typography-heading-font-weight)]',
                  'text-[length:var(--sds-typography-body-size-medium)]',
                  'leading-[1.4]',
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
