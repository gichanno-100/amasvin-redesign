import type { CSSProperties, ReactNode } from "react";

/**
 * 앞 섹션을 덮으며 올라오는 한 장.
 * hold를 주면 다 올라온 뒤 잠시 머물렀다가 다음 장이 올라온다.
 * 섹션은 화면에 고정(sticky)되어 위치가 계속 바뀌므로, 메뉴 링크가 찾아갈 자리는 앞에 따로 둔다.
 */
export function Layer({ id, edge, hold, children }: { id: string; edge: string; hold?: boolean; children: ReactNode }) {
  return (
    <>
      <span id={id} className="layer-start" />
      <div className="layer">
        <div className="scallop absolute inset-x-0 bottom-full -mb-px" style={{ "--edge": edge } as CSSProperties} />
        {children}
      </div>
      {hold && <div className="layer-hold" />}
    </>
  );
}
