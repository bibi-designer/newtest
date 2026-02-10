import { type ReactNode } from 'react';
import clsx from 'clsx';

export type FooterPlatform = 'desktop' | 'mobile';

export interface LinkGroup {
  title: string;
  links: string[];
}

export interface FooterProps {
  /** 플랫폼: desktop | mobile */
  platform?: FooterPlatform;
  /** 링크 그룹 */
  linkGroups?: LinkGroup[];
  /** 로고 */
  logo?: ReactNode;
  /** 소셜 아이콘 */
  socialIcons?: ReactNode;
  /** 추가 클래스 */
  className?: string;
}

const defaultLinkGroups: LinkGroup[] = [
  {
    title: 'Use cases',
    links: [
      'UI design',
      'UX design',
      'Wireframing',
      'Diagramming',
      'Brainstorming',
      'Online whiteboard',
      'Team collaboration',
    ],
  },
  {
    title: 'Explore',
    links: [
      'Design',
      'Prototyping',
      'Development features',
      'Design systems',
      'Collaboration features',
      'Design process',
      'FigJam',
    ],
  },
  {
    title: 'Resources',
    links: [
      'Blog',
      'Best practices',
      'Colors',
      'Color wheel',
      'Support',
      'Developers',
      'Resource library',
    ],
  },
];

export default function Footer({
  platform = 'desktop',
  linkGroups = defaultLinkGroups,
  logo,
  socialIcons,
  className,
}: FooterProps) {
  const isMobile = platform === 'mobile';

  return (
    <footer
      className={clsx(
        'bg-[var(--sds-color-background-default-default)]',
        'border-t border-[var(--sds-color-border-default-default)]',
        'border-[length:var(--sds-size-stroke-border)] border-solid',
        'flex flex-wrap gap-[var(--sds-size-space-400)]',
        'pt-[var(--sds-size-space-800)] pb-[var(--sds-size-space-4000)]',
        'px-[var(--sds-size-space-800)]',
        isMobile ? 'flex-col w-[375px]' : 'w-full',
        className,
      )}
    >
      {/* 로고 + 소셜 */}
      <div className="flex flex-col gap-[var(--sds-size-space-600)] items-start min-w-[240px] shrink-0 w-[262px]">
        {logo ?? <FigmaLogo />}
        <div className="flex gap-[var(--sds-size-space-400)] items-center">
          {socialIcons ?? <DefaultSocialIcons />}
        </div>
      </div>

      {/* 링크 그룹들 */}
      {linkGroups.map((group) => (
        <div
          key={group.title}
          className={clsx(
            'flex flex-col gap-[var(--sds-size-space-300)] items-start shrink-0',
            isMobile ? 'w-full' : 'w-[262px]',
          )}
        >
          {/* 그룹 제목 */}
          <div className="pb-[var(--sds-size-space-400)] w-full">
            <p
              className={clsx(
                "font-[family-name:var(--sds-typography-body-font-family,'Inter',sans-serif)]",
                'font-[var(--sds-typography-body-font-weight-strong)]',
                'text-[length:var(--sds-typography-body-size-medium)]',
                'leading-[1.4]',
                'text-[color:var(--sds-color-text-default-default)]',
              )}
            >
              {group.title}
            </p>
          </div>

          {/* 링크들 */}
          {group.links.map((link) => (
            <a
              key={link}
              href="#"
              className={clsx(
                "font-[family-name:var(--sds-typography-body-font-family,'Inter',sans-serif)]",
                'font-[var(--sds-typography-body-font-weight-regular)]',
                'text-[length:var(--sds-typography-body-size-medium)]',
                'leading-[1.4]',
                'text-[color:var(--sds-color-text-default-default)]',
                'no-underline hover:underline cursor-pointer',
              )}
            >
              {link}
            </a>
          ))}
        </div>
      ))}
    </footer>
  );
}

/* ── 아이콘들 ──────────────────────────────────────────────────── */
function FigmaLogo() {
  return (
    <svg width="23" height="35" viewBox="0 0 23 35" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M5.833 35a5.833 5.833 0 005.834-5.833v-5.834H5.833a5.833 5.833 0 000 11.667z" fill="#0ACF83" />
      <path d="M0 17.5a5.833 5.833 0 015.833-5.833h5.834v11.666H5.833A5.833 5.833 0 010 17.5z" fill="#A259FF" />
      <path d="M0 5.833A5.833 5.833 0 015.833 0h5.834v11.667H5.833A5.833 5.833 0 010 5.833z" fill="#F24E1E" />
      <path d="M11.667 0h5.833a5.833 5.833 0 010 11.667h-5.833V0z" fill="#FF7262" />
      <path d="M23.333 17.5a5.833 5.833 0 01-5.833 5.833 5.833 5.833 0 01-5.833-5.833 5.833 5.833 0 015.833-5.833A5.833 5.833 0 0123.333 17.5z" fill="#1ABCFE" />
    </svg>
  );
}

function DefaultSocialIcons() {
  return (
    <>
      {/* X (Twitter) */}
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
      {/* Instagram */}
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
      {/* YouTube */}
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
      {/* LinkedIn */}
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    </>
  );
}
