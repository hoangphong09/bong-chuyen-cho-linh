"use client";

import { useState, useSyncExternalStore } from "react";
import { skills } from "@/lib/data";
import Video from "./Video";

// Đọc #slug trên đường dẫn, ví dụ /ky-nang#dap-bong, để mở đúng kỹ năng.
function subscribe(cb: () => void) {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
}

export default function SkillPicker() {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash, () => "");
  const [picked, setPicked] = useState<number | null>(null);
  const fromHash = skills.findIndex((k) => `#${k.slug}` === hash);
  const i = picked ?? (fromHash >= 0 ? fromHash : 1);
  const s = skills[i];

  function pick(n: number) {
    setPicked(n);
    window.history.replaceState(window.history.state, "", `#${skills[n].slug}`);
  }

  return (
    <>
      <div className="skill-picker" role="group" aria-label="Chọn kỹ năng">
        {skills.map((k, n) => (
          <button key={k.name} type="button" aria-pressed={n === i} onClick={() => pick(n)}>
            <svg viewBox="0 0 160 250" height="130" aria-hidden="true">
              <g transform="translate(60 244)" stroke="#1B3A9E" fill="none" strokeWidth="17" strokeLinecap="round" strokeLinejoin="round">
                <path d={k.body} />
                <path d={k.arms} strokeWidth="12" />
                <circle cx={k.hx} cy={k.hy} r="7" />
                <circle cx={k.bx} cy={k.by} r="13" fill="#FFD339" stroke="#12235E" strokeWidth="3" />
              </g>
            </svg>
            {k.name}
          </button>
        ))}
      </div>
      <main className="skill" aria-live="polite">
        <div className="row">
          <div className="main-col">
            <Video src={s.video} title={`Video hướng dẫn: ${s.name}`} />
          </div>
          <div className="side-col">
            <h2>{s.name}</h2>
            <p className="intro">{s.intro}</p>
          </div>
        </div>
        <div className="row top">
          <section className="main-col">
            <h3>Từng bước</h3>
            <ol className="steps">
              {s.steps.map((t, n) => (
                <li key={t}>
                  <span className="n">{n + 1}</span>
                  <span>{t}</span>
                </li>
              ))}
            </ol>
          </section>
          <div className="side-col stack">
            <section>
              <h3>Lỗi hay gặp</h3>
              <p>{s.wrong}</p>
            </section>
            <section className="callout">
              <h3>Linh tập thử nhé</h3>
              <p>{s.home}</p>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
