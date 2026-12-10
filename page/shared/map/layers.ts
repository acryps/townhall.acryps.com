import { mapBaseBigTileSize, mapBaseTileSize } from "../../../interface/tile";
import { MapLayer } from "./layer/index";

export const baseLayer = MapLayer.fromTileSource((x, y) => `/tile/base/day/${x}/${y}`, mapBaseTileSize, 'source-over');
export const nightLayer = MapLayer.fromTileSource((x, y) => `/tile/base/night/${x}/${y}`, mapBaseTileSize, 'source-over');

// low level of detail counterparts - same content, downsampled onto a bigger area so zooming out
// further doesn't require fetching more tiles (see MapComponent's level-of-detail threshold)
export const baseLayerLOD = MapLayer.fromTileSource((x, y) => `/tile/base-lod/day/${x}/${y}`, mapBaseBigTileSize, 'source-over');
export const nightLayerLOD = MapLayer.fromTileSource((x, y) => `/tile/base-lod/night/${x}/${y}`, mapBaseBigTileSize, 'source-over');

baseLayer.withLOD(baseLayerLOD);
nightLayer.withLOD(nightLayerLOD);

export const timeMachineLayer = (date: Date) => MapLayer.fromTileSource((x, y) => `/tile/time-machine/${x}/${y}/${+date}`, 250, 'source-over');

export const propertyLayer = MapLayer.fromShapeSource((x, y) => `/tile/property/${x}/${y}`, 500, 'source-over', true);
export const propertyOwnershipLayer = MapLayer.fromShapeSource((x, y) => `/tile/property-ownership/${x}/${y}`, 500, 'source-over', true);
export const boroughLayer = MapLayer.fromShapeSource((x, y) => `/tile/borough/${x}/${y}`, 500, 'source-over', true);
export const propertyUsageLayer = MapLayer.fromShapeSource((x, y) => `/tile/usage/${x}/${y}`, 500, 'source-over', true);

// includes squares (drawn darker, with a centered name label) - they're part of the same tile
export const streetLayer = MapLayer.fromTileSource((x, y) => `/tile/street/${x}/${y}`, 500, 'source-over', (x, y) => `/pick/street/${x}/${y}`);
export const streetBoundaryLayer = MapLayer.fromTileSource((x, y) => `/tile/street/${x}/${y}/boundary`, 500, 'source-over', (x, y) => `/pick/street/${x}/${y}`);

export const waterLayer = MapLayer.fromTileSource((x, y) => `/tile/water-body/${x}/${y}`, 500, 'source-over', (x, y) => `/pick/water-body/${x}/${y}`);
export const waterBoundaryLayer = MapLayer.fromTileSource((x, y) => `/tile/water-body/${x}/${y}/boundary`, 500, 'source-over', (x, y) => `/pick/water-body/${x}/${y}`);

export const trainRoutesLayer = MapLayer.fromShapeSource((x, y) => `/tile/train-routes/${x}/${y}`, 500, 'source-over');
export const trainRouteLayer = (code: string) => MapLayer.fromShapeSource((x, y) => `/tile/train-route/${code}/${x}/${y}`, 500, 'source-over');
export const trafficLayer = MapLayer.fromShapeSource((x, y) => `/tile/traffic/${x}/${y}`, 500, 'source-over', true);

export const planLayer = (tag: string) => MapLayer.fromShapeSource((x, y) => `/tile/plan/${tag}/${x}/${y}`, 500, 'source-over');

export const blockTouchesHeatmapLayer = MapLayer.fromTileSource((x, y) => `/tile/block-touches/${x}/${y}`, 112, 'color');
export const propertyValueHeatmapLayer = MapLayer.fromTileSource((x, y) => `/tile/property-value/${x}/${y}`, 200, 'color');
