import type { Size } from '@/types';
import type { ButtonRadius } from './button.types';

export const COMPONENT_NAME = 'Button';

export const LINK_ROLE = 'link';

export const DEFAULT_SIZE = 'md';
export const DEFAULT_TYPE = 'button';
export const DEFAULT_COLOR = 'default';
export const DEFAULT_RADIUS = 'md';
export const DEFAULT_LOADING = false;
export const DEFAULT_VARIANT = 'solid';
export const DEFAULT_SOLID_COLOR = 'primary';
export const DEFAULT_ICON_PLACEMENT = 'start';
export const DEFAULT_LOADING_PLACEMENT = 'center';

export const VALID_TYPES = ['button', 'submit', 'reset'] as const;
export const VALID_COLORS = ['default', 'primary', 'info', 'error', 'success', 'warning'] as const;
export const VALID_RADIUSES = ['none', 'sm', 'md', 'lg', 'full'] as const;
export const VALID_VARIANTS = ['solid', 'outlined', 'dashed', 'text', 'link'] as const;
export const VALID_ICON_PLACEMENTS = ['start', 'end'] as const;
export const VALID_LOADING_PLACEMENTS = ['start', 'center', 'end'] as const;

const COMMON_OMITTED_PROPS = ['type', 'title', 'tabIndex', 'onClick', 'style', 'className'] as const;
export const OMITTED_NATIVE_BUTTON_PROPS = [...COMMON_OMITTED_PROPS, 'name', 'disabled'] as const;
export const OMITTED_NATIVE_ANCHOR_PROPS = [...COMMON_OMITTED_PROPS, 'href', 'rel', 'target', 'download', 'referrerPolicy'] as const;

export const SIZE_CLASSES: Readonly<Record<Size, string>> = {
	sm: 'gap-1 text-sm/[1] md:text-xs/[1]',
	md: 'gap-1.5 text-base/[1] md:text-sm/[1]',
	lg: 'gap-2 text-lg/[1] md:text-base/[1]',
};

export const DIMENSION_CLASSES: Readonly<Record<'iconOnly' | 'labeled', Readonly<Record<Size, string>>>> = {
	iconOnly: {
		sm: 'size-11 md:size-9 lg:size-7',
		md: 'size-12 md:size-10 lg:size-8',
		lg: 'size-13 md:size-11 lg:size-9',
	},
	labeled: {
		sm: 'h-11 px-6 md:h-9 md:px-4.5 lg:h-7 lg:px-3',
		md: 'h-12 px-6.5 md:h-10 md:px-5 lg:h-8 lg:px-3.5',
		lg: 'h-13 px-7 md:h-11 md:px-5.5 lg:h-9 lg:px-4',
	},
};

export const RADIUS_CLASSES: Readonly<Record<ButtonRadius, string>> = {
	none: 'rounded-none',
	sm: 'rounded-sm',
	md: 'rounded-md',
	lg: 'rounded-lg',
	full: 'rounded-full',
};
