import Header from '../components/Header';
import Hero from '../components/Hero';
import Section from '../components/Section';
import PanelImageDouble from '../components/PanelImageDouble';
import CardGridIcon from '../components/CardGridIcon';
import type { CardItem } from '../components/CardGridIcon';
import Footer from '../components/Footer';
import type { LinkGroup } from '../components/Footer';
import ButtonGroup from '../components/ButtonGroup';
import Button from '../components/Button';

/* ═══════════════════════════════════════════════════════════════════
   피그마에서 추출한 콘텐츠 데이터
   ═══════════════════════════════════════════════════════════════════ */

/* ── Header ────────────────────────────────────────────────────── */
const headerNavItems = [
  { label: '커리큘럼' },
  { label: '강사진' },
  { label: '커뮤니티' },
  { label: '후기' },
  { label: '요금제' },
  { label: '문의' },
];

/* ── Card Grid ─────────────────────────────────────────────────── */
const curriculumCards: CardItem[] = [
  {
    title: '프론트엔드 개발',
    description:
      'React, TypeScript, Next.js 등 최신 프론트엔드 기술 스택을 실습 중심으로 학습합니다. 포트폴리오 프로젝트를 통해 실무 역량을 갖춥니다.',
    icon: <FrontendIcon />,
  },
  {
    title: 'UX/UI 디자인',
    description:
      '사용자 리서치부터 와이어프레임, 프로토타이핑까지 UX 디자인의 전 과정을 Figma와 함께 체계적으로 배웁니다.',
    icon: <DesignIcon />,
  },
  {
    title: '데이터 분석',
    description:
      'Python과 SQL을 활용한 데이터 분석 기초부터 시각화, 머신러닝 입문까지. 데이터 기반 의사결정 능력을 키웁니다.',
    icon: <DataIcon />,
  },
  {
    title: '프로덕트 매니지먼트',
    description:
      '제품 기획부터 출시, 성장까지 PM의 핵심 역량을 실제 케이스 스터디와 함께 학습합니다. 애자일 방법론도 포함됩니다.',
    icon: <PMIcon />,
  },
  {
    title: '콘텐츠 마케팅',
    description:
      'SEO, 소셜 미디어, 브랜딩 전략까지 디지털 마케팅의 핵심을 배웁니다. 실제 캠페인 기획 실습이 포함됩니다.',
    icon: <MarketingIcon />,
  },
  {
    title: '팀 프로젝트 실습',
    description:
      '다양한 직군의 수강생들과 팀을 이루어 실제 서비스를 기획하고 개발합니다. 협업 경험과 네트워킹을 동시에 쌓으세요.',
    icon: <TeamIcon />,
  },
];

/* ── Footer ────────────────────────────────────────────────────── */
const footerLinkGroups: LinkGroup[] = [
  {
    title: '커리큘럼',
    links: [
      '프론트엔드 개발',
      'UX/UI 디자인',
      '데이터 분석',
      '프로덕트 매니지먼트',
      '콘텐츠 마케팅',
      '팀 프로젝트',
      '어플리케이션 출시',
    ],
  },
  {
    title: '학습 지원',
    links: [
      '멘토링 프로그램',
      '포트폴리오 리뷰',
      '취업 연계',
      '스터디 그룹',
      '온라인 Q&A',
      '학습 로드맵',
      '강사진 소개',
    ],
  },
  {
    title: '리소스',
    links: [
      '블로그',
      '수강 후기',
      'FAQ',
      '이용약관',
      '개인정보처리방침',
      '마케팅활용방침',
      '고객센터',
    ],
  },
];

/* ═══════════════════════════════════════════════════════════════════
   LandingPage
   ═══════════════════════════════════════════════════════════════════ */

export default function LandingPage() {
  return (
    <div className="flex flex-col items-stretch w-full min-h-screen bg-[var(--sds-color-background-default-default)]">
      {/* ── 1. Header ───────────────────────────────────────────── */}
      <Header
        platform="desktop"
        navItems={headerNavItems}
        authState="logged-out"
        signInLabel="커리큘럼 보기"
        registerLabel="무료체험 하기"
        onSignIn={() => {}}
        onRegister={() => {}}
      />

      {/* ── 2. Hero Image ───────────────────────────────────────── */}
      <Hero
        variant="image"
        title="미래를 설계하는 교육"
        subtitle="실무 중심 커리큘럼으로 성장하세요"
      >
        <ButtonGroup align="center">
          <Button variant="neutral" label="커리큘럼 보기" />
          <Button variant="primary" label="수강신청" />
        </ButtonGroup>
      </Hero>

      {/* ── 3. Panel Image Double ───────────────────────────────── */}
      <Section padding="1600">
        <PanelImageDouble
          gap="1200"
          type="half"
          aspectRatio="4-3"
        />
      </Section>

      {/* ── 4. Card Grid Icon ───────────────────────────────────── */}
      <CardGridIcon
        platform="desktop"
        heading="커리큘럼 소개"
        subheading="당신의 목표에 맞는 과정을 선택하세요"
        cards={curriculumCards}
        cardDirection="horizontal"
        headingAlign="start"
      />

      {/* ── 5. Footer ───────────────────────────────────────────── */}
      <Footer
        platform="desktop"
        linkGroups={footerLinkGroups}
      />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   피그마 카드 아이콘 (인라인 SVG)
   ═══════════════════════════════════════════════════════════════════ */

function FrontendIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function DesignIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 19a7 7 0 100-14 7 7 0 000 14z" stroke="currentColor" strokeWidth="2"/>
      <path d="M12 19v3M18.4 18.4l1.4 1.4M19 12h3M18.4 5.6l1.4-1.4M12 2v3M5.6 5.6L4.2 4.2M2 12h3M5.6 18.4l-1.4 1.4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
}

function DataIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 20V10M12 20V4M6 20v-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function PMIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
      <path d="M3 9h18M9 21V9" stroke="currentColor" strokeWidth="2"/>
    </svg>
  );
}

function MarketingIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2l2.09 6.26L20.18 9.27l-4.64 4.53L16.64 20 12 16.77 7.36 20l1.09-6.2-4.63-4.53 6.09-1.01L12 2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function TeamIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2"/>
      <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
