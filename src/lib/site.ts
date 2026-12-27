const OFFICIAL = "https://www.amasvin.com";

/** 공식 사이트에 있는 이미지 주소 */
export const officialImage = (path: string) => `${OFFICIAL}/${path}`;

/** public 폴더에 있는 이미지 주소. 하위 경로에 배포해도 찾을 수 있게 앞 경로를 붙인다 */
export const localImage = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

export const links = {
  brand: `${OFFICIAL}/sub/brand.html`,
  menu: `${OFFICIAL}/sub/menu.html`,
  membership: `${OFFICIAL}/sub/membership.html`,
  franchise: `${OFFICIAL}/sub/franchise.html`,
  customer: `${OFFICIAL}/sub/customer.html`,
  storeSearch: "https://map.naver.com/p/search/%EC%95%84%EB%A7%88%EC%8A%A4%EB%B9%88",
  instagram: "https://www.instagram.com/amasvin_korea/",
  facebook: "https://www.facebook.com/amasvin.korea/",
  blog: "https://blog.naver.com/amasvin_blog",
};

export const sections = [
  { label: "BRAND", href: "#brand" },
  { label: "MENU", href: "#menu" },
  { label: "BENEFIT", href: "#benefit" },
];

export const bestMenu = [
  { name: "흑당 버블티", note: "진한 흑당과 우유", tint: "#F3DDBF", src: localImage("/drinks/brown-sugar.png"), width: 532, height: 790 },
  { name: "하동녹차 오레오", note: "하동녹차에 오레오 듬뿍", tint: "#DCE8BC", src: localImage("/drinks/hadong-green-tea-oreo.png"), width: 533, height: 867 },
  { name: "타로 밀크티", note: "은은하고 고소한 타로", tint: "#E2DAF2", src: localImage("/drinks/taro.png"), width: 507, height: 764 },
  { name: "딸기코코넛 버블티", note: "딸기 과육과 코코넛", tint: "#F9D9D6", src: localImage("/drinks/strawberry-coconut.png"), width: 524, height: 777 },
  { name: "사하라", note: "딸기, 파인애플, 오렌지", tint: "#FFE3C4", src: officialImage("images/menu/70.png"), width: 503, height: 717 },
];

export const news = [
  { tag: "앱", title: "기존 앱 적립은 12월 31일까지", href: links.membership },
  { tag: "앱", title: "새 적립 앱 2027년 2월 2일 시작", href: links.membership },
  { tag: "메뉴", title: "떵구의 구름목장 신메뉴 3종 출시", href: links.menu },
  { tag: "메뉴", title: "모든 커피 디카페인 변경 가능", href: links.menu },
];
