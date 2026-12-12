import { useEffect, type RefObject } from "react";

const PULL_REACH_PX = 100;
const PULL_DIVISOR = 2;
const SPRING_STIFFNESS = 170;
const SPRING_DAMPING = 16;
const SPRING_MASS = 1;
const SPRING_STEPS_PER_SECOND = 120;
const LONGEST_FRAME_SECONDS = 1 / 30;
const FIRST_FRAME_SECONDS = 1 / 60;
const SETTLED_THRESHOLD = 0.05;
const AXES = ["x", "y"] as const;

type Point = { x: number; y: number };
type Box = { left: number; top: number; width: number; height: number };

const smoothstep = (start: number, end: number, value: number) => {
  const progress = Math.min(1, Math.max(0, (value - start) / (end - start)));

  return progress * progress * (3 - 2 * progress);
};

const centerOf = (box: Box): Point => ({
  x: box.left + box.width / 2,
  y: box.top + box.height / 2,
});

function pullTowardPointer(anchorBox: Box, pointer: Point | null): Point {
  if (!pointer) return { x: 0, y: 0 };

  const anchorCenter = centerOf(anchorBox);
  const distanceX = pointer.x - anchorCenter.x;
  const distanceY = pointer.y - anchorCenter.y;
  const distancePastEdge = Math.hypot(
    Math.max(0, Math.abs(distanceX) - anchorBox.width / 2),
    Math.max(0, Math.abs(distanceY) - anchorBox.height / 2),
  );
  if (distancePastEdge > PULL_REACH_PX) return { x: 0, y: 0 };

  const pullStrength =
    1 - smoothstep(PULL_REACH_PX / 2, PULL_REACH_PX, distancePastEdge);

  return {
    x: (distanceX / PULL_DIVISOR) * pullStrength,
    y: (distanceY / PULL_DIVISOR) * pullStrength,
  };
}

export function useMagnetSpotlight(anchorRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const anchor = anchorRef.current;
    if (!anchor) return;

    const html = document.documentElement;
    const spotlightOffset = { x: 0, y: 0 };
    const spotlightVelocity = { x: 0, y: 0 };
    let pointer: Point | null = null;
    let animationFrameId = 0;
    let previousFrameTime = 0;

    const paintSpotlight = () => {
      const anchorCenter = centerOf(anchor.getBoundingClientRect());

      html.style.setProperty(
        "--spotlight-x",
        `${(anchorCenter.x + spotlightOffset.x).toFixed(1)}px`,
      );
      html.style.setProperty(
        "--spotlight-y",
        `${(anchorCenter.y + spotlightOffset.y).toFixed(1)}px`,
      );
    };

    const stepSpring = (target: Point, stepSeconds: number) => {
      for (const axis of AXES) {
        const springForce =
          SPRING_STIFFNESS * (target[axis] - spotlightOffset[axis]) -
          SPRING_DAMPING * spotlightVelocity[axis];

        spotlightVelocity[axis] += (springForce / SPRING_MASS) * stepSeconds;
        spotlightOffset[axis] += spotlightVelocity[axis] * stepSeconds;
      }
    };

    const hasSettledOn = (target: Point) =>
      AXES.every(
        (axis) =>
          Math.abs(target[axis] - spotlightOffset[axis]) <= SETTLED_THRESHOLD &&
          Math.abs(spotlightVelocity[axis]) <= SETTLED_THRESHOLD,
      );

    const animateFrame = (frameTime: number) => {
      animationFrameId = 0;
      const frameSeconds = previousFrameTime
        ? Math.min(
            (frameTime - previousFrameTime) / 1000,
            LONGEST_FRAME_SECONDS,
          )
        : FIRST_FRAME_SECONDS;
      previousFrameTime = frameTime;

      const target = pullTowardPointer(anchor.getBoundingClientRect(), pointer);
      const stepCount = Math.ceil(frameSeconds * SPRING_STEPS_PER_SECOND);
      for (let step = 0; step < stepCount; step++)
        stepSpring(target, frameSeconds / stepCount);

      if (hasSettledOn(target)) {
        Object.assign(spotlightOffset, target);
        spotlightVelocity.x = spotlightVelocity.y = 0;
        previousFrameTime = 0;
      } else {
        animationFrameId = requestAnimationFrame(animateFrame);
      }

      paintSpotlight();
    };

    const startAnimating = () => {
      if (!animationFrameId)
        animationFrameId = requestAnimationFrame(animateFrame);
    };

    const handlePointerMove = (event: PointerEvent) => {
      pointer = { x: event.clientX, y: event.clientY };
      startAnimating();
    };

    const handlePointerLeave = () => {
      pointer = null;
      startAnimating();
    };

    const handlePointerUp = (event: PointerEvent) => {
      if (event.pointerType === "touch") handlePointerLeave();
    };

    const handleScroll = () => {
      paintSpotlight();
      startAnimating();
    };

    paintSpotlight();
    window.addEventListener("resize", paintSpotlight);
    window.addEventListener("scroll", handleScroll, {
      passive: true,
      capture: true,
    });

    const prefersReducedMotion = matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!prefersReducedMotion) {
      window.addEventListener("pointerdown", handlePointerMove, {
        passive: true,
      });
      window.addEventListener("pointermove", handlePointerMove, {
        passive: true,
      });
      window.addEventListener("pointerup", handlePointerUp);
      window.addEventListener("pointercancel", handlePointerLeave);
      html.addEventListener("pointerleave", handlePointerLeave);
      window.addEventListener("blur", handlePointerLeave);
    }

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", paintSpotlight);
      window.removeEventListener("scroll", handleScroll, { capture: true });
      window.removeEventListener("pointerdown", handlePointerMove);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerLeave);
      html.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("blur", handlePointerLeave);
      html.style.removeProperty("--spotlight-x");
      html.style.removeProperty("--spotlight-y");
    };
  }, [anchorRef]);
}
