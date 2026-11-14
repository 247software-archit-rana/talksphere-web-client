import type { AriaRole, ReactNode, CSSProperties } from 'react';
import type { Strategy } from '@floating-ui/react';

import type { Size } from '@/types';
import type { VALID_TRIGGERS, VALID_PLACEMENTS } from './popper.constant';

export type Trigger = (typeof VALID_TRIGGERS)[number];
export type Placement = (typeof VALID_PLACEMENTS)[number];

export type Side = Extract<Placement, 'top' | 'left' | 'right' | 'bottom'>;
export type Alignment = 'start' | 'center' | 'end';

export interface ArrowPositions {
	top?: number | string;
	left?: number | string;
	right?: number | string;
	bottom?: number | string;
	transform?: string;
}

interface StyleSlots<T> {
	/** Root wrapper element */
	root?: T;
	/** Arrow wrapper element */
	arrow?: T;
	/** Content wrapper element */
	content?: T;
}

type PopperCursorProps =
	| {
			/**
			 * Controls whether the popper follows the
			 * cursor as it moves. Only applicable when
			 * `trigger` prop includes `'hover'`.
			 *
			 * @default `false`
			 */
			followCursor?: false;
			/**
			 * Controls whether the popper displays an arrow.
			 * Automatically disabled when `trigger` prop
			 * includes `'contextMenu'`.
			 *
			 * @default `false`
			 */
			arrow?: boolean;
	  }
	| {
			/**
			 * Controls whether the popper follows the
			 * cursor as it moves. Only applicable when
			 * `trigger` prop includes `'hover'`.
			 *
			 * @default `false`
			 */
			followCursor: true;
			arrow?: never;
	  };

type CommonPopperProps = {
	/**
	 * Controls the size of the popper — `'sm'`, `'md'` or `'lg'`.
	 */
	size: Size;
	/**
	 * Controls the visibility of the popper.
	 */
	show?: boolean;
	/**
	 * ARIA role of the popper.
	 */
	role?: AriaRole;
	/**
	 * Determines the event that makes the popper
	 * visible.
	 *
	 * @default `'hover'`
	 */
	trigger?: Trigger | Trigger[];
	/**
	 * Content to display inside the popper.
	 */
	content?: ReactNode;
	children: ReactNode;
	/**
	 * The strategy to use when positioning the popper.
	 * Use `'fixed'` when reference element has fixed
	 * position to avoid jumpiness during scrolling.
	 *
	 * @default `'absolute'`
	 */
	strategy?: Strategy;
	/**
	 * Milliseconds to wait before showing the popper
	 * on hover. Omit to show it instantly.
	 */
	hoverDelay?: number;
	/**
	 * Milliseconds to wait before showing the popper
	 * on touch. Omit to show it instantly.
	 */
	touchDelay?: number;
	/**
	 * Id of the popper container. Creates it under `document.body`
	 * if missing; defaults to `document.body`.
	 */
	containerId?: string;
	/**
	 * Preferred position of the popper relative to the
	 * reference element, adjusted based on the `fallbackPlacement`
	 * prop if space is insufficient.
	 *
	 * @default `'bottom'`
	 */
	placement?: Placement;
	/**
	 * Controls whether the popper closes automatically
	 * when user scrolls. Automatically enabled when
	 * `followCursor` prop is true.
	 *
	 * @default `false`
	 */
	closeOnScroll?: boolean;
	/**
	 * When enabled, the popper width matches the width of
	 * its reference element.
	 */
	matchReferenceWidth?: boolean;
	/**
	 * Specifies alternative placements when the preferred
	 * placement has insufficient space.
	 */
	fallbackPlacement?: Placement | Placement[];
	/**
	 * Callback triggered whenever the popper's visibility
	 * changes.
	 *
	 * @param {boolean} show The latest visibility state.
	 */
	onShowChange?: (show: boolean) => void;
	/**
	 * Callback invoked when an interaction starts outside
	 * the popper
	 *
	 * @param {PointerEvent} event The pointer event associated with the outside interaction.
	 */
	onOuterAction?: (event: PointerEvent) => void;
	/**
	 * Custom classes you can add to the component's style
	 * slots. Appended after the component's own classes.
	 */
	classNames?: StyleSlots<string> | ((placement: Placement, side: Side, alignment: Alignment) => StyleSlots<string>);
	/**
	 * Custom styles you can add to the component's style slots.
	 * Applied inline, so they override the component's own.
	 */
	styles?: StyleSlots<CSSProperties> | ((placement: Placement, side: Side, alignment: Alignment) => StyleSlots<CSSProperties>);
};

export type PopperProps = CommonPopperProps & PopperCursorProps;
