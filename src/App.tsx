import { useState, useEffect, useCallback, useRef } from 'react';
import clsx from 'clsx';

/* ── 토큰 데이터 ───────────────────────────────────────────────── */
import {
  colorCategories,
  typographyTokens,
  radiusTokens,
  spacingTokens,
  navSections,
} from './data/tokens';

/* ── 컴포넌트 ────────────────────────────────────────────────── */
import Button from './components/Button';
import ButtonDanger from './components/ButtonDanger';
import IconButton from './components/IconButton';
import ButtonGroup from './components/ButtonGroup';
import InputField from './components/InputField';
import Header from './components/Header';
import Footer from './components/Footer';
import CardGridIcon from './components/CardGridIcon';

/* ═══════════════════════════════════════════════════════════════════
   유틸 컴포넌트
   ═══════════════════════════════════════════════════════════════════ */

function SectionHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2
      id={id}
      className="scroll-mt-16 text-xl font-semibold text-[color:var(--sds-color-text-default-default)] border-b border-[var(--sds-color-border-default-default)] pb-2 mb-4"
    >
      {children}
    </h2>
  );
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-sm font-semibold text-[color:var(--sds-color-text-default-default)] mb-2 mt-5">
      {children}
    </h3>
  );
}

function Caption({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs text-[color:var(--sds-color-text-default-secondary)] mb-3">
      {children}
    </p>
  );
}

