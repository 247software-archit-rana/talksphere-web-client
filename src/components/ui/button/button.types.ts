import type { ReactNode, MouseEvent, Ref, CSSProperties, HTMLAttributeAnchorTarget, HTMLAttributeReferrerPolicy, ComponentPropsWithoutRef } from 'react';

import type { Size } from '@/types';
import type {
	VALID_TYPES,
	VALID_COLORS,
	VALID_RADIUSES,
	VALID_VARIANTS,
	VALID_ICON_PLACEMENTS,
	VALID_LOADING_PLACEMENTS,
	OMITTED_NATIVE_BUTTON_PROPS,
	OMITTED_NATIVE_ANCHOR_PROPS,
} from './button.constant';

export type ButtonType = (typeof VALID_TYPES)[number];
export type ButtonColor = (typeof VALID_COLORS)[number];
export type ButtonRadius = (typeof VALID_RADIUSES)[number];
export type ButtonVariant = (typeof VALID_VARIANTS)[number];
export type ButtonIconPlacement = (typeof VALID_ICON_PLACEMENTS)[number];
export type ButtonLoadingPlacement = (typeof VALID_LOADING_PLACEMENTS)[number];

export type LinkButtonRef = Ref<HTMLAnchorElement>;
export type ButtonRef = Ref<HTMLButtonElement>;

type NativeAnchorProps = Omit<ComponentPropsWithoutRef<'a'>, (typeof OMITTED_NATIVE_ANCHOR_PROPS)[number]>;
type NativeButtonProps = Omit<ComponentPropsWithoutRef<'button'>, (typeof OMITTED_NATIVE_BUTTON_PROPS)[number]>;

interface StyleSlots<T> {
	/** Root wrapper element */
	root?: T;
	/** Icon wrapper element */
	icon?: T;
	/** Content wrapper element */
	content?: T;
	/** Loading icon wrapper element */
	loadingIcon?: T;
}

type ButtonIconProps =
	| ({
			/**
			 * Element to show as the button's icon. Can
			 * be used alone for an icon only button or
			 * together with a label.
			 */
			icon: ReactNode;
	  } & (
			| {
					/**
					 * Controls where icon appears.
					 */
					iconPlacement?: Extract<ButtonIconPlacement, 'start'>;
					/**
					 * Controls where the loading icon appears.
					 *
					 * @default `'center'`
					 */
					loadingPlacement?: Extract<ButtonLoadingPlacement, 'center' | 'start'>;
			  }
			| {
					/**
					 * Controls where icon appears.
					 */
					iconPlacement: Extract<ButtonIconPlacement, 'end'>;
					/**
					 * Controls where the loading icon appears.
					 *
					 * @default `'center'`
					 */
					loadingPlacement?: Extract<ButtonLoadingPlacement, 'center' | 'end'>;
			  }
	  ))
	| {
			icon?: never;
			iconPlacement?: never;
			/**
			 * Controls where the loading icon appears.
			 *
			 * @default `'center'`
			 */
			loadingPlacement?: Extract<ButtonLoadingPlacement, 'center'>;
	  };

