import Image from "next/image";
import type { CSSProperties } from "react";
import { localImage } from "@/lib/site";
import { ButtonLink } from "./button-link";
import { Burst, Strawberry } from "./icons";

const order = (i: number) => ({ "--i": i }) as CSSProperties;

const berries = [
  "left-[-17%] top-[78%] w-[27%] -rotate-12 lg:left-[-33%] lg:top-[62%] lg:w-[30%]",
  "left-[93%] top-[39%] w-[23%] rotate-12 lg:left-[108%] lg:top-[53%] lg:w-[25%]",
  "left-[99%] top-[78%] hidden w-[17%] -rotate-6 lg:block",
];

export function Hero() {
  return (
    <section className="hero" aria-label="아마스빈">
      <h1 className="hero-title">
        <span className="hero-word"><span style={order(0)}>BUBBLE</span></span>{" "}
        <br className="lg:hidden" />
        <span className="hero-word"><span style={order(1)}>YOUR</span></span>{" "}
        <span className="hero-word"><span style={order(2)}>DAY</span></span>
      </h1>

      <div className="hero-art">
        <div className="absolute top-[57%] left-1/2 aspect-square h-[127%] -translate-1/2 lg:top-[69%] lg:h-[146%]">
          <div className="hero-burst size-full"><Burst /></div>
        </div>
        {berries.map((position, i) => (
          <div key={position} className={`absolute ${position}`}>
            <div className="hero-berry" style={order(i)}><Strawberry /></div>
          </div>
        ))}
        <Image
          src={localImage("/drinks/strawberry-coconut.png")} alt="딸기코코넛 버블티" width={524} height={777} preload fetchPriority="high"
          sizes="(min-width: 64rem) 480px, 300px"
          className="hero-cup relative size-full drop-shadow-[0_26px_26px_rgba(4,32,60,.28)]"
        />
      </div>

      <div className="absolute inset-x-0 bottom-[66px] z-1 flex justify-center lg:top-[44svh] lg:bottom-auto lg:justify-end gutter">
        <div className="hero-cta"><ButtonLink href="#menu" variant="white">메뉴 만나보기</ButtonLink></div>
      </div>

      <div className="scallop absolute inset-x-0 -bottom-px" style={{ "--edge": "var(--color-cream)" } as CSSProperties} />
    </section>
  );
}
