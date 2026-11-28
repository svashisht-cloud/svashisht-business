import type { ReactNode } from "react";
import {
  siClaude,
  siCplusplus,
  siCss,
  siDocker,
  siGrafana,
  siHtml5,
  siApachekafka,
  siJavascript,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPython,
  siReact,
  siRedis,
  siRos,
  siSupabase,
  siTailwindcss,
  siThreedotjs,
  siTypescript,
  siVercel,
  siVitest,
  siZod,
  type SimpleIcon,
} from "simple-icons";
import { site } from "@/content/site";
import { Label } from "./Label";
import s from "./Stack.module.css";

// Brand logos from Simple Icons (CC0). AWS and OpenAI aren't in the set, so they
// get generic icons, as do the non-brand items.
const brand: Record<string, SimpleIcon> = {
  React: siReact,
  "Next.js": siNextdotjs,
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  "Tailwind CSS": siTailwindcss,
  HTML: siHtml5,
  CSS: siCss,
  "Three.js": siThreedotjs,
  "Node.js": siNodedotjs,
  Python: siPython,
  "C++": siCplusplus,
  Kafka: siApachekafka,
  Docker: siDocker,
  PostgreSQL: siPostgresql,
  Supabase: siSupabase,
  Redis: siRedis,
  Vercel: siVercel,
  Claude: siClaude,
  ROS: siRos,
  Grafana: siGrafana,
  Vitest: siVitest,
  Zod: siZod,
};

const generic: Record<string, ReactNode> = {
  AWS: <path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 9.3 4.4 4.4 0 0 0 7 18Z" />,
  OpenAI: <path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9Z" />,
  "RAG pipelines": (
    <>
      <path d="M8 3h7l4 4v11a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
      <path d="M14 3v5h5" />
      <circle cx="11.5" cy="13.5" r="2.5" />
      <path d="M13.3 15.3 15.5 17.5" />
    </>
  ),
  "AI agents": (
    <>
      <rect x="5" y="8" width="14" height="11" rx="3" />
      <path d="M12 4.5V8" />
      <circle cx="12" cy="3.5" r="1" />
      <path d="M9.5 13.5h.01M14.5 13.5h.01" strokeWidth="2.4" />
    </>
  ),
};

function Icon({ name }: { name: string }) {
  const b = brand[name];
  if (b) {
    return (
      <svg className={s.icon} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d={b.path} />
      </svg>
    );
  }
  return (
    <svg className={s.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {generic[name]}
    </svg>
  );
}

const pad = (n: number) => String(n).padStart(2, "0");

export function Stack() {
  const st = site.stack;
  return (
    <section id="stack" className={`${s.section} screen spec`} aria-labelledby="stack-title">
      <div className={s.head}>
        <Label n="04" title={st.label} />
        <h2 id="stack-title" className={`${s.heading} reveal-mask`}>
          {st.heading}
        </h2>
        <p className={s.intro}>{st.intro}</p>
      </div>
      <div className={`${s.rows} reveal-seq`}>
        {st.groups.map((g) => (
          <div key={g.name} className={s.row}>
            <h3 className={s.cat}>
              {g.name} <span className={s.count}>/ {pad(g.items.length)}</span>
            </h3>
            <ul className={s.chips}>
              {g.items.map((name) => (
                <li
                  key={name}
                  className={s.chip}
                  style={{ "--brand": brand[name] ? `#${brand[name].hex}` : "var(--deep)" } as React.CSSProperties}
                >
                  <Icon name={name} />
                  {name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
