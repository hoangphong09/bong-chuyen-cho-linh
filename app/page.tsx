import Link from "next/link";
import CharacterSelect from "@/components/CharacterSelect";
import RallyAnimation from "@/components/RallyAnimation";

export default function Home() {
  return (
    <div className="home">
      <CharacterSelect />

      <header className="rally-intro">
        <h2>Bóng chuyền chỉ có ba chạm thôi!</h2>
        <p>
          Đỡ bóng lên, chuyền cho đồng đội, rồi đập sang sân bên kia. Hiểu ba chạm này là Linh đã
          theo dõi được một trận đấu.
        </p>
      </header>

      <RallyAnimation />

      <main className="choose">
        <h2>Linh muốn xem gì trước?</h2>
        <div className="cards">
          <Link className="card yellow" href="/luat-choi">
            <span className="score" aria-hidden="true">
              <span>25</span>
              <span>23</span>
            </span>
            <span>
              <span className="card-title">Luật chơi</span>
              Cách tính điểm, thử xoay vòng và những lỗi trọng tài hay thổi.
            </span>
          </Link>
          <Link className="card orange wide" href="/vi-tri">
            <svg viewBox="0 0 360 150" aria-hidden="true" style={{ width: "100%", maxWidth: 360 }}>
              <path d="M4 6 H356 V146 H4 Z M4 56 H356" fill="none" stroke="#FFFFFF" strokeWidth="5" />
              <g fill="#12235E">
                <circle cx="70" cy="31" r="14" />
                <circle cx="180" cy="31" r="14" />
                <circle cx="290" cy="31" r="14" />
                <circle cx="180" cy="112" r="14" />
                <circle cx="290" cy="96" r="14" />
              </g>
              <circle cx="70" cy="96" r="14" fill="#FFD339" stroke="#12235E" strokeWidth="3" />
            </svg>
            <span>
              <span className="card-title">Các vị trí</span>
              Ai làm gì trên sân, và mỗi người chạy đi đâu trong từng tình huống.
            </span>
          </Link>
          <Link className="card blue" href="/ky-nang">
            <svg viewBox="0 0 150 160" aria-hidden="true" style={{ height: 150, alignSelf: "flex-start" }}>
              <g transform="translate(45 155)" stroke="#FFFFFF" fill="none" strokeWidth="17" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 -96 L-14 -58 L14 -38 L-2 -8 H10 M-14 -58 L-8 -32 L-32 -8 H-22" />
                <path d="M8 -96 L46 -66" strokeWidth="12" />
                <circle cx="22" cy="-126" r="7" />
              </g>
              <circle cx="104" cy="66" r="15" fill="#FFD339" />
            </svg>
            <span>
              <span className="card-title">Kỹ năng cơ bản</span>
              Video hướng dẫn và từng bước để Linh tự tập thử.
            </span>
          </Link>
        </div>
      </main>

      <section className="tips">
        <h2>Lần đầu xem trận đấu, để ý ba điều này</h2>
        <ul>
          <li>
            <strong>Người mặc áo khác màu</strong> là libero, chuyên đỡ bóng.
          </li>
          <li>
            <strong>Người chạm bóng lần hai</strong> thường là chuyền hai. Nhìn tay người này để
            đoán ai sẽ đập.
          </li>
          <li>
            <strong>Bóng chạm vạch</strong> vẫn tính là trong sân.
          </li>
        </ul>
      </section>
    </div>
  );
}
