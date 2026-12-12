import { useEffect, useRef, type RefObject } from "react";

const CURSOR_GAP_PX = 16;
const VIEWPORT_MARGIN_PX = 16;
const FOLLOW_EASING = 0.2;

type Position = { x: number; y: number };

const clamp = (value: number, minimum: number, maximum: number) =>
  Math.max(minimum, Math.min(value, maximum));

export function useFollowPointer(
  followerRef: RefObject<HTMLElement | null>,
  isFollowing: boolean,
) {
  const pointerRef = useRef<Position | null>(null);
  const currentPositionRef = useRef<Position | null>(null);

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      pointerRef.current = { x: event.clientX, y: event.clientY };
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });

    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  useEffect(() => {
    const follower = followerRef.current;
    if (!follower || !isFollowing) return;

    const positionBesidePointer = (pointer: Position): Position => {
      const followerWidth = follower.offsetWidth;
      const followerHeight = follower.offsetHeight;
      const fitsRight =
        pointer.x + CURSOR_GAP_PX + followerWidth <=
        innerWidth - VIEWPORT_MARGIN_PX;
      const fitsBelow =
        pointer.y + CURSOR_GAP_PX + followerHeight <=
        innerHeight - VIEWPORT_MARGIN_PX;
      const followerX = fitsRight
        ? pointer.x + CURSOR_GAP_PX
        : pointer.x - CURSOR_GAP_PX - followerWidth;
      const followerY = fitsBelow
        ? pointer.y + CURSOR_GAP_PX
        : pointer.y - CURSOR_GAP_PX - followerHeight;

      return {
        x: clamp(
          followerX,
          VIEWPORT_MARGIN_PX,
          innerWidth - VIEWPORT_MARGIN_PX - followerWidth,
        ),
        y: clamp(
          followerY,
          VIEWPORT_MARGIN_PX,
          innerHeight - VIEWPORT_MARGIN_PX - followerHeight,
        ),
      };
    };

    let animationFrameId = 0;

    const animateFrame = () => {
      if (pointerRef.current) {
        const targetPosition = positionBesidePointer(pointerRef.current);
        const currentPosition = currentPositionRef.current ?? targetPosition;

        currentPositionRef.current = {
          x:
            currentPosition.x +
            (targetPosition.x - currentPosition.x) * FOLLOW_EASING,
          y:
            currentPosition.y +
            (targetPosition.y - currentPosition.y) * FOLLOW_EASING,
        };
        follower.style.left = `${currentPositionRef.current.x}px`;
        follower.style.top = `${currentPositionRef.current.y}px`;
      }

      animationFrameId = requestAnimationFrame(animateFrame);
    };

    currentPositionRef.current = null;
    animationFrameId = requestAnimationFrame(animateFrame);

    return () => cancelAnimationFrame(animationFrameId);
  }, [followerRef, isFollowing]);
}
