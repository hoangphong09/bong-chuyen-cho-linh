"use client";

import { useState } from "react";
import { roleById, type RoleId } from "@/lib/data";
import Video from "./Video";
import SituationSimulator from "./SituationSimulator";

// Cách đứng phổ biến khi bóng đã vào cuộc.
const COURT: [RoleId, string, string][] = [
  ["oh", "18%", "19%"],
  ["mb", "50%", "19%"],
  ["opp", "82%", "19%"],
  ["l", "18%", "66%"],
  ["oh", "50%", "82%"],
  ["s", "82%", "66%"],
];

export default function PositionsExplorer() {
  const [id, setId] = useState<RoleId>("s");
  const r = roleById(id);

  return (
    <>
      <main className="positions">
        <div className="court-col">
          <div className="court">
            <span className="label" style={{ top: 6 }}>Lưới</span>
            <div className="line3" />
            <span className="label" style={{ top: "35%" }}>Vạch 3 mét</span>
            {COURT.map(([rid, x, y], i) => (
              <button
                key={i}
                type="button"
                className={rid === "l" ? "libero" : undefined}
                aria-pressed={rid === id}
                style={{ left: x, top: y }}
                onClick={() => setId(rid)}
              >
                {roleById(rid).name}
              </button>
            ))}
          </div>
          <p className="court-note">
            Đây là cách đứng phổ biến khi bóng đã vào cuộc. Mỗi đội thường có hai chủ công và hai
            phụ công; phụ công còn lại đang được libero thay ở hàng sau.
          </p>
        </div>
        <article className="role" aria-live="polite">
          <div>
            <h2>{r.name}</h2>
            <p>Tiếng Anh: {r.en}</p>
          </div>
          <p className="intro">{r.intro}</p>
          <div>
            <h3>Nhiệm vụ</h3>
            <ul>
              {r.jobs.map((j) => (
                <li key={j}>{j}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Cần có</h3>
            <p>{r.need}</p>
          </div>
          <div className="callout">
            <h3>Cách nhận ra khi xem trận</h3>
            <p>{r.spot}</p>
          </div>
          <Video src={r.video} title={`Video: ${r.name} thi đấu`} />
        </article>
      </main>

      <SituationSimulator role={id} onRoleChange={setId} />
    </>
  );
}
