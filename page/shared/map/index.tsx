import { Component } from "@acryps/page";
import { Point } from "../../../interface/point";
import { MapLayer } from "./layer";
import { labelX, labelY, mapOverdraw, mapPixelHeight, mapPixelWidth, mapPositionX, mapPositionY, mapSubpixelHeight, mapSubpixelWidth } from "./index.style";
import { baseLayer } from "./layers";
import { mapBaseTileGrid } from "../../../interface/tile";
import { Label } from "./layer/label";
import { BaseMapView } from "./views/base";
import { MapHighlighterView } from "./views/highlight";
import { MapDrawView } from "./views/draw";
import { MapViewContainer } from "./views/container";
import { MapView } from "./views";
import { top } from "@acryps/style";

export class MapComponent extends Component {
	readonly defaultZoom = 4;

	declare rootNode: HTMLElement;

	center: Point;
	cursorColor?: string;

	scale = 0.8;

	// bounds on `scale` itself (not on the rendered resolution) - keeps the reachable zoom range
	// consistent no matter how wide the screen is, instead of the old behaviour where the maximum
	// zoom-out level shrank the wider the viewport got
	readonly minimumScale = 0.01;
	readonly maximumScale = 16;

	// hard safety net on the actual rendered map-pixel resolution, independent of screen size -
	// keeps the number of tiles loaded and pixels drawn bounded on very large / ultra-wide screens
	readonly maximumResolution = 10000;

	// once zoomed out this far, a base map pixel already covers more than one screen pixel - past
	// that point the low level of detail tile (which covers `mapBaseTileGrid` times the area at the
	// same pixel resolution) looks identical, but costs far fewer tile fetches
	readonly lodScale = mapBaseTileGrid;

	width: number;
	height: number;

	subpixelWidth: number;
	subpixelHeight: number;

	base = new BaseMapView(this);
	highlighter: MapHighlighterView;
	drawer: MapDrawView;

	viewContainer: MapViewContainer;

	subpixel = new Point(0, 0);
	pixelSize = 0;

	// triggered when the first render is complete
	initialRenderComplete = false;
	onInitialRenderComplete = () => {};

	layers: MapLayer[] = [
		baseLayer
	];

	labelContainer: HTMLElement = <ui-labels />;

	// centers the map around this point (intially)
	show(center: Point, scale: number) {
		this.center = center.floor().copy(0.5, 0.5);
		this.scale = scale;

		return this;
	}

	// move map to new center
	move(center: Point) {
		this.center = center;

		this.updateLayers();
	}

	// scales map
	zoom(scale: number) {
		this.scale = scale;
		this.resize();

		this.updateScale();
	}

	// highlight an area
	highlight(shape: Point[], close = true) {
		this.highlighter = new MapHighlighterView(this, shape, close);
		this.updateViews();

		this.show(Point.center(shape), this.scale);

		return this;
	}

	// enable drawing mode
	enableDrawing(shape: Point[] = [], closed = true) {
		this.drawer = new MapDrawView(this, shape, closed);
		this.updateViews();

		return this;
	}

	selectPreviousDrawingPoint() {
		this.drawer.selectPrevious();
		this.renderLayers();
	}

	selectNextDrawingPoint() {
		this.drawer.selectNext();
		this.renderLayers();
	}

	insertDrawingPointBefore() {
		this.drawer.insertBefore();
		this.renderLayers();
	}

	insertDrawingPointAfter() {
		this.drawer.insertAfter();
		this.renderLayers();
	}

	deleteFocusedDrawingPoint() {
		this.drawer.deleteFocused();
		this.renderLayers();
	}

	flipDrawingDirection() {
		this.drawer.flip();
		this.renderLayers();
	}

	// pick
	async pick(point: Point) {
		for (let layer of this.layers) {
			if (await layer.pick(point.x, point.y)) {
				return;
			}
		}
	}

