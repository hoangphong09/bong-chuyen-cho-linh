import CharacterSelect from "@/components/CharacterSelect";
import PositionShowcase from "@/components/PositionShowcase";
import RulesShowcase from "@/components/RulesShowcase";
import ScrollHint from "@/components/ScrollHint";
import WelcomeGate from "@/components/WelcomeGate";

export default function Home() {
  return (
    <div className="home">
      <WelcomeGate />
      {/* Các section dùng chung một nền để liền mạch.
          Luật chơi chỉ hiện ở đầu trang với người chọn "Mình là lính mới" (class rules-first trên <html>). */}
      <div className="home-stage">
        <RulesShowcase />
        <PositionShowcase />
        <CharacterSelect />
      </div>
      <ScrollHint />
    </div>
  );
}
