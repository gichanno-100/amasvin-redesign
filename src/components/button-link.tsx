import type { ReactNode } from "react";
import { Arrow } from "./icons";

const styles = {
  white: "bg-white text-blue",
  outline: "border-[1.5px] border-ink bg-white text-ink",
};

export function ButtonLink({ href, variant, children }: { href: string; variant: keyof typeof styles; children: ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noopener" })}
      className={`press group inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full px-[30px] text-[17px] font-bold whitespace-nowrap ${styles[variant]}`}
    >
      {children}
      <Arrow />
    </a>
  );
}
