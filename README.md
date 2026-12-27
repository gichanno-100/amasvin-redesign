# 아마스빈 메인 페이지 리디자인

버블티 브랜드 아마스빈의 메인 페이지를 다시 디자인한 작업물이며, 아마스빈의 공식 사이트가 아닙니다. 로고, 사진, 캐릭터의 권리는 아마스빈에 있습니다.

사이트: https://gichanno-100.github.io/amasvin-redesign/

## 실행

```bash
npm install
npm run dev
```

브라우저에서 http://localhost:3000 을 엽니다. 배포용 빌드는 `npm run build` 후 `npm run start`로 확인합니다.
로컬 실행에는 환경변수가 필요 없습니다. GitHub Pages 빌드에서만 `NEXT_PUBLIC_BASE_PATH`(하위 경로)를 씁니다.

## 기술

Next.js(App Router), React, TypeScript, Tailwind CSS 4. 모션은 CSS와 짧은 스크립트로 구현했습니다.

## 주요 기능

- 첫 화면: 제목이 떠오른 뒤 제자리로 이동하고 음료가 등장
- 스크롤: 섹션마다 다음 화면이 물결 모양으로 앞 화면을 덮으며 올라옴
- 모바일 전체 화면 메뉴, 인기 메뉴 캐러셀, 이벤트 슬라이더
- 기기에서 "동작 줄이기"를 켜면 큰 움직임 없이 표시

## 배포

`main` 브랜치에 올리면 `.github/workflows/pages.yml`이 GitHub Pages에 자동으로 배포합니다.

## 정식 공개 전 확인할 것

- 공식 이미지와 캐릭터 사용 허락(현재 amasvin.com 주소에서 불러옴)
- 이용약관, 개인정보처리방침, 공지사항, 매장 찾기의 실제 주소
- `src/app/layout.tsx`의 검색 노출 차단(`robots`) 해제
