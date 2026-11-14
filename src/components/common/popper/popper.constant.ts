import type { Size } from '@/types';
import type { Placement, Side } from './popper.types';

export const COMPONENT_NAME = 'Popper';

export const DEFAULT_TRIGGER = 'hover';
export const DEFAULT_STRATEGY = 'absolute';
export const DEFAULT_PLACEMENT = 'bottom';
export const DEFAULT_FOLLOW_CURSOR = false;

export const OFFSET = 15;
export const REFERENCE_ATTRIBUTE = 'data-reference';
export const FLOATING_ATTRIBUTE = 'data-floating';

export const VALID_TRIGGERS = ['hover', 'click', 'focus', 'contextMenu'] as const;
export const VALID_STRATEGIES = ['absolute', 'fixed'] as const;
export const VALID_PLACEMENTS = [
	'top-start',
	'top',
	'top-end',
	'left-start',
	'left',
	'left-end',
	'right-start',
	'right',
	'right-end',
	'bottom-start',
	'bottom',
	'bottom-end',
] as const;

export const ARROW_OFFSET: Readonly<Record<Size, number>> = {
	sm: 8,
	md: 12,
	lg: 16,
};

export const ARROW_PADDING: Readonly<Record<Size, number>> = {
	sm: 2,
	md: 4,
	lg: 6,
};

export const ARROW_SIZE_CLASSES: Readonly<Record<Size, string>> = {
	sm: 'size-3',
	md: 'size-3.5',
	lg: 'size-4',
};

export const SIDE_CLASSES: Readonly<Record<Side, Readonly<Record<Size, string>>>> = {
	top: {
		sm: 'pb-1.5',
		md: 'pb-2',
		lg: 'pb-2.5',
	},
	left: {
		sm: 'pr-1.5',
		md: 'pr-2',
		lg: 'pr-2.5',
	},
	right: {
		sm: 'pl-1.5',
		md: 'pl-2',
		lg: 'pl-2.5',
	},
	bottom: {
		sm: 'pt-1.5',
		md: 'pt-2',
		lg: 'pt-2.5',
	},
};

export const ARROW_SIDE_CLASSES: Readonly<Record<Side, string>> = {
	top: 'rotate-180',
	left: 'rotate-90',
	right: '-rotate-90',
	bottom: 'rotate-0',
};

export const CONTENT_SIDE_CLASSES: Readonly<Record<Side, Readonly<Record<Size, string>>>> = {
	top: {
		sm: 'mb-2',
		md: 'mb-2.5',
		lg: 'mb-3',
	},
	left: {
		sm: 'mr-2',
		md: 'mr-2.5',
		lg: 'mr-3',
	},
	right: {
		sm: 'ml-2',
		md: 'ml-2.5',
		lg: 'ml-3',
	},
	bottom: {
		sm: 'mt-2',
		md: 'mt-2.5',
		lg: 'mt-3',
	},
};

export const DEFAULT_FALLBACK_PLACEMENTS: Readonly<Record<Placement, Placement[]>> = {
	'top-start': ['top-end', 'bottom-start', 'bottom-end', 'right', 'left'],
	top: ['top-start', 'top-end', 'bottom', 'bottom-start', 'bottom-end', 'left', 'right'],
	'top-end': ['top-start', 'bottom-end', 'bottom-start', 'right', 'left'],
	'left-start': ['left-end', 'right-start', 'right-end', 'bottom', 'top'],
	left: ['left-start', 'left-end', 'right', 'right-start', 'right-end', 'top', 'bottom'],
	'left-end': ['left-start', 'right-end', 'right-start', 'top', 'bottom'],
	'right-start': ['right-end', 'left-start', 'left-end', 'bottom', 'top'],
	right: ['right-start', 'right-end', 'left', 'left-start', 'left-end', 'top', 'bottom'],
	'right-end': ['right-start', 'left-end', 'left-start', 'bottom', 'top'],
	'bottom-start': ['bottom-end', 'top-start', 'top-end', 'left', 'right'],
	bottom: ['bottom-start', 'bottom-end', 'top', 'top-start', 'top-end', 'left', 'right'],
	'bottom-end': ['bottom-start', 'top-end', 'top-start', 'left', 'right'],
};
