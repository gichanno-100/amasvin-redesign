import { useCallback, useEffect, useRef, useState } from "react";

const step = (el: HTMLElement) => el.clientWidth + (parseFloat(getComputedStyle(el).columnGap) || 0);

/** 가로 스냅 스크롤 목록의 현재 쪽과 전체 쪽 수를 알려준다. */
export function useSnapPager<T extends HTMLElement>(initialPages: number) {
  const ref = useRef<T>(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(initialPages);

  useEffect(() => {
    const el = ref.current!;
    const update = () => {
      const count = Math.max(1, Math.ceil((el.scrollWidth - 1) / step(el)));
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
      setPages(count);
      setPage(atEnd ? count - 1 : Math.min(count - 1, Math.round(el.scrollLeft / step(el))));
    };
    const observer = new ResizeObserver(update);
    observer.observe(el);
    el.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", update);
    };
  }, []);

  const go = useCallback((target: number) => {
    const el = ref.current!;
    const behavior = matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
    el.scrollTo({ left: target * step(el), behavior });
  }, []);

  return { ref, page, pages, go };
}
