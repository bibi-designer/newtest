/* =========================================================================
   Design Token Data — theme.css 와 1:1 매핑
   ========================================================================= */

export interface ColorSwatch {
  token: string;   // CSS 변수명
  hex: string;     // 실제 HEX 값
  label: string;   // 사람이 읽는 이름
}

export interface ColorGroup {
  title: string;
  swatches: ColorSwatch[];
}

export interface ColorCategory {
  title: string;
  groups: ColorGroup[];
}

// ─── COLOR ──────────────────────────────────────────────────────────────

export const colorCategories: ColorCategory[] = [
  {
    title: 'Background',
    groups: [
      {
        title: 'Default',
        swatches: [
          { token: '--sds-color-background-default-default', hex: '#ffffff', label: 'Default' },
          { token: '--sds-color-background-default-default-hover', hex: '#f5f5f5', label: 'Default Hover' },
          { token: '--sds-color-background-default-secondary', hex: '#f5f5f5', label: 'Secondary' },
          { token: '--sds-color-background-default-secondary-hover', hex: '#e6e6e6', label: 'Secondary Hover' },
          { token: '--sds-color-background-default-tertiary', hex: '#d9d9d9', label: 'Tertiary' },
          { token: '--sds-color-background-default-tertiary-hover', hex: '#b3b3b3', label: 'Tertiary Hover' },
        ],
      },
      {
        title: 'Disabled',
        swatches: [
          { token: '--sds-color-background-disabled-default', hex: '#d9d9d9', label: 'Default' },
        ],
      },
      {
        title: 'Brand',
        swatches: [
          { token: '--sds-color-background-brand-default', hex: '#2c2c2c', label: 'Default' },
          { token: '--sds-color-background-brand-hover', hex: '#1e1e1e', label: 'Hover' },
          { token: '--sds-color-background-brand-secondary', hex: '#e6e6e6', label: 'Secondary' },
          { token: '--sds-color-background-brand-secondary-hover', hex: '#d9d9d9', label: 'Secondary Hover' },
        ],
      },
      {
        title: 'Neutral',
        swatches: [
          { token: '--sds-color-background-neutral-default', hex: '#5a5a5a', label: 'Default' },
          { token: '--sds-color-background-neutral-hover', hex: '#434343', label: 'Hover' },
          { token: '--sds-color-background-neutral-secondary', hex: '#cdcdcd', label: 'Secondary' },
          { token: '--sds-color-background-neutral-secondary-hover', hex: '#b2b2b2', label: 'Sec. Hover' },
          { token: '--sds-color-background-neutral-tertiary', hex: '#e3e3e3', label: 'Tertiary' },
          { token: '--sds-color-background-neutral-tertiary-hover', hex: '#cdcdcd', label: 'Tert. Hover' },
        ],
      },
      {
        title: 'Positive',
        swatches: [
          { token: '--sds-color-background-positive-default', hex: '#14ae5c', label: 'Default' },
          { token: '--sds-color-background-positive-hover', hex: '#009951', label: 'Hover' },
          { token: '--sds-color-background-positive-secondary', hex: '#cff7d3', label: 'Secondary' },
          { token: '--sds-color-background-positive-tertiary', hex: '#ebffee', label: 'Tertiary' },
        ],
      },
      {
        title: 'Warning',
        swatches: [
          { token: '--sds-color-background-warning-default', hex: '#e8b931', label: 'Default' },
          { token: '--sds-color-background-warning-hover', hex: '#e5a000', label: 'Hover' },
          { token: '--sds-color-background-warning-secondary', hex: '#fff1c2', label: 'Secondary' },
          { token: '--sds-color-background-warning-tertiary', hex: '#fffbeb', label: 'Tertiary' },
        ],
      },
      {
        title: 'Danger',
        swatches: [
          { token: '--sds-color-background-danger-default', hex: '#ec221f', label: 'Default' },
          { token: '--sds-color-background-danger-hover', hex: '#c00f0c', label: 'Hover' },
          { token: '--sds-color-background-danger-secondary', hex: '#fdd3d0', label: 'Secondary' },
          { token: '--sds-color-background-danger-tertiary', hex: '#fee9e7', label: 'Tertiary' },
        ],
      },
    ],
  },
  {
    title: 'Border',
    groups: [
      {
        title: 'Default',
        swatches: [
          { token: '--sds-color-border-default-default', hex: '#d9d9d9', label: 'Default' },
          { token: '--sds-color-border-default-secondary', hex: '#757575', label: 'Secondary' },
          { token: '--sds-color-border-default-tertiary', hex: '#383838', label: 'Tertiary' },
        ],
      },
      {
        title: 'Disabled',
        swatches: [
          { token: '--sds-color-border-disabled-default', hex: '#b3b3b3', label: 'Default' },
        ],
      },
      {
        title: 'Brand',
        swatches: [
          { token: '--sds-color-border-brand-default', hex: '#2c2c2c', label: 'Default' },
          { token: '--sds-color-border-brand-secondary', hex: '#444444', label: 'Secondary' },
          { token: '--sds-color-border-brand-tertiary', hex: '#757575', label: 'Tertiary' },
        ],
      },
      {
        title: 'Neutral',
        swatches: [
          { token: '--sds-color-border-neutral-default', hex: '#303030', label: 'Default' },
          { token: '--sds-color-border-neutral-secondary', hex: '#767676', label: 'Secondary' },
          { token: '--sds-color-border-neutral-tertiary', hex: '#b2b2b2', label: 'Tertiary' },
        ],
      },
      {
        title: 'Positive',
        swatches: [
          { token: '--sds-color-border-positive-default', hex: '#02542d', label: 'Default' },
          { token: '--sds-color-border-positive-secondary', hex: '#009951', label: 'Secondary' },
          { token: '--sds-color-border-positive-tertiary', hex: '#14ae5c', label: 'Tertiary' },
        ],
      },
      {
        title: 'Warning',
        swatches: [
          { token: '--sds-color-border-warning-default', hex: '#522504', label: 'Default' },
          { token: '--sds-color-border-warning-secondary', hex: '#975102', label: 'Secondary' },
          { token: '--sds-color-border-warning-tertiary', hex: '#bf6a02', label: 'Tertiary' },
        ],
      },
      {
        title: 'Danger',
        swatches: [
          { token: '--sds-color-border-danger-default', hex: '#900b09', label: 'Default' },
          { token: '--sds-color-border-danger-secondary', hex: '#c00f0c', label: 'Secondary' },
          { token: '--sds-color-border-danger-tertiary', hex: '#ec221f', label: 'Tertiary' },
        ],
      },
    ],
  },
  {
    title: 'Text',
    groups: [
      {
        title: 'Default',
        swatches: [
          { token: '--sds-color-text-default-default', hex: '#1e1e1e', label: 'Default' },
          { token: '--sds-color-text-default-secondary', hex: '#757575', label: 'Secondary' },
          { token: '--sds-color-text-default-tertiary', hex: '#b3b3b3', label: 'Tertiary' },
        ],
      },
      {
        title: 'Disabled',
        swatches: [
          { token: '--sds-color-text-disabled-default', hex: '#b3b3b3', label: 'Default' },
          { token: '--sds-color-text-disabled-on-disabled', hex: '#b3b3b3', label: 'On Disabled' },
        ],
      },
      {
        title: 'Brand',
        swatches: [
          { token: '--sds-color-text-brand-default', hex: '#2c2c2c', label: 'Default' },
          { token: '--sds-color-text-brand-secondary', hex: '#444444', label: 'Secondary' },
          { token: '--sds-color-text-brand-on-brand', hex: '#f5f5f5', label: 'On Brand' },
          { token: '--sds-color-text-brand-on-brand-secondary', hex: '#1e1e1e', label: 'On Brand Sec.' },
        ],
      },
      {
        title: 'Neutral',
        swatches: [
          { token: '--sds-color-text-neutral-default', hex: '#303030', label: 'Default' },
          { token: '--sds-color-text-neutral-secondary', hex: '#5a5a5a', label: 'Secondary' },
          { token: '--sds-color-text-neutral-on-neutral', hex: '#f3f3f3', label: 'On Neutral' },
        ],
      },
      {
        title: 'Positive',
        swatches: [
          { token: '--sds-color-text-positive-default', hex: '#02542d', label: 'Default' },
          { token: '--sds-color-text-positive-secondary', hex: '#009951', label: 'Secondary' },
          { token: '--sds-color-text-positive-on-positive', hex: '#ebffee', label: 'On Positive' },
        ],
      },
      {
        title: 'Warning',
        swatches: [
          { token: '--sds-color-text-warning-default', hex: '#522504', label: 'Default' },
          { token: '--sds-color-text-warning-secondary', hex: '#975102', label: 'Secondary' },
          { token: '--sds-color-text-warning-on-warning', hex: '#401b01', label: 'On Warning' },
        ],
      },
      {
        title: 'Danger',
        swatches: [
          { token: '--sds-color-text-danger-default', hex: '#900b09', label: 'Default' },
          { token: '--sds-color-text-danger-secondary', hex: '#c00f0c', label: 'Secondary' },
          { token: '--sds-color-text-danger-on-danger', hex: '#fee9e7', label: 'On Danger' },
        ],
      },
    ],
  },
  {
    title: 'Icon',
    groups: [
      {
        title: 'Default',
        swatches: [
          { token: '--sds-color-icon-default-default', hex: '#1e1e1e', label: 'Default' },
          { token: '--sds-color-icon-default-secondary', hex: '#757575', label: 'Secondary' },
          { token: '--sds-color-icon-default-tertiary', hex: '#b3b3b3', label: 'Tertiary' },
        ],
      },
      {
        title: 'Disabled',
        swatches: [
          { token: '--sds-color-icon-disabled-default', hex: '#b3b3b3', label: 'Default' },
        ],
      },
      {
        title: 'Brand',
        swatches: [
          { token: '--sds-color-icon-brand-default', hex: '#2c2c2c', label: 'Default' },
          { token: '--sds-color-icon-brand-on-brand', hex: '#f5f5f5', label: 'On Brand' },
          { token: '--sds-color-icon-brand-on-brand-secondary', hex: '#1e1e1e', label: 'On Brand Sec.' },
        ],
      },
      {
        title: 'Positive',
        swatches: [
          { token: '--sds-color-icon-positive-default', hex: '#02542d', label: 'Default' },
          { token: '--sds-color-icon-positive-secondary', hex: '#009951', label: 'Secondary' },
          { token: '--sds-color-icon-positive-on-positive', hex: '#ebffee', label: 'On Positive' },
        ],
      },
      {
        title: 'Warning',
        swatches: [
          { token: '--sds-color-icon-warning-default', hex: '#522504', label: 'Default' },
          { token: '--sds-color-icon-warning-secondary', hex: '#975102', label: 'Secondary' },
          { token: '--sds-color-icon-warning-on-warning', hex: '#401b01', label: 'On Warning' },
        ],
      },
      {
        title: 'Danger',
        swatches: [
          { token: '--sds-color-icon-danger-default', hex: '#900b09', label: 'Default' },
          { token: '--sds-color-icon-danger-secondary', hex: '#c00f0c', label: 'Secondary' },
          { token: '--sds-color-icon-danger-on-danger', hex: '#fee9e7', label: 'On Danger' },
        ],
      },
    ],
  },
];

