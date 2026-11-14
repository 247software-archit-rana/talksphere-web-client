import type { ReactNode, CSSProperties } from 'react';

import type { Size } from '@/types';
import type { Strategy, Placement, Side, Alignment, Trigger } from '@/components/common/popper';

interface StyleSlots<T> {
	/** Root wrapper element */
	root?: T;
	/** Arrow wrapper element */
	arrow?: T;
	/** Content wrapper element */
	content?: T;
}

type CursorProps =
	| {
			/**
			 * Controls whether the tooltip follows the
			 * cursor as it moves. Only applicable when
			 * `trigger` prop includes `'hover'`.
			 *
			 * @default `false`
			 */
			followCursor?: false;
			/**
			 * Controls whether the tooltip displays an arrow.
			 * Automatically disabled when `trigger` prop
			 * includes `'contextMenu'`.
			 *
			 * @default `false`
			 */
			arrow?: boolean;
	  }
	| {
			/**
			 * Controls whether the tooltip follows the
			 * cursor as it moves. Only applicable when
			 * `trigger` prop includes `'hover'`.
			 *
			 * @default `false`
			 */
			followCursor: true;
			arrow?: never;
	  };

type CommonTooltipProps = {
	/**
	 * Controls the size of the tooltip — `'sm'`, `'md'` or `'lg'`.
	 *
	 * @default `'md'`
	 */
	size?: Size;
	/**
	 * Controls the visibility of the tooltip.
	 */
	show?: boolean;
	/**
	 * Content to display inside the tooltip.
	 */
	title?: ReactNode;
	children: ReactNode;
	/**
	 * The strategy to use when positioning the tooltip.
	 * Use `'fixed'` when reference element has fixed
	 * position to avoid jumpiness during scrolling.
	 *
	 * @default `'absolute'`
	 */
	strategy?: Strategy;
	/**
	 * Determines the event that makes the tooltip
	 * visible.
	 *
	 * @default `'hover'`
	 */
	trigger?: Trigger | Trigger[];
	/**
	 * Milliseconds to wait before showing the tooltip
	 * on hover.
	 *
	 * @default `300`
	 */
	hoverDelay?: number;
	/**
	 * Milliseconds to wait before showing the tooltip
	 * on touch.
	 *
	 * @default `700`
	 */
	touchDelay?: number;
	/**
	 * Id of the tooltip container. Creates it under
	 * `document.body` if missing; defaults to `document.body`.
	 */
	containerId?: string;
	/**
	 * Preferred position of the tooltip relative to the
	 * reference element, adjusted automatically if space
	 * is insufficient.
	 *
	 * @default `'bottom'`
	 */
	placement?: Placement;
	/**
	 * Controls whether the tooltip closes automatically
	 * when user scrolls. Automatically enabled when
	 * `followCursor` prop is true.
	 *
	 * @default `false`
	 */
	closeOnScroll?: boolean;
	/**
	 * Callback triggered whenever the tooltip's visibility
	 * changes.
	 *
	 * @param {boolean} show The latest visibility state.
	 */
	onShowChange?: (show: boolean) => void;
	/**
	 * Callback invoked when an interaction starts outside
	 * the tooltip.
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

export type TooltipProps = CommonTooltipProps & CursorProps;
