import { useEffect, useRef, useState } from "react";

type Turnstile = {
  render: (element: HTMLElement, options: Record<string, unknown>) => string;
  getResponse: (widgetId: string) => string | undefined;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

const TURNSTILE_SCRIPT_URL =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
const TURNSTILE_MIN_WIDTH_PX = 300;
const TURNSTILE_SITE_KEY =
  import.meta.env.VITE_TURNSTILE_SITE_KEY ?? "0x4AAAAAAFKBfMtVDx12B2HO";

let turnstileLoading: Promise<Turnstile> | undefined;

const loadTurnstile = () =>
  (turnstileLoading ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = TURNSTILE_SCRIPT_URL;
    script.async = true;
    script.onload = () =>
      window.turnstile
        ? resolve(window.turnstile)
        : reject(new Error("Turnstile did not load"));
    script.onerror = () => {
      turnstileLoading = undefined;
      reject(new Error("Turnstile did not load"));
    };
    document.head.append(script);
  }));

export function useTurnstile() {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string>(undefined);
  const [isChallengeShown, setIsChallengeShown] = useState(false);

  useEffect(() => {
    let isCancelled = false;

    loadTurnstile()
      .then((turnstile) => {
        const container = containerRef.current;
        if (isCancelled || !container) return;

        const messageBoxWidth =
          container.previousElementSibling?.getBoundingClientRect().width ??
          TURNSTILE_MIN_WIDTH_PX;
        container.style.zoom = String(
          Math.min(1, messageBoxWidth / TURNSTILE_MIN_WIDTH_PX),
        );
        widgetIdRef.current = turnstile.render(container, {
          sitekey: TURNSTILE_SITE_KEY,
          appearance: "interaction-only",
          theme: "dark",
          size: "flexible",
          "before-interactive-callback": () => setIsChallengeShown(true),
          "after-interactive-callback": () => setIsChallengeShown(false),
        });
      })
      .catch(() => undefined);

    return () => {
      isCancelled = true;
      if (widgetIdRef.current) window.turnstile?.remove(widgetIdRef.current);
      widgetIdRef.current = undefined;
    };
  }, []);

  const readToken = () =>
    (widgetIdRef.current &&
      window.turnstile?.getResponse(widgetIdRef.current)) ||
    "";

  const resetToken = () => {
    if (widgetIdRef.current) window.turnstile?.reset(widgetIdRef.current);
  };

  return { containerRef, isChallengeShown, readToken, resetToken };
}
