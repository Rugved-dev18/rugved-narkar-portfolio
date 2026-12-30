import { useEffect, useState } from "react";
import { getInitialReducedMotion } from "./ReducedMotionToggle";
import { Button } from "./ui/button";

const STORAGE_KEY = "perf-hint-dismissed";
const SHOW_DELAY_MS = 1800;

const PerformanceHint = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = localStorage.getItem(STORAGE_KEY) === "true";
    } catch {}

    // Visitors who already run reduced motion don't need the hint.
    if (dismissed || getInitialReducedMotion()) return;

    const showTimer = window.setTimeout(() => {
      if (!document.documentElement.hasAttribute("data-reduced-motion")) setVisible(true);
    }, SHOW_DELAY_MS);
    const observer = new MutationObserver(() => {
      if (document.documentElement.hasAttribute("data-reduced-motion")) setVisible(false);
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-reduced-motion"] });

    return () => {
      window.clearTimeout(showTimer);
      observer.disconnect();
    };
  }, []);

  const dismiss = () => {
    setVisible(false);
    try {
      localStorage.setItem(STORAGE_KEY, "true");
    } catch {}
  };

  if (!visible) return null;

  return (
    <div
      data-testid="perf-hint"
      role="status"
      aria-live="polite"
      className="fixed top-20 right-3 sm:right-6 z-50 w-64 max-w-[calc(100vw-1.5rem)] rounded-lg border border-border bg-card px-4 py-3 pr-12 text-left"
    >
      <p className="text-xs leading-relaxed text-muted-foreground">
        Motion graphics are on. Turn{" "}
        <span className="text-primary font-medium">Reduced motion on</span>{" "}
        in the top bar to minimize animation if you prefer.
      </p>
      <Button
        variant="ghost"
        size="icon"
        type="button"
        onClick={dismiss}
        aria-label="Dismiss performance tip"
        className="absolute top-1 right-1 text-muted-foreground hover:text-foreground"
      >
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </svg>
      </Button>
    </div>
  );
};

export default PerformanceHint;
