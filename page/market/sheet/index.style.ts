import { child, color, columnGap, cursor, display, flexShrink, fontSize, fontWeight, fr, gap, gridTemplateColumns, justifyContent, marginBottom, minMax, minWidth, opacity, overflow, paddingBlock, rem, repeat, rowGap, textAlign, textOverflow, whiteSpace } from "@acryps/style";
import { pageGutter, positiveColor, negativeColor } from "../../index.style";

export const sheetStyle = () => child('ui-sheet',
	display('block'),

	child('ui-title',
		display('block'),
		marginBottom(pageGutter),

		fontSize(rem(2))
	),

	child('ui-list',
		display('grid'),
		gridTemplateColumns(repeat('auto-fill', minMax(rem(20), fr(1)))),

		columnGap(pageGutter.multiply(2)),
		rowGap(rem(0.15)),

		child('ui-item',
			display('flex'),
			justifyContent('space-between'),
			gap(pageGutter.divide(2)),

			minWidth(0),

			paddingBlock(rem(0.1)),

			cursor('pointer'),

			child('ui-label',
				display('flex'),
				gap(rem(0.4)),

				minWidth(0),
				overflow('hidden'),

				child('ui-name',
					minWidth(0),

					overflow('hidden'),
					textOverflow('ellipsis'),
					whiteSpace('nowrap'),
					fontWeight('bold')
				),

				child('ui-unit',
					flexShrink(0),

					fontSize(rem(0.8)),
					opacity(0.5)
				)
			),

			child('ui-value',
				display('flex'),
				flexShrink(0),
				gap(rem(0.4)),

				child('ui-price',
					flexShrink(0),
					minWidth(rem(4.5)),

					textAlign('right'),

					child('ui-precise',
						opacity(0.5)
					)
				),

				child('ui-change',
					flexShrink(0),
					minWidth(rem(3.2)),

					textAlign('right')
				)
					.attribute('ui-direction', 'up', color(positiveColor))
					.attribute('ui-direction', 'down', color(negativeColor))
			)
		)
	)
);
