import CardShowcase, { type ShowcaseCard } from "./CardShowcase";

// Section Luật chơi dạng thẻ. Nút trên mỗi thẻ dẫn tới phần chi tiết tương ứng ở trang /luat-choi.
const RULES: ShowcaseCard[] = [
  {
    id: "tinh-diem",
    image: "oikawa",
    number: "1",
    label: "Tính điểm",
    title: "Tính điểm",
    desc: "Làm bóng chạm sân đối phương, hoặc khiến đối phương phạm lỗi, là được 1 điểm. Pha bóng nào cũng có điểm, dù đội nào phát bóng.",
    points: [
      "Set 1 đến set 4: đội nào đạt 25 điểm trước thì thắng set",
      "Set 5: chỉ cần 15 điểm",
      "Thắng 3 set là thắng cả trận",
      "Phải hơn ít nhất 2 điểm: 24–24 thì đánh tiếp đến 26–24, 27–25…",
    ],
    color: "#3FAE9A",
    accent: "#FFFFFF",
    href: "/luat-choi#tinh-diem",
    cta: "Xem chi tiết",
  },
  {
    id: "ba-cham",
    image: "yaku",
    number: "2",
    label: "Ba lần chạm",
    title: "Ba lần chạm bóng",
    desc: "Mỗi đội được chạm bóng tối đa 3 lần rồi phải đưa bóng sang sân bên kia.",
    points: [
      "Thường là: đệm, chuyền, rồi đập",
      "Một người không được chạm bóng hai lần liên tiếp",
      "Chạm bóng khi chắn không tính vào 3 lần",
    ],
    color: "#D93A43",
    accent: "#FFFFFF",
    href: "/luat-choi#ba-cham",
    cta: "Xem chi tiết",
  },
  {
    id: "phat-bong",
    image: "yamaguchi",
    number: "3",
    label: "Phát bóng",
    title: "Phát bóng",
    desc: "Mỗi pha bóng bắt đầu bằng một quả phát từ sau vạch cuối sân.",
    points: [
      "Có 8 giây kể từ tiếng còi của trọng tài",
      "Chân không được giẫm lên vạch cuối sân lúc đánh bóng",
      "Bóng chạm lưới mà vẫn sang sân bên kia thì cứ đánh tiếp",
    ],
    color: "#2F4AA8",
    accent: "#F07F2B",
    href: "/luat-choi#phat-bong",
    cta: "Xem chi tiết",
  },
  {
    id: "xoay-vong",
    image: "kenma",
    number: "4",
    label: "Xoay vòng",
    title: "Xoay vòng",
    desc: "Mỗi khi giành lại quyền phát bóng, cả đội xoay một vị trí theo chiều kim đồng hồ.",
    points: [
      "Đội đỡ phát mà thắng điểm thì giành quyền phát và xoay",
      "Người vừa sang vị trí số 1 sẽ phát bóng",
      "Đội đang phát mà thắng điểm thì đứng yên và phát tiếp",
    ],
    color: "#B8323A",
    accent: "#F2C14E",
    href: "/luat-choi#xoay-vong",
    cta: "Thử xoay vòng",
  },
  {
    id: "loi",
    image: "tendo",
    number: "5",
    label: "Lỗi hay gặp",
    title: "Những lỗi hay gặp",
    desc: "Phạm lỗi là mất điểm ngay. Đây là những lỗi trọng tài hay thổi nhất.",
    points: [
      "Chạm lưới khi đang chơi bóng",
      "Dính bóng: giữ hoặc ném bóng thay vì đánh bật ra",
      "Bốn chạm: cả đội chạm bóng quá 3 lần",
      "Bóng ngoài: rơi hẳn ra ngoài vạch",
    ],
    color: "#8E3F7E",
    accent: "#FFFFFF",
    href: "/luat-choi#loi",
    cta: "Xem chi tiết",
  },
  {
    id: "san",
    image: "iwaizumi",
    number: "6",
    label: "Sân và lưới",
    title: "Sân và lưới",
    desc: "Sân dài 18 m, rộng 9 m, chia đôi bằng lưới ở giữa.",
    points: [
      "Lưới nữ cao 2,24 m, lưới nam cao 2,43 m",
      "Vạch 3 mét chia mỗi bên sân thành hàng trên và hàng dưới",
      "Bóng chạm vạch vẫn tính là trong sân",
    ],
    color: "#3FAE9A",
    accent: "#FFFFFF",
    href: "/luat-choi#san",
    cta: "Xem chi tiết",
  },
];

export default function RulesShowcase({ page = false }: { page?: boolean }) {
  return (
    <CardShowcase
      id={page ? "luat-choi-the" : "luat-choi-co-ban"}
      heading={page ? "h1" : "h2"}
      title={page ? "Luật chơi" : "Luật chơi cơ bản cho lính mới"}
      lead="Sáu điều này là đủ để Linh xem hiểu một trận đấu. Chọn từng thẻ để đọc nhé."
      cards={RULES}
      defaultActive="tinh-diem"
      className={page ? "rules-page" : "rules-home"}
      aside={
        page ? undefined : (
          <a className="rules-next" href="#cac-vi-tri">
            <span className="rules-next-q">Đã hiểu về luật chơi?</span>
            <span className="rules-next-go">
              Kéo xuống để khám phá thêm nhé
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 9 L12 15 L18 9" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </a>
        )
      }
    />
  );
}
