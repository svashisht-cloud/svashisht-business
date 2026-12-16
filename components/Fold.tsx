"use client";

import { useId, useState, type ReactNode } from "react";
import { usePhone } from "@/lib/usePhone";
import s from "./Fold.module.css";

/**
 * Phones only: hides `children` behind a toggle, to keep long sections short.
 * On wider screens the toggle isn't shown (or, for `head`, is plain text) and
 * the content is always open, so desktop looks exactly as before.
 *
 * `label`: a separate toggle line ("What we built +").
 * `head`: the toggle is the heading itself (Process step titles); `headAs`
 * and `headClass` keep the heading's element and style.
 */
export function Fold({
  label,
  head,
  headAs: Head = "h3",
  headClass = "",
  className = "",
  children,
}: {
  label?: ReactNode;
  head?: ReactNode;
  headAs?: "h3" | "p";
  headClass?: string;
  className?: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const phone = usePhone();
  const id = useId();
  const toggle = {
    type: "button" as const,
    "aria-expanded": phone ? open : undefined,
    "aria-controls": phone ? id : undefined,
    tabIndex: phone ? undefined : -1,
    onClick: () => phone && setOpen((o) => !o),
  };

  return (
    <div className={`${s.fold} ${className}`} data-open={open || undefined}>
      {head ? (
        <Head className={headClass}>
          <button {...toggle} className={s.headBtn}>
            {head}
            <span className={s.icon} aria-hidden="true" />
          </button>
        </Head>
      ) : (
        <button {...toggle} className={s.toggle} aria-hidden={phone ? undefined : true}>
          {label}
          <span className={s.icon} aria-hidden="true" />
        </button>
      )}
      <div id={id} className={s.body}>
        {children}
      </div>
    </div>
  );
}
