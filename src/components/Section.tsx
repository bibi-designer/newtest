import { type ReactNode } from 'react';
import clsx from 'clsx';

export type SectionPadding = '800' | '1200' | '1600' | '2400';

export interface SectionProps {
  /** 상하 패딩 크기 (SDS space 토큰) */
  padding?: SectionPadding;
  /** 자식 콘텐츠 */
  children: ReactNode;
  /** 추가 클래스 */
  className?: string;
}

const paddingMap: Record<SectionPadding, string> = {
  '800': 'py-[var(--sds-size-space-800)] px-[var(--sds-size-space-800)]',
  '1200': 'py-[var(--sds-size-space-1200)] px-[var(--sds-size-space-800)]',
  '1600': 'py-[var(--sds-size-space-1600)] px-[var(--sds-size-space-800)]',
  '2400': 'py-[var(--sds-size-space-2400)] px-[var(--sds-size-space-800)]',
};

export default function Section({
  padding = '1200',
  children,
  className,
}: SectionProps) {
  return (
    <section
      className={clsx(
        'w-full',
        'bg-[var(--sds-color-background-default-secondary)]',
        paddingMap[padding],
        className,
      )}
    >
      <div className="mx-auto max-w-[1120px]">{children}</div>
    </section>
  );
}
