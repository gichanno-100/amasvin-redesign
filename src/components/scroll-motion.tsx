"use client";

import { useEffect } from "react";

/** 섹션 덮기 전환에 필요한 높이를 재고, 화면에 들어온 내용을 한 번만 나타나게 한다. */
export function ScrollMotion() {
  useEffect(() => {
    const reveal = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, boundingClientRect, target } of entries) {
          if (!isIntersecting && boundingClientRect.bottom > 0) continue;
          target.closest("[data-reveal]")!.setAttribute("data-shown", "");
          reveal.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -24% 0px" },
    );
    for (const el of document.querySelectorAll("[data-reveal]")) reveal.observe(el.querySelector("[data-reveal-start]") ?? el);

    // 화면보다 긴 섹션은 끝까지 읽은 뒤에 고정되도록 높이를 CSS에 넘긴다
    const layers = document.querySelectorAll<HTMLElement>(".layer");
    const measure = new ResizeObserver((entries) => {
      for (const { target } of entries) {
        const layer = target as HTMLElement;
        layer.style.setProperty("--height", `${layer.offsetHeight}px`);
        layer.dataset.measured = "";
      }
    });
    for (const layer of layers) measure.observe(layer);

    // 다음 섹션에 덮인 버튼으로 키보드 초점이 돌아가면 그 섹션이 보이는 위치로 옮긴다
    const uncover = ({ target }: FocusEvent) => {
      const el = target as HTMLElement;
      const section = el.closest<HTMLElement>(".layer, .hero");
      if (!section || !el.matches(":focus-visible")) return;
      const rect = el.getBoundingClientRect();
      const front = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
      if (!front || section.contains(front) || front.closest("header")) return;
      const start = section.matches(".hero") ? 0 : (section.previousElementSibling as HTMLElement).offsetTop;
      const inside = rect.top - section.getBoundingClientRect().top;
      scrollTo({ top: Math.max(start, start + inside - innerHeight / 2), behavior: "instant" });
    };
    document.addEventListener("focusin", uncover);

    return () => {
      reveal.disconnect();
      measure.disconnect();
      document.removeEventListener("focusin", uncover);
    };
  }, []);
  return null;
}
