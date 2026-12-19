"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties, type ReactNode } from "react";

// Khuôn chung cho các section dạng thẻ nhân vật (Kỹ năng, Luật chơi).
// Ảnh nằm trong public/characters/<image>.webp.
export type ShowcaseCard = {
  id: string;
  image: string;
  number: string; // số in chìm phía sau ảnh
  label: string; // nhãn vàng trên thẻ
  color: string; // màu chính của thẻ
  accent: string; // màu số in chìm
  title: string; // tiêu đề lớn ở cột trái
  desc: string;
  points?: string[];
  href: string;
  cta: string;
};

type Props = {
  id: string;
  title: string;
  lead?: string;
  hint?: string;
  cards: ShowcaseCard[];
  defaultActive?: string | null;
  heading?: "h1" | "h2";
  className?: string;
  aside?: ReactNode; // nội dung đặt phía trên dãy thẻ, cột phải
};

export default function CardShowcase({ id, title, lead, hint, cards, defaultActive = null, heading = "h2", className = "", aside }: Props) {
  const [active, setActive] = useState<string | null>(defaultActive);
  const current = cards.find((c) => c.id === active) ?? null;
  const Heading = heading;
  const titleId = `${id}-title`;

  return (
    <section id={id} className={`char-select ${className}`} aria-labelledby={titleId}>
      <div className="char-bg" aria-hidden="true" />
      <div className="char-side">
        <Heading id={titleId} className="char-title">
          {title}
        </Heading>
        {lead && <p className="char-lead">{lead}</p>}
        <div className="char-info" aria-live="polite">
          {current ? (
            <div key={current.id} className="char-info-inner" style={{ "--c": current.color } as CSSProperties}>
              <p className="char-info-skill">{current.title}</p>
              <p className="char-info-desc">{current.desc}</p>
              {current.points && (
                <ul className="char-info-points">
                  {current.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              )}
              <Link className="pill char-cta" href={current.href}>
                {current.cta}
              </Link>
            </div>
          ) : (
            hint && <p className="char-hint">{hint}</p>
          )}
        </div>
      </div>

      <div className="char-stage">
        {aside}
        <ul className="char-row" role="list">
          {cards.map((c, i) => {
            const on = c.id === active;
            return (
              <li
                key={c.id}
                className={`char-card${on ? " on" : ""}${active && !on ? " dim" : ""}`}
                style={{ "--c": c.color, "--a": c.accent, "--i": i } as CSSProperties}
                onMouseEnter={() => setActive(c.id)}
              >
                <button
                  type="button"
                  className="char-hit"
                  aria-pressed={on}
                  aria-label={c.label}
                  onFocus={() => setActive(c.id)}
                  onClick={() => setActive(c.id)}
                />
                <span className="char-num" aria-hidden="true">
                  {c.number}
                </span>
                <span className="char-figure">
                  <Image className="char-img" src={`/characters/${c.image}.webp`} alt="" fill sizes="(max-width: 700px) 70vw, 30vw" />
                </span>
                <span className="char-shine" aria-hidden="true" />
                <span className="char-plate" aria-hidden="true">
                  <span className="char-skill">{c.label}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
