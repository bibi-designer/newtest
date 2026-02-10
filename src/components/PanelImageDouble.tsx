import clsx from 'clsx';

export type PanelGap = '800' | '1200' | '1600';
export type PanelType = 'half' | 'full';
export type ImageAspectRatio = '4-3' | '16-9' | '1-1';

export interface PanelImageDoubleProps {
  /** 이미지 간 간격 */
  gap?: PanelGap;
  /** 레이아웃 타입 */
  type?: PanelType;
  /** 첫 번째 이미지 src */
  src1?: string;
  /** 두 번째 이미지 src */
  src2?: string;
  /** 이미지 alt 텍스트 */
  alt1?: string;
  alt2?: string;
  /** 이미지 비율 */
  aspectRatio?: ImageAspectRatio;
  /** 추가 클래스 */
  className?: string;
}

const gapMap: Record<PanelGap, string> = {
  '800': 'gap-[var(--sds-size-space-800)]',
  '1200': 'gap-[var(--sds-size-space-1200)]',
  '1600': 'gap-[var(--sds-size-space-1600)]',
};

const aspectMap: Record<ImageAspectRatio, string> = {
  '4-3': 'aspect-[4/3]',
  '16-9': 'aspect-video',
  '1-1': 'aspect-square',
};

export default function PanelImageDouble({
  gap = '1200',
  type = 'half',
  src1,
  src2,
  alt1 = '',
  alt2 = '',
  aspectRatio = '4-3',
  className,
}: PanelImageDoubleProps) {
  return (
    <div
      className={clsx(
        'flex w-full',
        type === 'half' ? 'flex-row' : 'flex-col',
        gapMap[gap],
        className,
      )}
    >
      <ImagePlaceholder src={src1} alt={alt1} aspectRatio={aspectRatio} />
      <ImagePlaceholder src={src2} alt={alt2} aspectRatio={aspectRatio} />
    </div>
  );
}

/* ── Image Placeholder ─────────────────────────────────────── */

function ImagePlaceholder({
  src,
  alt,
  aspectRatio,
}: {
  src?: string;
  alt: string;
  aspectRatio: ImageAspectRatio;
}) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        className={clsx(
          'flex-1 min-w-0 rounded-[var(--sds-size-radius-200)] object-cover',
          aspectMap[aspectRatio],
        )}
      />
    );
  }

  return (
    <div
      className={clsx(
        'flex-1 min-w-0 rounded-[var(--sds-size-radius-200)]',
        'bg-[#e3e3e3] flex items-center justify-center',
        aspectMap[aspectRatio],
      )}
    >
      <PlaceholderIcon />
    </div>
  );
}

function PlaceholderIcon() {
  return (
    <svg
      width="64"
      height="64"
      viewBox="0 0 64 64"
      fill="none"
      className="text-[#c4c4c4]"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="8"
        y="12"
        width="48"
        height="40"
        rx="4"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M8 40l12-12 10 10 8-8 18 18H12a4 4 0 01-4-4V40z"
        fill="currentColor"
        opacity="0.3"
      />
      <circle cx="44" cy="24" r="5" fill="currentColor" opacity="0.4" />
    </svg>
  );
}
