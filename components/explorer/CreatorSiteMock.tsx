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
  youtuber: "kairivers.com",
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

/** A made-up person: head and shoulders, in one of four looks (`tone`). */
function Person({ tone = 0, className = "" }: { tone?: number; className?: string }) {
  return <i className={`${s.person} ${className}`} data-tone={tone % 4} />;
}

/** A round avatar with a made-up person in it. */
function Avatar({ tone = 0, className = "" }: { tone?: number; className?: string }) {
  return (
    <i className={`${s.avatar} ${className}`} data-tone={tone % 4}>
      <Person tone={tone} />
    </i>
  );
}

/** A video thumbnail: a scene, the creator, big title text, a duration and (optionally) how much was watched. */
type Scene = "river" | "glacier" | "summit" | "camp";

function Thumb({ v, tone, text, mark, duration, watched, big, scene }: { v: number; tone: number; text: string; mark?: string; duration: string; watched?: number; big?: boolean; scene?: Scene }) {
  return (
    <span className={`${s.video} ${big ? s.videoBig : ""}`}>
      <Pic v={v} className={s.thumbScene} />
      {scene && (
        <span className={s.scene} data-scene={scene}>
          <i className={s.peaks} />
          <i className={s.ground} />
          <i className={s.prop} />
        </span>
      )}
      <Person tone={tone} className={s.thumbPerson} />
      <b className={s.thumbText}>
        {text}
        {mark && <em>{mark}</em>}
      </b>
      {big && <i className={s.play}>▶</i>}
      <small className={s.duration}>{duration}</small>
      {watched != null && <i className={s.watched} style={{ "--w": `${watched}%` } as React.CSSProperties} />}
    </span>
  );
}

/** Podcast cover art: a table setting seen from above, the show's name, the episode. */
function CoverArt({ v = 0, ep, mini }: { v?: number; ep?: string; mini?: boolean }) {
  return (
    <span className={`${s.coverArt} ${mini ? s.coverMini : ""}`} data-v={v % 3}>
      <i className={s.plate} />
      <i className={s.fork} />
      <i className={s.knife} />
      {!mini && <b className={s.coverTitle}>The Long Table</b>}
      {ep && <small className={s.epBadge}>{ep}</small>}
    </span>
  );
}

/** A made-up painting: river, herons, fog or dusk, on paper. */
function Art({ kind, className = "" }: { kind: "river" | "herons" | "fog" | "dusk"; className?: string }) {
  return (
    <span className={`${s.pic} ${s.art} ${className}`} data-art={kind}>
      {kind === "river" && (
        <>
          <i className={s.ridge} />
          <i className={s.river} />
          <i className={`${s.river} ${s.riverB}`} />
        </>
      )}
      {kind === "herons" && (
        <>
          <i className={s.water} />
          <i className={s.heron} />
          <i className={`${s.heron} ${s.heronB}`} />
        </>
      )}
      {kind === "fog" && (
        <>
          <i className={`${s.trees} ${s.treesFar}`} />
          <i className={s.trees} />
        </>
      )}
      {kind === "dusk" && (
        <>
          <i className={s.sun} />
          <i className={s.water} />
        </>
      )}
    </span>
  );
}

/** A film still: sky, sun, hills and small figures. v0 dusk (a couple), v1 morning, v2 night. */
function Film({ v = 0, className = "" }: { v?: number; className?: string }) {
  return (
    <span className={`${s.pic} ${s.film} ${className}`} data-film={v % 3}>
      <i className={s.filmSun} />
      <i className={s.far} />
      <i className={s.near} />
      <i className={s.figure} />
      {v % 3 === 0 && <i className={`${s.figure} ${s.figureB}`} />}
    </span>
  );
}

