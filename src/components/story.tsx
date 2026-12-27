import Image from "next/image";
import { links, officialImage } from "@/lib/site";
import { ButtonLink } from "./button-link";

export function Story() {
  return (
    <section className="gutter flex min-h-[calc(100svh-var(--header))] items-center bg-white py-16 lg:py-[100px]" aria-labelledby="story-title">
      <div className="shell grid grid-cols-1 items-center gap-9 text-center md:grid-cols-2 md:gap-12 md:text-left lg:gap-24">
        <div className="relative hidden h-[420px] md:block lg:h-[520px]">
          <Image src={officialImage("images/main/main_banner1.jpg")} alt="아마스빈 매장 앞에 줄을 선 손님들" fill sizes="(min-width: 48rem) 50vw, 100vw" className="rounded-[28px] object-cover object-[40%_50%]" />
        </div>
        <div data-reveal="float">
          <h2 id="story-title" className="heading mb-3.5 text-[32px] lg:mb-7 lg:text-[clamp(40px,3.6vw,52px)]">OUR STORY</h2>
          <p className="mb-2 text-xl font-extrabold tracking-[-.01em] lg:mb-3 lg:text-[28px]">좋은 재료로 만드는 즐거움</p>
          <p className="mx-auto max-w-[27em] font-medium text-pretty text-mute md:mx-0 lg:text-[17px]">
            아마스빈(Amas vin)은 에스페란토어로 <span className="whitespace-nowrap">‘사랑합니다’라는</span> 뜻이에요. 2008년부터 더 나은 음료를 합리적인 가격으로 만들어 왔습니다.
          </p>
          <div className="mt-6 lg:mt-[30px]"><ButtonLink href={links.brand} variant="outline">브랜드 소개</ButtonLink></div>
        </div>
        <Image src={officialImage("images/character/full.png")} alt="재료를 상징하는 캐릭터, 아마스빈 프렌즈" width={1113} height={357} sizes="100vw" className="w-full md:hidden" />
      </div>
    </section>
  );
}
