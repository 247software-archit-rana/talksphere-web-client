import { memo, useCallback } from 'react';
import clsx from 'clsx';

import Popper, { resolveTrigger, resolveStrategy, resolvePlacement } from '@/components/common/popper';

import { VALID_SIZES } from '@/constants';
import { resolvePropValue } from '@/utils';
import {
	ROLE,
	COMPONENT_NAME,
	SIZE_CLASSES,
	DEFAULT_SIZE,
	DEFAULT_ARROW,
	DEFAULT_TRIGGER,
	DEFAULT_STRATEGY,
	DEFAULT_PLACEMENT,
	DEFAULT_HOVER_DELAY,
	DEFAULT_TOUCH_DELAY,
	DEFAULT_FOLLOW_CURSOR,
	DEFAULT_CLOSE_ON_SCROLL,
} from './tooltip.constant';

import type { Placement, Side, Alignment } from '@/components/common/popper';
import type { TooltipProps } from './tooltip.types';

const Tooltip = (props: TooltipProps) => {
	const {
		show,
		title,
		styles,
		children,
		containerId,
		onShowChange,
		onOuterAction,
		arrow = DEFAULT_ARROW,
		classNames: classNamesProp,
		hoverDelay = DEFAULT_HOVER_DELAY,
		touchDelay = DEFAULT_TOUCH_DELAY,
		followCursor = DEFAULT_FOLLOW_CURSOR,
		closeOnScroll = DEFAULT_CLOSE_ON_SCROLL,
	} = props;

	const size = resolvePropValue(props.size ?? DEFAULT_SIZE, VALID_SIZES, DEFAULT_SIZE, COMPONENT_NAME, 'size');
	const trigger = resolveTrigger(props.trigger, COMPONENT_NAME, undefined, DEFAULT_TRIGGER);
	const strategy = resolveStrategy(props.strategy, COMPONENT_NAME, undefined, DEFAULT_STRATEGY);
	const placement = resolvePlacement(props.placement, COMPONENT_NAME, undefined, DEFAULT_PLACEMENT);
	const classNames = useCallback(
		(placement: Placement, side: Side, alignment: Alignment) => {
			const classNames = typeof classNamesProp === 'function' ? classNamesProp(placement, side, alignment) : classNamesProp;

			return {
				root: clsx('ts-tooltip', classNames?.root),
				arrow: clsx('ts-tooltip-arrow', classNames?.arrow),
				content: clsx('ts-tooltip-content', SIZE_CLASSES[size], classNames?.content),
			};
		},
		[size, classNamesProp]
	);

	return (
		<Popper
			size={size}
			role={ROLE}
			show={show}
			styles={styles}
			content={title}
			trigger={trigger}
			strategy={strategy}
			placement={placement}
			hoverDelay={hoverDelay}
			touchDelay={touchDelay}
			classNames={classNames}
			containerId={containerId}
			onShowChange={onShowChange}
			onOuterAction={onOuterAction}
			closeOnScroll={closeOnScroll}
			{...(followCursor ? { followCursor } : { arrow })}
		>
			{children}
		</Popper>
	);
};

export default memo(Tooltip);
