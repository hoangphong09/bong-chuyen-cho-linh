"use client";

import { useEffect, useRef, useState } from "react";

// Mỗi đoạn là đường cong bậc hai: [x0, y0, cx, cy, x1, y1]
const SEGS = [
  [1150, 190, 700, -90, 218, 308], // đối phương phát bóng sang
  [218, 308, 400, 10, 566, 212], // chạm 1: đệm
  [566, 212, 660, -20, 722, 161], // chạm 2: chuyền
  [722, 161, 900, 269.5, 1078, 378], // chạm 3: đập
];
const DURATIONS = [1300, 1100, 900, 480];
const CAPTIONS = [
  "Đội bên kia phát bóng sang. Pha bóng bắt đầu!",
  "Đỡ quả bóng đối phương đánh sang bằng hai cẳng tay, đưa bóng lên cao về phía chuyền hai.",
  "Chuyền hai dùng các đầu ngón tay đẩy bóng lên gần lưới, đúng tầm cho đồng đội bật nhảy.",
  "Bật nhảy và đập bóng xuống sân đối phương. Bóng chạm sân bên kia là ghi một điểm.",
];
const LABELS = ["Chạm 1: Đệm", "Chạm 2: Chuyền", "Chạm 3: Đập"];

export default function RallyAnimation() {
  const [step, setStep] = useState(1);
  const [ball, setBall] = useState({ x: 218, y: 308 });
  const raf = useRef(0);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  function fly(i: number, last: number) {
    cancelAnimationFrame(raf.current);
    const p = SEGS[i];
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ms = still ? 1 : DURATIONS[i];
    let t0: number | null = null;
    setStep(i);
    const tick = (now: number) => {
      if (t0 === null) t0 = now;
      const t = Math.min(1, (now - t0) / ms);
      const u = 1 - t;
      setBall({
        x: u * u * p[0] + 2 * u * t * p[2] + t * t * p[4],
        y: u * u * p[1] + 2 * u * t * p[3] + t * t * p[5],
      });
      if (t < 1) raf.current = requestAnimationFrame(tick);
      else if (i < last) fly(i + 1, last);
    };
    raf.current = requestAnimationFrame(tick);
  }

  const col = (n: number) => (step === n ? "#1B3A9E" : "#8FA6DE");

  return (
    <>
      <div className="rally-wrap">
        <svg
          className="rally"
          viewBox="0 0 1200 440"
          role="img"
          aria-label="Một pha bóng nhìn ngang: đệm, chuyền, rồi đập qua lưới"
        >
          <rect x="0" y="390" width="1200" height="50" fill="#F58B57" />
          <rect x="40" y="390" width="1120" height="7" fill="#FFFFFF" />
          <g fill="none" stroke="#1B3A9E" strokeWidth="3" strokeDasharray="2 11" strokeLinecap="round">
            <path d="M1150 190 Q700 -90 218 308" opacity="0.35" />
            <path d="M218 308 Q400 10 566 212" />
            <path d="M566 212 Q660 -20 722 161" />
            <path d="M722 161 L1078 378" />
          </g>
          <path d="M764 397 V206" stroke="#12235E" strokeWidth="8" strokeLinecap="round" />
          <rect x="758" y="218" width="12" height="80" fill="#FFFFFF" stroke="#12235E" strokeWidth="3" />
          <g transform="translate(170 388)" stroke={col(1)} fill="none" strokeWidth="17" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 -96 L-14 -58 L14 -38 L-2 -8 H10 M-14 -58 L-8 -32 L-32 -8 H-22" />
            <path d="M8 -96 L46 -66" strokeWidth="12" />
            <circle cx="22" cy="-126" r="7" />
          </g>
          <g transform="translate(556 388)" stroke={col(2)} fill="none" strokeWidth="17" strokeLinecap="round" strokeLinejoin="round">
            <path d="M0 -114 L-4 -70 L8 -38 L2 -8 H14 M-4 -70 L-12 -38 L-20 -8 H-10" />
            <path d="M0 -114 L28 -130 L16 -160" strokeWidth="12" />
            <circle cx="-3" cy="-145" r="7" />
          </g>
          <g transform="translate(690 345)" stroke={col(3)} fill="none" strokeWidth="17" strokeLinecap="round" strokeLinejoin="round">
            <path d="M-2 -112 L-10 -68 L-4 -38 L-28 -20 M-10 -68 L8 -38 L-8 -10" />
            <path d="M-2 -112 L-14 -146 L18 -170 M-2 -112 L26 -104 L38 -86" strokeWidth="12" />
            <circle cx="14" cy="-137" r="6" />
          </g>
          <g transform={`translate(${ball.x} ${ball.y})`}>
            <circle r="15" fill="#FFD339" stroke="#12235E" strokeWidth="3" />
            <path d="M-13 -6 Q0 -1 6 -13 M-9 12 Q0 -1 14 4" fill="none" stroke="#12235E" strokeWidth="2.5" />
          </g>
        </svg>
      </div>

      <section className="touches" aria-label="Ba chạm">
        <div className="buttons">
          {LABELS.map((label, i) => (
            <button
              key={label}
              type="button"
              className="pill"
              aria-pressed={step === i + 1}
              onClick={() => fly(i + 1, i + 1)}
            >
              {label}
            </button>
          ))}
          <button type="button" className="pill dark" onClick={() => fly(0, 3)}>
            Xem cả pha bóng
          </button>
        </div>
        <p className="caption" aria-live="polite">
          {CAPTIONS[step]}
        </p>
      </section>
    </>
  );
}
