/** 品牌標誌「盤中九」:4x4 命盤格,中間 2x2 放「九」。全站唯一用印泥紅嘅地方。 */
export const LOGO_GRID = "M270 40V960M730 40V960M40 270H960M40 730H960M500 40V270M500 730V960M40 500H270M730 500H960";
export const JIU = ["M 352 74 Q 400 58 452 92 Q 446 112 442 140 C 440 430 402 650 108 944 C 336 660 362 430 352 150 Q 350 110 352 74 Z", "M 104 372 Q 112 334 152 332 L 628 292 Q 676 262 738 308 Q 726 330 724 360 C 718 520 712 700 724 786 Q 738 852 818 856 L 872 856 L 914 676 L 946 874 Q 948 928 896 928 L 810 928 Q 650 926 644 790 C 634 660 640 520 646 376 L 156 404 Q 108 410 104 372 Z"];

export default function Logo({ size = 44 }: { size?: number }) {
  return (
    <svg className="logo" width={size} height={size} viewBox="0 0 1000 1000" aria-hidden="true">
      <g fill="none" stroke="var(--seal)">
        <rect x="40" y="40" width="920" height="920" strokeWidth="56" />
        <path d={LOGO_GRID} strokeWidth="34" />
      </g>
      <g transform="translate(300 290) scale(.4)" fill="var(--seal)">
        {JIU.map((d) => <path key={d} d={d} />)}
      </g>
    </svg>
  );
}