function DemoBox({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={clsx(
        'rounded-lg border border-[var(--sds-color-border-default-default)] bg-[var(--sds-color-background-default-default)] p-4',
        className,
      )}
    >
      {children}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   상단 내비게이션
   ═══════════════════════════════════════════════════════════════════ */

function TopNav({ activeId }: { activeId: string }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <header className="sticky top-0 z-40 bg-[var(--sds-color-background-default-default)] border-b border-[var(--sds-color-border-default-default)] shadow-sm">
      <div className="flex items-center gap-4 px-4 py-2">
        <h1 className="text-sm font-bold text-[color:var(--sds-color-text-default-default)] whitespace-nowrap">
          Design System
        </h1>
        <div ref={scrollRef} className="flex items-center gap-1 overflow-x-auto scrollbar-hide">
          {navSections.map((section) => (
            <div key={section.group} className="flex items-center gap-1">
              <span className="text-[9px] font-semibold text-[color:var(--sds-color-text-default-tertiary)] uppercase tracking-wider whitespace-nowrap px-1">
                {section.group}
              </span>
              {section.items.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={clsx(
                    'inline-block rounded px-2 py-0.5 text-[11px] whitespace-nowrap transition-colors',
                    activeId === item.id
                      ? 'bg-[var(--sds-color-background-brand-default)] text-[color:var(--sds-color-text-brand-on-brand)]'
                      : 'text-[color:var(--sds-color-text-default-default)] hover:bg-[var(--sds-color-background-default-secondary)]',
                  )}
                >
                  {item.label}
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   토큰 섹션 — Color
   ═══════════════════════════════════════════════════════════════════ */

function ColorSection() {
  return (
    <section className="mb-10">
      <SectionHeading id="colors">Color</SectionHeading>
      <Caption>theme.css에서 추출한 SDS 컬러 토큰입니다. CSS 변수를 통해 참조됩니다.</Caption>

      {colorCategories.map((cat) => (
        <div key={cat.title} className="mb-6">
          <SubHeading>{cat.title}</SubHeading>

          {cat.groups.map((group) => (
            <div key={group.title} className="mb-4">
              <p className="text-[11px] font-semibold text-[color:var(--sds-color-text-default-secondary)] mb-1">
                {group.title}
              </p>
              <div className="overflow-x-auto">
                <table className="border-collapse text-[10px]">
                  <tbody>
                    <tr>
                      {group.swatches.map((s) => (
                        <td key={s.token} className="p-0 pr-1 pb-1 align-top">
                          <div className="w-[72px] rounded border border-[var(--sds-color-border-default-default)] overflow-hidden bg-[var(--sds-color-background-default-default)]">
                            <div
                              className="h-9 w-full"
                              style={{ backgroundColor: `var(${s.token})` }}
                            />
                            <div className="px-1 py-0.5">
                              <p className="font-semibold text-[color:var(--sds-color-text-default-default)] leading-tight truncate">
                                {s.label}
                              </p>
                              <p className="text-[color:var(--sds-color-text-default-secondary)] font-mono leading-tight">
                                {s.hex}
                              </p>
                            </div>
                          </div>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      ))}
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   토큰 섹션 — Typography
   ═══════════════════════════════════════════════════════════════════ */

function TypographySection() {
  return (
    <section className="mb-10">
      <SectionHeading id="typography">Typography</SectionHeading>
      <Caption>SDS 타이포그래피 스케일입니다.</Caption>

      <div className="flex flex-col gap-3">
        {typographyTokens.map((t) => (
          <DemoBox key={t.name + t.weight}>
            <div className="flex items-baseline gap-2 mb-1 flex-wrap">
              <span className="text-xs font-semibold text-[color:var(--sds-color-text-default-default)]">
                {t.name}
              </span>
              <span className="text-[10px] text-[color:var(--sds-color-text-default-secondary)] font-mono">
                {t.size} / wt {t.weight}
              </span>
            </div>
            <p
              style={{
                fontSize: `var(${t.cssVar})`,
                fontWeight: `var(${t.weightVar})`,
                fontFamily: `var(${t.familyVar}), sans-serif`,
              }}
              className="text-[color:var(--sds-color-text-default-default)] leading-tight overflow-hidden text-ellipsis whitespace-nowrap"
            >
              {t.sampleText}
            </p>
          </DemoBox>
        ))}
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   토큰 섹션 — Size (Radius + Spacing)
   ═══════════════════════════════════════════════════════════════════ */

function SizeSection() {
  return (
    <section className="mb-10">
      <SectionHeading id="size">Size</SectionHeading>
      <Caption>Border radius와 spacing 토큰입니다.</Caption>

      <SubHeading>Border Radius</SubHeading>
      <DemoBox className="flex flex-wrap items-end gap-4">
        {radiusTokens.map((r) => (
          <div key={r.cssVar} className="flex flex-col items-center gap-1">
            <div
              className="w-12 h-12 bg-[var(--sds-color-background-brand-default)]"
              style={{ borderRadius: `var(${r.cssVar})` }}
            />
            <p className="text-[10px] font-semibold text-[color:var(--sds-color-text-default-default)] text-center leading-tight">
              {r.name}
            </p>
            <p className="text-[9px] font-mono text-[color:var(--sds-color-text-default-secondary)]">
              {r.value}
            </p>
          </div>
        ))}
      </DemoBox>

      <SubHeading>Spacing</SubHeading>
      <DemoBox className="flex flex-col gap-1.5">
        {spacingTokens.map((s) => (
          <div key={s.cssVar} className="flex items-center gap-2">
            <span className="w-16 shrink-0 text-[10px] font-semibold text-[color:var(--sds-color-text-default-default)] text-right leading-tight">
              {s.name}
            </span>
            <div
              className="h-3.5 rounded-sm bg-[var(--sds-color-background-brand-default)]"
              style={{ width: `${Math.min(s.px, 300)}px`, minWidth: '2px' }}
            />
            <span className="text-[9px] font-mono text-[color:var(--sds-color-text-default-secondary)] shrink-0">
              {s.value}
            </span>
          </div>
        ))}
      </DemoBox>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   컴포넌트 섹션
   ═══════════════════════════════════════════════════════════════════ */

function ButtonSection() {
  return (
    <section className="mb-10">
      <SectionHeading id="button">Button</SectionHeading>
      <Caption>variant · size · disabled · icon Props로 제어합니다.</Caption>

      {(['primary', 'neutral', 'subtle'] as const).map((v) => (
        <div key={v} className="mb-3">
          <SubHeading>{v.charAt(0).toUpperCase() + v.slice(1)}</SubHeading>
          <DemoBox className="flex flex-wrap items-center gap-2">
            <Button variant={v} size="medium" label={`${v} M`} />
            <Button variant={v} size="small" label={`${v} S`} />
            <Button variant={v} size="medium" label="Disabled" disabled />
            <Button variant={v} size="medium" label="Icons" hasIconStart hasIconEnd />
          </DemoBox>
        </div>
      ))}

      <PropsTable
        rows={[
          ['label', 'string', '"Button"', '버튼 텍스트'],
          ['variant', '"primary"|"neutral"|"subtle"', '"primary"', '베리언트'],
          ['size', '"medium"|"small"', '"medium"', '크기'],
          ['disabled', 'boolean', 'false', '비활성화'],
          ['hasIconStart', 'boolean', 'false', '왼쪽 아이콘'],
          ['hasIconEnd', 'boolean', 'false', '오른쪽 아이콘'],
        ]}
      />
    </section>
  );
}

function ButtonDangerSection() {
  return (
    <section className="mb-10">
      <SectionHeading id="button-danger">Button Danger</SectionHeading>
      <Caption>위험 동작용 버튼. primary와 subtle 베리언트를 지원합니다.</Caption>

      {(['primary', 'subtle'] as const).map((v) => (
        <div key={v} className="mb-3">
          <SubHeading>{v.charAt(0).toUpperCase() + v.slice(1)}</SubHeading>
          <DemoBox className="flex flex-wrap items-center gap-2">
            <ButtonDanger variant={v} size="medium" label={`Danger ${v}`} />
            <ButtonDanger variant={v} size="small" label={`${v} S`} />
            <ButtonDanger variant={v} size="medium" label="Disabled" disabled />
          </DemoBox>
        </div>
      ))}

      <PropsTable
        rows={[
          ['label', 'string', '"Button"', '텍스트'],
          ['variant', '"primary"|"subtle"', '"primary"', '베리언트'],
          ['size', '"medium"|"small"', '"medium"', '크기'],
          ['disabled', 'boolean', 'false', '비활성화'],
        ]}
      />
    </section>
  );
}

function IconButtonSection() {
  return (
    <section className="mb-10">
      <SectionHeading id="icon-button">Icon Button</SectionHeading>
      <Caption>아이콘만 포함하는 정사각형 버튼입니다.</Caption>

      <SubHeading>Variants &times; Sizes</SubHeading>
      <DemoBox className="flex flex-wrap items-center gap-2">
        {(['primary', 'neutral', 'subtle'] as const).map((v) =>
          (['medium', 'small'] as const).map((s) => (
            <IconButton key={`${v}-${s}`} variant={v} size={s} ariaLabel={`${v} ${s}`} />
          )),
        )}
      </DemoBox>

      <SubHeading>Disabled</SubHeading>
      <DemoBox className="flex flex-wrap items-center gap-2">
        <IconButton variant="primary" size="medium" disabled ariaLabel="disabled" />
        <IconButton variant="neutral" size="medium" disabled ariaLabel="disabled" />
        <IconButton variant="subtle" size="medium" disabled ariaLabel="disabled" />
      </DemoBox>

      <PropsTable
        rows={[
          ['icon', 'ReactNode', 'StarIcon', '아이콘'],
          ['variant', '"primary"|"neutral"|"subtle"', '"primary"', '베리언트'],
          ['size', '"medium"|"small"', '"medium"', '크기'],
          ['disabled', 'boolean', 'false', '비활성화'],
        ]}
      />
    </section>
  );
}

function ButtonGroupSection() {
  return (
    <section className="mb-10">
      <SectionHeading id="button-group">Button Group</SectionHeading>
      <Caption>여러 버튼의 정렬을 제어합니다.</Caption>

      {(['justify', 'start', 'end', 'center', 'stack'] as const).map((align) => (
        <div key={align} className="mb-3">
          <SubHeading>{align.charAt(0).toUpperCase() + align.slice(1)}</SubHeading>
          <DemoBox>
            <ButtonGroup align={align}>
              <Button variant="neutral" label="Cancel" size="small" />
              <Button variant="primary" label="Confirm" size="small" />
            </ButtonGroup>
          </DemoBox>
        </div>
      ))}

      <PropsTable
        rows={[
          ['align', '"justify"|"start"|"end"|"center"|"stack"', '"justify"', '정렬'],
          ['children', 'ReactNode', '필수', '버튼 요소들'],
        ]}
      />
    </section>
  );
}

function InputFieldSection() {
  return (
    <section className="mb-10">
      <SectionHeading id="input-field">Input Field</SectionHeading>
      <Caption>라벨, 설명, 에러, 비활성화 상태를 지원합니다.</Caption>

      <div className="flex flex-col gap-3">
        <DemoBox>
          <p className="text-[10px] font-semibold text-[color:var(--sds-color-text-default-secondary)] mb-2">Default</p>
          <InputField label="Name" hasLabel description="Enter your full name" hasDescription placeholder="John Doe" />
        </DemoBox>

        <DemoBox>
          <p className="text-[10px] font-semibold text-[color:var(--sds-color-text-default-secondary)] mb-2">Filled</p>
          <InputField label="Email" hasLabel value="john@example.com" readOnly />
        </DemoBox>

        <DemoBox>
          <p className="text-[10px] font-semibold text-[color:var(--sds-color-text-default-secondary)] mb-2">Error</p>
          <InputField label="Password" hasLabel state="error" hasError error="Min 8 characters" placeholder="Enter password" />
        </DemoBox>

        <DemoBox>
          <p className="text-[10px] font-semibold text-[color:var(--sds-color-text-default-secondary)] mb-2">Disabled</p>
          <InputField label="Username" hasLabel state="disabled" value="disabled_input" />
        </DemoBox>
      </div>

      <PropsTable
        rows={[
          ['label', 'string', '—', '라벨'],
          ['state', '"default"|"error"|"disabled"', '"default"', '상태'],
          ['error', 'string', '—', '에러 메시지'],
          ['placeholder', 'string', '—', '플레이스홀더'],
        ]}
      />
    </section>
  );
}

function HeaderSection() {
  return (
    <section className="mb-10">
      <SectionHeading id="header">Header</SectionHeading>
      <Caption>데스크톱/모바일 반응형 헤더 컴포넌트입니다.</Caption>

      <SubHeading>Desktop</SubHeading>
      <div className="rounded-lg border border-[var(--sds-color-border-default-default)] overflow-hidden">
        <Header platform="desktop" />
      </div>

      <SubHeading>Mobile</SubHeading>
      <div className="rounded-lg border border-[var(--sds-color-border-default-default)] overflow-hidden" style={{ maxWidth: 320 }}>
        <Header platform="mobile" />
      </div>

      <PropsTable
        rows={[
          ['platform', '"desktop"|"mobile"', '"desktop"', '플랫폼'],
          ['navItems', 'NavItem[]', '기본값', '네비게이션'],
          ['authState', '"loggedIn"|"loggedOut"', '"loggedOut"', '인증 상태'],
        ]}
      />
    </section>
  );
}

function FooterSection() {
  return (
    <section className="mb-10">
      <SectionHeading id="footer">Footer</SectionHeading>
      <Caption>데스크톱/모바일 반응형 푸터 컴포넌트입니다.</Caption>

      <SubHeading>Desktop</SubHeading>
      <div className="rounded-lg border border-[var(--sds-color-border-default-default)] overflow-hidden">
        <Footer platform="desktop" />
      </div>

      <SubHeading>Mobile</SubHeading>
      <div className="rounded-lg border border-[var(--sds-color-border-default-default)] overflow-hidden" style={{ maxWidth: 320 }}>
        <Footer platform="mobile" />
      </div>

      <PropsTable
        rows={[
          ['platform', '"desktop"|"mobile"', '"desktop"', '플랫폼'],
          ['linkGroups', 'LinkGroup[]', '기본값', '링크 그룹'],
        ]}
      />
    </section>
  );
}

function CardGridIconSection() {
  return (
    <section className="mb-10">
      <SectionHeading id="card-grid-icon">Card Grid Icon</SectionHeading>
      <Caption>아이콘 카드 그리드 레이아웃입니다.</Caption>

      <SubHeading>Desktop</SubHeading>
      <div className="rounded-lg border border-[var(--sds-color-border-default-default)] overflow-hidden">
        <CardGridIcon platform="desktop" />
      </div>

      <SubHeading>Mobile</SubHeading>
      <div className="rounded-lg border border-[var(--sds-color-border-default-default)] overflow-hidden" style={{ maxWidth: 320 }}>
        <CardGridIcon platform="mobile" />
      </div>

      <PropsTable
        rows={[
          ['platform', '"desktop"|"mobile"', '"desktop"', '플랫폼'],
          ['heading', 'string', '기본값', '그리드 제목'],
          ['cards', 'CardItem[]', '기본값', '카드 데이터'],
        ]}
      />
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   Props 테이블
   ═══════════════════════════════════════════════════════════════════ */

function PropsTable({ rows }: { rows: string[][] }) {
  return (
    <div className="mt-4 overflow-x-auto rounded-lg border border-[var(--sds-color-border-default-default)]">
      <table className="w-full text-left border-collapse text-[11px]">
        <thead>
          <tr className="bg-[var(--sds-color-background-default-secondary)]">
            {['Prop', 'Type', 'Default', 'Description'].map((h) => (
              <th key={h} className="py-1 px-2 font-semibold text-[color:var(--sds-color-text-default-secondary)] border-b border-[var(--sds-color-border-default-default)]">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-[var(--sds-color-border-default-default)] last:border-b-0 bg-[var(--sds-color-background-default-default)]">
              <td className="py-1 px-2 font-mono font-semibold text-[color:var(--sds-color-text-brand-default)]">{row[0]}</td>
              <td className="py-1 px-2 font-mono text-[color:var(--sds-color-text-default-secondary)]">{row[1]}</td>
              <td className="py-1 px-2 font-mono text-[color:var(--sds-color-text-default-tertiary)]">{row[2]}</td>
              <td className="py-1 px-2 text-[color:var(--sds-color-text-default-default)]">{row[3]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   Scroll Spy Hook
   ═══════════════════════════════════════════════════════════════════ */

function useScrollSpy(ids: string[]) {
  const [activeId, setActiveId] = useState(ids[0] ?? '');

  const handleScroll = useCallback(() => {
    let current = ids[0] ?? '';
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) {
        const top = el.getBoundingClientRect().top;
        if (top <= 80) current = id;
      }
    }
    setActiveId(current);
  }, [ids]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return activeId;
}

/* ═══════════════════════════════════════════════════════════════════
   App (메인)
   ═══════════════════════════════════════════════════════════════════ */

export default function App() {
  const allIds = navSections.flatMap((s) => s.items.map((i) => i.id));
  const activeId = useScrollSpy(allIds);

  return (
    <div className="min-h-screen bg-[var(--sds-color-background-default-secondary)] font-[family-name:var(--sds-typography-body-font-family),sans-serif]">
      <TopNav activeId={activeId} />

      <main className="p-5 max-w-4xl mx-auto">
        <ColorSection />
        <TypographySection />
        <SizeSection />
        <ButtonSection />
        <ButtonDangerSection />
        <IconButtonSection />
        <ButtonGroupSection />
        <InputFieldSection />
        <HeaderSection />
        <FooterSection />
        <CardGridIconSection />
      </main>
    </div>
  );
}
