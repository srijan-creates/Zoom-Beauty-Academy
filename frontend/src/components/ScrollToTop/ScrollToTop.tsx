import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollRestoration = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace("#", "");
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      } else {
        setTimeout(() => {
          const el2 = document.getElementById(id);
          if (el2) {
            el2.scrollIntoView({ behavior: "smooth" });
          }
        }, 100);
      }
    } else {
      window.scrollTo({ top: 0,});
    }
  }, [pathname, hash]);

  return null;
};

export default ScrollRestoration;
