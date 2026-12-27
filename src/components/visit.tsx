import type { CSSProperties, ReactNode } from "react";
import { links } from "@/lib/site";
import { Arrow, Pin, Shop } from "./icons";

const cards: { icon: ReactNode; title: string; text: string; action: string; href: string }[] = [
  { icon: <Pin />, title: "STORE", text: "가까운 아마스빈 매장 찾기", action: "매장 찾기", href: links.storeSearch },
  { icon: <Shop />, title: "FRANCHISE", text: "아마스빈과 함께 시작하기", action: "가맹 문의", href: links.franchise },
];

export function Visit() {
  return (
    <section className="gutter bg-cream py-14 lg:py-[104px]" aria-label="매장 찾기와 가맹 문의">
      <div className="shell grid gap-3 md:grid-cols-2 lg:gap-6">
        {cards.map((card, i) => (
          <div key={card.title} data-reveal="rise" style={{ "--i": i } as CSSProperties}>
            <a href={card.href} target="_blank" rel="noopener" className="press group grid grid-cols-[auto_1fr] items-center gap-4 rounded-[22px] bg-white p-[26px_22px] xl:grid-cols-[auto_1fr_auto] lg:gap-[26px] lg:rounded-[28px] lg:p-[44px_40px]">
              {card.icon}
              <div>
                <h2 className="heading text-2xl lg:text-[32px]">{card.title}</h2>
                <span className="mt-1 block font-medium text-mute lg:text-[17px]">{card.text}</span>
              </div>
              <span className="inline-flex items-center gap-2 font-bold whitespace-nowrap text-blue max-xl:col-start-2 lg:text-[17px]">{card.action}<Arrow /></span>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
