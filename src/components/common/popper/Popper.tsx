import { memo, useState, useRef, useMemo, useEffect, useCallback, cloneElement, isValidElement } from 'react';
import clsx from 'clsx';
import { useFloating, autoUpdate, offset as offsetFn, flip, size as sizeFn, arrow as arrowFn, FloatingPortal } from '@floating-ui/react';

import { useLocale } from '@/contexts';

import { isFragment, mergeRefs, isRenderable } from '@/utils';
import {
	OFFSET,
	ARROW_PADDING,
	COMPONENT_NAME,
	REFERENCE_ATTRIBUTE,
	FLOATING_ATTRIBUTE,
	ARROW_SIZE_CLASSES,
	SIDE_CLASSES,
	ARROW_SIDE_CLASSES,
	CONTENT_SIDE_CLASSES,
	DEFAULT_FOLLOW_CURSOR,
} from './popper.constant';
import { getSide, getAlignment, getArrowPositions, hasNestedPopper, resolveTrigger, resolveStrategy, resolvePlacement, resolveFallbackPlacement } from './popper.utils';

import type { FocusEvent, MouseEvent, TouchEvent, PointerEvent } from 'react';
import type { Trigger, PopperProps } from './popper.types';

const Popper = (props: PopperProps) => {
	const {
		size,
		role,
		arrow,
		content,
		children,
		hoverDelay,
		touchDelay,
		containerId,
		onShowChange,
		closeOnScroll,
		onOuterAction,
		show: showProp,
		matchReferenceWidth,
		followCursor: followCursorProp = DEFAULT_FOLLOW_CURSOR,
	} = props;

	const { direction } = useLocale();

	const [trigger] = useState<Trigger | Trigger[]>(() => {
		return resolveTrigger(props.trigger, COMPONENT_NAME);
	});
	const [offset, setOffset] = useState(0);
	const [showPopper, setShowPopper] = useState(false);
	const [followCursor, setFollowCursor] = useState(followCursorProp && trigger.includes('hover'));

	const frame = useRef<number>(null);
	const isHovered = useRef<boolean>(false);
	const hoverTimer = useRef<number>(undefined);
	const touchTimer = useRef<number>(undefined);
	const arrowRef = useRef<HTMLDivElement>(null);

	const show = showProp ?? showPopper;
	const showArrow = arrow && !offset;
	const isControlled = showProp !== undefined;
	const strategy = resolveStrategy(props.strategy, COMPONENT_NAME);
	const placement = resolvePlacement(props.placement, COMPONENT_NAME);
	const fallbackPlacement = resolveFallbackPlacement(props.fallbackPlacement, placement);

	const {
		refs,
		floatingStyles,
		middlewareData,
		placement: bestPlacement,
	} = useFloating({
		open: show,
		strategy,
		placement,
		whileElementsMounted: autoUpdate,
		middleware: [
			!!offset && offsetFn(offset),
			flip({ fallbackPlacements: Array.isArray(fallbackPlacement) ? fallbackPlacement : [fallbackPlacement] }),
			matchReferenceWidth &&
				sizeFn({
					apply: ({ rects, elements }) => {
						elements.floating.style.width = `${rects.reference.width}px`;
					},
				}),
			showArrow && arrowFn({ element: arrowRef, padding: ARROW_PADDING[size] }), // eslint-disable-line react-hooks/refs
		],
	});
	const { setPositionReference, domReference } = refs;

	const child = isValidElement(children) && !isFragment(children) ? children : <span>{children}</span>;

	const isRtl = direction === 'rtl';
	const side = getSide(bestPlacement);
	const alignment = getAlignment(bestPlacement);
	const arrowPositions = getArrowPositions(bestPlacement, isRtl, size, refs.reference, refs.floating, middlewareData?.arrow?.x, middlewareData?.arrow?.y);

	const styles = typeof props.styles === 'function' ? props.styles(bestPlacement, side, alignment) : props.styles;
	const classNames = typeof props.classNames === 'function' ? props.classNames(bestPlacement, side, alignment) : props.classNames;
	const rootClass = clsx(followCursor && trigger.includes('hover') && 'pointer-events-none', !offset && !arrow && SIDE_CLASSES[side][size], classNames?.root);
	const arrowClass = clsx(ARROW_SIZE_CLASSES[size], classNames?.arrow);
	const contentClass = clsx(showArrow && CONTENT_SIDE_CLASSES[side][size], classNames?.content);

	const referenceRef = useMemo(() => mergeRefs(child.props.ref, refs.setReference), [child.props.ref, refs.setReference]);

	const { onClick, onFocus, onBlur, onTouchEnd, onTouchStart, onContextMenu, onPointerMove, onPointerEnter, onPointerLeave } = child.props;

	const updateShowPopper = useCallback(
		(show: boolean) => {
			if (!isControlled) setShowPopper(show);
			onShowChange?.(show);
		},
		[isControlled, onShowChange]
	);

	useEffect(() => {
		return () => {
			clearTimeout(hoverTimer.current);
			clearTimeout(touchTimer.current);
		};
	}, []);

	useEffect(() => {
		if (!show) return;

		const handleKeyDown = (event: globalThis.KeyboardEvent) => {
			if (event.key !== 'Escape') return;
			updateShowPopper(false);
		};

		document.addEventListener('keydown', handleKeyDown);

		return () => {
			document.removeEventListener('keydown', handleKeyDown);
		};
	}, [show, updateShowPopper]);

	useEffect(() => {
		if (!show || (!followCursor && !closeOnScroll)) return;

		const handleScroll = () => updateShowPopper(false);

		window.addEventListener('scroll', handleScroll, true);

		return () => {
			window.removeEventListener('scroll', handleScroll, true);
		};
	}, [show, followCursor, closeOnScroll, updateShowPopper]);

	useEffect(() => {
		if (!show) return;

		const handleOutsidePress = (event: globalThis.PointerEvent) => {
			const target = event.target;
			const isNode = target instanceof Node;
			const { current: floating } = refs.floating;
			const { current: reference } = refs.domReference;

			if (isNode && ((reference?.contains(target) && (!trigger.includes('contextMenu') || trigger.includes('click'))) || floating?.contains(target))) return;

			onOuterAction?.(event);
			updateShowPopper(false);
		};

		document.addEventListener('pointerdown', handleOutsidePress);

		return () => {
			document.removeEventListener('pointerdown', handleOutsidePress);
		};
	}, [show, trigger, refs.floating, refs.domReference, onOuterAction, updateShowPopper]);

	const updateFollowCursor = useCallback(
		(value: boolean) => {
			setFollowCursor(value);
			if (value) return;

			setPositionReference(domReference.current);
		},
		[setPositionReference, domReference]
	);

	const handleClick = useCallback(
		(event: MouseEvent) => {
			onClick?.(event);
			if (!trigger.includes('click')) return;
			if (hasNestedPopper(event.target, event.currentTarget)) return updateShowPopper(false);

			updateShowPopper(!show);
			if (show) return;

			setOffset(followCursor ? OFFSET : 0);
			setPositionReference(
				followCursor
					? {
							getBoundingClientRect: () => new DOMRect(event.clientX, event.clientY, 0, 0),
						}
					: domReference.current
			);
		},
		[trigger, show, followCursor, domReference, onClick, updateShowPopper, setPositionReference]
	);

	const handleFocus = useCallback(
		(event: FocusEvent) => {
			onFocus?.(event);
			if (!event.target.matches(':focus-visible') || !trigger.includes('focus')) return;

			setOffset(0);
			updateShowPopper(true);
			updateFollowCursor(false);
		},
		[trigger, onFocus, updateShowPopper, updateFollowCursor]
	);

	const handleBlur = useCallback(
		(event: FocusEvent) => {
			onBlur?.(event);
			if (!trigger.includes('focus')) return;

			updateShowPopper(false);
			updateFollowCursor(followCursorProp && trigger.includes('hover'));
		},
		[trigger, followCursorProp, onBlur, updateShowPopper, updateFollowCursor]
	);

	const handleTouchStart = useCallback(
		(event: TouchEvent) => {
			onTouchStart?.(event);
			if (!trigger.includes('hover')) return;
			if (hasNestedPopper(event.target, event.currentTarget)) return updateShowPopper(false);

			if (!touchDelay) {
				setOffset(0);
				updateShowPopper(true);
				setPositionReference(domReference.current);
				return;
			}

			touchTimer.current = setTimeout(() => {
				setOffset(0);
				updateShowPopper(true);
				setPositionReference(domReference.current);
			}, touchDelay);
		},
		[trigger, touchDelay, domReference, onTouchStart, updateShowPopper, setPositionReference]
	);

	const handleTouchEnd = useCallback(
		(event: TouchEvent) => {
			onTouchEnd?.(event);
			if (!trigger.includes('hover')) return;

			clearTimeout(touchTimer.current);
		},
		[trigger, onTouchEnd]
	);

	const handleContextMenu = useCallback(
		(event: MouseEvent) => {
			onContextMenu?.(event);
			if (!trigger.includes('contextMenu') || hasNestedPopper(event.target, event.currentTarget)) return;

			event.preventDefault();
			setOffset(OFFSET);
			updateShowPopper(true);
			setPositionReference({
				getBoundingClientRect: () => new DOMRect(event.clientX, event.clientY, 0, 0),
			});
		},
		[trigger, onContextMenu, updateShowPopper, setPositionReference]
	);

	const handlePopperPointerEnter = useCallback(
		(event: PointerEvent) => {
			if (event.pointerType === 'touch' || !trigger.includes('hover') || hasNestedPopper(event.target, event.currentTarget)) return;

			isHovered.current = true;
			if (!hoverDelay) {
				updateShowPopper(true);
				setOffset(followCursor ? OFFSET : 0);
				return;
			}

			hoverTimer.current = setTimeout(() => {
				updateShowPopper(true);
				setOffset(followCursor ? OFFSET : 0);
			}, hoverDelay);
		},
		[trigger, followCursor, hoverDelay, updateShowPopper]
	);

	const handlePointerEnter = useCallback(
		(event: PointerEvent) => {
			onPointerEnter?.(event);
			handlePopperPointerEnter(event);
		},
		[onPointerEnter, handlePopperPointerEnter]
	);

	const handlePopperPointerLeave = useCallback(
		(event: PointerEvent) => {
			if (event.pointerType === 'touch' || !trigger.includes('hover')) return;

			const element = event.relatedTarget;
			const isNode = element instanceof Node;
			const { current: floating } = refs.floating;
			const { current: reference } = refs.domReference;
			if (isNode && (reference?.contains(element) || floating?.contains(element))) return;

			isHovered.current = false;
			updateShowPopper(false);
			clearTimeout(hoverTimer.current);
			updateFollowCursor(followCursorProp && trigger.includes('hover'));
		},
		[trigger, refs.floating, refs.domReference, followCursorProp, updateShowPopper, updateFollowCursor]
	);

	const handlePointerLeave = useCallback(
		(event: PointerEvent) => {
			onPointerLeave?.(event);
			handlePopperPointerLeave(event);
		},
		[onPointerLeave, handlePopperPointerLeave]
	);

	const handlePointerMove = useCallback(
		(event: PointerEvent) => {
			onPointerMove?.(event);
			if (event.pointerType === 'touch' || !trigger.includes('hover')) return;

			const hasNested = hasNestedPopper(event.target, event.currentTarget);
			if (isHovered.current && hasNested) {
				handlePopperPointerLeave(event);
			} else if (!isHovered.current && !hasNested) {
				handlePopperPointerEnter(event);
			}

			if (!followCursor) return;
			if (frame.current !== null) {
				cancelAnimationFrame(frame.current);
			}

			frame.current = requestAnimationFrame(() => {
				setPositionReference({
					getBoundingClientRect: () => new DOMRect(event.clientX, event.clientY, 0, 0),
				});
			});
		},
		[trigger, followCursor, onPointerMove, setPositionReference, handlePopperPointerLeave, handlePopperPointerEnter]
	);

	return (
		<>
			{cloneElement(
				child,
				/* eslint-disable-next-line react-hooks/refs */
				{
					ref: referenceRef,
					onBlur: handleBlur,
					onFocus: handleFocus,
					onClick: handleClick,
					onTouchEnd: handleTouchEnd,
					onTouchStart: handleTouchStart,
					onContextMenu: handleContextMenu,
					onPointerMove: handlePointerMove,
					onPointerEnter: handlePointerEnter,
					onPointerLeave: handlePointerLeave,
					...(isRenderable(content) ? { [REFERENCE_ATTRIBUTE]: true } : {}),
				},
				child.props.children
			)}
			{show && isRenderable(content) && (
				<FloatingPortal preserveTabOrder id={containerId}>
					<div
						role={role}
						className={rootClass}
						ref={refs.setFloating}
						data-placement={bestPlacement}
						onPointerLeave={handlePopperPointerLeave}
						style={{ ...floatingStyles, ...styles?.root }}
						{...{ [FLOATING_ATTRIBUTE]: true }}
					>
						{showArrow && (
							<div
								ref={arrowRef}
								className={arrowClass}
								style={{
									...arrowPositions,
									position: 'absolute',
									...styles?.arrow,
								}}
							>
								<svg viewBox='0 0 24 24' className={ARROW_SIDE_CLASSES[side]} fill='currentColor' aria-hidden='true'>
									<path d='m24 18-12-12-12 12z' />
								</svg>
							</div>
						)}
						<div className={contentClass} style={styles?.content}>
							{content}
						</div>
					</div>
				</FloatingPortal>
			)}
		</>
	);
};

export default memo(Popper);
