import React from "react";

// Shadows the theme's <Animation>, which rendered content with `opacity: 0`
// until JavaScript detected it on screen. Content is now always visible in the
// HTML and gets the same CSS-only scroll reveal as the rest of the site
// (see `.reveal` in globalStyles/animations.css).

interface AnimationProps {
  children?: React.ReactNode;
  type?: string;
  timing?: string;
  fillMode?: string;
  delay?: number;
  duration?: number;
  iterationCount?: number;
  className?: string;
  style?: React.CSSProperties;
  onAnimationEnd?: () => void;
}

export function Animation(props: AnimationProps): React.ReactElement {
  const classes = [props.className, "reveal"].filter(Boolean).join(" ");
  return (
    <div className={classes} style={props.style} onAnimationEnd={props.onAnimationEnd}>
      {props.children}
    </div>
  );
}
