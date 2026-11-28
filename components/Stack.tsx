import type { ReactNode } from "react";
import {
  siClaude,
  siCplusplus,
  siCss,
  siDocker,
  siGrafana,
  siHtml5,
  siApachekafka,
  siBazel,
  siGo,
  siJest,
  siKubernetes,
  siLinux,
  siPytest,
  siRedux,
  siTerraform,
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

// Brand logos from Simple Icons (CC0). Brands missing from the set (AWS, OpenAI,
// Azure, Playwright…) and non-brand items get generic icons.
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
  Redux: siRedux,
  Go: siGo,
  Kubernetes: siKubernetes,
  Terraform: siTerraform,
  Jest: siJest,
  pytest: siPytest,
  Linux: siLinux,
  Bazel: siBazel,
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
  Azure: <path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 9.3 4.4 4.4 0 0 0 7 18Z" />,
  WebSockets: (
    <>
      <path d="M4 9h13l-3-3" />
      <path d="M20 15H7l3 3" />
    </>
  ),
  pgvector: (
    <>
      <ellipse cx="12" cy="6" rx="7" ry="2.5" />
      <path d="M5 6v12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V6" />
      <path d="M9 14l3-3 3 3" />
    </>
  ),
  "LiDAR point clouds": (
    <>
      <circle cx="12" cy="12" r="1.5" />
      <path d="M7.5 7.5a6.4 6.4 0 0 0 0 9M16.5 7.5a6.4 6.4 0 0 1 0 9M4.6 4.6a10.5 10.5 0 0 0 0 14.8M19.4 4.6a10.5 10.5 0 0 1 0 14.8" />
    </>
  ),
  YOLO: (
    <>
      <path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4" />
      <rect x="8" y="8" width="8" height="8" rx="1" />
    </>
  ),
  OCR: (
    <>
      <path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4" />
      <path d="M8 10h8M8 14h5" />
    </>
  ),
  "CI/CD": (
    <>
      <path d="M17 4l3 3-3 3" />
      <path d="M20 7H9a5 5 0 0 0 0 10h1" />
      <path d="M7 20l-3-3 3-3" />
      <path d="M4 17h11a5 5 0 0 0 1-9.9" />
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
      {generic[name] ?? (
        <>
          <path d="M8 7l-5 5 5 5" />
          <path d="M16 7l5 5-5 5" />
        </>
      )}
    </svg>
  );
}

const pad = (n: number) => String(n).padStart(2, "0");

/** Hover colour: the brand colour, unless it's too dark to see on the dark theme. */
function hoverColor(hex?: string) {
  if (!hex) return "var(--deep)";
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return lum < 0.06 ? "var(--ink)" : `#${hex}`;
}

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
                  style={{ "--brand": hoverColor(brand[name]?.hex) } as React.CSSProperties}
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
