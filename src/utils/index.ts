import { isValidElement, Fragment } from 'react';

import { LS_LOCALE_KEY, DEFAULT_LOCALE, SUPPORTED_LANGUAGES, LS_MODE_KEY, DEFAULT_MODE } from '@/constants';

import type { Ref, ReactNode, RefCallback } from 'react';
import type { Locale, Mode } from '@/types';

/**
 * Retrieves the locale from localStorage — falls back
 * to the default locale if no valid locale is found.
 *
 * @returns {Locale} The stored locale or the default locale
 */
export const getStoredLocale = (): Locale => {
	const locale = localStorage.getItem(LS_LOCALE_KEY);

	if (locale && SUPPORTED_LANGUAGES.includes(locale as Locale)) {
		return locale as Locale;
	}

	return DEFAULT_LOCALE;
};

/**
 * Retrieves the mode from localStorage — falls back
 * to the default mode if no valid mode is found.
 *
 * @returns {Mode} The stored mode or the default mode
 */
export const getStoredMode = (): Mode => {
	const mode = localStorage.getItem(LS_MODE_KEY);

	switch (mode) {
		case 'dark':
		case 'light':
		case 'system':
			return mode;
		default:
			return DEFAULT_MODE;
	}
};

/**
 * Checks whether the given React node is a Fragment.
 *
 * @param {ReactNode} node The react node to check.
 * @returns {boolean} True if the node is a Fragment; otherwise false
 */
export const isFragment = (node: ReactNode): boolean => {
	return isValidElement(node) && node.type === Fragment;
};

/**
 * Merges multiple refs into a single ref, keeping them synchronized
 * with the same underlying element or instance.
 *
 * @template T The type of the referenced element or instance.
 * @param {(Ref<T> | null | undefined)[]} refs An array of callback refs or mutable object refs to merge.
 * @returns {RefCallback<T>} A callback ref that assigns the given value to all provided refs.
 */
export const mergeRefs = <T>(...refs: (Ref<T> | null | undefined)[]): RefCallback<T> => {
	return (node) => {
		const cleanups = refs.map((ref) => {
			if (typeof ref === 'function') {
				return ref(node);
			} else if (ref !== null && ref !== undefined) {
				ref.current = node;

				return () => (ref.current = null);
			}
		});

		return () => {
			cleanups.forEach((cleanup) => cleanup?.());
		};
	};
};
