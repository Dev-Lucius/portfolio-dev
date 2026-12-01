import { useEffect, useRef, useState } from "react";

/**
 * Observa quando o elemento entra na viewport usando IntersectionObserver,
 * substituindo react-on-screen com compatibilidade total para React 19.
 */
export const TrackVisibility = ({ children, partialVisibility = true, once = true }) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold: partialVisibility ? 0.1 : 0.5 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [partialVisibility, once]);

  return <div ref={ref}>{children({ isVisible })}</div>;
};
