import { Aperture, Swords, Flame, Zap, Eye, Check } from "lucide-react";

export interface Quest {
  id: string;
  title: string;
  completed: boolean;
}

interface QuestCardProps {
  quest: Quest;
  index: number;
  onToggle: (id: string) => void;
}

const cardThemes = [
  "bg-[#a66ebd]", // Purple
  "bg-[#00b080]", // Teal
  "bg-[#b8b8b8]", // Light Gray
];

// A rotating array of aesthetic, edgy icons
const aestheticIcons = [
  Aperture,
  Swords, 
  Flame,
  Zap,
  Eye
];

export default function QuestCard({ quest, index, onToggle }: QuestCardProps) {
  const themeClass = cardThemes[index % cardThemes.length];
  
  // Assign an icon based on the index, cycling through the array
  const IconComponent = aestheticIcons[index % aestheticIcons.length];

  return (
    <div
      onClick={() => onToggle(quest.id)}
      className={`
        relative flex flex-col justify-between p-4 rounded-3xl cursor-pointer 
        transition-all duration-300 ease-out active:scale-95 min-h-[150px]
        ${quest.completed ? "opacity-30 grayscale" : `${themeClass} hover:brightness-110`}
      `}
    >
      {/* Red Icon Badge */}
      <div className="w-9 h-9 rounded-full bg-[#cc5454] flex items-center justify-center shadow-sm">
        {quest.completed ? (
          <Check strokeWidth={3} className="w-5 h-5 text-white/90" />
        ) : (
          <IconComponent strokeWidth={2.5} className="w-5 h-5 text-white/90" />
        )}
      </div>

      {/* Bold Black Text */}
      <span
        className={`text-[15px] sm:text-base font-bold leading-tight mt-4 transition-all duration-300 ${
          quest.completed
            ? "text-gray-200 line-through decoration-black/50"
            : "text-black"
        }`}
      >
        {quest.title}
      </span>
    </div>
  );
}