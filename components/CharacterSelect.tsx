import CardShowcase, { type ShowcaseCard } from "./CardShowcase";

// Phần chọn kỹ năng ở trang chủ. Ảnh nằm trong public/characters/.
const SKILLS: ShowcaseCard[] = [
  {
    id: "dem-bong",
    image: "nishinoya",
    number: "4",
    label: "Đỡ bước 1",
    title: "Đỡ bước 1",
    desc: "Chạm đầu tiên của cả pha bóng: đệm quả phát hoặc quả đập của đối phương lên thật đẹp cho chuyền hai.",
    color: "#F07F2B",
    accent: "#1E2A55",
    href: "/ky-nang#dem-bong",
    cta: "Học đỡ bước 1",
  },
  {
    id: "chan-bong",
    image: "kuroo",
    number: "1",
    label: "Chắn bóng",
    title: "Chắn bóng",
    desc: "Bật nhảy sát lưới, giơ thẳng hai tay để chặn đường đập của đối phương. Bức tường đầu tiên của đội.",
    color: "#D93A43",
    accent: "#1B1B1F",
    href: "/ky-nang#chan-bong",
    cta: "Học chắn bóng",
  },
  {
    id: "chuyen-bong",
    image: "oikawa",
    number: "1",
    label: "Chuyền bóng",
    title: "Chuyền bóng",
    desc: "Dùng đầu ngón tay đẩy bóng lên đúng tầm cho đồng đội đập. Người chuyền quyết định quả bóng đi về đâu.",
    color: "#5CC3B0",
    accent: "#FFFFFF",
    href: "/ky-nang#chuyen-bong",
    cta: "Học chuyền bóng",
  },
  {
    id: "dap-bong",
    image: "ushijima",
    number: "1",
    label: "Đập bóng",
    title: "Đập bóng",
    desc: "Chạy đà, bật cao và đánh bóng thật mạnh xuống sân đối phương. Cách ghi điểm mạnh mẽ nhất.",
    color: "#8E3F7E",
    accent: "#FFFFFF",
    href: "/ky-nang#dap-bong",
    cta: "Học đập bóng",
  },
  {
    id: "phat-bong",
    image: "yamaguchi",
    number: "12",
    label: "Phát bóng",
    title: "Phát bóng",
    desc: "Đứng sau vạch cuối sân và đưa bóng sang bên kia để mở đầu pha bóng. Một quả phát khó có thể ghi điểm ngay.",
    color: "#1E2A55",
    accent: "#F07F2B",
    href: "/ky-nang#phat-bong",
    cta: "Học phát bóng",
  },
  {
    id: "chien-thuat",
    image: "kenma",
    number: "5",
    label: "Chiến thuật",
    title: "Chiến thuật",
    desc: "Quan sát đối phương, đoán trước họ sẽ đánh đi đâu và sắp xếp cả đội đứng đúng chỗ. Chơi bằng cái đầu nhiều hơn sức mạnh.",
    color: "#B8323A",
    accent: "#F2C14E",
    href: "/vi-tri#sit-title",
    cta: "Học chiến thuật",
  },
];

export default function CharacterSelect() {
  return (
    <CardShowcase
      id="ky-nang-the"
      title="Linh muốn cải thiện kĩ năng nào đó?"
      hint="Rê chuột hoặc chạm vào một nhân vật để chọn cách chơi."
      cards={SKILLS}
    />
  );
}
