@AGENTS.md

# 아마스빈 메인 페이지 리디자인

- 확정 시안: `design/final-desktop.png`, `design/final-mobile.png`. 구성, 문구, 색은 이 시안이 기준이다. `design` 폴더는 저장소에 올리지 않는다.
- 스택: Next.js(App Router), TypeScript, Tailwind CSS 4, npm. 모션 라이브러리는 쓰지 않는다.
- 서체: 제목은 여기어때 잘난체 2(`src/app/fonts`), 본문은 SUIT Variable(CDN).
- 문구, 링크, 메뉴 데이터는 `src/lib/site.ts`에 있다.
- 첫 화면 등장 모션은 `src/app/globals.css`, 섹션 등장은 같은 파일과 `src/components/scroll-motion.tsx`에 있다.
- GitHub Pages로 배포한다(`main`에 올리면 자동). `public` 이미지는 `localImage()`로 불러야 하위 경로에서 깨지지 않는다.
- 올리기 전 사용자 컨펌이 필요하다. 공식 이미지와 캐릭터는 아마스빈의 사용 허락을 받은 뒤 정식 공개한다.
