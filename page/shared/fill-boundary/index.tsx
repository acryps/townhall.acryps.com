import { Component } from "@acryps/page";
import { PackedPointArray, Point } from "../../../interface/point";
import { Shape } from "../../../interface/shape";
import { Hex } from "@acryps/style";
import { negativeColor, neutralColor, positiveColor } from "../../index.style";

// same green/red/grey diff rendering as `BoundaryComponent`, generalized to a set of shapes - a
// filled version can be made up of several disconnected plots, unlike a plot/street/square boundary
// which is always a single polygon
export class FillBoundaryComponent extends Component {
	points: Point[];
	previousPoints: Point[];

	constructor(
		private shapes: PackedPointArray[],
		private previousShapes: PackedPointArray[] = []
	) {
		super();

		this.points = shapes.flatMap(shape => Point.unpack(shape));
		this.previousPoints = previousShapes.flatMap(shape => Point.unpack(shape));
	}

	render() {
		const canvas = document.createElement('canvas');

		const bounds = Point.bounds([...this.points, ...this.previousPoints]);
		const topLeft = new Point(bounds.x.min, bounds.y.min);

		canvas.width = bounds.width + 1;
		canvas.height = bounds.height + 1;

		const context = canvas.getContext('2d');

		requestAnimationFrame(async () => {
			if (this.previousShapes.length) {
				const base = await this.renderShapes(context, this.shapes, topLeft, neutralColor);
				const added = await this.renderShapes(context, this.shapes, topLeft, positiveColor);
				const removed = await this.renderShapes(context, this.previousShapes, topLeft, negativeColor);

				context.drawImage(removed, 0, 0);

				context.globalCompositeOperation = 'source-atop';
				context.drawImage(base, 0, 0);

				context.globalCompositeOperation = 'destination-over';
				context.drawImage(added, 0, 0);
			} else {
				await this.renderShapes(context, this.shapes, topLeft, positiveColor);
			}
		});

		return canvas;
	}

	private renderShapes(context: CanvasRenderingContext2D, shapes: PackedPointArray[], topLeft: Point, color: Hex) {
		context.clearRect(0, 0, context.canvas.width, context.canvas.height);

		for (let shape of shapes) {
			Shape.render({
				bounds: shape,
				stroke: color.toValueString(),
				fill: color.toValueString()
			}, topLeft, context);
		}

		const image = new Image();

		return new Promise<HTMLImageElement>(async done => {
			image.onload = () => done(image);

			image.src = context.canvas.toDataURL();
		});
	}
}
