import { color, typography, size, shadow } from './theme.js';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],

  theme: {
    extend: {
      /* ── Colors ──────────────────────────────────────────────────────── */
      colors: {
        /* Background */
        bg: color.background,
        /* Border */
        border: color.border,
        /* Text */
        txt: color.text,
        /* Icon */
        icon: color.icon,
      },

      /* ── Background Color (shorthand) ────────────────────────────── */
      backgroundColor: {
        ...color.background,
      },

      /* ── Border Color (shorthand) ────────────────────────────────── */
      borderColor: {
        ...color.border,
      },

      /* ── Text Color (shorthand) ──────────────────────────────────── */
      textColor: {
        ...color.text,
      },

      /* ── Typography ──────────────────────────────────────────────── */
      fontFamily: {
        sans: [typography.fontFamily.sans, 'sans-serif'],
        mono: [typography.fontFamily.mono, 'monospace'],
      },

      fontSize: {
        ...typography.fontSize,
      },

      fontWeight: {
        regular: typography.fontWeight.regular,
        strong: typography.fontWeight.strong,
        heading: typography.fontWeight.heading,
        bold: typography.fontWeight.bold,
      },

      /* ── Border Radius ───────────────────────────────────────────── */
      borderRadius: {
        ...size.radius,
      },

      /* ── Spacing (gap · margin · padding) ────────────────────────── */
      spacing: {
        ...size.space,
        'pad-xl': size.padding.xl,
      },

      /* ── Gap ─────────────────────────────────────────────────────── */
      gap: {
        ...size.space,
      },

      /* ── Padding ─────────────────────────────────────────────────── */
      padding: {
        ...size.space,
        xl: size.padding.xl,
      },

      /* ── Negative Margin ─────────────────────────────────────────── */
      margin: {
        ...size.spaceNegative,
      },

      /* ── Box Shadow (Elevation) ──────────────────────────────────── */
      boxShadow: {
        ...shadow,
      },

      /* ── Border Width ────────────────────────────────────────────── */
      borderWidth: {
        DEFAULT: size.stroke.border,
      },

      /* ── Icon Size Helpers ───────────────────────────────────────── */
      width: {
        'icon-sm': size.icon.small,
      },
      height: {
        'icon-sm': size.icon.small,
      },
    },
  },

  plugins: [],
};
