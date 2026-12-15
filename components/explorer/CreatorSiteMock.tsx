"use client";

import { createContext, useContext, useEffect, useRef, useState, type MouseEvent } from "react";
import { site } from "@/content/site";
import { siApplepodcasts, siSpotify, siYoutube } from "simple-icons";
import { Building3D } from "./Building3D";
import s from "./CreatorSiteMock.module.css";

/*
 * Illustrative creator websites drawn in HTML/CSS (made-up names, no real
 * photos). Type = structure: each kind of creator has its own navbar, logo,
 * hero and signature section, so they read as different sites. Style = look:
 * minimal / bold / editorial only change CSS variables, so every layout works
 * in every style. Decorative (aria-hidden): the explorer describes the site,
 * and its feature buttons mirror the pins, for screen readers and keyboards.
 */

export type CreatorType =
  | "photographer"
  | "youtuber"
  | "podcaster"
  | "artist"
  | "streamer"
  | "videographer"
  | "fitness"
  | "realtor";
export type SiteStyle = "minimal" | "bold" | "editorial" | "neon" | "playful" | "brutalist";

const URLS: Record<CreatorType, string> = {
  photographer: "goldenhour.studio",
  youtuber: "trailmix.tv",
  podcaster: "longtable.fm",
  artist: "inkwell.art",
  streamer: "pixelden.live",
  videographer: "northlight.film",
  fitness: "strongstart.fit",
  realtor: "harbourviewrealty.ca",
};

/** The explorer's "what this site does" points, pinned onto the mockup. */
export type Pins = { active: number | null };
const PinCtx = createContext<Pins | null>(null);

/**
 * Numbered marker on the part of the site a feature describes. Shown only while
 * its feature button under the mockup is hovered, focused or tapped; its host
 * (an element with `s.pinHost`) glows at the same time.
 * corner: where it sits on the host; flip: anchor it to the host's right edge.
 */
function Pin({ n, corner = "tl", flip }: { n: number; corner?: "tl" | "tr" | "in" | "after" | "below"; flip?: boolean }) {
  const c = useContext(PinCtx);
  if (!c || c.active !== n - 1) return null;
  return (
    <i className={s.pin} data-corner={corner} data-flip={flip || undefined}>
      {n}
    </i>
  );
}

/** A made-up "photo": a gradient scene (sky, sun, hills) in the type's palette. */
function Pic({ v = 0, className = "" }: { v?: number; className?: string }) {
  return (
    <span className={`${s.pic} ${className}`} data-v={v % 4}>
      <i className={s.sun} />
      <i className={s.hill} />
    </span>
  );
}

function Icon({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d={path} />
    </svg>
  );
}

/* Centred logo, links split either side, full-bleed hero, packages, masonry gallery. */
function Photographer() {
  return (
    <>
      <div className={s.navCentre}>
        <span className={s.navSide}>
          <small>Work</small>
          <small>Packages</small>
          <small>Journal</small>
        </span>
        <b className={s.monoLogo}>
          <i className={s.monogram}>GH</i>
          Golden Hour
        </b>
        <span className={`${s.navSide} ${s.navRight}`}>
          <small>About</small>
          <small className={s.textLink}>Check my dates →</small>
        </span>
      </div>
      <div className={s.bleed}>
        <Pic v={0} />
        <div className={s.bleedText}>
          <small className={s.kicker}>Weddings · Portraits · Toronto</small>
          <b className={s.headline}>Stories, not poses.</b>
          <span className={`${s.btn} ${s.pinHost}`}>
            Check my dates
            <Pin n={1} corner="after" />
          </span>
        </div>
      </div>
      <div className={s.flow}>
        <div className={s.secHeadPlain}>
          <b>Packages</b>
        </div>
        <div className={`${s.cards3} ${s.pinHost}`}>
          <Pin n={3} />
          {[
            ["Elopement", "$1,800", "4 hours"],
            ["Full day", "$3,400", "10 hours · 2 shooters"],
            ["Portraits", "$450", "1 hour · 40 photos"],
          ].map(([n, p, d]) => (
            <span key={n} className={s.card}>
              <small>{n}</small>
              <b className={s.price}>{p}</b>
              <small>{d}</small>
            </span>
          ))}
        </div>
        <div className={s.secHeadPlain}>
          <b>Recent work</b>
          <small>View all →</small>
        </div>
        <div className={`${s.masonry} ${s.pinHost}`}>
          <Pin n={2} />
          <Pic v={1} />
          <Pic v={2} />
          <Pic v={3} />
          <Pic v={0} />
          <Pic v={2} />
        </div>
      </div>
    </>
  );
}

