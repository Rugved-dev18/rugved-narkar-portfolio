import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import PerformanceHint from "./PerformanceHint";
import { getInitialReducedMotion } from "./ReducedMotionToggle";

beforeEach(() => {
  vi.useFakeTimers();
  localStorage.clear();
  document.documentElement.removeAttribute("data-reduced-motion");
  vi.stubGlobal("matchMedia", vi.fn(() => ({ matches: false })));
});
afterEach(() => { cleanup(); vi.useRealTimers(); vi.unstubAllGlobals(); });

describe("performance guidance", () => {
  it("keeps motion enabled for new viewers without an accessibility preference", () => {
    expect(getInitialReducedMotion()).toBe(false);
  });
  it("shows guidance and remembers dismissal", () => {
    const view = render(<PerformanceHint />);
    act(() => { vi.advanceTimersByTime(1800); });
    expect(screen.getByRole("status")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Dismiss performance tip" }));
    expect(localStorage.getItem("perf-hint-dismissed")).toBe("true");
    view.unmount();
    render(<PerformanceHint />);
    act(() => { vi.advanceTimersByTime(1800); });
    expect(screen.queryByRole("status")).toBeNull();
  });
  it("does not prompt viewers who already chose reduced motion", () => {
    localStorage.setItem("reduced-motion", "true");
    render(<PerformanceHint />);
    act(() => { vi.advanceTimersByTime(1800); });
    expect(screen.queryByRole("status")).toBeNull();
  });
});