	// returns the map as a JPEG!
	// yes not a PNG, because all messengers compress the images
	capture() {
		// scale everyting up to fit the jpeg compression block to get clean sharing
		const jpegCompressionBlock = 8;

		const superscaledCanvas = document.createElement('canvas');
		superscaledCanvas.width = this.width * jpegCompressionBlock;
		superscaledCanvas.height = this.height * jpegCompressionBlock;

		const context = superscaledCanvas.getContext('2d');

		// superscale
		const source = this.base.context.getImageData(0, 0, this.width, this.height);

		for (let sourceX = 0; sourceX < this.width; sourceX++) {
			for (let sourceY = 0; sourceY < this.height; sourceY++) {
				const sourceOffset = (sourceX + sourceY * this.width) * 4;

				context.fillStyle = `rgb(${source.data.slice(sourceOffset, sourceOffset + 3).join(',')})`;
				context.fillRect(sourceX * jpegCompressionBlock, sourceY * jpegCompressionBlock, jpegCompressionBlock, jpegCompressionBlock);
			}
		}

		return new Promise<Blob>(done => superscaledCanvas.toBlob(done, 'image/jpeg'));
	}

	render() {
		this.viewContainer = new MapViewContainer();

		requestAnimationFrame(() => {
			const bounds = this.rootNode.getBoundingClientRect();

			for (let view of this.activeViews) {
				view.prepare(bounds);
			}

			this.updateScale();
		});

		addEventListener('resize', () => {
			if (document.contains(this.base.canvas)) {
				this.updateScale();
			}
		});

		const container = <ui-map-container>
			{this.viewContainer}

			{this.labelContainer}
		</ui-map-container>;

		return container;
	}

	get cursor() {
		return new Point(
			Math.floor(this.center.x),
			Math.floor(this.center.y)
		);
	}

	// convert screen position to map position
	translate(cursor: Point) {
		const boundingBox = this.base.canvas.getBoundingClientRect();
		const offset = cursor.subtract(new Point(boundingBox.x, boundingBox.y));

		const pixel = offset.scale(1 / this.pixelSize);

		const topLeft = new Point(
			this.cursor.x - this.width / 2 - (this.width % 2 ? 0.5 : 0),
			this.cursor.y - this.height / 2 - (this.height % 2 ? 0.5 : 0)
		);

		return pixel.add(topLeft).floor();
	}

	private resize() {
		const boundingBox = this.rootNode.getBoundingClientRect();

		if (this.scale < this.minimumScale) {
			this.scale = this.minimumScale;
		} else if (this.scale > this.maximumScale) {
			this.scale = this.maximumScale;
		}

		this.subpixelWidth = boundingBox.width * this.scale;
		this.subpixelHeight = boundingBox.height * this.scale;

		// only kicks in on very large / ultra-wide screens at a high zoom-out level - shrinks the
		// rendered resolution without touching `scale`, so the requested zoom level is preserved
		if (this.subpixelWidth > this.maximumResolution) {
			const factor = this.maximumResolution / this.subpixelWidth;

			this.subpixelWidth *= factor;
			this.subpixelHeight *= factor;
		}

		this.pixelSize = boundingBox.width / this.subpixelWidth;

		// always render some pixel too much, to compensate the sub pixel offset
		this.subpixelWidth += mapOverdraw;
		this.subpixelHeight += mapOverdraw;

		this.width = Math.floor(this.subpixelWidth);
		this.height = Math.floor(this.subpixelHeight);
	}

	get activeViews(): MapView[] {
		return [
			this.base,
			this.highlighter,
			this.drawer
		].filter(item => item);
	}

	private get activeSubpixelOffsetElements() {
		return [
			...this.activeViews.map(view => view.canvas),
			this.labelContainer,
		];
	}

	private updateViews() {
		if (this.viewContainer) {
			this.viewContainer.update();
			this.updateScale();
		}
	}

	private updateScale() {
		this.resize();

		for (let view of this.activeViews) {
			view.resize();
		}

		for (let element of this.activeSubpixelOffsetElements) {
			element.style.width = `${this.pixelSize * this.width}px`;
			element.style.height = `${this.pixelSize * this.height}px`;
		}

		this.rootNode.style.setProperty(mapPixelWidth.propertyName, this.width.toString());
		this.rootNode.style.setProperty(mapPixelHeight.propertyName, this.height.toString());

		this.rootNode.style.setProperty(mapSubpixelWidth.propertyName, this.subpixelWidth.toString());
		this.rootNode.style.setProperty(mapSubpixelHeight.propertyName, this.subpixelHeight.toString());

		this.resize();
		this.updateLevelOfDetail();
		this.updateLayers();
	}

