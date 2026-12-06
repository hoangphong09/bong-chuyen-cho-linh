import type { Metadata } from "next";
import SkillPicker from "@/components/SkillPicker";

export const metadata: Metadata = { title: "Kỹ năng cơ bản" };

export default function KyNang() {
  return (
    <>
      <header className="page-header blue">
        <h1>Kỹ năng cơ bản</h1>
        <p>
          Chọn một kỹ năng, xem video trước rồi đọc từng bước. Người mới nên học theo đúng thứ
          tự này.
        </p>
      </header>
      <SkillPicker />
    </>
  );
}
