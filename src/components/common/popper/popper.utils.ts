import { resolvePropValue } from '@/utils';
import {
	ARROW_OFFSET,
	COMPONENT_NAME,
	REFERENCE_ATTRIBUTE,
	FLOATING_ATTRIBUTE,
	DEFAULT_TRIGGER,
	DEFAULT_STRATEGY,
	DEFAULT_PLACEMENT,
	DEFAULT_FALLBACK_PLACEMENTS,
	VALID_TRIGGERS,
	VALID_STRATEGIES,
	VALID_PLACEMENTS,
} from './popper.constant';

import type { RefObject } from 'react';
import type { ReferenceType, Strategy } from '@floating-ui/react';
import type { Size } from '@/types';
import type { ArrowPositions, Side, Alignment, Trigger, Placement } from './popper.types';

export const getSide = (placement: Placement): Side => {
	switch (placement) {
		case 'top-start':
		case 'top':
		case 'top-end':
			return 'top';
		case 'left-start':
		case 'left':
		case 'left-end':
			return 'left';
		case 'right-start':
		case 'right':
		case 'right-end':
			return 'right';
		case 'bottom-start':
		case 'bottom':
		case 'bottom-end':
			return 'bottom';
	}
};

export const getAlignment = (placement: Placement): Alignment => {
	switch (placement) {
		case 'top-start':
		case 'left-start':
		case 'right-start':
		case 'bottom-start':
			return 'start';
		case 'top-end':
		case 'left-end':
		case 'right-end':
		case 'bottom-end':
			return 'end';
		default:
			return 'center';
	}
};

const getInitialArrowPositions = (side: Side, isRtl: boolean, x?: number, y?: number): ArrowPositions => {
	const top = y;
	const left = isRtl && side === 'right' ? 0 : x;
	const right = !isRtl && side === 'left' ? 0 : undefined;
	const bottom = side === 'top' ? 0 : undefined;

	return { top, left, right, bottom };
};

const resolveArrowPositionByDimension = (size: Size, refDimension: number, floatDimension: number, refPos: ArrowPositions, floatPos: ArrowPositions) => {
	const hasRefEnoughSpace = refDimension / 3 > ARROW_OFFSET[size];
	const hasFloatEnoughSpace = floatDimension / 3 > ARROW_OFFSET[size];

	if (hasRefEnoughSpace) return hasFloatEnoughSpace ? refPos : floatPos;
	if (!hasFloatEnoughSpace && refDimension >= floatDimension) return floatPos;

	return {};
};

const getStartEndArrowPositions = (size: Size, isHorizontalSide: boolean, alignment: Exclude<Alignment, 'center'>, isRtl: boolean) => {
	const floatPos = isHorizontalSide ? { top: '50%', transform: 'translateY(-50%)' } : { left: '50%', transform: 'translateX(-50%)' };

	if (alignment === 'start') {
		const refPos = isHorizontalSide
			? { top: ARROW_OFFSET[size] }
			: {
					left: isRtl ? undefined : ARROW_OFFSET[size],
					right: isRtl ? ARROW_OFFSET[size] : undefined,
				};

		return { refPos, floatPos };
	}

	const refPos = isHorizontalSide
		? { top: undefined, bottom: ARROW_OFFSET[size] }
		: {
				left: isRtl ? ARROW_OFFSET[size] : undefined,
				right: isRtl ? undefined : ARROW_OFFSET[size],
			};

	return { refPos, floatPos };
};

export const getArrowPositions = (
	placement: Placement,
	isRtl: boolean,
	size: Size,
	reference: RefObject<ReferenceType | null>,
	floating: RefObject<HTMLElement | null>,
	x?: number,
	y?: number
): ArrowPositions => {
	const side = getSide(placement);
	const alignment = getAlignment(placement);
	const positions = getInitialArrowPositions(side, isRtl, x, y);

	if (alignment === 'center' || !floating.current || !reference.current) return positions;

	const refRects = reference.current.getBoundingClientRect();
	const floatRects = floating.current.getBoundingClientRect();
	const isHorizontalSide = side === 'left' || side === 'right';

	const refDimension = isHorizontalSide ? refRects.height : refRects.width;
	const floatDimension = isHorizontalSide ? floatRects.height : floatRects.width;

	const { refPos, floatPos } = getStartEndArrowPositions(size, isHorizontalSide, alignment, isRtl);

	return {
		...positions,
		...resolveArrowPositionByDimension(size, refDimension, floatDimension, refPos, floatPos),
	};
};

export const hasNestedPopper = (target: EventTarget | null, currentTarget: EventTarget | null): boolean => {
	if (!(target instanceof Element) || !(currentTarget instanceof Element)) return false;

	const nestedPopper = target.closest(`[${REFERENCE_ATTRIBUTE}]`);
	const isFloatingElement = target.closest(`[${FLOATING_ATTRIBUTE}]`);

	return isFloatingElement !== null || (nestedPopper !== null && nestedPopper !== currentTarget);
};

export const resolveTrigger = (
	value: unknown,
	componentName: string,
	validTriggers = VALID_TRIGGERS,
	defaultTrigger: Trigger | Trigger[] = DEFAULT_TRIGGER
): Trigger | Trigger[] => {
	return resolvePropValue(value ?? defaultTrigger, validTriggers, defaultTrigger, componentName, 'trigger', true);
};

export const resolveStrategy = (value: unknown, componentName: string, validStrategies = VALID_STRATEGIES, defaultStrategy: Strategy = DEFAULT_STRATEGY): Strategy => {
	return resolvePropValue(value ?? defaultStrategy, validStrategies, defaultStrategy, componentName, 'strategy');
};

export const resolvePlacement = (value: unknown, componentName: string, validPlacements = VALID_PLACEMENTS, defaultPlacement: Placement = DEFAULT_PLACEMENT): Placement => {
	return resolvePropValue(value ?? defaultPlacement, validPlacements, defaultPlacement, componentName, 'placement');
};

export const resolveFallbackPlacement = (value: unknown, placement: Placement): Placement | Placement[] => {
	return resolvePropValue(value ?? DEFAULT_FALLBACK_PLACEMENTS[placement], VALID_PLACEMENTS, DEFAULT_FALLBACK_PLACEMENTS[placement], COMPONENT_NAME, 'fallbackPlacement', true);
};
