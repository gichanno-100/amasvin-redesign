"use client";

import Image from "next/image";
import { links, officialImage } from "@/lib/site";
import { useSnapPager } from "./use-snap-pager";

const slide = "relative block h-full w-full shrink-0 snap-start overflow-hidden text-center text-white";
const title = "heading absolute inset-x-0 leading-[1.32]";

// 원본이 정사각형인 포스터. 상자가 정사각형이면 꽉 차고, 태블릿처럼 세로로 길면 위쪽 남는 자리에 제목이 들어간다.
const posters = [
  { name: "우베 메뉴", title: "보랏빛 우베 시리즈", alt: "우베 메뉴 포스터: 시그니처 우베, 말차 우베, 우베 라떼", src: "images/menu/eventmenu7.jpg", background: "#8d5c9c" },
  { name: "디카페인 변경", title: "모든 커피를 디카페인으로", alt: "디카페인 출시 포스터: 모든 커피 메뉴 디카페인 변경 800원 추가", src: "images/menu/eventmenu2.png", background: "#04113f" },
  { name: "구운 고구마 메뉴", title: "달콤한 구운 고구마 메뉴", alt: "구운 고구마 시즌 메뉴 포스터: 셰이크, 아이스 라떼, 핫 라떼", src: "images/menu/eventmenu10.jpg", background: "#6b1f7c" },
];

export function EventSlider() {
  const { ref, page, go } = useSnapPager<HTMLDivElement>(posters.length);

  return (
    <section aria-label="이벤트" className="relative h-full overflow-hidden rounded-tr-[28px] rounded-bl-[28px] lg:rounded-tr-[44px] lg:rounded-bl-[44px]">
      <div ref={ref} className="snap-row h-full">
        {posters.map((poster) => (
          <a key={poster.src} href={links.menu} target="_blank" rel="noopener" className={slide} style={{ background: poster.background }}>
            <h3 className={`${title} top-[54px] hidden text-[20px] md:block lg:text-[23px] xl:hidden`}>{poster.title}</h3>
            <Image src={officialImage(poster.src)} alt={poster.alt} width={1080} height={1080} sizes="(min-width: 48rem) 400px, 100vw" className="absolute inset-x-0 bottom-0 aspect-square w-full" />
          </a>
        ))}
      </div>
      <div className="absolute top-3.5 right-[18px] z-2 flex rounded-full bg-ink/60 px-2">
        {posters.map(({ name }, i) => (
          <button key={name} type="button" onClick={() => go(i)} aria-label={`${name} 보기`} aria-current={i === page} className="grid h-7 place-items-center px-1">
            <span className={`block h-2.5 rounded-full transition-[width,background-color] duration-200 ${i === page ? "w-7 bg-crown" : "w-2.5 bg-white"}`} />
          </button>
        ))}
      </div>
    </section>
  );
}
