import Image from "next/image";
import { links, news, officialImage } from "@/lib/site";
import { EventSlider } from "./event-slider";
import { Crown } from "./icons";

const external = { target: "_blank", rel: "noopener" };
const tileTitle = "heading text-[23px] leading-[1.32] lg:text-[clamp(25px,2.3vw,33px)]";
const pill = "absolute bottom-[22px] left-[22px] inline-flex h-11 items-center rounded-full border-2 px-5 font-bold transition-colors duration-200 md:max-lg:left-4 md:max-lg:px-4 md:max-lg:text-sm lg:bottom-10 lg:left-10 lg:h-12 lg:px-6 lg:text-[17px]";

export function News() {
  return (
    <section className="waves gutter flex min-h-[calc(100svh-var(--header))] items-center py-14 lg:py-[104px]" aria-label="새로운 소식과 이벤트">
      <div className="shell grid grid-cols-1 gap-3 md:gap-5 lg:gap-7">
        <div data-reveal="rise" className="grid grid-cols-1 gap-3 md:gap-5 lg:gap-7 md:grid-cols-[2fr_3fr] xl:grid-cols-[4fr_8fr]">
          <div>
            <a href={links.membership} {...external} className="group relative block h-[190px] rounded-[28px] rounded-tr-none bg-blue p-[24px_22px] text-white md:h-[210px] lg:h-[300px] lg:rounded-[44px] lg:rounded-tr-none lg:p-10 xl:h-[330px]">
              <h3 className={tileTitle}>스탬프 10개 모으면<br />2,000원 할인 쿠폰</h3>
              <span className={`${pill} border-white hover:bg-white hover:text-blue group-focus-visible:bg-white group-focus-visible:text-blue`}>멤버십 보기</span>
              <Image src={officialImage("images/character/1.png")} alt="" width={170} height={159} sizes="180px" className="absolute right-1.5 bottom-3.5 w-28 rotate-[8deg] drop-shadow-[0_12px_12px_rgba(4,32,60,.22)] lg:right-[-22px] lg:bottom-[22px] lg:w-[150px] xl:right-[-22px] xl:bottom-[22px] xl:w-[176px]" />
            </a>
          </div>

          <div>
            {/* 사진 원본이 정사각형이라 사진 칸도 정사각형으로 맞춘다 */}
            <a href={links.menu} {...external} className="group relative grid rounded-tl-[28px] rounded-br-[28px] bg-crown md:grid-cols-[210px_1fr] lg:grid-cols-[300px_1fr] lg:rounded-tl-[44px] lg:rounded-br-[44px] xl:grid-cols-[330px_1fr]">
              <Image src={officialImage("images/menu/eventmenu1.png")} alt="떵구의 구름목장 신메뉴: 슈크림 말차라떼, 슈크림 카페라떼, 목장라떼" width={1080} height={1080} sizes="(min-width: 48rem) 330px, 100vw" className="aspect-square w-full rounded-tl-[28px] lg:rounded-tl-[44px]" />
              <div className="relative h-[170px] p-[22px] md:h-auto md:max-lg:px-4 lg:p-10 lg:max-xl:px-6">
                <h3 className={`${tileTitle} md:max-lg:text-[20px]`}>떵구의 구름목장<br />겨울 신메뉴 3종</h3>
                <span className={`${pill} border-blue text-blue hover:bg-blue hover:text-white group-focus-visible:bg-blue group-focus-visible:text-white lg:max-xl:left-6`}>신메뉴 보기</span>
              </div>
              <Image src={officialImage("images/character/6.png")} alt="" width={184} height={268} sizes="140px" className="absolute right-3.5 bottom-4 w-[88px] drop-shadow-[0_12px_12px_rgba(4,32,60,.22)] md:max-lg:right-1 md:max-lg:w-16 lg:right-[-20px] lg:bottom-[26px] lg:w-[104px] xl:right-[-20px] xl:bottom-[26px] xl:w-[132px]" />
            </a>
          </div>
        </div>

        <div data-reveal="rise" className="grid grid-cols-1 gap-3 md:grid-cols-[7fr_5fr] md:gap-5 lg:gap-7 xl:grid-cols-[1fr_330px]">
          <div className="grid gap-3 rounded-tl-[28px] rounded-br-[28px] bg-white p-[40px_22px_18px] md:content-center md:px-8 md:pb-6 lg:rounded-tl-[44px] lg:rounded-br-[44px] lg:px-10 xl:h-[330px] xl:grid-cols-[300px_1fr] xl:items-center xl:gap-14 xl:px-14 xl:py-8">
            <div>
              <h2 className="heading relative pl-2.5 text-[32px] leading-[1.1] whitespace-nowrap text-blue lg:pl-0 lg:text-[42px]">
                <Crown className="absolute -top-[22px] -left-2 w-9 -rotate-[14deg] text-crown lg:-top-[26px] lg:-left-5 lg:w-11" />WHAT’S NEW
              </h2>
              <p className="mt-2 font-medium text-mute lg:mt-3.5 lg:text-[17px]">아마스빈의 새로운 소식을 <br className="hidden xl:block" />빠르게 전해드려요.</p>
            </div>
            <div>
              <ul>
                {news.map((item) => (
                  <li key={item.title}>
                    <a href={item.href} {...external} className="group flex items-center gap-2.5 leading-snug font-bold lg:gap-3.5 lg:text-lg">
                      <span className="w-[46px] shrink-0 rounded-full bg-ice text-center text-[13px] leading-[26px] text-blue lg:w-[52px] lg:text-sm lg:leading-7">{item.tag}</span>
                      <span className="flex min-h-[52px] flex-1 items-center border-[#e4e9ee] group-hover:underline group-hover:underline-offset-4 max-xl:border-b xl:min-h-12">{item.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <a href={links.blog} {...external} className="mt-1 inline-flex min-h-11 items-center font-bold text-mute underline underline-offset-[5px]">소식 더 보기</a>
            </div>
          </div>

          <div className="aspect-square md:aspect-auto"><EventSlider /></div>
        </div>
      </div>
    </section>
  );
}