/* A creator's own homepage: portrait avatar + Subscribe, featured video beside its
   title, latest videos that update themselves, a brand strip. */
function YouTuber() {
  return (
    <>
      <div className={s.nav}>
        <span className={s.channel}>
          <i className={s.portrait} />
          <b className={s.logo}>Trail Mix</b>
          <small className={s.badge}>412K</small>
        </span>
        <span className={s.links}>
          <small>Videos</small>
          <small>Gear</small>
          <small className={s.pinHost}>
            Newsletter
            <Pin n={3} corner="below" flip />
          </small>
        </span>
        <span className={s.subscribe}>Subscribe</span>
      </div>
      <div className={s.flow}>
        <div className={s.featured}>
          <span className={s.video}>
            <Pic v={1} />
            <i className={s.play}>▶</i>
            <small className={s.duration}>18:42</small>
          </span>
          <span className={s.featuredText}>
            <small className={s.kicker}>New every Friday</small>
            <b className={s.headline}>I hiked the whole coast in 10 days</b>
            <small>1.2M views · 3 days ago</small>
            <span className={s.row2}>
              <span className={s.btn}>Watch now</span>
              <span className={`${s.btnGhost} ${s.pinHost}`}>
                Work with me
                <Pin n={2} corner="tr" />
              </span>
            </span>
          </span>
        </div>
        <div className={s.secHeadPlain}>
          <b>Latest videos</b>
          <small>Updates automatically</small>
        </div>
        <div className={`${s.latest} ${s.pinHost}`}>
          <Pin n={1} />
          {[
            ["Packing for 10 days", "88K views"],
            ["Best budget tent?", "120K views"],
            ["Lost on day 3", "64K views"],
          ].map(([title, views], i) => (
            <span key={title} className={s.thumb}>
              <span className={s.video}>
                <Pic v={i + 2} />
                <i className={s.playSm}>▶</i>
              </span>
              <b>{title}</b>
              <small>{views}</small>
            </span>
          ))}
        </div>
        <div className={s.strip}>
          <span>
            <b>Brands: work with me</b>
            <small>Send your budget and dates in one form.</small>
          </span>
          <span className={s.btn}>Start a collab</span>
        </div>
      </div>
    </>
  );
}

const WAVE = [4, 7, 5, 9, 6, 10, 8, 5, 7, 11, 9, 6, 8, 5, 9, 7, 10, 6, 4, 7, 9, 5, 8, 6, 10, 7, 5, 8, 6, 4];

/* Round cover mark, "Listen on" icons, centred episode hero with waveform, numbered list. */
function Podcaster() {
  return (
    <>
      <div className={s.nav}>
        <span className={s.channel}>
          <i className={s.coverMark} />
          <b className={s.logo}>The Long Table</b>
        </span>
        <span className={s.links}>
          <small>Episodes</small>
          <small className={s.pinHost}>
            Guests
            <Pin n={2} corner="below" flip />
          </small>
        </span>
        <span className={s.listen}>
          <small>Listen on</small>
          <i>
            <Icon path={siSpotify.path} />
          </i>
          <i>
            <Icon path={siApplepodcasts.path} />
          </i>
          <i>
            <Icon path={siYoutube.path} />
          </i>
        </span>
      </div>
      <div className={s.flow}>
        <div className={s.centreHero}>
          <span className={s.cover}>
            <Pic v={2} />
            <b className={s.coverTitle}>The Long Table</b>
          </span>
          <small className={s.kicker}>Episode 48 · with chef Dana Ruiz</small>
          <b className={s.headline}>Building a business from your kitchen</b>
          <span className={`${s.player} ${s.pinHost}`}>
            <Pin n={1} />
            <i className={s.playRound}>▶</i>
            <span className={s.wave}>
              {WAVE.map((h, i) => (
                <i key={i} style={{ height: `${h * 9}%` }} data-on={i < 9 || undefined} />
              ))}
            </span>
            <small>14:05 / 52:00</small>
          </span>
        </div>
        <div className={`${s.list} ${s.pinHost}`}>
          <Pin n={3} />
          {[
            ["47", "Why we stopped chasing downloads", "41 min"],
            ["46", "Hosting a dinner for 200", "58 min"],
            ["45", "Your first ten listeners", "36 min"],
          ].map(([n, title, d]) => (
            <span key={n} className={s.listRow}>
              <b className={s.epN}>{n}</b>
              <b>{title}</b>
              <small>{d}</small>
              <i className={s.playMini}>▶</i>
            </span>
          ))}
        </div>
        <div className={s.strip}>
          <span>
            <b>Want to be on the show?</b>
            <small>Tell us your story in a short form.</small>
          </span>
          <span className={s.btn}>Be a guest</span>
        </div>
      </div>
    </>
  );
}

