"use client";

import { bestMenu, links } from "@/lib/site";
import { ButtonLink } from "./button-link";
import { DrinkCard } from "./drink-card";
import { Chevron } from "./icons";
import { useSnapPager } from "./use-snap-pager";

const arrowButton = "press grid size-[46px] place-items-center rounded-full bg-white text-blue disabled:opacity-40";

export function BestMenu() {
  const { ref, page, pages, go } = useSnapPager<HTMLUListElement>(3);

  return (
    <section className="gutter flex min-h-svh flex-col justify-center bg-cream py-20 text-center lg:pt-[112px] lg:pb-[120px]" aria-labelledby="best-title">
      {/* 제목, 음료, 버튼이 OUR STORY 글과 같은 모션으로 한꺼번에 떠오른다. 시작 시점도 같도록 음료 목록이 보일 때 시작한다 */}
      <div data-reveal="float">
        <h2 id="best-title" className="heading text-[32px] lg:text-[clamp(40px,3.6vw,52px)]">BEST MENU</h2>
        <p className="mt-2 text-[17px] font-medium text-mute lg:text-[19px]">아마스빈 인기 메뉴</p>

        <ul ref={ref} data-reveal-start className="snap-row shell gap-3.5 pt-7 lg:mt-14 lg:grid lg:grid-cols-5 lg:gap-5 lg:overflow-visible lg:pt-0">
          {bestMenu.map((drink) => (
            <li key={drink.name} className="shrink-0 basis-[calc((100%-14px)/2)] snap-start md:basis-[calc((100%-28px)/3)]">
              <DrinkCard drink={drink} />
            </li>
          ))}
        </ul>

        <div className="mt-5 flex items-center justify-center gap-2 lg:hidden">
          <button type="button" className={`${arrowButton} mr-2.5`} aria-label="이전 메뉴" disabled={page === 0} onClick={() => go(page - 1)}><Chevron direction="left" /></button>
          {Array.from({ length: pages }, (_, i) => (
            <span key={i} className={`h-[9px] rounded-full transition-[width,background-color] duration-200 ${i === page ? "w-[26px] bg-blue" : "w-[9px] bg-[#cdbf9f]"}`} />
          ))}
          <button type="button" className={`${arrowButton} ml-2.5`} aria-label="다음 메뉴" disabled={page === pages - 1} onClick={() => go(page + 1)}><Chevron direction="right" /></button>
        </div>

        <div className="mt-6 lg:mt-14"><ButtonLink href={links.menu} variant="outline">전체 메뉴</ButtonLink></div>
      </div>
    </section>
  );
}
