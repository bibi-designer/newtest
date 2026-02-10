import { type ReactNode, useState } from 'react';
import clsx from 'clsx';

export type HeaderPlatform = 'desktop' | 'mobile';
export type AuthState = 'logged-out' | 'logged-in';

export interface NavItem {
  label: string;
  active?: boolean;
}

export interface HeaderProps {
  /** 플랫폼: desktop | mobile */
  platform?: HeaderPlatform;
  /** 네비게이션 항목 */
  navItems?: NavItem[];
  /** 인증 상태 */
  authState?: AuthState;
  /** 네비게이션 클릭 핸들러 */
  onNavClick?: (item: NavItem) => void;
  /** 로고 커스텀 */
  logo?: ReactNode;
  /** Sign In 클릭 */
  onSignIn?: () => void;
  /** Register 클릭 */
  onRegister?: () => void;
  /** Sign In 버튼 텍스트 */
  signInLabel?: string;
  /** Register 버튼 텍스트 */
  registerLabel?: string;
  /** 추가 클래스 */
  className?: string;
}

const defaultNavItems: NavItem[] = [
  { label: 'Products', active: true },
  { label: 'Solutions' },
  { label: 'Community' },
  { label: 'Resources' },
  { label: 'Pricing' },
  { label: 'Contact' },
];

