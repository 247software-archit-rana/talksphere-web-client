import { warnOnce, resolvePropValue } from '@/utils';
import { COMPONENT_NAME, DEFAULT_SIZE, DEFAULT_COLOR, DEFAULT_VARIANT, VALID_SIZES, VALID_COLORS, VALID_VARIANTS, DEFAULT_ROOT_ELEMENT_ID } from './loader.constant';

import type { LoaderSize, LoaderColor, LoaderVariant } from './loader.types';

export const resolveSize = (value: unknown): LoaderSize => {
	return resolvePropValue(value ?? DEFAULT_SIZE, VALID_SIZES, DEFAULT_SIZE, COMPONENT_NAME, 'size');
};

export const resolveColor = (value: unknown): LoaderColor => {
	return resolvePropValue(value ?? DEFAULT_COLOR, VALID_COLORS, DEFAULT_COLOR, COMPONENT_NAME, 'color');
};

export const resolveVariant = (value: unknown): LoaderVariant => {
	return resolvePropValue(value ?? DEFAULT_VARIANT, VALID_VARIANTS, DEFAULT_VARIANT, COMPONENT_NAME, 'variant');
};

export const resolveRootElementId = (value: unknown): string => {
	if (value === undefined || value === null) return DEFAULT_ROOT_ELEMENT_ID;
	if (typeof value === 'string' && value !== '') return value;

	if (import.meta.env.DEV) {
		warnOnce(`[${COMPONENT_NAME}] Invalid "rootElementId": Expected a non-empty string but received ${JSON.stringify(value)}. Defaulting to "${DEFAULT_ROOT_ELEMENT_ID}".`);
	}

	return DEFAULT_ROOT_ELEMENT_ID;
};
