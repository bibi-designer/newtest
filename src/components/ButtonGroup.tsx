import { type ReactNode } from 'react';
import clsx from 'clsx';

export type ButtonGroupAlign = 'justify' | 'start' | 'end' | 'center' | 'stack';

export interface ButtonGroupProps {
  /** 정렬 방식 */
  align?: ButtonGroupAlign;
  /** Button 자식들 */
  children: ReactNode;
  /** 추가 클래스 */
  className?: string;
}

const alignStyles: Record<ButtonGroupAlign, string> = {
  justify: 'flex-row [&>*]:flex-1 [&>*]:min-w-0',
  start: 'flex-row justify-start',
  end: 'flex-row justify-end',
  center: 'flex-row justify-center',
  stack: 'flex-col',
};

export default function ButtonGroup({
  align = 'justify',
  children,
  className,
}: ButtonGroupProps) {
  return (
    <div
      className={clsx(
        'flex gap-[var(--sds-size-space-400)] items-center',
        alignStyles[align],
        className,
      )}
    >
      {children}
    </div>
  );
}
