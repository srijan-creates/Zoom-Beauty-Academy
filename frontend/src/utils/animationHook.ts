import { useEffect, useRef, useState } from "react";

export function useScrollAnimation<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (!ref.current || animate) return;

      const rect = ref.current.getBoundingClientRect();
      const isVisible = rect.top < window.innerHeight && rect.bottom > 0;

      if (isVisible) {
        setAnimate(true);
      }
    };

    window.addEventListener("scroll", onScroll);
    window.addEventListener("resize", onScroll);
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [animate]);

  return [ref, animate] as const;
}
