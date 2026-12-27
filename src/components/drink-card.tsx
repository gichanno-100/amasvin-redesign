import Image from "next/image";
import { type bestMenu, links } from "@/lib/site";

export function DrinkCard({ drink }: { drink: (typeof bestMenu)[number] }) {
  return (
    <a href={links.menu} target="_blank" rel="noopener" className="group block rounded-3xl select-none [-webkit-tap-highlight-color:transparent]">
      <span className="relative mb-4 flex h-[254px] items-end justify-center lg:mb-6 lg:h-[clamp(270px,23.6vw,340px)]">
        <span className="absolute inset-x-0 bottom-0 mx-auto aspect-square w-full max-w-[250px] rounded-full" style={{ background: drink.tint }} />
        {/* 만지면 컵만 살짝 커진다 */}
        <Image src={drink.src} alt="" width={drink.width} height={drink.height} sizes="240px" loading="eager" fetchPriority="low" draggable={false} className="relative mb-4 h-[91%] w-auto max-w-full origin-bottom object-contain object-bottom transition-transform duration-500 ease-(--ease-soft) motion-safe:group-hover:scale-105 motion-safe:group-active:scale-105 lg:mb-[7.6%]" />
      </span>
      <strong className="block text-lg leading-snug font-extrabold lg:text-xl">{drink.name}</strong>
      <span className="block text-[15px] font-medium text-mute lg:text-base">{drink.note}</span>
    </a>
  );
}