// ─── TYPOGRAPHY ─────────────────────────────────────────────────────────

export interface TypographyToken {
  name: string;
  cssVar: string;
  size: string;
  weight: string;
  weightVar: string;
  family: string;
  familyVar: string;
  sampleText: string;
}

export const typographyTokens: TypographyToken[] = [
  {
    name: 'Title Hero',
    cssVar: '--sds-typography-title-hero-size',
    size: '72px',
    weight: '700',
    weightVar: '--sds-typography-title-hero-font-weight',
    family: 'Inter',
    familyVar: '--sds-typography-title-hero-font-family',
    sampleText: 'Title Hero',
  },
  {
    name: 'Title Page',
    cssVar: '--sds-typography-title-page-size-base',
    size: '48px',
    weight: '700',
    weightVar: '--sds-typography-title-page-font-weight',
    family: 'Inter',
    familyVar: '--sds-typography-title-page-font-family',
    sampleText: 'Title Page',
  },
  {
    name: 'Subtitle',
    cssVar: '--sds-typography-subtitle-size-base',
    size: '32px',
    weight: '400',
    weightVar: '--sds-typography-subtitle-font-weight',
    family: 'Inter',
    familyVar: '--sds-typography-subtitle-font-family',
    sampleText: 'Subtitle',
  },
  {
    name: 'Heading',
    cssVar: '--sds-typography-heading-size-base',
    size: '24px',
    weight: '600',
    weightVar: '--sds-typography-heading-font-weight',
    family: 'Inter',
    familyVar: '--sds-typography-heading-font-family',
    sampleText: 'Heading',
  },
  {
    name: 'Subheading',
    cssVar: '--sds-typography-subheading-size-medium',
    size: '20px',
    weight: '400',
    weightVar: '--sds-typography-subheading-font-weight',
    family: 'Inter',
    familyVar: '--sds-typography-subheading-font-family',
    sampleText: 'Subheading',
  },
  {
    name: 'Body Medium',
    cssVar: '--sds-typography-body-size-medium',
    size: '16px',
    weight: '400',
    weightVar: '--sds-typography-body-font-weight-regular',
    family: 'Inter',
    familyVar: '--sds-typography-body-font-family',
    sampleText: 'Body Medium — The quick brown fox jumps over the lazy dog.',
  },
  {
    name: 'Body Medium Strong',
    cssVar: '--sds-typography-body-size-medium',
    size: '16px',
    weight: '600',
    weightVar: '--sds-typography-body-font-weight-strong',
    family: 'Inter',
    familyVar: '--sds-typography-body-font-family',
    sampleText: 'Body Medium Strong — The quick brown fox jumps over the lazy dog.',
  },
  {
    name: 'Body Small',
    cssVar: '--sds-typography-body-size-small',
    size: '14px',
    weight: '400',
    weightVar: '--sds-typography-body-font-weight-regular',
    family: 'Inter',
    familyVar: '--sds-typography-body-font-family',
    sampleText: 'Body Small — The quick brown fox jumps over the lazy dog.',
  },
  {
    name: 'Code',
    cssVar: '--sds-typography-code-size-base',
    size: '16px',
    weight: '400',
    weightVar: '--sds-typography-code-font-weight',
    family: 'Roboto Mono',
    familyVar: '--sds-typography-code-font-family',
    sampleText: 'const hello = "world";',
  },
];

