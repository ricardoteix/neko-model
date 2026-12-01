export const MIN_ZOOM = 0.2;
export const MAX_ZOOM = 2.5;
export const WHEEL_ZOOM_STEP = 0.08;
export const BUTTON_ZOOM_STEP = 0.1;

export interface ZoomAtPointParams {
  currentZoom: number;
  panX: number;
  panY: number;
  targetZoom: number;
  pivotX: number;
  pivotY: number;
  minZoom?: number;
  maxZoom?: number;
}

export interface ViewportTransformState {
  zoom: number;
  panX: number;
  panY: number;
}

/**
 * Computes the new zoom and pan translation so that the world coordinate currently
 * under `(pivotX, pivotY)` in the parent SVG coordinate space remains stationary.
 */
export function computeZoomAtPoint(params: ZoomAtPointParams): ViewportTransformState {
  const minZoom = params.minZoom ?? MIN_ZOOM;
  const maxZoom = params.maxZoom ?? MAX_ZOOM;

  const clamped = Math.min(maxZoom, Math.max(minZoom, params.targetZoom));
  // Round to 4 decimals to eliminate floating-point drift from repeated linear steps
  const nextZoom = Math.round(clamped * 10000) / 10000;

  if (nextZoom === params.currentZoom || params.currentZoom <= 0) {
    return {
      zoom: params.currentZoom,
      panX: params.panX,
      panY: params.panY
    };
  }

  const ratio = nextZoom / params.currentZoom;
  const nextPanX = params.pivotX - (params.pivotX - params.panX) * ratio;
  const nextPanY = params.pivotY - (params.pivotY - params.panY) * ratio;

  return {
    zoom: nextZoom,
    panX: nextPanX,
    panY: nextPanY
  };
}

/**
 * Formats a zoom scale factor as an integer percentage string (e.g., 1.0 -> "100%").
 */
export function formatZoomPercent(zoom: number): string {
  return `${Math.round(zoom * 100)}%`;
}