/** A platform game in progress, for the stream. */
function Game() {
  return (
    <span className={`${s.pic} ${s.game}`}>
      <i className={s.stars} />
      <i className={s.ground} />
      <i className={s.plat} style={{ left: "16%", bottom: "30%", width: "16%" }} />
      <i className={s.plat} style={{ left: "40%", bottom: "46%", width: "12%" }} />
      <i className={s.plat} style={{ left: "60%", bottom: "28%", width: "18%" }} />
      <i className={s.coin} style={{ left: "44%", bottom: "58%" }} />
      <i className={s.coin} style={{ left: "48%", bottom: "58%" }} />
      <i className={s.coin} style={{ left: "66%", bottom: "38%" }} />
      <i className={s.runner} />
    </span>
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
   title and chapters, latest videos that update themselves, a brand strip. */
/* Two channels share this layout: the explorer's plain one and the home hero's Kai
   Rivers (vivid), with its own videos and calls to action aimed at sponsors. */
const YT = {
  plain: {
    featured: { text: "10 days,", mark: "on foot", d: "18:42", v: 1, tone: 0, scene: undefined as Scene | undefined },
    kicker: "New every Friday",
    headline: "I hiked the whole coast in 10 days",
    stats: "1.2M views · 3 days ago · 48K likes",
    chapters: [
      ["0:00", "The plan"],
      ["3:12", "Day 1: fog and 30 km"],
      ["11:40", "The hardest climb"],
    ],
    latest: [
      { title: "Packing for 10 days", meta: "88K views · 1 week ago", text: "What I", mark: "packed", d: "12:08", tone: 0, w: 100, scene: undefined as Scene | undefined },
      { title: "Best budget tent?", meta: "120K views · 2 weeks ago", text: "$40 vs", mark: "$400", d: "16:55", tone: 0, scene: undefined },
      { title: "Lost on day 3", meta: "64K views · 3 weeks ago", text: "We got", mark: "lost", d: "9:31", tone: 1, scene: undefined },
    ],
    strip: { title: "Brands: work with me", text: "Send your budget and dates in one form.", cta: "Start a collab" },
  },
  vivid: {
    featured: { text: "200 km", mark: "solo", d: "24:16", v: 1, tone: 0, scene: "river" as Scene },
    kicker: "New every Sunday",
    headline: "I kayaked 200 km down a wild river, alone",
    stats: "2.1M views · 4 days ago · 96K likes",
    chapters: [
      ["0:00", "Day 1: the put-in"],
      ["4:25", "The rapids I almost skipped"],
      ["13:02", "Camping on a sandbar"],
    ],
    latest: [
      { title: "A night on a glacier", meta: "1.4M views · 1 week ago", text: "−18°", mark: "no tent", d: "19:40", tone: 0, w: 100, scene: "glacier" as Scene },
      { title: "Sunrise from 4,000 m", meta: "860K views · 2 weeks ago", text: "4,000 m", mark: "at 5am", d: "15:12", tone: 2, scene: "summit" as Scene },
      { title: "$30 kit vs pro gear", meta: "1.1M views · 3 weeks ago", text: "$30 vs", mark: "$900", d: "21:05", tone: 0, scene: "camp" as Scene },
    ],
    strip: { title: "Sponsor a video", text: "2.4M subscribers · 68% aged 18–34. Rates in the media kit.", cta: "Get the media kit" },
  },
};

function YouTuber({ vivid }: { vivid?: boolean }) {
  const c = vivid ? YT.vivid : YT.plain;
  const strip = (
    <div className={s.strip}>
      <span>
        <b>{c.strip.title}</b>
        <small>{c.strip.text}</small>
      </span>
      <span className={s.brands}>
        <i>RIDGELINE</i>
        <i>Camp&amp;Co</i>
        <i>northpaw</i>
      </span>
      <span className={s.btn}>{c.strip.cta}</span>
    </div>
  );
  return (
    <>
      <div className={s.nav}>
        <span className={s.channel}>
          <i className={s.portrait} />
          <b className={s.logo}>Kai Rivers</b>
          <small className={s.badge}>2.4M</small>
        </span>
        <span className={s.links}>
          <small>Videos</small>
          <small>Gear</small>
          <small className={s.pinHost}>
            Newsletter
            <Pin n={3} corner="below" flip />
          </small>
        </span>
        {vivid ? (
          <span className={s.navCtas}>
            <span className={s.subscribeGhost}>Subscribe</span>
            <span className={s.subscribe}>Work with me</span>
          </span>
        ) : (
          <span className={s.subscribe}>Subscribe</span>
        )}
      </div>
      <div className={s.flow}>
        <div className={s.featured}>
          <Thumb
            v={c.featured.v}
            tone={c.featured.tone}
            text={c.featured.text}
            mark={c.featured.mark}
            duration={c.featured.d}
            watched={34}
            big
            scene={c.featured.scene}
          />
          <span className={s.featuredText}>
            <small className={s.kicker}>{c.kicker}</small>
            <b className={s.headline}>{c.headline}</b>
            <small>{c.stats}</small>
            <span className={s.chapters}>
              {c.chapters.map(([t, label]) => (
                <small key={t}>
                  <b>{t}</b> {label}
                </small>
              ))}
            </span>
            <span className={s.row2}>
              <span className={s.btn}>Watch now</span>
              <span className={`${s.btnGhost} ${s.pinHost}`}>
                {vivid ? "Sponsor a video" : "Work with me"}
                <Pin n={2} corner="tr" />
              </span>
            </span>
          </span>
        </div>
        {/* Kai's sponsor strip sits high, where brands see it first. */}
        {vivid && strip}
        <div className={s.secHeadPlain}>
          <b>Latest videos</b>
          <small>Updates automatically</small>
        </div>
        <div className={`${s.latest} ${s.pinHost}`}>
          <Pin n={1} />
          {c.latest.map((x, i) => (
            <span key={x.title} className={s.thumb}>
              <Thumb v={i + 2} tone={x.tone} text={x.text} mark={x.mark} duration={x.d} watched={x.w} scene={x.scene} />
              <b>{x.title}</b>
              <small>{x.meta}</small>
            </span>
          ))}
        </div>
        {!vivid && strip}
      </div>
    </>
  );
}

const WAVE = [4, 7, 5, 9, 6, 10, 8, 5, 7, 11, 9, 6, 8, 5, 9, 7, 10, 6, 4, 7, 9, 5, 8, 6, 10, 7, 5, 8, 6, 4];

/* Round cover mark, "Listen on" icons, the episode beside its cover art (guest, player,
   show notes), and an episode list with small covers. */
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
        <div className={s.epHero}>
          <span className={s.cover}>
            <CoverArt ep="EP 48" />
          </span>
          <span className={s.epText}>
            <small className={s.kicker}>New episode · June 12</small>
            <b className={s.headline}>Building a business from your kitchen</b>
            <span className={s.guest}>
              <Avatar tone={1} />
              <span>
                <b>Dana Ruiz</b>
                <small>Chef and owner, Casa Ruiz</small>
              </span>
            </span>
            <span className={`${s.player} ${s.pinHost}`}>
              <Pin n={1} />
              <i className={s.playRound}>▶</i>
              <span className={s.wave}>
                {WAVE.map((h, i) => (
                  <i key={i} style={{ height: `${h * 9}%` }} data-on={i < 9 || undefined} />
                ))}
              </span>
              <small>14:05 / 52:00</small>
              <small className={s.speed}>1×</small>
            </span>
            <span className={s.epLinks}>
              <small>Show notes</small>
              <small>Transcript</small>
              <small>Timestamps</small>
              <small className={s.rating}>★★★★★ 4.9 · 1.2K ratings</small>
            </span>
          </span>
        </div>
        <div className={`${s.list} ${s.pinHost}`}>
          <Pin n={3} />
          {[
            ["47", "Why we stopped chasing downloads", "with Theo Park", "Jun 5", "41 min"],
            ["46", "Hosting a dinner for 200", "with Amara Osei", "May 29", "58 min"],
            ["45", "Your first ten listeners", "solo episode", "May 22", "36 min"],
          ].map(([n, title, guest, date, d], i) => (
            <span key={n} className={s.listRow}>
              <b className={s.epN}>{n}</b>
              <CoverArt v={i + 1} mini />
              <span>
                <b>{title}</b>
                <small>{guest}</small>
              </span>
              <small>{date}</small>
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

/* Left sidebar like a gallery wall label (with a newsletter), an offset hero artwork with
   edition and sizes, prints hung at different heights. */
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
        <span className={s.notes}>
          <b>Studio notes</b>
          <small>New work and print drops, once a month.</small>
          <span className={s.chatInput}>Your email</span>
        </span>
        <small className={s.handle}>@inkwell.studio</small>
        <small className={s.openNote}>
          <i /> Commissions open
        </small>
      </aside>
      <div className={s.gallery}>
        <div className={s.offset}>
          <span className={`${s.artwork} ${s.pinHost}`}>
            <Pin n={3} corner="in" />
            <Art kind="river" />
          </span>
          <span className={s.caption}>
            <small className={s.kicker}>New series · 2026</small>
            <b className={s.headline}>Quiet Rivers</b>
            <small>Ink and watercolour on cotton paper. Limited edition of 50, signed and numbered.</small>
            <span className={s.sizes}>
              <small data-on="">A4 · $55</small>
              <small>A3 · $85</small>
              <small>A2 · $140</small>
            </span>
            <span className={s.btn}>Shop prints</span>
          </span>
        </div>
        <div className={`${s.hung} ${s.pinHost}`}>
          <Pin n={1} />
          {(
            [
              ["River at dusk", "$65", "dusk", ""],
              ["Two herons", "$80", "herons", "3 left"],
              ["Morning fog", "$55", "fog", "Sold out"],
            ] as const
          ).map(([title, price, kind, note]) => (
            <span key={title} className={s.hangItem}>
              <span className={s.printWrap}>
                <Art kind={kind} className={s.print} />
                {note && (
                  <small className={s.printNote} data-sold={note === "Sold out" || undefined}>
                    {note}
                  </small>
                )}
              </span>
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

/* [user, message, badge colour, kind]: kind "alert" highlights a gifted-subs line, "emote" adds one. */
const CHAT: [string, string, string, string?][] = [
  ["mossy", "that jump was insane", "#ff9f1c", "emote"],
  ["kai_02", "first time here, hi!", "#2ec4b6"],
  ["lunabyte", "gifted 5 subs!", "#e71d36", "alert"],
  ["tomtom", "clip it clip it", "#9146ff", "emote"],
  ["ren", "GG, PB pace?", "#3a86ff"],
  ["fern.irl", "the cat is back", "#ff5fa2"],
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

/* Live badge in the nav, stream (game, split timer, webcam) + chat, stream info, weekly schedule, merch strip. */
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
            <Game />
            <Pin n={1} corner="tr" flip />
            <small className={s.onAir}>
              <i /> Live · 2,431 watching
            </small>
            <span className={s.hud}>
              <b>41:12.4</b>
              <small>
                Forest <em data-good="">−0.4</em>
              </small>
              <small>
                Caves <em>+1.1</em>
              </small>
              <small>Summit —</small>
            </span>
            <span className={s.cam}>
              <Person tone={3} className={s.camPerson} />
            </span>
            <small className={s.streamTitle}>Speedrun practice, any% · day 41</small>
          </span>
          <span className={s.chat}>
            <small className={s.kicker}>Stream chat</small>
            {CHAT.map(([u, m, c, kind]) => (
              <small key={u} className={kind === "alert" ? s.alert : undefined}>
                <i className={s.chatBadge} style={{ background: c }} />
                <b style={kind === "alert" ? undefined : { color: c }}>{u}</b> {m}
                {kind === "emote" && <i className={s.emote} />}
              </small>
            ))}
            <span className={s.chatInput}>Send a message</span>
          </span>
        </div>
        <div className={s.streamInfo}>
          <Avatar tone={3} />
          <span>
            <b>Pixel Den</b>
            <small>Speedrunning a cosy platformer, one death at a time</small>
          </span>
          <span className={s.chips}>
            <small>Speedrun</small>
            <small>English</small>
            <small>Chill</small>
          </span>
          <small className={s.followers}>48.2K followers</small>
          <span className={s.btn}>Follow</span>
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

/* Menu-only nav, letterboxed showreel (timecode, scrubber, festival laurel), films listed like credits. */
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
          <Film v={0} />
          <Pin n={1} corner="in" />
          <small className={s.timecode}>● 00:00:14:08 · 4K</small>
          <span className={s.reelText}>
            <small className={s.kicker}>Showreel 2026 · 1:32</small>
            <b className={s.headline}>Films that feel like the day did.</b>
          </span>
          <span className={s.laurel}>
            <small>Official selection</small>
            <b>Northern Shorts 2025</b>
          </span>
          <i className={s.reelPlay}>▶</i>
          <i className={s.scrub} />
        </div>
        <div className={s.secHeadPlain}>
          <b>Selected films</b>
          <span className={s.filters}>
            <small data-on="">All</small>
            <small>Weddings</small>
            <small>Brands</small>
            <small>Music videos</small>
          </span>
        </div>
        <div className={`${s.credits} ${s.pinHost}`}>
          <Pin n={2} />
          {[
            ["Ana & Theo", "Wedding film · 6:20", "Director, editor", "2026", ""],
            ["Field Coffee", "Brand film · 1:45", "Director of photography", "2026", ""],
            ["Low Tide", "Music video · 3:58", "Director", "2025", "Festival pick"],
          ].map(([title, kind, role, year, award], i) => (
            <span key={title} className={s.creditRow}>
              <Film v={i} className={s.creditPic} />
              <b>
                {title}
                {award && <em className={s.award}>★ {award}</em>}
              </b>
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

const LAYOUTS: Record<CreatorType, (p: { vivid?: boolean }) => React.JSX.Element> = {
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
].map((c) => `.${c}`).concat([
  `.${s.links} > small`, `.${s.sideLinks} > *`, `.${s.secHeadPlain} small`, `.${s.sizes} > small`, `.${s.epLinks} > small`,
]).join(", ");

export type Device = "desktop" | "mobile";

/**
 * device "mobile" draws the same site on a phone: the page is laid out as a
 * container 2.5× the screen's width and only its first 40% (`.site`) shows, so
 * every cqi size grows 2.5× relative to the screen, like real mobile type; the
 * `[data-device="mobile"]` rules in the CSS then restack each layout.
 */
/** `vivid`: a brighter, sunset-coloured version of the layout (the home hero's Kai Rivers site). */
export function CreatorSiteMock({
  type,
  style,
  pins,
  device = "desktop",
  vivid,
}: {
  type: CreatorType;
  style: SiteStyle;
  pins?: Pins;
  device?: Device;
  vivid?: boolean;
}) {
  const Layout = LAYOUTS[type];
  // Clicking something that looks clickable shows a note there: it's only a mockup.
  const [note, setNote] = useState<{ x: number; y: number; id: number } | null>(null);
  const frame = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!note) return;
    const t = setTimeout(() => setNote(null), 3000);
    return () => clearTimeout(t);
  }, [note]);
  const onClick = (e: MouseEvent) => {
    const hit = (e.target as Element).closest(CLICKABLE);
    const box = frame.current?.getBoundingClientRect();
    if (!hit || !box) return;
    setNote({ x: e.clientX - box.left, y: e.clientY - box.top, id: e.timeStamp });
  };

  return (
    <div ref={frame} className={s.frame} data-type={type} data-style={style} data-device={device} data-vivid={vivid || undefined} aria-hidden="true" onClick={onClick}>
      {device === "mobile" ? (
        <div className={s.status}>
          <b>9:41</b>
          <i className={s.island} />
          <span className={s.signal}>
            <i />
            <i />
            <i />
            <i className={s.battery} />
          </span>
        </div>
      ) : (
        <div className={s.chrome}>
          <span className={s.dots}>
            <i />
            <i />
            <i />
          </span>
          <span className={s.url}>{URLS[type]}</span>
        </div>
      )}
      <div className={s.page}>
        {/* key: replays the fade when the type changes */}
        <div key={type} className={s.site}>
          <PinCtx.Provider value={pins ?? null}>
            <Layout vivid={vivid} />
          </PinCtx.Provider>
        </div>
      </div>
      {device === "mobile" && (
        <div className={s.mobileBar}>
          <span>{URLS[type]}</span>
        </div>
      )}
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