export default function Header({
  platform = 'desktop',
  navItems = defaultNavItems,
  authState = 'logged-out',
  onNavClick,
  logo,
  onSignIn,
  onRegister,
  signInLabel = 'Sign in',
  registerLabel = 'Register',
  className,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  if (platform === 'mobile') {
    return (
      <MobileHeader
        navItems={navItems}
        authState={authState}
        onNavClick={onNavClick}
        logo={logo}
        onSignIn={onSignIn}
        onRegister={onRegister}
        signInLabel={signInLabel}
        registerLabel={registerLabel}
        isOpen={mobileOpen}
        onToggle={() => setMobileOpen(!mobileOpen)}
        className={className}
      />
    );
  }

  return (
    <header
      className={clsx(
        'bg-[var(--sds-color-background-default-default)]',
        'border-b border-[var(--sds-color-border-default-default)]',
        'border-[length:var(--sds-size-stroke-border)]',
        'flex items-center gap-[var(--sds-size-space-600)]',
        'px-[var(--sds-size-space-600)] py-[var(--sds-size-space-400)]',
        'w-full',
        className,
      )}
    >
      {/* 로고 */}
      <div className="flex items-center gap-6 shrink-0">
        {logo ?? <FigmaLogo />}
      </div>

      {/* 네비게이션 */}
      <nav className="flex flex-1 items-center justify-end gap-[var(--sds-size-space-200)]">
        {navItems.map((item) => (
          <button
            key={item.label}
            onClick={() => onNavClick?.(item)}
            className={clsx(
              'whitespace-nowrap',
              'px-[var(--sds-size-space-200)] py-[var(--sds-size-space-200)]',
              'rounded-[var(--sds-size-radius-200)]',
              "font-[family-name:var(--sds-typography-body-font-family,'Inter',sans-serif)]",
              'font-[var(--sds-typography-body-font-weight-regular)]',
              'text-[length:var(--sds-typography-body-size-medium)]',
              'leading-none cursor-pointer transition-colors',
              item.active
                ? 'bg-[var(--sds-color-background-brand-tertiary)] text-[color:var(--sds-color-text-brand-on-brand-secondary)]'
                : 'bg-transparent text-[color:var(--sds-color-text-default-default)] hover:bg-[var(--sds-color-background-default-secondary)]',
            )}
          >
            {item.label}
          </button>
        ))}
      </nav>

      {/* Auth 영역 */}
      {authState === 'logged-out' && (
        <div className="flex gap-[var(--sds-size-space-300)] items-center shrink-0">
          <button
            onClick={onSignIn}
            className={clsx(
              'whitespace-nowrap px-[var(--sds-size-space-200)] py-[var(--sds-size-space-200)]',
              'bg-[var(--sds-color-background-neutral-tertiary)]',
              'border-[length:var(--sds-size-stroke-border)] border-solid border-[var(--sds-color-border-neutral-secondary)]',
              'rounded-[var(--sds-size-radius-200)]',
              "font-[family-name:var(--sds-typography-body-font-family,'Inter',sans-serif)]",
              'font-[var(--sds-typography-body-font-weight-regular)]',
              'text-[length:var(--sds-typography-body-size-medium)]',
              'text-[color:var(--sds-color-text-default-default)]',
              'leading-none cursor-pointer transition-colors',
              'hover:bg-[var(--sds-color-background-neutral-tertiary-hover)]',
            )}
          >
            {signInLabel}
          </button>
          <button
            onClick={onRegister}
            className={clsx(
              'whitespace-nowrap px-[var(--sds-size-space-200)] py-[var(--sds-size-space-200)]',
              'bg-[var(--sds-color-background-brand-default)]',
              'border-[length:var(--sds-size-stroke-border)] border-solid border-[var(--sds-color-border-brand-default)]',
              'rounded-[var(--sds-size-radius-200)]',
              "font-[family-name:var(--sds-typography-body-font-family,'Inter',sans-serif)]",
              'font-[var(--sds-typography-body-font-weight-regular)]',
              'text-[length:var(--sds-typography-body-size-medium)]',
              'text-[color:var(--sds-color-text-brand-on-brand)]',
              'leading-none cursor-pointer transition-colors',
              'hover:bg-[var(--sds-color-background-brand-hover)]',
            )}
          >
            {registerLabel}
          </button>
        </div>
      )}
    </header>
  );
}

/* ── Mobile Header ─────────────────────────────────────────────── */
interface MobileHeaderProps extends Omit<HeaderProps, 'platform'> {
  isOpen: boolean;
  onToggle: () => void;
  signInLabel?: string;
  registerLabel?: string;
}

function MobileHeader({
  navItems = defaultNavItems,
  authState = 'logged-out',
  onNavClick,
  logo,
  onSignIn,
  onRegister,
  signInLabel = 'Sign in',
  registerLabel = 'Register',
  isOpen,
  onToggle,
  className,
}: MobileHeaderProps) {
  return (
    <header
      className={clsx(
        'bg-[var(--sds-color-background-default-default)]',
        'border-b border-[var(--sds-color-border-default-default)]',
        'border-[length:var(--sds-size-stroke-border)]',
        'w-full',
        className,
      )}
    >
      <div className="flex items-center justify-between p-[var(--sds-size-space-400)]">
        {logo ?? <FigmaLogo />}
        <button
          onClick={onToggle}
          aria-label="메뉴 토글"
          className="size-6 cursor-pointer text-[color:var(--sds-color-icon-default-default)]"
        >
          {isOpen ? <XIcon /> : <MenuIcon />}
        </button>
      </div>

      {isOpen && (
        <div className="flex flex-col gap-[var(--sds-size-space-200)] p-[var(--sds-size-space-400)] border-t border-[var(--sds-color-border-default-default)]">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => onNavClick?.(item)}
              className={clsx(
                'text-left px-[var(--sds-size-space-200)] py-[var(--sds-size-space-300)]',
                'rounded-[var(--sds-size-radius-200)]',
                "font-[family-name:var(--sds-typography-body-font-family,'Inter',sans-serif)]",
                'font-[var(--sds-typography-body-font-weight-regular)]',
                'text-[length:var(--sds-typography-body-size-medium)]',
                'leading-none cursor-pointer',
                item.active
                  ? 'bg-[var(--sds-color-background-brand-tertiary)] text-[color:var(--sds-color-text-brand-on-brand-secondary)]'
                  : 'text-[color:var(--sds-color-text-default-default)]',
              )}
            >
              {item.label}
            </button>
          ))}
          {authState === 'logged-out' && (
            <div className="flex gap-[var(--sds-size-space-300)] mt-[var(--sds-size-space-400)]">
              <button
                onClick={onSignIn}
                className={clsx(
                  'flex-1 py-[var(--sds-size-space-200)]',
                  'bg-[var(--sds-color-background-neutral-tertiary)]',
                  'border-[length:var(--sds-size-stroke-border)] border-solid border-[var(--sds-color-border-neutral-secondary)]',
                  'rounded-[var(--sds-size-radius-200)]',
                  "font-[family-name:var(--sds-typography-body-font-family,'Inter',sans-serif)]",
                  'text-[length:var(--sds-typography-body-size-medium)]',
                  'text-[color:var(--sds-color-text-default-default)]',
                  'leading-none cursor-pointer',
                )}
              >
                {signInLabel}
              </button>
              <button
                onClick={onRegister}
                className={clsx(
                  'flex-1 py-[var(--sds-size-space-200)]',
                  'bg-[var(--sds-color-background-brand-default)]',
                  'border-[length:var(--sds-size-stroke-border)] border-solid border-[var(--sds-color-border-brand-default)]',
                  'rounded-[var(--sds-size-radius-200)]',
                  "font-[family-name:var(--sds-typography-body-font-family,'Inter',sans-serif)]",
                  'text-[length:var(--sds-typography-body-size-medium)]',
                  'text-[color:var(--sds-color-text-brand-on-brand)]',
                  'leading-none cursor-pointer',
                )}
              >
                {registerLabel}
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}

/* ── 아이콘 ────────────────────────────────────────────────────── */
function FigmaLogo() {
  return (
    <svg width="40" height="35" viewBox="0 0 40 35" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M13.333 35a6.667 6.667 0 006.667-6.667V21.667h-6.667a6.667 6.667 0 000 13.333z"
        fill="#0ACF83"
      />
      <path
        d="M6.667 17.5a6.667 6.667 0 016.666-6.667H20v13.334h-6.667A6.667 6.667 0 016.667 17.5z"
        fill="#A259FF"
      />
      <path
        d="M6.667 4.167A6.667 6.667 0 0113.333-2.5H20v13.333h-6.667a6.667 6.667 0 01-6.666-6.666z"
        fill="#F24E1E"
      />
      <path
        d="M20 -2.5h6.667a6.667 6.667 0 010 13.333H20V-2.5z"
        fill="#FF7262"
      />
      <path
        d="M33.333 17.5a6.667 6.667 0 01-6.666 6.667A6.667 6.667 0 0120 17.5a6.667 6.667 0 016.667-6.667 6.667 6.667 0 016.666 6.667z"
        fill="#1ABCFE"
      />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-full">
      <path d="M3 12h18M3 6h18M3 18h18" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-full">
      <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
