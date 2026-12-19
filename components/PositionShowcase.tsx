"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties } from "react";

// Vai trò: phần mô tả dùng chung cho mọi ô cùng vai trò.
type RoleId = "opp" | "mb" | "oh" | "libero" | "setter";
type Role = { name: string; color: string; role: string; jobs: string[]; need: string };

const ROLES: Record<RoleId, Role> = {
  opp: {
    name: "Đối chuyền",
    color: "#8E3F7E",
    role: "Tay ghi điểm chủ lực, đứng chéo với chuyền hai trong đội hình.",
    jobs: ["Thường được thi đấu ở biên 2, bên phải lưới", "Đập cả từ hàng sau, sau vạch 3 mét", "Chắn chủ công của đối phương"],
    need: "Sức bật và sức đập mạnh. Người thuận tay trái có lợi thế ở biên 2.",
  },
  mb: {
    name: "Chắn giữa",
    color: "#8E3F7E",
    role: "Bức tường giữa lưới: chắn bóng và đánh những quả rất nhanh.",
    jobs: ["Chắn giữa lưới, chạy sang hai biên chắn cùng đồng đội", "Đập nhanh ngay sát chuyền hai", "Nhảy giả để kéo hàng chắn đối phương đi theo"],
    need: "Chiều cao, phản xạ nhanh, đoán được chuyền hai đối phương định chuyền cho ai.",
  },
  oh: {
    name: "Chủ công",
    color: "#D93A43",
    role: "Tay đập toàn diện của đội: vừa tấn công, vừa đỡ phát bóng. Mỗi đội có hai chủ công đứng chéo nhau.",
    jobs: ["Thường được thi đấu ở biên 4, bên trái lưới", "Ở hàng trên thì đập và chắn; ở hàng dưới thì đỡ phát bóng cùng libero", "Xử lý những quả bóng khó khi chuyền hai hết lựa chọn"],
    need: "Bật nhảy tốt, đập được nhiều hướng, đỡ bước một chắc, bền sức suốt trận.",
  },
  libero: {
    name: "Libero",
    color: "#D93A43",
    role: "Chuyên gia phòng thủ, mặc áo khác màu với cả đội.",
    jobs: ["Đỡ phát bóng và cứu những quả đập mạnh", "Chỉ chơi ở hàng sau, ra vào sân không tính lượt thay người", "Không được phát bóng, chắn bóng hay đập bóng cao hơn mép lưới"],
    need: "Phản xạ nhanh, đệm bóng chuẩn, không ngại lăn ngã.",
  },
  setter: {
    name: "Chuyền hai",
    color: "#5CC3B0",
    role: "Bộ não của đội: quyết định quả bóng tiếp theo sẽ đến tay ai.",
    jobs: ["Chạm bóng lần hai trong hầu hết các pha tấn công", "Chọn người đập và đẩy bóng đúng tầm của người đó", "Đánh lừa hàng chắn đối phương"],
    need: "Đôi tay mềm, đọc trận đấu nhanh, bình tĩnh và nói chuyện với đồng đội nhiều.",
  },
};

// Sơ đồ xuất phát: sáu ô trên sân. Ảnh nằm trong public/characters/.
// x, y: toạ độ trên sơ đồ (%), lưới ở phía trên.
type Spot = { id: string; zone: number; role: RoleId; image: string; color: string; x: number; y: number };

const SPOTS: Spot[] = [
  { id: "z4", zone: 4, role: "opp", image: "ushijima", color: "#8E3F7E", x: 18, y: 20 },
  { id: "z3", zone: 3, role: "mb", image: "tendo", color: "#8E3F7E", x: 50, y: 20 },
  { id: "z2", zone: 2, role: "oh", image: "yamamoto", color: "#D93A43", x: 82, y: 20 },
  { id: "z5", zone: 5, role: "oh", image: "iwaizumi", color: "#5CC3B0", x: 18, y: 68 },
  { id: "z6", zone: 6, role: "libero", image: "yaku", color: "#D93A43", x: 50, y: 68 },
  { id: "z1", zone: 1, role: "setter", image: "oikawa", color: "#5CC3B0", x: 82, y: 68 },
];

export default function PositionShowcase() {
  const [active, setActive] = useState("z1");
  const spot = SPOTS.find((x) => x.id === active)!;
  const p = { ...ROLES[spot.role], zone: spot.zone, image: spot.image, color: spot.color, id: spot.id };

  return (
    <section id="cac-vi-tri" className="pos-show" aria-labelledby="pos-title">
      <div className="pos-bg" aria-hidden="true" />

      <div className="pos-left">
        <h1 id="pos-title" className="pos-title">
          Linh muốn chơi vị trí nào?
        </h1>
        <p className="pos-lead">
          Chọn vào các vị trí để xem kĩ hơn nha, đây là sơ đồ xuất phát cơ bản của một đội bóng đó.
        </p>

        <div className="pos-court" role="group" aria-label="Sơ đồ sân nhìn từ trên xuống, lưới ở phía trên">
          <span className="pos-net" aria-hidden="true">Lưới</span>
          <span className="pos-line3" aria-hidden="true" />
          <span className="pos-line3-label" aria-hidden="true">Vạch 3 mét</span>
          <span className="pos-row-label front" aria-hidden="true">Hàng trên</span>
          <span className="pos-row-label back" aria-hidden="true">Hàng dưới</span>
          {SPOTS.map((x) => {
            const on = x.id === active;
            const twin = !on && x.role === spot.role;
            return (
              <button
                key={x.id}
                type="button"
                className={`pos-marker${on ? " on" : ""}${twin ? " twin" : ""}`}
                style={{ left: `${x.x}%`, top: `${x.y}%`, "--c": x.color } as CSSProperties}
                aria-pressed={on}
                onMouseEnter={() => setActive(x.id)}
                onFocus={() => setActive(x.id)}
                onClick={() => setActive(x.id)}
              >
                <span className="pos-zone">{x.zone}</span>
                <span className="pos-label">{ROLES[x.role].name}</span>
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
            <Image src={`/characters/${p.image}.webp`} alt="" fill sizes="(max-width: 900px) 80vw, 35vw" className="pos-card-img" />
          </span>
        </div>
        <div key={`${p.id}-text`} className="pos-info">
          <p className="pos-info-zone">Vị trí</p>
          <h3 className="pos-info-name">{p.name}</h3>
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
