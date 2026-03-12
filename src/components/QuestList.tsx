import QuestCard, { Quest } from "./QuestCard";

interface QuestListProps {
  quests: Quest[];
  onToggle: (id: string) => void;
}

export default function QuestList({ quests, onToggle }: QuestListProps) {
  if (quests.length === 0) {
    return (
      <div className="col-span-2 text-center py-16 px-6 rounded-3xl bg-zinc-900/50">
        <p className="text-zinc-400 text-lg font-bold">No active quests.</p>
        <p className="text-zinc-500 text-sm mt-1">Time to add a new mission.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 w-full pb-20">
      {quests.map((quest, index) => (
        <QuestCard
          key={quest.id}
          quest={quest}
          index={index}
          onToggle={onToggle}
        />
      ))}
    </div>
  );
}