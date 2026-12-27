import Image from "next/image";
import { links, localImage } from "@/lib/site";
import { Blog, Facebook, Instagram } from "./icons";

const external = { target: "_blank", rel: "noopener" };
const menu = [
  { label: "회사 정보", href: links.brand },
  { label: "고객 문의", href: links.customer },
  { label: "공지사항", href: links.blog },
];
const social = [
  { label: "인스타그램", href: links.instagram, icon: <Instagram /> },
  { label: "페이스북", href: links.facebook, icon: <Facebook /> },
  { label: "네이버 블로그", href: links.blog, icon: <Blog /> },
];

export function Footer() {
  return (
    <footer className="gutter bg-ink pt-11 pb-12 text-white lg:pt-[60px] lg:pb-16">
      <div className="shell flex flex-col justify-between gap-5 md:flex-row md:gap-10">
        <div>
          <Image src={localImage("/brand/logo.png")} alt="아마스빈" width={548} height={92} className="h-[27px] w-auto" />
          <ul className="mt-3.5 mb-4 flex flex-wrap gap-x-[26px] gap-y-1">
            {menu.map((item) => <li key={item.label}><a href={item.href} {...external} className="inline-block py-1.5">{item.label}</a></li>)}
            {/* 약관 페이지가 준비되면 링크로 바꾼다 */}
            <li className="py-1.5">이용약관</li>
            <li className="py-1.5 font-bold">개인정보처리방침</li>
          </ul>
          <p className="text-[15px] leading-[1.75] text-[#b9b7bd]">
            (주)비케이컴퍼니 | 대표이사 김관용 | <span className="whitespace-nowrap">사업자등록번호 605-86-27507</span><br />
            부산 진구 중앙대로 666번길 17 8층 | <span className="whitespace-nowrap">고객센터 1899-8608</span>
          </p>
        </div>
        <ul className="flex gap-3.5">
          {social.map((item) => (
            <li key={item.label}><a href={item.href} {...external} aria-label={item.label} className="grid size-12 place-items-center rounded-full border-[1.5px] border-[#6d6b72] lg:size-[52px]">{item.icon}</a></li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
