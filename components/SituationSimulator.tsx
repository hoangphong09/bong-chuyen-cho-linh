"use client";

import { useEffect, useRef, useState } from "react";
import {
  basePos,
  roleById,
  roles,
  situations,
  slots,
  type Point,
  type RoleId,
  type SlotId,
} from "@/lib/data";

// Khung toạ độ: y từ -12 (sân đối phương) đến 115 (sau vạch cuối).
const Y0 = -12;
const H = 127;
const left = (p: Point) => `${p[0]}%`;
const top = (p: Point) => `${((p[1] - Y0) / H) * 100}%`;

// Thứ tự một pha bóng điển hình khi bấm "Tự chạy".
const RALLY = ["receive", "attack", "defense", "tip"];

type Pos = Record<SlotId, Point>;

export default function SituationSimulator({
  role,
  onRoleChange,
}: {
  role: RoleId;
  onRoleChange: (r: RoleId) => void;
}) {
  const [sid, setSid] = useState(situations[1].id);
  const [pos, setPos] = useState<Pos>(situations[1].pos);
  const [prev, setPrev] = useState<Pos>(basePos);
  const [playing, setPlaying] = useState(false);
  const timers = useRef<number[]>([]);

  const sit = situations.find((s) => s.id === sid)!;

  const clearTimers = () => {
    timers.current.forEach((t) => clearTimeout(t));
    timers.current = [];
  };
  useEffect(() => clearTimers, []);

  function go(id: string, from: Pos = pos) {
    const next = situations.find((s) => s.id === id)!;
    setPrev(from);
    setSid(id);
    setPos(next.pos);
  }

  function choose(id: string) {
    clearTimers();
    setPlaying(false);
    go(id);
  }

  function replay() {
    clearTimers();
    setPlaying(false);
    setPos(basePos);
    setPrev(basePos);
    timers.current.push(window.setTimeout(() => go(sid, basePos), 450));
  }

  function playRally() {
    clearTimers();
    setPlaying(true);
    setPos(basePos);
    setPrev(basePos);
    let from: Pos = basePos;
    RALLY.forEach((id, i) => {
      const s = situations.find((x) => x.id === id)!;
      const f = from;
      timers.current.push(window.setTimeout(() => go(id, f), 450 + i * 3200));
      from = s.pos;
    });
    timers.current.push(window.setTimeout(() => setPlaying(false), 450 + RALLY.length * 3200));
  }

  const mine = slots.filter((s) => s.role === role);

  return (
    <section className="situations" aria-labelledby="sit-title">
      <div className="situations-head">
        <h2 id="sit-title">Di chuyển theo tình huống</h2>
        <p>
          Chọn vị trí Linh muốn chơi và một tình huống. Xem mỗi người chạy đi đâu, mũi tên chỉ
          đường đi của vị trí Linh chọn.
        </p>
      </div>

      <div className="chip-row" role="group" aria-label="Linh chơi vị trí">
        <span className="chip-label">Linh chơi:</span>
        {roles.map((r) => (
          <button
            key={r.id}
            type="button"
            className="pill"
            aria-pressed={r.id === role}
            onClick={() => onRoleChange(r.id)}
          >
            {r.name}
          </button>
        ))}
      </div>

      <div className="situations-body">
        <div className="sim-col">
          <div className="sim-court" role="img" aria-label={`Sân nhìn từ trên xuống, lưới ở phía trên. Tình huống: ${sit.name}`}>
            <div className="opp-side">Sân đối phương</div>
            <div className="net" style={{ top: top([0, 0]) }} />
            <div className="court-area" style={{ top: top([0, 0]), height: `${(100 / H) * 100}%` }} />
            <div className="line3" style={{ top: top([0, 33.3]) }} />
            <span className="sim-label" style={{ top: top([0, 34]) }}>Vạch 3 mét</span>

            <svg className="arrows" viewBox={`0 ${Y0} 100 ${H}`} aria-hidden="true">
              <defs>
                <marker id="arrowhead" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                  <path d="M0 0 L10 5 L0 10 Z" fill="#12235E" />
                </marker>
              </defs>
              {mine.map((m) => {
                const a = prev[m.id];
                const b = pos[m.id];
                const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
                if (d < 3) return null;
                // Rút ngắn mũi tên để không đè lên vòng tròn cầu thủ
                const k = (d - 6) / d;
                return (
                  <g key={`${m.id}-${sid}`} className="arrow">
                    <circle cx={a[0]} cy={a[1]} r="3.6" fill="none" stroke="#12235E" strokeWidth="0.5" strokeDasharray="1 1" />
                    <line
                      x1={a[0]}
                      y1={a[1]}
                      x2={a[0] + (b[0] - a[0]) * k}
                      y2={a[1] + (b[1] - a[1]) * k}
                      stroke="#12235E"
                      strokeWidth="0.8"
                      strokeDasharray="2 1.4"
                      markerEnd="url(#arrowhead)"
                    />
                  </g>
                );
              })}
            </svg>

            <div className="sim-ball" style={{ left: left(sit.ball), top: top(sit.ball) }} aria-hidden="true" />

            {slots.map((sl) => {
              const on = sl.role === role;
              return (
                <div
                  key={sl.id}
                  className={`sim-player${on ? " on" : ""}${sl.role === "l" ? " libero" : ""}`}
                  style={{ left: left(pos[sl.id]), top: top(pos[sl.id]) }}
                  title={roleById(sl.role).name}
                >
                  {sl.short}
                </div>
              );
            })}
          </div>
          <p className="legend">
            CH: chuyền hai · CC: chủ công · ĐC: đối chuyền · PC: phụ công · L: libero. Đội hình
            đã được đơn giản hoá để dễ hiểu.
          </p>
        </div>

        <div className="sim-side">
          <div className="sit-list" role="group" aria-label="Tình huống">
            {situations.map((s) => (
              <button key={s.id} type="button" aria-pressed={s.id === sid} onClick={() => choose(s.id)}>
                {s.name}
              </button>
            ))}
          </div>
          <div className="buttons">
            <button type="button" className="pill" onClick={replay}>
              Xem lại di chuyển
            </button>
            <button type="button" className="pill dark" onClick={playRally} disabled={playing}>
              {playing ? "Đang chạy..." : "Tự chạy cả pha bóng"}
            </button>
          </div>
          <div aria-live="polite" className="sit-text">
            <h3>{sit.name}</h3>
            <p>{sit.summary}</p>
            <div className="callout">
              <h3>{roleById(role).name} làm gì?</h3>
              <p>{sit.tasks[role]}</p>
            </div>
            <details>
              <summary>Xem nhiệm vụ của cả đội</summary>
              <dl>
                {roles
                  .filter((r) => r.id !== role)
                  .map((r) => (
                    <div key={r.id}>
                      <dt>{r.name}</dt>
                      <dd>{sit.tasks[r.id]}</dd>
                    </div>
                  ))}
              </dl>
            </details>
          </div>
        </div>
      </div>
    </section>
  );
}
