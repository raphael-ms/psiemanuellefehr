import React from "react";

/**
 * Scroll reveal, done entirely in CSS (see `.reveal` in globalStyles/animations.css).
 *
 * Content is always rendered visible in the HTML. Browsers that support
 * scroll-driven animations (`animation-timeline: view()`) fade it in as it
 * enters the viewport; others, users with reduced motion, crawlers and
 * no-JS visitors simply see the content. No JavaScript is shipped for it.
 */

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** Kept for API compatibility; direction is always a gentle upward fade. */
  direction?: "up" | "down" | "left" | "right";
  /** Kept for API compatibility; scroll-driven animations need no delay. */
  delay?: number;
}

function cx(...names: (string | undefined | false)[]): string {
  return names.filter(Boolean).join(" ");
}

export const AnimatedSection: React.FC<RevealProps> = ({ children, className }) => (
  <div className={cx("reveal", className)}>{children}</div>
);

export const StaggerContainer: React.FC<{
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
}> = ({ children, className }) => <div className={className}>{children}</div>;

export const StaggerItem: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className,
}) => <div className={cx("reveal", className)}>{children}</div>;
