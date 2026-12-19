import type { Metadata } from "next";
import RotationTrainer from "@/components/RotationTrainer";
import RulesShowcase from "@/components/RulesShowcase";
import Video from "@/components/Video";

export const metadata: Metadata = { title: "Luật chơi" };

// Điền link YouTube để hiện video ở mục "Mục tiêu".
const RULES_VIDEO = "";

const toc = [
  ["muc-tieu", "Mục tiêu"],
  ["tinh-diem", "Tính điểm"],
  ["ba-cham", "Ba lần chạm bóng"],
  ["phat-bong", "Phát bóng"],
  ["xoay-vong", "Xoay vòng"],
  ["loi", "Những lỗi hay gặp"],
  ["san", "Sân và lưới"],
];

const faults = [
  ["Chạm lưới", "Chạm vào lưới giữa hai cột ăng-ten khi đang chơi bóng."],
  ["Dính bóng", "Giữ hoặc ném bóng thay vì đánh bóng bật ra ngay."],
  ["Bốn chạm", "Cả đội chạm bóng quá 3 lần."],
  ["Bóng ngoài", "Bóng rơi hẳn ngoài vạch, hoặc chạm trần, ăng-ten, vật ngoài sân."],
  ["Sai vị trí", "Đứng sai thứ tự xoay vòng khi đối phương phát bóng."],
  ["Hàng sau đập sai chỗ", "Người hàng sau giậm nhảy trong khu 3 mét rồi đập bóng cao hơn mép lưới."],
  ["Qua vạch giữa", "Cả bàn chân sang hẳn phần sân đối phương."],
  ["Giẫm vạch khi phát", "Chân chạm vạch cuối sân lúc đánh quả phát bóng."],
];

export default function LuatChoi() {
  return (
    <>
      <div className="home-stage">
        <RulesShowcase page />
      </div>
      <header className="page-header yellow rules-detail-head">
        <h2>Chi tiết luật chơi</h2>
        <p>
          Đọc phần Tính điểm và Ba lần chạm bóng là đủ để xem trận đầu tiên. Phần còn lại để dành
          khi Linh tò mò.
        </p>
      </header>
      <div className="rules-layout">
        <nav className="toc" aria-label="Trong trang này">
          {toc.map(([id, label]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </nav>
        <main className="rules">
          <section id="muc-tieu">
            <h2>Mục tiêu</h2>
            <p>
              Mỗi đội có 6 người trên sân. Đội nào làm bóng chạm sân đối phương, hoặc khiến đối
              phương phạm lỗi, thì được 1 điểm. Pha bóng nào cũng có điểm, dù đội nào phát bóng.
            </p>
            <Video src={RULES_VIDEO} title="Video: luật bóng chuyền cho người mới" />
          </section>

          <section id="tinh-diem">
            <h2>Tính điểm</h2>
            <div className="stats">
              <div><b>25</b>điểm để thắng set 1 đến set 4</div>
              <div><b>15</b>điểm để thắng set 5</div>
              <div><b>3</b>set thắng là thắng cả trận</div>
            </div>
            <p>
              Set nào cũng phải hơn ít nhất 2 điểm. Vì vậy khi tỉ số là 24–24, hai đội đánh tiếp
              đến khi có đội hơn 2 điểm, ví dụ 26–24 hoặc 30–28.
            </p>
          </section>

          <section id="ba-cham">
            <h2>Ba lần chạm bóng</h2>
            <p>
              Mỗi đội được chạm bóng tối đa 3 lần rồi phải đưa bóng sang bên kia. Một người không
              được chạm hai lần liên tiếp.
            </p>
            <p>
              <strong>Ngoại lệ:</strong> chạm bóng khi chắn không tính vào 3 lần. Người vừa chắn
              cũng được chạm tiếp ngay.
            </p>
          </section>

          <section id="phat-bong">
            <h2>Phát bóng</h2>
            <p>
              Người phát đứng sau vạch cuối sân và có 8 giây kể từ tiếng còi. Bóng chạm lưới mà
              vẫn sang sân bên kia thì cứ đánh tiếp.
            </p>
          </section>

          <section id="xoay-vong">
            <h2>Xoay vòng</h2>
            <p>
              Khi đội đỡ phát bóng thắng điểm, đội đó giành quyền phát và cả 6 người xoay một vị
              trí theo chiều kim đồng hồ. Người vừa sang vị trí số 1 sẽ phát bóng. Đội đang phát
              mà thắng điểm thì đứng yên và phát tiếp.
            </p>
            <p>
              Linh thử chọn chỗ đứng, rồi bấm ghi điểm cho từng đội để xem ai di chuyển nhé.
            </p>
            <RotationTrainer />
          </section>

          <section id="loi">
            <h2>Những lỗi hay gặp</h2>
            <dl className="faults">
              {faults.map(([t, d]) => (
                <div key={t}>
                  <dt>{t}</dt>
                  <dd>{d}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="san">
            <h2>Sân và lưới</h2>
            <p>
              Sân dài 18 m, rộng 9 m. Lưới nữ cao 2,24 m, lưới nam cao 2,43 m. Vạch 3 mét chia mỗi
              bên sân thành hàng trước và hàng sau.
            </p>
          </section>
        </main>
      </div>
    </>
  );
}
