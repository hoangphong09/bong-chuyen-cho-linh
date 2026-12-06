import type { Metadata } from "next";
import PositionsExplorer from "@/components/PositionsExplorer";

export const metadata: Metadata = { title: "Các vị trí" };

export default function ViTri() {
  return (
    <>
      <header className="page-header sky">
        <h1>Các vị trí</h1>
        <p>
          Sáu người trên sân, năm vai trò. Bấm vào từng người để xem họ làm gì, rồi thử xem họ
          di chuyển ra sao trong từng tình huống.
        </p>
      </header>
      <PositionsExplorer />
    </>
  );
}
