import { VALID_SIZES } from '@/constants';
import { warnOnce, resolvePropValue } from '@/utils';
import {
	COMPONENT_NAME,
	VALID_TYPES,
	VALID_COLORS,
	VALID_RADIUSES,
	VALID_VARIANTS,
	VALID_ICON_PLACEMENTS,
	VALID_LOADING_PLACEMENTS,
	DEFAULT_TYPE,
	DEFAULT_SIZE,
	DEFAULT_COLOR,
	DEFAULT_RADIUS,
	DEFAULT_VARIANT,
	DEFAULT_SOLID_COLOR,
	DEFAULT_ICON_PLACEMENT,
	DEFAULT_LOADING_PLACEMENT,
} from './button.constant';

import type { ReactNode, MouseEvent } from 'react';
import type { Size } from '@/types';
import type { ButtonColor, ButtonRadius, ButtonVariant, ButtonIconPlacement, ButtonLoadingPlacement, ButtonType } from './button.types';

export const resolveType = (value: unknown): ButtonType => {
	return resolvePropValue(value ?? DEFAULT_TYPE, VALID_TYPES, DEFAULT_TYPE, COMPONENT_NAME, 'type');
};

export const resolveSize = (value: unknown): Size => {
	return resolvePropValue(value ?? DEFAULT_SIZE, VALID_SIZES, DEFAULT_SIZE, COMPONENT_NAME, 'size');
};

export const resolveColor = (value: unknown, variant: ButtonVariant): ButtonColor => {
	const defaultColor = variant === 'solid' ? DEFAULT_SOLID_COLOR : DEFAULT_COLOR;
	return resolvePropValue(value ?? defaultColor, VALID_COLORS, defaultColor, COMPONENT_NAME, 'color');
};

export const resolveRadius = (value: unknown): ButtonRadius => {
	return resolvePropValue(value ?? DEFAULT_RADIUS, VALID_RADIUSES, DEFAULT_RADIUS, COMPONENT_NAME, 'radius');
};

export const resolveVariant = (value: unknown): ButtonVariant => {
	return resolvePropValue(value ?? DEFAULT_VARIANT, VALID_VARIANTS, DEFAULT_VARIANT, COMPONENT_NAME, 'variant');
};

export const resolveIconPlacement = (value: unknown): ButtonIconPlacement => {
	return resolvePropValue(value ?? DEFAULT_ICON_PLACEMENT, VALID_ICON_PLACEMENTS, DEFAULT_ICON_PLACEMENT, COMPONENT_NAME, 'iconPlacement');
};

export const resolveLoadingPlacement = (value: unknown, icon: ReactNode, iconPlacement?: ButtonIconPlacement): ButtonLoadingPlacement => {
	const validLoadingPlacements = VALID_LOADING_PLACEMENTS.filter((value) => (icon && value === iconPlacement) || value === 'center');
	return resolvePropValue(value ?? DEFAULT_LOADING_PLACEMENT, validLoadingPlacements, DEFAULT_LOADING_PLACEMENT, COMPONENT_NAME, 'loadingPlacement');
};

export const createClickHandler = <E extends HTMLElement>(inactive: boolean, onClick?: (event: MouseEvent<E>) => void) => {
	return (event: MouseEvent<E>) => {
		if (inactive) return event.preventDefault();
		if (!onClick) return;

		const onClickType = typeof onClick;
		if (onClickType !== 'function') {
			if (import.meta.env.DEV) {
				warnOnce(`[${COMPONENT_NAME}] Invalid onClick handler: Expected a function but received ${onClickType}.`);
			}
			return;
		}

		onClick(event);
	};
};