type CommonButtonProps = {
	/**
	 * Controls the size of the button — `'sm'`, `'md'` or `'lg'`.
	 *
	 * @default `'md'`
	 */
	size?: Size;
	/**
	 * Tooltip text shown when hovering over the button.
	 */
	title?: string;
	/**
	 * Controls whether the button is in loading state.
	 * When `true`, the loading icon is shown and the
	 * button can't be clicked or focused.
	 *
	 * @default `false`
	 */
	loading?: boolean;
	/**
	 * Controls the button's keyboard tab order.
	 */
	tabIndex?: number;
	/**
	 * Controls whether the button can be interacted with.
	 * when `true` the button is greyed out and can't be
	 * clicked or focused.
	 *
	 * @default `false`
	 */
	disabled?: boolean;
	/**
	 * Controls the roundness of the corners — `'none'` for
	 * sharp corners, `'sm'`, `'md'` or `'lg'` for increasing
	 * roundness, and `'full'` for a pill or circle shape.
	 *
	 * @default `'md'`
	 */
	radius?: ButtonRadius;
	/**
	 * Controls the color of the button — `'default'` for the
	 * standard theme color, `'primary'` for the brand color,
	 * or one of the status colors.
	 *
	 * @default `'primary'` when `variant` is `'solid'`, otherwise `'default'`
	 */
	color?: ButtonColor;
	children?: ReactNode;
	/**
	 * Controls the visual style of the button — `'solid'`
	 * for primary actions, `'outlined'` or `'dashed'` for
	 * secondary ones, and `'text'` or `'link'` for
	 * low-emphasis actions.
	 *
	 * @default `'solid'`
	 */
	variant?: ButtonVariant;
	/**
	 * Custom element to show as the loading icon.
	 * Uses the default loader when not provided.
	 *
	 * @default `<Loader variant='circle' />`
	 */
	loadingIcon?: ReactNode;
	/**
	 * Custom classes you can add to the component's style
	 * slots. Appended after the component's own classes.
	 */
	classNames?: StyleSlots<string>;
	/**
	 * Custom styles you can add to the component's style slots.
	 * Applied inline, so they override the component's own.
	 */
	styles?: StyleSlots<CSSProperties>;
};

type LinkButtonProps = CommonButtonProps &
	ButtonIconProps &
	NativeAnchorProps & {
		/**
		 * URL to navigate to when clicked. When provided, the
		 * button renders as an `<a>` element instead of a
		 * `<button>`.
		 */
		href: string;
		/**
		 * The relationship of the linked URL as
		 * space-separated link types.
		 */
		rel?: string;
		/**
		 * Hints at the linked URL's format with
		 * a MIME type.
		 */
		type?: string;
		/**
		 * Ref forwarded to the underlying `<a>` element.
		 */
		ref?: LinkButtonRef;
		/**
		 * Specifies whether to download the linked resource and
		 * optionally sets its filename.
		 */
		download?: string | boolean;
		/**
		 * Where to open the URL provided by `href` prop. Accepts
		 * all the value supported by the native `<a>` `target` attribute.
		 */
		target?: HTMLAttributeAnchorTarget;
		/**
		 * Referrer policy for the URL provided by `href` prop. Accepts
		 * all the value supported by the native `<a>` `referrerPolicy`
		 * attribute.
		 */
		referrerPolicy?: HTMLAttributeReferrerPolicy;
		/**
		 * Called when the button is clicked and is not
		 * disabled or in a loading state.
		 *
		 * @param event - The mouse event from the click
		 */
		onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;

		name?: never;
	};

type RegularButtonProps = CommonButtonProps &
	ButtonIconProps &
	NativeButtonProps & {
		/**
		 * The name of the button.
		 */
		name?: string;
		/**
		 * Ref forwarded to the underlying `<button>` element.
		 */
		ref?: ButtonRef;
		/**
		 * Controls the native type of the button — `'submit'`
		 * to submit a form, `'reset'` to reset it, and
		 * `'button'` for everything else.
		 *
		 * @default `'button'`
		 */
		type?: ButtonType;
		/**
		 * Called when the button is clicked and is not
		 * disabled or in a loading state.
		 *
		 * @param event - The mouse event from the click
		 */
		onClick?: (event: MouseEvent<HTMLButtonElement>) => void;

		rel?: never;
		href?: never;
		target?: never;
		download?: never;
		referrerPolicy?: never;
	};

export type ButtonProps = RegularButtonProps | LinkButtonProps;
export type ButtonContentProps = Required<Pick<ButtonProps, 'loading' | 'loadingPlacement'>> &
	Pick<ButtonProps, 'styles' | 'classNames' | 'loadingIcon' | 'icon' | 'children'> & {
		iconPlacement?: ButtonIconPlacement;
	};
