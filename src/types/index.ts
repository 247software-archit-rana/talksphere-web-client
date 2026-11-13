import type { ReactNode } from 'react';

import type { VALID_SIZES, VALID_MODES, SUPPORTED_LANGUAGES, VALID_DIRECTIONS } from '@/constants';

export type Size = (typeof VALID_SIZES)[number];
export type Mode = (typeof VALID_MODES)[number];
export type Locale = (typeof SUPPORTED_LANGUAGES)[number];
export type Direction = (typeof VALID_DIRECTIONS)[number];

export interface ThemeContextType {
	mode: Mode;
	isDarkTheme: boolean;
	updateMode: (mode: Mode) => void;
}

export interface ThemeProviderProps {
	mode?: Mode;
	children: ReactNode;
}

export interface LocaleContextType {
	locale: Locale;
	direction: Direction;
	updateLocale: (locale: Locale) => Promise<void>;
	updateDirection: (direction: Direction) => void;
}

export interface LocaleProviderProps {
	locale?: Locale;
	children: ReactNode;
	direction?: Direction;
}
