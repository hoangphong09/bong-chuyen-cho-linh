"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties } from "react";

// Sáu vị trí trên sân. Ảnh nằm trong public/characters/.
// x, y: toạ độ trên sơ đồ (%), lưới ở phía trên.
type Position = {
  id: string;
  zone: number;
  name: string;
  en: string;
  image: string;
  color: string;
  x: number;
  y: number;
  role: string;
  jobs: string[];
  need: string;
};

const POSITIONS: Position[] = [
  {
    id: "oh-front",
    zone: 4,
    name: "Chủ công hàng trên",
    en: "Outside hitter",
    image: "yamamoto",
    color: "#D93A43",
    x: 18,
    y: 20,
    role: "Tay đập cánh trái, người nhận nhiều bóng tấn công nhất đội.",
    jobs: ["Đập bóng từ vị trí số 4, bên trái lưới", "Chắn đối chuyền của đối phương", "Xử lý những quả bóng khó khi chuyền hai hết lựa chọn"],
    need: "Bật nhảy tốt, đập được nhiều hướng, bền sức suốt trận.",
  },
  {
    id: "mb",
    zone: 3,
    name: "Chắn giữa",
    en: "Middle blocker",
    image: "tendo",
    color: "#8E3F7E",
    x: 50,
    y: 20,
    role: "Bức tường giữa lưới: chắn bóng và đánh những quả rất nhanh.",
    jobs: ["Chắn giữa lưới, chạy sang hai biên chắn cùng đồng đội", "Đập nhanh ngay sát chuyền hai", "Nhảy giả để kéo hàng chắn đối phương đi theo"],
    need: "Chiều cao, phản xạ nhanh, đoán được chuyền hai đối phương định chuyền cho ai.",
  },
  {
    id: "opp",
    zone: 2,
    name: "Đối chuyền",
    en: "Opposite",
    image: "ushijima",
    color: "#8E3F7E",
    x: 82,
    y: 20,
    role: "Tay ghi điểm chủ lực ở cánh phải, đứng chéo với chuyền hai.",
    jobs: ["Đập bóng từ vị trí số 2, bên phải lưới", "Đập cả từ hàng sau, sau vạch 3 mét", "Chắn chủ công của đối phương"],
    need: "Sức bật và sức đập mạnh. Người thuận tay trái có lợi thế ở cánh này.",
  },
  {
    id: "libero",
    zone: 5,
    name: "Libero",
    en: "Libero",
    image: "yaku",
    color: "#D93A43",
    x: 18,
    y: 66,
    role: "Chuyên gia phòng thủ, mặc áo khác màu với cả đội.",
    jobs: ["Đỡ phát bóng và cứu những quả đập mạnh", "Chỉ chơi ở hàng sau, ra vào sân không tính lượt thay người", "Không được phát bóng, chắn bóng hay đập bóng cao hơn mép lưới"],
    need: "Phản xạ nhanh, đệm bóng chuẩn, không ngại lăn ngã.",
  },
  {
    id: "oh-back",
    zone: 6,
    name: "Chủ công hàng dưới",
    en: "Outside hitter (hàng sau)",
    image: "iwaizumi",
    color: "#5CC3B0",
    x: 50,
    y: 80,
    role: "Chủ công thứ hai, đang ở hàng sau: vừa phòng thủ vừa chờ cơ hội tấn công.",
    jobs: ["Đỡ phát bóng cùng libero", "Bật nhảy từ sau vạch 3 mét để đập bóng", "Lên hàng trên làm chủ công chính khi đội xoay vòng"],
    need: "Đỡ bước một chắc, toàn diện cả công lẫn thủ, bền bỉ.",
  },
  {
    id: "setter",
    zone: 1,
    name: "Chuyền hai",
    en: "Setter",
    image: "oikawa",
    color: "#5CC3B0",
    x: 82,
    y: 66,
    role: "Bộ não của đội: quyết định quả bóng tiếp theo sẽ đến tay ai.",
    jobs: ["Chạm bóng lần hai trong hầu hết các pha tấn công", "Chọn người đập và đẩy bóng đúng tầm của người đó", "Đánh lừa hàng chắn đối phương"],
    need: "Đôi tay mềm, đọc trận đấu nhanh, bình tĩnh và nói chuyện với đồng đội nhiều.",
  },
];

export default function PositionShowcase() {
  const [active, setActive] = useState("setter");
  const p = POSITIONS.find((x) => x.id === active)!;

  return (
    <section className="pos-show" aria-labelledby="pos-title">
      <div className="pos-bg" aria-hidden="true" />

      <div className="pos-left">
        <h2 id="pos-title" className="pos-title">
          Sáu người, sáu vị trí
        </h2>
        <p className="pos-lead">Trỏ vào từng vị trí trên sân để xem người đó làm gì.</p>

        <div className="pos-court" role="group" aria-label="Sơ đồ sân nhìn từ trên xuống, lưới ở phía trên">
          <span className="pos-net" aria-hidden="true">Lưới</span>
          <span className="pos-line3" aria-hidden="true" />
          <span className="pos-line3-label" aria-hidden="true">Vạch 3 mét</span>
          <span className="pos-row-label front" aria-hidden="true">Hàng trên</span>
          <span className="pos-row-label back" aria-hidden="true">Hàng dưới</span>
          {POSITIONS.map((x) => {
            const on = x.id === active;
            return (
              <button
                key={x.id}
                type="button"
                className={`pos-marker${on ? " on" : ""}`}
                style={{ left: `${x.x}%`, top: `${x.y}%`, "--c": x.color } as CSSProperties}
                aria-pressed={on}
                onMouseEnter={() => setActive(x.id)}
                onFocus={() => setActive(x.id)}
                onClick={() => setActive(x.id)}
              >
                <span className="pos-zone">{x.zone}</span>
                <span className="pos-label">{x.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="pos-right" aria-live="polite">
        <div key={p.id} className="pos-card" style={{ "--c": p.color } as CSSProperties}>
          <span className="pos-card-num" aria-hidden="true">
            {p.zone}
          </span>
          <span className="pos-card-figure">
            <Image src={`/characters/${p.image}.webp`} alt="" fill sizes="(max-width: 900px) 60vw, 25vw" className="pos-card-img" />
          </span>
        </div>
        <div key={`${p.id}-text`} className="pos-info">
          <p className="pos-info-zone">Vị trí số {p.zone}</p>
          <h3 className="pos-info-name">{p.name}</h3>
          <p className="pos-info-en">Tiếng Anh: {p.en}</p>
          <p className="pos-info-role">{p.role}</p>
          <h4>Nhiệm vụ</h4>
          <ul>
            {p.jobs.map((j) => (
              <li key={j}>{j}</li>
            ))}
          </ul>
          <h4>Yêu cầu</h4>
          <p>{p.need}</p>
          <Link className="pill char-cta" href="/vi-tri">
            Xem họ di chuyển trên sân
          </Link>
        </div>
      </div>
    </section>
  );
}
