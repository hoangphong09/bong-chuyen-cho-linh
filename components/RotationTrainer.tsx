"use client";

import { useState } from "react";

// Vị trí các ô trên sân (lưới ở phía trên).
const ZONE_POS: Record<number, [string, string]> = {
  1: ["82%", "78%"],
  6: ["50%", "78%"],
  5: ["18%", "78%"],
  4: ["18%", "20%"],
  3: ["50%", "20%"],
  2: ["82%", "20%"],
};
// Thứ tự xoay theo chiều kim đồng hồ: người ở số 2 sang số 1, số 1 sang số 6...
const PATH = [1, 6, 5, 4, 3, 2];
const NAMES = ["Linh", "An", "Bình", "Chi", "Dũng", "Hà"];

type State = {
  order: string[]; // order[k] là người đứng ở PATH[k] khi chưa xoay
  r: number; // số lần đã xoay
  serving: boolean; // đội mình đang giữ quyền phát?
  us: number;
  them: number;
  log: string;
};

const initial: State = {
  order: NAMES,
  r: 0,
  serving: true,
  us: 0,
  them: 0,
  log: "Bấm vào một bạn trên sân để Linh đổi chỗ với bạn đó, rồi thử ghi điểm xem đội xoay thế nào.",
};

const zoneOf = (k: number, r: number) => PATH[(k + r) % 6];
const isBack = (z: number) => z === 1 || z >= 5;

export default function RotationTrainer() {
  const [s, setS] = useState<State>(initial);

  const players = s.order.map((name, k) => ({ name, k, zone: zoneOf(k, s.r) }));
  const linh = players.find((p) => p.name === "Linh")!;
  const server = players.find((p) => p.zone === 1)!;
  const setOver = (s.us >= 25 || s.them >= 25) && Math.abs(s.us - s.them) >= 2;

  function pick(k: number) {
    setS((prev) => {
      const li = prev.order.indexOf("Linh");
      if (li === k) return prev;
      const order = [...prev.order];
      [order[li], order[k]] = [order[k], order[li]];
      const z = zoneOf(k, prev.r);
      return { ...prev, order, log: `Linh chuyển sang vị trí số ${z}.` };
    });
  }

  function rotate(dir: 1 | -1) {
    setS((prev) => {
      const r = (prev.r + dir + 6) % 6;
      const lz = zoneOf(prev.order.indexOf("Linh"), r);
      return { ...prev, r, log: dir > 0 ? `Cả đội xoay một vị trí. Linh sang số ${lz}.` : `Lùi lại một vị trí. Linh về số ${lz}.` };
    });
  }

  function point(winner: "us" | "them") {
    setS((prev) => {
      if (winner === "them") {
        return {
          ...prev,
          them: prev.them + 1,
          serving: false,
          log: prev.serving
            ? "Đối phương ghi điểm và giành quyền phát. Đội mình đứng yên, chuẩn bị đỡ phát bóng."
            : "Đối phương ghi điểm và phát tiếp. Đội mình vẫn đứng yên.",
        };
      }
      if (prev.serving) {
        const sv = prev.order.find((_, k) => zoneOf(k, prev.r) === 1);
        return {
          ...prev,
          us: prev.us + 1,
          log: `Đội mình đang phát và ghi điểm nên không xoay. ${sv} phát tiếp.`,
        };
      }
      const r = (prev.r + 1) % 6;
      const sv = prev.order.find((_, k) => zoneOf(k, r) === 1);
      return {
        ...prev,
        us: prev.us + 1,
        r,
        serving: true,
        log: `Đội mình đỡ phát và ghi điểm, giành quyền phát nên cả đội xoay một vị trí. ${sv} vừa sang số 1 sẽ phát bóng.`,
      };
    });
  }

  const linhNote =
    linh.zone === 1
      ? s.serving
        ? "Linh đang ở số 1 và đội đang giữ quyền phát: đến lượt Linh phát bóng!"
        : "Linh đang ở số 1, hàng sau bên phải. Đội giành lại quyền phát thì Linh sẽ không phát đâu, vì cả đội xoay trước."
      : `Linh đang ở số ${linh.zone}, ${isBack(linh.zone) ? "thuộc hàng sau: không được bật nhảy đập bóng trong khu 3 mét." : "thuộc hàng trước, gần lưới: được chắn và đập bóng."}`;

  return (
    <div className="rotation">
      <div className="court-mini" role="group" aria-label="Sân nhìn từ trên xuống, lưới ở phía trên. Bấm vào một bạn để Linh đổi chỗ.">
        <div className="line3" />
        {PATH.map((n) => (
          <div key={n} className="zone" style={{ left: ZONE_POS[n][0], top: isBack(n) ? "62%" : "3%" }}>
            Số {n}
          </div>
        ))}
        {players.map((p) => (
          <button
            key={p.name}
            type="button"
            className={`player${p.name === "Linh" ? " me" : ""}`}
            style={{ left: ZONE_POS[p.zone][0], top: ZONE_POS[p.zone][1] }}
            onClick={() => pick(p.k)}
            aria-label={`${p.name}, vị trí số ${p.zone}${p.name === "Linh" ? "" : ". Bấm để Linh đổi chỗ với bạn này"}`}
          >
            {p.name}
            {s.serving && p.zone === 1 && <span className="serve-badge" aria-hidden="true" />}
          </button>
        ))}
      </div>

      <div className="rotation-side">
        <div className="scoreboard" aria-label={`Tỉ số: đội mình ${s.us}, đối phương ${s.them}`}>
          <div className={s.serving ? "serving" : undefined}>
            <span>Đội mình</span>
            <b>{s.us}</b>
          </div>
          <div className={!s.serving ? "serving" : undefined}>
            <span>Đối phương</span>
            <b>{s.them}</b>
          </div>
        </div>
        <p className="serve-line">
          {s.serving ? `Đội mình giữ quyền phát · ${server.name} phát bóng` : "Đối phương giữ quyền phát"}
        </p>

        {setOver ? (
          <div className="buttons">
            <strong>{s.us > s.them ? "Đội mình thắng set!" : "Đối phương thắng set."}</strong>
            <button type="button" className="pill blue" onClick={() => setS({ ...initial, order: s.order })}>
              Chơi set mới
            </button>
          </div>
        ) : (
          <div className="buttons">
            <button type="button" className="pill blue" onClick={() => point("us")}>
              Đội mình ghi điểm
            </button>
            <button type="button" className="pill" onClick={() => point("them")}>
              Đối phương ghi điểm
            </button>
          </div>
        )}
        <div className="buttons small">
          <button type="button" className="pill" onClick={() => rotate(1)}>
            Xoay một vị trí
          </button>
          <button type="button" className="pill" onClick={() => rotate(-1)}>
            Lùi lại
          </button>
        </div>

        <p className="note" aria-live="polite">
          <strong>{linhNote}</strong>
          <br />
          {s.log}
        </p>
      </div>
    </div>
  );
}