// ─── SIZE — Radius ──────────────────────────────────────────────────────

export interface RadiusToken {
  name: string;
  cssVar: string;
  value: string;
}

export const radiusTokens: RadiusToken[] = [
  { name: 'Radius 100', cssVar: '--sds-size-radius-100', value: '4px' },
  { name: 'Radius 200', cssVar: '--sds-size-radius-200', value: '8px' },
  { name: 'Radius 400', cssVar: '--sds-size-radius-400', value: '16px' },
  { name: 'Radius XL', cssVar: '--sds-size-radius-xl', value: '24px' },
  { name: 'Radius Full', cssVar: '--sds-size-radius-full', value: '9999px' },
];

// ─── SIZE — Spacing ─────────────────────────────────────────────────────

export interface SpacingToken {
  name: string;
  cssVar: string;
  value: string;
  px: number;
}

export const spacingTokens: SpacingToken[] = [
  { name: 'Space 100', cssVar: '--sds-size-space-100', value: '4px', px: 4 },
  { name: 'Space 200', cssVar: '--sds-size-space-200', value: '8px', px: 8 },
  { name: 'Space 300', cssVar: '--sds-size-space-300', value: '12px', px: 12 },
  { name: 'Space 400', cssVar: '--sds-size-space-400', value: '16px', px: 16 },
  { name: 'Space 600', cssVar: '--sds-size-space-600', value: '24px', px: 24 },
  { name: 'Space 800', cssVar: '--sds-size-space-800', value: '32px', px: 32 },
  { name: 'Space 1600', cssVar: '--sds-size-space-1600', value: '64px', px: 64 },
  { name: 'Space 2400', cssVar: '--sds-size-space-2400', value: '96px', px: 96 },
  { name: 'Space 4000', cssVar: '--sds-size-space-4000', value: '160px', px: 160 },
];

// ─── Sidebar Navigation Data ────────────────────────────────────────────

export interface NavSection {
  group: string;
  items: { id: string; label: string }[];
}

export const navSections: NavSection[] = [
  {
    group: 'Design Tokens',
    items: [
      { id: 'colors', label: 'Color' },
      { id: 'typography', label: 'Typography' },
      { id: 'size', label: 'Size' },
    ],
  },
  {
    group: 'Components',
    items: [
      { id: 'button', label: 'Button' },
      { id: 'button-danger', label: 'Button Danger' },
      { id: 'icon-button', label: 'Icon Button' },
      { id: 'button-group', label: 'Button Group' },
      { id: 'input-field', label: 'Input Field' },
      { id: 'header', label: 'Header' },
      { id: 'footer', label: 'Footer' },
      { id: 'card-grid-icon', label: 'Card Grid Icon' },
    ],
  },
];
