"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type PointerEvent } from "react";

// Màn chào ở lần đầu vào trang chủ.
// Script trong app/layout.tsx thêm class "show-welcome" vào <html> trước khi trang hiện,
// nên màn này không nhấp nháy. Thêm ?welcome vào đường dẫn để xem lại.
// Chọn "Mình là lính mới" thì section Luật chơi hiện ở đầu trang chủ (class "rules-first").
export const WELCOME_KEY = "bcl-welcome-seen";

// Ảnh nằm trong public/characters/; màu là màu chính của đội.
const CHARACTERS: { id: string; color: string }[] = [
  { id: "nishinoya", color: "#F07F2B" },
  { id: "kuroo", color: "#D93A43" },
  { id: "oikawa", color: "#3FAE9A" },
  { id: "ushijima", color: "#8E3F7E" },
  { id: "yamaguchi", color: "#3550B0" },
  { id: "kenma", color: "#B8323A" },
  { id: "tendo", color: "#8E3F7E" },
  { id: "yamamoto", color: "#D93A43" },
  { id: "yaku", color: "#C9363F" },
  { id: "iwaizumi", color: "#3FAE9A" },
];

const CHOICES = [
  { key: "new", tag: "Lựa chọn 1", title: "Mình là lính mới", sub: "Bắt đầu từ luật chơi cơ bản" },
  { key: "know", tag: "Lựa chọn 2", title: "Mình đã tìm hiểu cơ bản về bóng chuyền rồi", sub: "Vào thẳng phần vị trí và kỹ năng" },
] as const;

type ChoiceKey = (typeof CHOICES)[number]["key"];

function pickTwo() {
  const a = Math.floor(Math.random() * CHARACTERS.length);
  let b = Math.floor(Math.random() * (CHARACTERS.length - 1));
  if (b >= a) b += 1;
  return [CHARACTERS[a], CHARACTERS[b]];
}

const noop = () => () => {};

// Cặp nhân vật chỉ được chọn trên trình duyệt (một lần mỗi lần tải trang),
// không bao giờ khi dựng sẵn trang trên máy chủ.
let clientPicks: ReturnType<typeof pickTwo> | null = null;
const getPicks = () => (clientPicks ??= pickTwo());
const getNoPicks = () => null;

export default function WelcomeGate() {
  // null khi dựng sẵn trang; trên trình duyệt là hai nhân vật ngẫu nhiên.
  const picks = useSyncExternalStore(noop, getPicks, getNoPicks);
  const [chosen, setChosen] = useState<ChoiceKey | null>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(
    () => () => {
      window.clearTimeout(timer.current);
      document.documentElement.classList.remove("show-welcome", "welcome-leaving");
    },
    [],
  );

  function choose(key: ChoiceKey) {
    if (chosen) return;
    setChosen(key);
    try {
      localStorage.setItem(WELCOME_KEY, key);
    } catch {}
    const html = document.documentElement;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    timer.current = window.setTimeout(
      () => {
        // Lính mới: section Luật chơi hiện ở đầu trang chủ.
        html.classList.toggle("rules-first", key === "new");
        window.scrollTo(0, 0);
        html.classList.add("welcome-leaving");
        timer.current = window.setTimeout(() => html.classList.remove("show-welcome", "welcome-leaving"), still ? 0 : 750);
      },
      still ? 0 : 650,
    );
  }

  function tilt(e: PointerEvent<HTMLButtonElement>) {
    if (e.pointerType !== "mouse" || chosen) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.setProperty("--rx", `${(-y * 10).toFixed(2)}deg`);
    e.currentTarget.style.setProperty("--ry", `${(x * 12).toFixed(2)}deg`);
    e.currentTarget.style.setProperty("--mx", `${((x + 0.5) * 100).toFixed(1)}%`);
  }

  function untilt(e: PointerEvent<HTMLButtonElement>) {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  }

  return (
    <div className={`welcome${chosen ? ` chosen-${chosen}` : ""}`} role="dialog" aria-modal="true" aria-labelledby="welcome-title">
      <div className="welcome-bands" aria-hidden="true">
        <span className="band band-orange" />
        <span className="band band-yellow" />
      </div>

      <div className="welcome-inner">
        <p className="welcome-kicker">Chào Linh!</p>
        <h2 id="welcome-title" className="welcome-title">
          Bạn đã biết những điều cơ bản về bóng chuyền chưa?
        </h2>

        <div className="welcome-cards">
          {CHOICES.map((c, i) => {
            const ch = picks?.[i];
            const state = chosen ? (chosen === c.key ? " picked" : " dropped") : "";
            return (
              <button
                key={c.key}
                type="button"
                className={`welcome-card${state}`}
                style={{ "--c": ch?.color ?? "#1B3A9E", "--i": i } as CSSProperties}
                onClick={() => choose(c.key)}
                onPointerMove={tilt}
                onPointerLeave={untilt}
                disabled={!!chosen}
              >
                <span className="wc-inner">
                  <span className="wc-bg" aria-hidden="true" />
                  {ch && (
                    <span className="wc-figure" aria-hidden="true">
                      <Image src={`/characters/${ch.id}.webp`} alt="" fill sizes="(max-width: 700px) 50vw, 30vw" priority />
                    </span>
                  )}
                  <span className="wc-shine" aria-hidden="true" />
                  <span className="wc-text">
                    <span className="wc-tag">{c.tag}</span>
                    <span className="wc-title">{c.title}</span>
                    <span className="wc-sub">{c.sub}</span>
                  </span>
                </span>
              </button>
            );
          })}
          <span className="welcome-or" aria-hidden="true">
            hay
          </span>
        </div>
      </div>

    </div>
  );
}
