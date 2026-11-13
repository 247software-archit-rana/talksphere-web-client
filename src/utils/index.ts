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
 * Checks whether a React node renders a visible output.
 *
 * Note: only the node itself is checked. Empty arrays, empty
 * fragments and components that return `null` are not detected.
 *
 * @param {ReactNode} node The React node to check.
 * @returns {boolean} `true` if node renders something, `false` otherwise.
 */
export const isRenderable = (node: ReactNode): boolean => {
	return node !== undefined && node !== null && typeof node !== 'boolean' && node !== '';
};

/**
 * Checks whether a value matches any of the allowed values.
 *
 * @template T The allowed value type.
 * @param {unknown} value The value to validate.
 * @param {readonly T[]} validValues The list of allowed values.
 * @returns {value is T} `true` if the value matches an allowed value, `false` otherwise.
 */
export const isOneOf = <T>(value: unknown, validValues: readonly T[]): value is T => {
	for (const item of validValues) {
		if (item === value) return true;
	}

	return false;
};

/**
 * Checks whether a value is a non-null object, excluding
 * arrays.
 *
 * @param {unknown} value The value to check
 * @returns {boolean} `true` if value is a non-null, non-array object, `false` otherwise.
 */
export const isObject = (value: unknown): value is Record<string, unknown> => {
	return value !== null && typeof value === 'object' && !Array.isArray(value);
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

const warnedMessages = new Set<string>();
/**
 * Logs a warning message only once, preventing
 * duplicate warnings.
 *
 * @param {string} message The warning message to log.
 */
export const warnOnce = (message: string) => {
	if (warnedMessages.has(message)) return;

	warnedMessages.add(message);
	console.warn(message);
};

/**
 * Resolves a prop value by validating it against a list of allowed values.
 *
 * @template T The allowed value type.
 * @param {unknown} value The value to validate (single or array).
 * @param {readonly T[]} validValues The list of allowed values.
 * @param {T} defaultValue The fallback value when validation fails.
 * @param {string} componentName The name of the component using this prop.
 * @param {string} propName The name of the prop being validated.
 * @param {boolean} allowArray Whether to allow an array of valid values.
 * @returns {T | T[]} The validated value or the default value.
 */
export function resolvePropValue<T>(value: unknown, validValues: readonly T[], defaultValue: T, componentName: string, propName: string, allowArray?: false): T;
export function resolvePropValue<T>(value: unknown, validValues: readonly T[], defaultValue: T | T[], componentName: string, propName: string, allowArray: true): T | T[];
export function resolvePropValue<T>(value: unknown, validValues: readonly T[], defaultValue: T | T[], componentName: string, propName: string, allowArray = false): T | T[] {
	if (Array.isArray(value)) {
		if (allowArray && value.length && value.every((val) => isOneOf(val, validValues))) return value;
	} else if (isOneOf(value, validValues)) {
		return value;
	}

	if (import.meta.env.DEV) {
		warnOnce(
			`[${componentName}] Unsupported value for "${propName}": "${String(value)}". Expected "${validValues.join('", "')}". Defaulting to ${JSON.stringify(defaultValue)}.`
		);
	}

	return defaultValue;
}
