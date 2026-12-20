import { memo } from 'react';
import clsx from 'clsx';
import omit from 'lodash/omit';

import Loader from '@/components/feedback/loader';

import { isRenderable } from '@/utils';
import { LINK_ROLE, SIZE_CLASSES, RADIUS_CLASSES, DIMENSION_CLASSES, DEFAULT_LOADING, OMITTED_NATIVE_ANCHOR_PROPS, OMITTED_NATIVE_BUTTON_PROPS } from './button.constant';
import { resolveType, resolveSize, resolveColor, resolveRadius, resolveVariant, resolveIconPlacement, resolveLoadingPlacement, createClickHandler } from './button.utils';

import type { ButtonProps, ButtonContentProps } from './button.types';

const ButtonContent = memo((props: ButtonContentProps) => {
	const { styles, classNames, children, icon, iconPlacement, loading, loadingIcon, loadingPlacement } = props;

	const iconClass = clsx('inline-flex w-[1em] items-center justify-center', { invisible: loading && loadingPlacement === 'center' }, classNames?.icon);
	const contentClass = clsx({ invisible: loading && loadingPlacement === 'center' }, classNames?.content);
	const loadingIconClass = clsx({ absolute: loadingPlacement === 'center' }, 'inline-flex w-[1em] items-center justify-center', classNames?.loadingIcon);

	return (
		<>
			{iconPlacement === 'start' &&
				(loading && loadingPlacement === iconPlacement ? (
					<span className={loadingIconClass} style={styles?.loadingIcon}>
						{loadingIcon ?? <Loader variant='circle' size='inherit' color='current' />}
					</span>
				) : (
					<span className={iconClass} style={styles?.icon}>
						{icon}
					</span>
				))}
			{isRenderable(children) && (
				<span className={contentClass} style={styles?.content}>
					{children}
				</span>
			)}
			{iconPlacement === 'end' &&
				(loading && loadingPlacement === iconPlacement ? (
					<span className={loadingIconClass} style={styles?.loadingIcon}>
						{loadingIcon ?? <Loader variant='circle' size='inherit' color='current' />}
					</span>
				) : (
					<span className={iconClass} style={styles?.icon}>
						{icon}
					</span>
				))}
			{loading && loadingPlacement === 'center' && (
				<span className={loadingIconClass} style={styles?.loadingIcon}>
					{loadingIcon ?? <Loader variant='circle' size='inherit' color='current' />}
				</span>
			)}
		</>
	);
});

const Button = (props: ButtonProps) => {
	const {
		icon,
		title,
		styles,
		disabled,
		children,
		classNames,
		loadingIcon,
		size: sizeProp,
		color: colorProp,
		radius: radiusProp,
		variant: variantProp,
		tabIndex: tabIndexProp,
		loading = DEFAULT_LOADING,
		iconPlacement: iconPlacementProp,
		loadingPlacement: loadingPlacementProp,
		...restProps
	} = props;

	const size = resolveSize(sizeProp);
	const radius = resolveRadius(radiusProp);
	const variant = resolveVariant(variantProp);
	const color = resolveColor(colorProp, variant);
	const tabIndex = disabled || loading ? -1 : tabIndexProp || 0;
	const iconPlacement = icon ? resolveIconPlacement(iconPlacementProp) : undefined;
	const loadingPlacement = resolveLoadingPlacement(loadingPlacementProp, icon, iconPlacement);

	const dimensionGroup = isRenderable(children) ? 'labeled' : 'iconOnly';
	const ariaLabel = restProps['aria-label'] ?? (dimensionGroup === 'iconOnly' ? title : undefined);

	const rootClass = clsx(
		`ts-btn ts-btn-${variant} ts-btn-${variant}-${color} relative flex items-center justify-center`,
		RADIUS_CLASSES[radius],
		variant !== 'link' && DIMENSION_CLASSES[dimensionGroup][size],
		SIZE_CLASSES[size],
		classNames?.root,
		{ loading, disabled: restProps.href !== undefined && disabled }
	);

	if (restProps.href !== undefined) {
		const { ref, rel, type, href, onClick, target, download, referrerPolicy } = restProps;

		const handleClick = createClickHandler(disabled || loading, onClick);

		return (
			<a
				{...omit(restProps, OMITTED_NATIVE_ANCHOR_PROPS)}
				ref={ref}
				rel={rel}
				type={type}
				title={title}
				target={target}
				tabIndex={tabIndex}
				aria-busy={loading}
				style={styles?.root}
				onClick={handleClick}
				className={rootClass}
				aria-label={ariaLabel}
				referrerPolicy={referrerPolicy}
				aria-disabled={disabled || loading}
				download={download === true ? '' : download}
				href={disabled || loading ? undefined : href}
				role={disabled || loading ? LINK_ROLE : undefined}
			>
				<ButtonContent
					icon={icon}
					styles={styles}
					loading={loading}
					classNames={classNames}
					loadingIcon={loadingIcon}
					iconPlacement={iconPlacement}
					loadingPlacement={loadingPlacement}
				>
					{children}
				</ButtonContent>
			</a>
		);
	}

	const { ref, name, onClick, type: typeProp } = restProps;

	const type = resolveType(typeProp);
	const handleClick = createClickHandler(disabled || loading, onClick);

	return (
		<button
			{...omit(restProps, OMITTED_NATIVE_BUTTON_PROPS)}
			ref={ref}
			name={name}
			type={type}
			title={title}
			disabled={disabled}
			tabIndex={tabIndex}
			aria-busy={loading}
			style={styles?.root}
			onClick={handleClick}
			className={rootClass}
			aria-label={ariaLabel}
		>
			<ButtonContent
				icon={icon}
				styles={styles}
				loading={loading}
				classNames={classNames}
				loadingIcon={loadingIcon}
				iconPlacement={iconPlacement}
				loadingPlacement={loadingPlacement}
			>
				{children}
			</ButtonContent>
		</button>
	);
};

export default memo(Button);
