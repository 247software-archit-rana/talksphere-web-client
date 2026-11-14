import type { Size } from '@/types';

export const COMPONENT_NAME = 'Tooltip';

export const ROLE = 'tooltip';

export const DEFAULT_SIZE = 'md';
export const DEFAULT_ARROW = false;
export const DEFAULT_TRIGGER = 'hover';
export const DEFAULT_STRATEGY = 'absolute';
export const DEFAULT_PLACEMENT = 'bottom';
export const DEFAULT_HOVER_DELAY = 300;
export const DEFAULT_TOUCH_DELAY = 700;
export const DEFAULT_FOLLOW_CURSOR = false;
export const DEFAULT_CLOSE_ON_SCROLL = false;

export const SIZE_CLASSES: Readonly<Record<Size, string>> = {
	sm: 'rounded-sm px-1.5 py-1 text-xs/[1.3]',
	md: 'rounded-md px-2 py-1.5 text-xs/[1.3] md:text-sm/[1.4]',
	lg: 'rounded-lg px-2.5 py-2 text-sm/[1.4] md:px-3 md:py-2.5 lg:text-base',
};
