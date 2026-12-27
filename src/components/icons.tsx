const stroke = { fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const Arrow = () => (
  <svg viewBox="0 0 20 20" className="nudge size-[18px]" {...stroke} strokeWidth={2} aria-hidden="true"><path d="M3 10h13M11 5l5 5-5 5" /></svg>
);

export const Chevron = ({ direction }: { direction: "left" | "right" }) => (
  <svg viewBox="0 0 20 20" className="size-5" {...stroke} strokeWidth={2.4} aria-hidden="true"><path d={direction === "left" ? "M12 4l-6 6 6 6" : "M8 4l6 6-6 6"} /></svg>
);

export const Pin = () => (
  <svg viewBox="0 0 32 32" className="w-10 text-blue lg:w-[52px]" {...stroke} strokeWidth={2.2} aria-hidden="true"><path d="M16 29S5 19.5 5 12.5a11 11 0 0 1 22 0C27 19.5 16 29 16 29Z" /><circle cx="16" cy="12.5" r="4" /></svg>
);

export const Shop = () => (
  <svg viewBox="0 0 32 32" className="w-10 text-blue lg:w-[52px]" {...stroke} strokeWidth={2.2} aria-hidden="true"><path d="M5 14v14h22V14M3 11l3-7h20l3 7a4.3 4.3 0 0 1-8.6 0 4.3 4.3 0 0 1-8.8 0A4.3 4.3 0 0 1 3 11ZM13 28v-8h6v8" /></svg>
);

export const Crown = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 60 40" className={className} fill="currentColor" aria-hidden="true"><path d="M8 36 3 11l15 10L30 5l12 16 15-10-5 25Z" /><circle cx="3" cy="9" r="3" /><circle cx="30" cy="4" r="4" /><circle cx="57" cy="9" r="3" /></svg>
);

export const Burst = () => (
  <svg viewBox="-470 -470 940 940" className="size-full" aria-hidden="true">
    <path fill="#5AB8E8" d="M460 0Q315.1 55.6 432.3 157.3Q277.1 160 352.4 295.7Q205.7 245.1 230 398.4Q109.4 300.7 79.9 453Q0 320-79.9 453Q-109.4 300.7-230 398.4Q-205.7 245.1-352.4 295.7Q-277.1 160-432.3 157.3Q-315.1 55.6-460 0Q-315.1-55.6-432.3-157.3Q-277.1-160-352.4-295.7Q-205.7-245.1-230-398.4Q-109.4-300.7-79.9-453Q0-320 79.9-453Q109.4-300.7 230-398.4Q205.7-245.1 352.4-295.7Q277.1-160 432.3-157.3Q315.1-55.6 460 0Z" />
  </svg>
);

const SEEDS = [[28, 46], [50, 48], [72, 46], [38, 64], [62, 64], [50, 82], [26, 62], [74, 62]];
export const Strawberry = () => (
  <svg viewBox="0 0 100 116" className="w-full" aria-hidden="true">
    <path fill="#F0485A" d="M50 112C20 100 2 66 8 40 14 20 38 22 50 28c12-6 36-8 42 12 6 26-12 60-42 72Z" />
    <g fill="#FFD9A0">{SEEDS.map(([x, y]) => <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="2.4" ry="3.6" />)}</g>
    <path fill="#3E8E4B" d="M50 30C40 34 26 34 20 24c10 0 14-2 18-8 4 4 8 4 12-12 4 16 8 16 12 12 4 6 8 8 18 8-6 10-20 10-30 6Z" />
  </svg>
);

export const Instagram = () => (
  <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5.2" /><circle cx="12" cy="12" r="4.2" /></g><circle cx="17.2" cy="6.8" r="1.3" fill="currentColor" /></svg>
);
export const Facebook = () => (
  <svg viewBox="0 0 24 24" className="size-6" fill="currentColor" aria-hidden="true"><path d="M13.6 22v-8.6h3l.5-3.6h-3.5V7.6c0-1 .4-1.8 1.9-1.8h1.8V2.6c-.4-.1-1.4-.2-2.6-.2-2.8 0-4.7 1.7-4.7 4.8v2.6H7v3.6h3V22Z" /></svg>
);
export const Blog = () => (
  <svg viewBox="0 0 24 24" className="size-6" fill="currentColor" fillRule="evenodd" aria-hidden="true"><path d="M5 3h14a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-4.6L12 21.5 9.6 18H5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Zm3.3 2.4v9.2h2.2v-.7c.5.6 1.2.9 2.1.9 2 0 3.4-1.5 3.4-3.6s-1.4-3.6-3.4-3.6c-.8 0-1.5.3-2 .8v-3Zm3.9 4.1c.9 0 1.5.7 1.5 1.7s-.6 1.7-1.5 1.7-1.6-.7-1.6-1.7.7-1.7 1.6-1.7Z" /></svg>
);
