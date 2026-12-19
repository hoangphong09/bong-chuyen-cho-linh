"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties } from "react";

// Ảnh nhân vật nằm trong public/characters/. Đổi ảnh: chép file mới đè lên cùng tên.
type Character = {
  id: string;
  name: string;
  team: string;
  number: string;
  skill: string;
  href: string; // nút "Học ..." dẫn tới đây
  desc: string;
  color: string; // màu chính của thẻ
  accent: string; // màu điểm nhấn
  focus?: string; // vị trí khung ảnh (object-position), mặc định "50% 0%"
};

const CHARACTERS: Character[] = [
  {
    id: "nishinoya",
    name: "Nishinoya",
    team: "Karasuno",
    number: "4",
    skill: "Đỡ bước 1",
    href: "/ky-nang#dem-bong",
    desc: "Chạm đầu tiên của cả pha bóng: đệm quả phát hoặc quả đập của đối phương lên thật đẹp cho chuyền hai.",
    color: "#F07F2B",
    accent: "#1E2A55",
  },
  {
    id: "kuroo",
    name: "Kuroo",
    team: "Nekoma",
    number: "1",
    skill: "Chắn bóng",
    href: "/ky-nang#chan-bong",
    desc: "Bật nhảy sát lưới, giơ thẳng hai tay để chặn đường đập của đối phương. Bức tường đầu tiên của đội.",
    color: "#D93A43",
    accent: "#1B1B1F",
  },
  {
    id: "oikawa",
    name: "Oikawa",
    team: "Aoba Johsai",
    number: "1",
    skill: "Chuyền bóng",
    href: "/ky-nang#chuyen-bong",
    desc: "Dùng đầu ngón tay đẩy bóng lên đúng tầm cho đồng đội đập. Người chuyền quyết định quả bóng đi về đâu.",
    color: "#5CC3B0",
    accent: "#FFFFFF",
  },
  {
    id: "ushijima",
    name: "Ushijima",
    team: "Shiratorizawa",
    number: "1",
    skill: "Đập bóng",
    href: "/ky-nang#dap-bong",
    desc: "Chạy đà, bật cao và đánh bóng thật mạnh xuống sân đối phương. Cách ghi điểm mạnh mẽ nhất.",
    color: "#8E3F7E",
    accent: "#FFFFFF",
  },
  {
    id: "yamaguchi",
    name: "Yamaguchi",
    team: "Karasuno",
    number: "12",
    skill: "Phát bóng",
    href: "/ky-nang#phat-bong",
    desc: "Đứng sau vạch cuối sân và đưa bóng sang bên kia để mở đầu pha bóng. Một quả phát khó có thể ghi điểm ngay.",
    color: "#1E2A55",
    accent: "#F07F2B",
  },
  {
    id: "kenma",
    name: "Kenma",
    team: "Nekoma",
    number: "5",
    skill: "Chiến thuật",
    href: "/vi-tri#sit-title",
    desc: "Quan sát đối phương, đoán trước họ sẽ đánh đi đâu và sắp xếp cả đội đứng đúng chỗ. Chơi bằng cái đầu nhiều hơn sức mạnh.",
    color: "#B8323A",
    accent: "#F2C14E",
    focus: "50% 22%",
  },
];

export default function CharacterSelect() {
  const [active, setActive] = useState<string | null>(null);
  const current = CHARACTERS.find((c) => c.id === active) ?? null;

  const info = (
    <div className="char-info" aria-live="polite">
      {current ? (
        <div key={current.id} className="char-info-inner" style={{ "--c": current.color } as CSSProperties}>
          <p className="char-info-skill">{current.skill}</p>
          <p className="char-info-desc">{current.desc}</p>
          <Link className="pill char-cta" href={current.href}>
            Học {current.skill.toLowerCase()}
          </Link>
        </div>
      ) : (
        <p className="char-hint">Rê chuột hoặc chạm vào một nhân vật để chọn cách chơi.</p>
      )}
    </div>
  );

  return (
    <section className="char-select" aria-labelledby="char-title">
      <div className="char-bg" aria-hidden="true" />
      <div className="char-side">
        <h1 id="char-title" className="char-title">
          Hôm nay Linh muốn chơi bóng thế nào?
        </h1>
        {info}
      </div>

      <ul className="char-row" role="list">
        {CHARACTERS.map((c, i) => {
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
                aria-label={`${c.name}: ${c.skill}`}
                onFocus={() => setActive(c.id)}
                onClick={() => setActive(c.id)}
              />
              <span className="char-num" aria-hidden="true">
                {c.number}
              </span>
              <span className="char-figure">
                <Image
                  className="char-img"
                  src={`/characters/${c.id}.webp`}
                  alt=""
                  fill
                  sizes="(max-width: 700px) 70vw, 30vw"
                  priority={i < 3}
                  style={c.focus ? { objectPosition: c.focus } : undefined}
                />
              </span>
              <span className="char-shine" aria-hidden="true" />
              <span className="char-plate" aria-hidden="true">
                <span className="char-name">{c.name}</span>
                <span className="char-skill">{c.skill}</span>
              </span>
            </li>
          );
        })}
      </ul>

    </section>
  );
}