	// swaps layers for their level-of-detail counterpart (and back) as `scale` crosses `lodScale`
	private updateLevelOfDetail() {
		for (let index = 0; index < this.layers.length; index++) {
			const layer = this.layers[index];

			if (this.scale >= this.lodScale && layer.lod) {
				this.layers[index] = layer.lod;
			} else if (this.scale < this.lodScale && layer.detail) {
				this.layers[index] = layer.detail;
			}
		}
	}

	// updates map content
	updateLayers() {
		// the map may not be mounted yet (e.g. an action starting a drawing synchronously, before the
		// map's own render() has run its first requestAnimationFrame) - that initial render re-applies
		// the current state once the map is actually mounted, so it's safe to skip this update for now
		if (!this.rootNode) {
			return;
		}

		const bounds = this.rootNode.getBoundingClientRect();

		// how much partially visible pixels are on the canvas
		const outboard = new Point(
			bounds.width % this.pixelSize,
			bounds.height % this.pixelSize
		);

		// set subpixel offsets
		//
		// moves map slightly (within one map pixel) to allow for floating-point movement without jitter
		// the map is expanded by one pixel to the bottom right to prevent the bottom pixel from not being rendered
		// everyting is rendered to the top left pixel, which is only partially shown
		this.subpixel = new Point(
			(this.center.x - Math.floor(this.center.x)) * this.pixelSize,
			(this.center.y - Math.floor(this.center.y)) * this.pixelSize
		);

		// source of this not found yet
		const oddOffset = new Point(
			this.width % 2 ? 0.5 : 0,
			this.height % 2 ? 0.5 : 0
		);

		// it does not work in styles as the width/height are relative
		const subpixelX = `${-this.subpixel.x + outboard.x / 2 - mapOverdraw / 2 * this.pixelSize - oddOffset.x * this.pixelSize}px`;
		const subpixelY = `${-this.subpixel.y + outboard.y / 2 - mapOverdraw / 2 * this.pixelSize - oddOffset.y * this.pixelSize}px`;

		for (let element of this.activeSubpixelOffsetElements) {
			element.style.left = subpixelX;
			element.style.top = subpixelY;
		}

		for (let layer of this.layers) {
			layer.update(this.cursor, this.width, this.height).then(() => {
				this.renderLayers();
			});
		}

		this.renderLayers();
	}

	// render layers onto map
	private renderLayers() {
		if (!this.base.context) {
			return;
		}

		// top most pixel offset
		// point 0,0 in canvas converted to map location
		const offset = new Point(
			this.width / 2 + (this.width % 2 ? 0.5 : 0),
			this.height / 2 + (this.height % 2 ? 0.5 : 0)
		);

		const topLeft = this.cursor.subtract(offset);

		// label positions
		this.rootNode.style.setProperty(mapPositionX.propertyName, `${topLeft.x}`);
		this.rootNode.style.setProperty(mapPositionY.propertyName, `${topLeft.y}`);

		const activeViews = this.activeViews;

		for (let view of activeViews) {
			view.render(topLeft);
		}

		this.renderLabels();

		if (this.cursorColor) {
			const topView = activeViews[activeViews.length - 1];

			topView.context.globalCompositeOperation = 'source-over';
			topView.context.fillStyle = this.cursorColor;
			topView.context.fillRect(topLeft.x + offset.x, topLeft.y + offset.y, 1, 1);
		}

		if (!this.initialRenderComplete) {
			this.initialRenderComplete = true;
			this.onInitialRenderComplete();
		}
	}

	private renderLabels() {
		const labels: Label[] = [];

		for (let layer of this.layers) {
			labels.push(...layer.labels);
		}

		for (let label of labels) {
			if (label.visible(this.center, this.width, this.height)) {
				if (!label.rendered) {
					label.rendered = <ui-label style={`
						${labelX.propertyName}: ${label.position.x};
						${labelY.propertyName}: ${label.position.y};
					`}>
						{label.name}
					</ui-label>;
				}

				if (!label.rendered.parentElement) {
					this.labelContainer.append(label.rendered);
				}
			} else if (label.rendered?.parentElement) {
				label.rendered.remove();
			}
		}
	}
}
