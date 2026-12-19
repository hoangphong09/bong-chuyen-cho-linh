import CharacterSelect from "@/components/CharacterSelect";
import PositionShowcase from "@/components/PositionShowcase";
import RulesShowcase from "@/components/RulesShowcase";

export default function Home() {
  return (
    <div className="home">
      {/* Các section dùng chung một nền để liền mạch */}
      <div className="home-stage">
        <RulesShowcase />
        <PositionShowcase />
        <CharacterSelect />
      </div>
    </div>
  );
}
