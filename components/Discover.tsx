import { site } from "@/content/site";
import { accent } from "./Accent";
import { Label } from "./Label";
import { DiscoverStory } from "./discover/DiscoverStory";
import s from "./discover/Discover.module.css";

/**
 * "Get discovered": how a sponsor finds a creator, told on a globe. A made-up
 * brand in Berlin searches, an arc flies to the creator's site, and a collab
 * request arrives. The numbered steps on the left are the accessible version;
 * the globe and its cards are decorative.
 */
export function Discover() {
  const d = site.discover;
  return (
    <section id="discover" className={`${s.section} screen on-dark spec`} aria-labelledby="discover-title">
      <div className="dots" aria-hidden="true" />
      <DiscoverStory
        head={
          <>
            <Label title={d.label} tone="dark" warm />
            <h2 id="discover-title" className={`${s.heading} reveal-mask`}>
              {accent(d.heading)}
            </h2>
            <p className={s.intro}>{d.intro}</p>
          </>
        }
      />
    </section>
  );
}
