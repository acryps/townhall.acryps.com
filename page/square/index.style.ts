import { alignItems, border, borderBottom, child, columnGap, display, fontSize, fontWeight, height, imageRendering, marginBottom, marginInline, marginLeft, marginTop, objectFit, objectPosition, opacity, padding, percentage, px, rem, vh, width } from "@acryps/style";
import { boxed } from "../shared/boxed.style";
import { pageGutter } from "../index.style";
import { fieldStyle } from "../shared/field.style";
import { buttonStyle } from "../shared/index.style";
import { tabsStyle } from "../shared/tabs/index.style";

export const squareStyle = () => child('ui-square',
	boxed(),

	fieldStyle(),

	tabsStyle(
		child('ui-general',
			child('ui-map-container',
				width(percentage(100).add(pageGutter.multiply(2))),
				height(vh(30)),

				marginInline(pageGutter.invert()),
				marginTop(pageGutter)
			),

			child('ui-boundaries',
				display('block'),
				marginBottom(rem(2)),

				border(px(1), 'solid', 'currentColor'),

				child('ui-hint',
					display('block'),
					padding(pageGutter),

					fontSize(rem(0.8))
				),

				child('ui-boundary',
					display('flex'),
					padding(pageGutter),

					borderBottom(px(1), 'dotted', 'currentColor'),
					opacity(0.5),

					child('ui-name',
						display('block'),
						marginBottom(rem(0.25))
					),

					child('canvas',
						marginLeft('auto'),
						width(rem(8)),
						height(rem(2)),
						objectFit('contain'),

						imageRendering('pixelated')
					)
				)
					.attribute('ui-active',
						opacity(1),

						child('canvas',
							height(rem(5))
						)
					),

				child('ui-action',
					display('flex'),
					columnGap(pageGutter),
					alignItems('center'),

					padding(pageGutter)
				)
			),

			child('ui-actions',
				child('ui-action',
					marginTop(rem(1)),

					buttonStyle()
				)
			)
		),

		child('ui-fill-history',
			child('ui-hint',
				display('block'),
				marginBottom(rem(1)),

				fontSize(rem(0.8))
			),

			child('ui-fills',
				display('block'),

				border(px(1), 'solid', 'currentColor'),

				child('ui-fill',
					display('flex'),
					padding(pageGutter),

					borderBottom(px(1), 'dotted', 'currentColor'),
					opacity(0.5),

					child('ui-detail',
						child('ui-comment',
							display('block'),
							marginBottom(rem(0.25)),

							fontWeight('bold')
						),

						child('ui-area',
							display('block')
						)
					),

					child('canvas',
						marginLeft('auto'),
						height(rem(5)),
						width(rem(8)),

						objectFit('contain'),
						objectPosition('right'),
						imageRendering('pixelated')
					)
				)
					.attribute('ui-active',
						opacity(1)
					)
			)
		)
	)
);
