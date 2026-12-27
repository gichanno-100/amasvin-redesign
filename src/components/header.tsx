"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { links, localImage, officialImage, sections } from "@/lib/site";

const external = { target: "_blank", rel: "noopener" };
const inquiries = [
  { label: "가맹 문의", href: links.franchise },
  { label: "고객 문의", href: links.customer },
];

function Logo({ dark }: { dark: boolean }) {
  return (
    <a href="#top" className="flex items-center gap-[9px]">
      <Image src={officialImage("images/icon_logo.png")} alt="" width={32} height={35} className="h-9 w-auto lg:h-[46px]" />
      <Image src={localImage("/brand/logo.png")} alt="아마스빈" width={548} height={92} className={`h-[19px] w-auto transition-[filter] duration-300 lg:h-[25px] ${dark ? "brightness-0" : ""}`} />
    </a>
  );
}

export function Header() {
  const [solid, setSolid] = useState(false);
  const menuRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    // 크림색 화면이 헤더까지 올라오는 시점에 맞춰 색을 바꾼다
    const menu = document.getElementById("menu")!;
    const update = () => setSolid(menu.getBoundingClientRect().top < 120);
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, []);

  const closeMenu = () => menuRef.current?.close();

  return (
    <header className={`gutter fixed inset-x-0 top-0 z-20 grid h-16 grid-cols-[1fr_auto] items-center transition-[background-color,color] duration-300 lg:grid-cols-[1fr_auto_1fr] ${solid ? "bg-white text-ink lg:h-20" : "text-white lg:h-24"}`}>
      <nav aria-label="주 메뉴" className="hidden gap-11 text-[17px] font-extrabold lg:flex">
        {sections.map((item) => <a key={item.label} href={item.href} className="py-2 underline-offset-8 hover:underline">{item.label}</a>)}
      </nav>
      <Logo dark={solid} />
      <div className="hidden justify-end gap-2.5 lg:flex">
        {inquiries.map((item) => (
          <a key={item.label} href={item.href} {...external} className={`inline-flex min-h-[46px] items-center rounded-full border-[1.5px] px-[22px] text-[15px] font-bold transition-colors duration-200 ${solid ? "border-ink hover:border-blue hover:bg-blue hover:text-white" : "border-white hover:bg-white hover:text-blue"}`}>{item.label}</a>
        ))}
      </div>
      <button type="button" aria-label="메뉴 열기" onClick={() => menuRef.current?.showModal()} className="-mr-3 grid size-12 place-content-center gap-[7px] lg:hidden">
        <i className="h-[3px] w-6 rounded-full bg-current" /><i className="h-[3px] w-6 rounded-full bg-current" />
      </button>

      <dialog ref={menuRef} aria-label="전체 메뉴" className="menu-panel m-0 h-dvh max-h-none w-full max-w-none bg-cream text-ink">
        <div className="gutter flex h-16 items-center justify-between">
          <Logo dark />
          <button type="button" aria-label="메뉴 닫기" onClick={closeMenu} className="relative -mr-3 size-12">
            <i className="absolute top-1/2 left-1/2 h-[3px] w-6 -translate-1/2 rotate-45 rounded-full bg-current" /><i className="absolute top-1/2 left-1/2 h-[3px] w-6 -translate-1/2 -rotate-45 rounded-full bg-current" />
          </button>
        </div>
        <nav aria-label="모바일 메뉴" className="gutter pt-10">
          {sections.map((item) => <a key={item.label} href={item.href} onClick={closeMenu} className="heading block py-3 text-[40px] text-blue">{item.label}</a>)}
          <div className="mt-10 flex gap-2.5">
            {inquiries.map((item) => <a key={item.label} href={item.href} {...external} className="inline-flex min-h-[52px] items-center rounded-full border-[1.5px] border-ink px-6 font-bold">{item.label}</a>)}
          </div>
        </nav>
      </dialog>
    </header>
  );
}
