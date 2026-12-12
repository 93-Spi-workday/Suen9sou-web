/** 首屏個「九」字：兩筆自己砌，入場按筆順寫出嚟（先撇，後橫折彎鈎）。 */
export default function Glyph({ focus }: { focus: 0 | 1 | 2 }) {
  return (
    <svg className={`glyph anim${focus ? ` focus-${focus}` : ""}`} viewBox="0 0 1000 1000" role="img" aria-labelledby="glyph-t">
      <title id="glyph-t">「九」字，兩筆：第一筆撇，第二筆橫折彎鈎</title>
      <defs>
        <mask id="m1" className="m m1" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="1000">
          <path pathLength={1} strokeWidth={170} d="M 400 60 C 402 420 380 640 105 950" />
        </mask>
        <mask id="m2" className="m m2" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="1000">
          <path pathLength={1} strokeWidth={150} d="M 95 368 L 690 300 C 684 500 672 720 690 830 Q 716 900 860 893 L 925 690" />
        </mask>
      </defs>
      <path
        className="s s1"
        mask="url(#m1)"
        d="M 352 74 Q 400 58 452 92 Q 446 112 442 140 C 440 430 402 650 108 944 C 336 660 362 430 352 150 Q 350 110 352 74 Z"
      />
      <path
        className="s s2"
        mask="url(#m2)"
        d="M 104 372 Q 112 334 152 332 L 628 292 Q 676 262 738 308 Q 726 330 724 360 C 718 520 712 700 724 786 Q 738 852 818 856 L 872 856 L 914 676 L 946 874 Q 948 928 896 928 L 810 928 Q 650 926 644 790 C 634 660 640 520 646 376 L 156 404 Q 108 410 104 372 Z"
      />
      <g aria-hidden="true">
        <line className="lead" x1="470" y1="170" x2="560" y2="170" />
        <text className="ann ann-n" x="572" y="180">一</text>
        <text className="ann" x="612" y="180">撇</text>
        <line className="lead" x1="760" y1="470" x2="850" y2="470" />
        <text className="ann ann-n" x="862" y="480">二</text>
        {["橫", "折", "彎", "鈎"].map((c, i) => (
          <text key={c} className="ann" x="862" y={520 + i * 36}>{c}</text>
        ))}
      </g>
    </svg>
  );
}
