/**
 * The Forte logo, drawn as vector paths from Sora (the brand font on
 * forteresume.com), so the site doesn't load Sora just for the logo.
 * Generated from Sora's outlines: "forte" at weight 600 with -0.03em tracking,
 * "F" at weight 700. Both scale with the surrounding font-size (1em = 1000 units).
 */

const WORD = "M92 0V-555.5Q92 -648.5 143.5 -693.2Q195 -738 295.5 -738H364V-631H285.5Q255 -631 238.5 -614.2Q222 -597.5 222 -567.5V0ZM24 -432V-534H373V-432ZM690.5 19Q619 19 564 -4Q509 -27 471 -66.2Q433 -105.5 413.5 -155.5Q394 -205.5 394 -260V-281Q394 -336.5 414.2 -387.2Q434.5 -438 473 -477.2Q511.5 -516.5 566.5 -539.2Q621.5 -562 690.5 -562Q760 -562 814.8 -539.2Q869.5 -516.5 908 -477.2Q946.5 -438 966.8 -387.2Q987 -336.5 987 -281V-260Q987 -205.5 967.5 -155.5Q948 -105.5 910 -66.2Q872 -27 817 -4Q762 19 690.5 19ZM690.5 -100Q741.5 -100 776.5 -122.2Q811.5 -144.5 829.8 -183.2Q848 -222 848 -270.5Q848 -320.5 829.2 -359.2Q810.5 -398 775.2 -420.5Q740 -443 690.5 -443Q641.5 -443 606 -420.5Q570.5 -398 551.8 -359.2Q533 -320.5 533 -270.5Q533 -222 551.2 -183.2Q569.5 -144.5 604.8 -122.2Q640 -100 690.5 -100ZM1079 0V-543H1189V-313H1186Q1186 -429.5 1236 -489.8Q1286 -550 1383 -550H1403V-429H1365Q1294.5 -429 1256.2 -391.2Q1218 -353.5 1218 -282.5V0ZM1701.5 7Q1626.5 7 1578 -12.5Q1529.5 -32 1505.8 -78.2Q1482 -124.5 1482 -203.5L1482.5 -696H1612.5L1612 -195Q1612 -155 1633.5 -133.5Q1655 -112 1695 -112H1780V7ZM1396 -441V-543H1780V-441ZM2110 19Q2040 19 1987.5 -5Q1935 -29 1900.5 -69.2Q1866 -109.5 1848.5 -159.5Q1831 -209.5 1831 -262V-281Q1831 -335 1848.5 -385.2Q1866 -435.5 1900.2 -475.2Q1934.5 -515 1985.8 -538.5Q2037 -562 2104 -562Q2192 -562 2251.2 -523.2Q2310.5 -484.5 2340.8 -422.2Q2371 -360 2371 -288V-237.5H1890V-322.5H2283.5L2241 -281Q2241 -333 2225.8 -370Q2210.5 -407 2180.2 -427Q2150 -447 2104 -447Q2057.5 -447 2025.5 -425.8Q1993.5 -404.5 1977.2 -365.2Q1961 -326 1961 -271Q1961 -219.5 1976.8 -180Q1992.5 -140.5 2025.5 -118.2Q2058.5 -96 2110 -96Q2160.5 -96 2192.5 -116.5Q2224.5 -137 2233.5 -166.5H2361.5Q2350 -111 2315.8 -69Q2281.5 -27 2229.2 -4Q2177 19 2110 19Z";
const F = "M82 0V-730H246V0ZM226 -293.5V-429.5L507.5 -429.8V-293.8ZM226 -594V-730H520V-594Z";

/** Lowercase "forte" wordmark. Sized to the cap height of the current font-size. */
export function Wordmark({ className, label }: { className?: string; label?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 -738 2408 757"
      style={{ height: "0.757em", width: "auto", overflow: "visible" }}
      fill="currentColor"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <path d={WORD} />
    </svg>
  );
}

/** The "F" inside the logo tile. */
export function MarkF({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 -730 560 730" style={{ height: "0.73em", width: "auto" }} fill="currentColor" aria-hidden="true">
      <path d={F} />
    </svg>
  );
}

/** Path data for share images and favicons. */
export const logoPaths = { word: WORD, wordBox: [0, -738, 2408, 757], f: F, fBox: [0, -730, 560, 730] } as const;
