/** Organisation logos (files live in `public/assets/icons/`). */
import type { LogoMark } from './types';

const icon = (file: string) => `/assets/icons/${file}`;

export const logoFiles = {
  nusFullColor: icon('nus-fullcolor.jpg'),
  nusVertical: icon('nus-vertical.jpg'),
  arcOfficial: icon('arc-official.png'),
  corelab: icon('corelab-mark.svg'),
  zjuEmblem: icon('zju-emblem.svg'),
  huxi: icon('huxi-mark.svg'),
  damo: icon('damo-mark.svg'),
  awardMath: icon('award-math.svg'),
} as const;

/** NUS & partner marks. */
export const arcLogo: LogoMark = { src: logoFiles.nusVertical, shape: 'portrait' };
export const corelabLogo: LogoMark = { src: logoFiles.corelab, shape: 'square' };
export const corelabLogoSmall: LogoMark = { ...corelabLogo, small: true };
export const huxiLogo: LogoMark = { src: logoFiles.huxi, shape: 'wide' };
export const damoLogo: LogoMark = { src: logoFiles.damo, shape: 'wide' };
export const damoLogoSmall: LogoMark = { ...damoLogo, small: true };
