'use client';

import { styled } from '@mui/material/styles';
import { borderWidth, fontWeight, opacity, radius, shadow, size } from '@/theme/tokens';

/**
 * Figma "Final-Home" footer (brand green, #FAFAFA text). Same content on all screens:
 *   Desktop 1440×250: Legal · Contact · Download Our App · Subscribe for Updates (right-aligned),
 *                     then ownership (left) and last updated (right).
 *   Mobile 375: stacked — Legal · Contact · Subscribe · logos · Download Our App ·
 *               last updated · ownership (24/16 padding).
 * DOM follows the mobile order; `order` rearranges the desktop columns.
 */

export const Root = styled('footer')(({ theme }) => {
  const palette = (theme.vars ?? theme).palette;
  return {
    backgroundColor: palette.brand.primary,
    color: palette.text.inverse,
    paddingBlock: theme.spacing(6),
    [theme.breakpoints.up('lg')]: { paddingBlock: theme.spacing(8, 6) },
  };
});

export const Inner = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(6),
  [theme.breakpoints.up('lg')]: { gap: theme.spacing(10) },
}));

export const Columns = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(6),
  [theme.breakpoints.up('lg')]: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
}));

interface OrderProps {
  /** Position in the desktop row (mobile keeps DOM order). */
  desktopOrder?: number;
}

export const Group = styled('section', {
  shouldForwardProp: (prop) => prop !== 'desktopOrder',
})<OrderProps>(({ theme, desktopOrder }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(3),
  [theme.breakpoints.up('lg')]: {
    order: desktopOrder,
    gap: theme.spacing(4),
    alignItems: 'flex-start',
  },
}));

/** 16px bold uppercase heading. */
export const Heading = styled('h2')(({ theme }) => ({
  ...theme.typography.headingXS,
  fontWeight: fontWeight.bold,
  textTransform: 'uppercase',
  margin: 0,
}));

export const LinkStack = styled('ul')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(3),
  margin: 0,
  padding: 0,
  listStyle: 'none',
}));

export const FooterLink = styled('a')(({ theme }) => ({
  ...theme.typography.bodyS,
  color: 'inherit',
  textDecoration: 'none',
}));

export const Socials = styled('ul')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(2),
  margin: 0,
  padding: 0,
  listStyle: 'none',
}));

export const IconLink = styled('a')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxSizing: 'border-box',
  width: size.socialIcon,
  height: size.socialIcon,
  border: `${borderWidth.thick}px solid ${(theme.vars ?? theme).palette.surface.page}`,
  borderRadius: radius.socialIcon,
  overflow: 'hidden',
  color: 'inherit',
  transition: 'transform .15s ease, box-shadow .15s ease',
  '&:hover, &:focus-visible': {
    transform: `translateY(${theme.spacing(-0.5)})`,
    boxShadow: shadow.socialHover,
    opacity: opacity.footerHover,
  },
  '& img': { display: 'block', width: size.socialIcon, height: size.socialIcon, flex: 'none' },
}));

export const LogoRow = styled('ul')(({ theme }) => ({
  display: 'flex',
  gap: theme.spacing(3),
  margin: 0,
  padding: 0,
  listStyle: 'none',
}));

/** White tile holding a partner logo (MyGov, Digital India). */
export const LogoTile = styled('a')(({ theme }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxSizing: 'border-box',
  width: size.partnerLogo.width,
  height: size.partnerLogo.height,
  padding: theme.spacing(1.25, 3),
  borderRadius: radius.sm,
  backgroundColor: (theme.vars ?? theme).palette.surface.page,
  '&:hover, &:focus-visible': { opacity: opacity.footerHover },
  '& img': { display: 'block', maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' },
}));

export const StoreBadge = styled('img')({
  display: 'block',
  width: size.storeBadge.width,
  height: size.storeBadge.height,
});

/** Last updated + ownership. Desktop: one row, ownership left, date right. */
export const BottomRow = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(4),
  [theme.breakpoints.up('lg')]: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
}));

export const Meta = styled('p')(({ theme }) => ({
  ...theme.typography.bodyS,
  margin: 0,
  [theme.breakpoints.up('lg')]: { ...theme.typography.bodyXS },
}));

export const Ownership = styled(Meta)({
  opacity: opacity.muted,
});

/* ---------- Contact ---------- */

/** The contact email address as plain text (no mailto action, client request). */
export const ContactEmail = styled('p')(({ theme }) => ({
  ...theme.typography.bodyS,
  margin: 0,
  overflowWrap: 'anywhere',
}));
