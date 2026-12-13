import { VALID_SIZES as SIZES } from '@/constants';

import type { LoaderSize } from './loader.types';

export const COMPONENT_NAME = 'Loader';

export const ROLE = 'status';

export const DEFAULT_SHOW = true;
export const DEFAULT_SIZE = 'md';
export const DEFAULT_COLOR = 'primary';
export const DEFAULT_VARIANT = 'circle';
export const DEFAULT_ROOT_ELEMENT_ID = 'root';

export const VALID_SIZES = ['inherit', ...SIZES] as const;
export const VALID_COLORS = ['current', 'primary', 'info', 'error', 'success', 'warning'] as const;
export const VALID_VARIANTS = ['circle', 'arrows', 'custom'] as const;

export const SIZE_CLASSES: Readonly<Record<LoaderSize, string>> = {
	sm: 'gap-2 text-base/[1]',
	md: 'gap-2.5 text-lg/[1]',
	lg: 'gap-3 text-xl/[1]',
	inherit: 'ts-loader-inherit',
};

export const BACKDROP_SIZE_CLASSES: Readonly<Record<LoaderSize, string>> = {
	sm: 'p-2',
	md: 'p-2.5',
	lg: 'p-3',
	inherit: 'p-2.5',
};

export const INDICATOR_SIZE_CLASSES: Readonly<Record<LoaderSize, string>> = {
	sm: 'text-lg/[1]',
	md: 'text-2xl/[1]',
	lg: 'text-3xl/[1]',
	inherit: '',
};
