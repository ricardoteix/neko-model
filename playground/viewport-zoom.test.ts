import { describe, it, expect } from "vitest";
import {
  MIN_ZOOM,
  MAX_ZOOM,
  WHEEL_ZOOM_STEP,
  BUTTON_ZOOM_STEP,
  computeZoomAtPoint,
  formatZoomPercent
} from "./viewport-zoom";

describe("Viewport Zoom Math (computeZoomAtPoint)", () => {
  it("keeps the world point under the cursor stationary when zooming in and out", () => {
    const pivotX = 420;
    const pivotY = 280;
    let state = { zoom: 1.0, panX: 35, panY: -20 };

    const worldBeforeX = (pivotX - state.panX) / state.zoom;
    const worldBeforeY = (pivotY - state.panY) / state.zoom;

    // Repeated zoom-in via linear wheel steps
    for (let i = 0; i < 6; i++) {
      state = computeZoomAtPoint({
        currentZoom: state.zoom,
        panX: state.panX,
        panY: state.panY,
        targetZoom: state.zoom + WHEEL_ZOOM_STEP,
        pivotX,
        pivotY
      });
      const worldAfterX = (pivotX - state.panX) / state.zoom;
      const worldAfterY = (pivotY - state.panY) / state.zoom;
      expect(worldAfterX).toBeCloseTo(worldBeforeX, 6);
      expect(worldAfterY).toBeCloseTo(worldBeforeY, 6);
    }

    // Repeated zoom-out past 1.0 down to 0.28
    for (let i = 0; i < 15; i++) {
      state = computeZoomAtPoint({
        currentZoom: state.zoom,
        panX: state.panX,
        panY: state.panY,
        targetZoom: state.zoom - WHEEL_ZOOM_STEP,
        pivotX,
        pivotY
      });
      const worldAfterX = (pivotX - state.panX) / state.zoom;
      const worldAfterY = (pivotY - state.panY) / state.zoom;
      expect(worldAfterX).toBeCloseTo(worldBeforeX, 6);
      expect(worldAfterY).toBeCloseTo(worldBeforeY, 6);
    }
  });

  it("supports zooming out down to 20% (MIN_ZOOM = 0.2) and clamps max at 250% (MAX_ZOOM = 2.5)", () => {
    expect(MIN_ZOOM).toBe(0.2);
    expect(MAX_ZOOM).toBe(2.5);

    const minRes = computeZoomAtPoint({
      currentZoom: 0.3,
      panX: 0,
      panY: 0,
      targetZoom: 0.05,
      pivotX: 300,
      pivotY: 200
    });
    expect(minRes.zoom).toBe(0.2);

    const maxRes = computeZoomAtPoint({
      currentZoom: 2.4,
      panX: 0,
      panY: 0,
      targetZoom: 3.0,
      pivotX: 300,
      pivotY: 200
    });
    expect(maxRes.zoom).toBe(2.5);
  });

  it("does not drift panX or panY when already at min or max zoom bounds", () => {
    const atMin = computeZoomAtPoint({
      currentZoom: MIN_ZOOM,
      panX: 120,
      panY: -45,
      targetZoom: MIN_ZOOM - WHEEL_ZOOM_STEP,
      pivotX: 500,
      pivotY: 400
    });
    expect(atMin).toEqual({ zoom: MIN_ZOOM, panX: 120, panY: -45 });

    const atMax = computeZoomAtPoint({
      currentZoom: MAX_ZOOM,
      panX: -80,
      panY: 60,
      targetZoom: MAX_ZOOM + WHEEL_ZOOM_STEP,
      pivotX: 500,
      pivotY: 400
    });
    expect(atMax).toEqual({ zoom: MAX_ZOOM, panX: -80, panY: 60 });
  });

  it("returns cleanly to 1.0 without floating-point drift on symmetric linear button steps", () => {
    let state = { zoom: 1.0, panX: 0, panY: 0 };
    for (let i = 0; i < 5; i++) {
      state = computeZoomAtPoint({
        currentZoom: state.zoom,
        panX: state.panX,
        panY: state.panY,
        targetZoom: state.zoom + BUTTON_ZOOM_STEP,
        pivotX: 500,
        pivotY: 350
      });
    }
    expect(state.zoom).toBe(1.5);

    for (let i = 0; i < 5; i++) {
      state = computeZoomAtPoint({
        currentZoom: state.zoom,
        panX: state.panX,
        panY: state.panY,
        targetZoom: state.zoom - BUTTON_ZOOM_STEP,
        pivotX: 500,
        pivotY: 350
      });
    }
    expect(state.zoom).toBe(1.0);
    expect(state.panX).toBeCloseTo(0, 6);
    expect(state.panY).toBeCloseTo(0, 6);
  });

  it("formats zoom factors as rounded percentage labels", () => {
    expect(formatZoomPercent(0.2)).toBe("20%");
    expect(formatZoomPercent(0.92)).toBe("92%");
    expect(formatZoomPercent(1.0)).toBe("100%");
    expect(formatZoomPercent(1.08)).toBe("108%");
    expect(formatZoomPercent(2.5)).toBe("250%");
  });
});