/* Left sidebar like a gallery wall label, an offset hero artwork, prints hung at different heights. */
function Artist() {
  return (
    <div className={s.sidebarLayout}>
      <aside className={s.sidebar}>
        <b className={s.signature}>Inkwell &amp; Co.</b>
        <span className={s.sideLinks}>
          <small>Work</small>
          <small>Shop</small>
          <small className={s.pinHost}>
            Commissions
            <Pin n={2} corner="after" />
          </small>
          <small>About</small>
        </span>
        <small className={s.openNote}>
          <i /> Commissions open
        </small>
      </aside>
      <div className={s.gallery}>
        <div className={s.offset}>
          <span className={`${s.artwork} ${s.pinHost}`}>
            <Pin n={3} corner="in" />
            <Pic v={3} />
          </span>
          <span className={s.caption}>
            <small className={s.kicker}>New series · 2026</small>
            <b className={s.headline}>Quiet Rivers</b>
            <small>Ink and watercolour on cotton paper.</small>
            <span className={s.btn}>Shop prints</span>
          </span>
        </div>
        <div className={`${s.hung} ${s.pinHost}`}>
          <Pin n={1} />
          {[
            ["River at dusk", "$65"],
            ["Two herons", "$80"],
            ["Morning fog", "$55"],
          ].map(([title, price], i) => (
            <span key={title} className={s.hangItem}>
              <Pic v={i} className={s.print} />
              <small>
                {title} <b className={s.tag}>{price}</b>
              </small>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

const CHAT = [
  ["mossy", "that jump was insane"],
  ["kai_02", "first time here, hi!"],
  ["lunabyte", "gifted 5 subs"],
  ["tomtom", "clip it clip it"],
  ["ren", "GG"],
];
const SCHEDULE = [
  ["Mon", "7 pm", "Speedruns"],
  ["Tue", "", ""],
  ["Wed", "7 pm", "Co-op night"],
  ["Thu", "", ""],
  ["Fri", "8 pm", "Viewer games"],
  ["Sat", "2 pm", "Long stream"],
  ["Sun", "", ""],
];

/* Live badge in the nav, stream + chat hero, weekly schedule, merch strip. */
function Streamer() {
  return (
    <>
      <div className={s.nav}>
        <span className={s.channel}>
          <b className={s.logo}>Pixel Den</b>
          <small className={s.liveBadge}>
            <i /> Live
          </small>
        </span>
        <span className={s.links}>
          <small>Schedule</small>
          <small>Clips</small>
          <small className={s.pinHost}>
            Merch
            <Pin n={3} corner="below" flip />
          </small>
        </span>
        <span className={s.navBtn}>Join the Discord</span>
      </div>
      <div className={s.flow}>
        <div className={s.streamRow}>
          <span className={s.video}>
            <Pic v={2} />
            <Pin n={1} corner="tr" flip />
            <small className={s.onAir}>
              <i /> Live · 2,431 watching
            </small>
            <small className={s.streamTitle}>Speedrun practice, any% · day 41</small>
          </span>
          <span className={s.chat}>
            <small className={s.kicker}>Stream chat</small>
            {CHAT.map(([u, m]) => (
              <small key={u}>
                <b>{u}</b> {m}
              </small>
            ))}
            <span className={s.chatInput}>Send a message</span>
          </span>
        </div>
        <div className={s.secHeadPlain}>
          <b>This week</b>
          <small>Times in your time zone</small>
        </div>
        <div className={`${s.week} ${s.pinHost}`}>
          <Pin n={2} />
          {SCHEDULE.map(([d, time, what]) => (
            <span key={d} className={s.day} data-off={!time || undefined}>
              <small>{d}</small>
              <b>{time || "Off"}</b>
              <small>{what}</small>
            </span>
          ))}
        </div>
        <div className={s.strip}>
          <span>
            <b>New merch drop</b>
            <small>Den hoodies, back for a limited run.</small>
          </span>
          <span className={s.btn}>Shop merch</span>
        </div>
      </div>
    </>
  );
}

/* Menu-only nav, letterboxed showreel, projects listed like film credits. */
function Videographer() {
  return (
    <>
      <div className={s.nav}>
        <b className={`${s.logo} ${s.spaced}`}>Northlight Films</b>
        <span className={s.links}>
          <small>☰ Menu</small>
        </span>
        <span className={`${s.navBtn} ${s.pinHost}`}>
          Check my dates
          <Pin n={3} corner="below" flip />
        </span>
      </div>
      <div className={s.flow}>
        <div className={s.reel}>
          <Pic v={0} />
          <Pin n={1} corner="in" />
          <span className={s.reelText}>
            <small className={s.kicker}>Showreel 2026 · 1:32</small>
            <b className={s.headline}>Films that feel like the day did.</b>
          </span>
          <i className={s.reelPlay}>▶</i>
        </div>
        <div className={s.secHeadPlain}>
          <b>Selected films</b>
          <small>Weddings · Brands · Music videos</small>
        </div>
        <div className={`${s.credits} ${s.pinHost}`}>
          <Pin n={2} />
          {[
            ["Ana & Theo", "Wedding film", "Director, editor", "2026"],
            ["Field Coffee", "Brand film", "Director of photography", "2026"],
            ["Low Tide", "Music video", "Director", "2025"],
          ].map(([title, kind, role, year], i) => (
            <span key={title} className={s.creditRow}>
              <Pic v={i + 1} className={s.creditPic} />
              <b>{title}</b>
              <small>{kind}</small>
              <small>{role}</small>
              <small>{year}</small>
            </span>
          ))}
        </div>
      </div>
    </>
  );
}

/* Promise headline + stats hero, program cards with a training week, free-workout lead strip. */
function Fitness() {
  return (
    <>
      <div className={s.nav}>
        <span className={s.channel}>
          <i className={s.fitMark}>S</i>
          <b className={s.logo}>Strong Start</b>
        </span>
        <span className={s.links}>
          <small>Programs</small>
          <small>Results</small>
          <small>Free workout</small>
        </span>
        <span className={s.navBtn}>Start today</span>
      </div>
      <div className={s.flow}>
        <div className={s.fitHero}>
          <span className={s.fitText}>
            <small className={s.kicker}>Coaching with Maya Chen</small>
            <b className={s.headline}>Get strong in 12 weeks.</b>
            <small>Three sessions a week, 45 minutes each. Built for busy people.</small>
            <span className={s.stats}>
              <span>
                <b>8,200</b>
                <small>members</small>
              </span>
              <span>
                <b>12 wk</b>
                <small>programs</small>
              </span>
              <span>
                <b>45 min</b>
                <small>sessions</small>
              </span>
            </span>
          </span>
          <span className={s.fitPic}>
            <Pic v={1} />
          </span>
        </div>
        <div className={`${s.programs} ${s.pinHost}`}>
          <Pin n={1} />
          {[
            ["Beginner", "Strong Start", "$29/mo", [1, 0, 1, 0, 1, 0, 0]],
            ["Intermediate", "Build", "$39/mo", [1, 1, 0, 1, 1, 0, 0]],
            ["Advanced", "Peak", "$49/mo", [1, 1, 1, 0, 1, 1, 0]],
          ].map(([level, name, price, days]) => (
            <span key={name as string} className={s.card}>
              <small className={s.level}>{level as string}</small>
              <b className={s.price}>{name as string}</b>
              <span className={`${s.days} ${s.pinHost}`}>
                {name === "Build" && <Pin n={2} />}
                {(days as number[]).map((on, i) => (
                  <i key={i} data-on={on || undefined}>
                    {"MTWTFSS"[i]}
                  </i>
                ))}
              </span>
              <small>{price as string}</small>
            </span>
          ))}
        </div>
        <div className={`${s.strip} ${s.pinHost}`}>
          <Pin n={3} />
          <span>
            <b>Try a free workout</b>
            <small>Get a full session by email, no card needed.</small>
          </span>
          <span className={s.btn}>Send it to me</span>
        </div>
      </div>
    </>
  );
}

/* Utility bar, agency logo, listing hero with search, 3D building with floor areas. */
function Realtor() {
  return (
    <>
      <div className={s.utility}>
        <small>(416) 555-0182 · Open Mon–Sat</small>
        <small>Book a viewing →</small>
      </div>
      <div className={s.nav}>
        <span className={`${s.channel} ${s.pinHost}`}>
          <i className={s.agencyMark}>H</i>
          <span>
            <b className={s.logo}>Harbourview Realty</b>
            <small>Sam Okafor, agent</small>
          </span>
          <Pin n={3} corner="after" />
        </span>
        <span className={s.links}>
          <small>Buy</small>
          <small>Sell</small>
          <small>Neighbourhoods</small>
        </span>
        <span className={s.navBtn}>Book a viewing</span>
      </div>
      <div className={s.flow}>
        <div className={s.listingHero}>
          <Pic v={1} />
          <b className={`${s.headline} ${s.listingText}`}>Homes by the water.</b>
          <div className={s.search}>
            <span>
              <small>Area</small>
              <b>Harbourfront</b>
            </span>
            <span>
              <small>Beds</small>
              <b>2+</b>
            </span>
            <span>
              <small>Price</small>
              <b>Up to $900K</b>
            </span>
            <span className={s.btn}>Search</span>
          </div>
        </div>
        <div className={s.listing}>
          <div className={s.pinHost}>
            <Building3D />
            <Pin n={1} corner="in" />
          </div>
          <div className={s.facts}>
            <small className={s.kicker}>Featured · The Pier</small>
            <b className={s.price}>$849,000</b>
            <span className={s.factGrid}>
              <span>
                <b>2</b>
                <small>beds</small>
              </span>
              <span>
                <b>2</b>
                <small>baths</small>
              </span>
              <span>
                <b>1,120</b>
                <small>sq ft</small>
              </span>
            </span>
            <span className={`${s.btn} ${s.pinHost}`}>
              Book a viewing
              <Pin n={2} corner="after" />
            </span>
          </div>
        </div>
      </div>
    </>
  );
}

const LAYOUTS: Record<CreatorType, () => React.JSX.Element> = {
  photographer: Photographer,
  youtuber: YouTuber,
  podcaster: Podcaster,
  artist: Artist,
  streamer: Streamer,
  videographer: Videographer,
  fitness: Fitness,
  realtor: Realtor,
};

/** What looks clickable in the mock sites: hand cursor, hover states and the "just a preview" note. */
const CLICKABLE = [
  s.navBtn, s.btn, s.btnGhost, s.subscribe, s.textLink, s.card, s.thumb, s.print, s.listRow,
  s.video, s.reel, s.listen,
].map((c) => `.${c}`).concat([`.${s.links} > small`, `.${s.sideLinks} > *`, `.${s.secHeadPlain} small`]).join(", ");

export function CreatorSiteMock({ type, style, pins }: { type: CreatorType; style: SiteStyle; pins?: Pins }) {
  const Layout = LAYOUTS[type];
  // Clicking something that looks clickable shows a note there: it's only a mockup.
  const [note, setNote] = useState<{ x: number; y: number; id: number } | null>(null);
  const frame = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!note) return;
    const t = setTimeout(() => setNote(null), 2200);
    return () => clearTimeout(t);
  }, [note]);
  const onClick = (e: MouseEvent) => {
    const hit = (e.target as Element).closest(CLICKABLE);
    const box = frame.current?.getBoundingClientRect();
    if (!hit || !box) return;
    setNote({ x: e.clientX - box.left, y: e.clientY - box.top, id: e.timeStamp });
  };

  return (
    <div ref={frame} className={s.frame} data-type={type} data-style={style} aria-hidden="true" onClick={onClick}>
      <div className={s.chrome}>
        <span className={s.dots}>
          <i />
          <i />
          <i />
        </span>
        <span className={s.url}>{URLS[type]}</span>
      </div>
      <div className={s.page}>
        {/* key: replays the fade when the type changes */}
        <div key={type} className={s.site}>
          <PinCtx.Provider value={pins ?? null}>
            <Layout />
          </PinCtx.Provider>
        </div>
      </div>
      {note && (
        <span
          key={note.id}
          className={s.mockNote}
          data-below={note.y < 80 ? "" : undefined}
          style={{ "--x": `${note.x}px`, "--y": `${note.y}px` } as React.CSSProperties}
        >
          {site.styleExplorer.mockClick}
        </span>
      )}
    </div>
  );
}
