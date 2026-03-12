'use client';

import { useState, useEffect } from "react";
import AddQuest from "../src/components/AddQuest";
import QuestList from "../src/components/QuestList";
import { Quest } from "../src/components/QuestCard";
import { fetchQuests, addQuest, toggleQuest } from "../src/lib/questService";

export default function Home() {
  const [quests, setQuests] = useState<Quest[]>([]);

  // Load quests from Firestore on mount
  useEffect(() => {
    fetchQuests().then(setQuests);
  }, []);

  const handleAddQuest = async (title: string) => {
    const newQuest = await addQuest(title);
    setQuests((prev) => [...prev, newQuest]);
  };

  const handleToggleQuest = async (id: string) => {
    const quest = quests.find((q) => q.id === id);
    if (!quest) return;

    // Optimistic update
    setQuests((prev) =>
      prev.map((q) => (q.id === id ? { ...q, completed: !q.completed } : q))
    );

    try {
      await toggleQuest(id, quest.completed);
    } catch {
      // Roll back on failure
      setQuests((prev) =>
        prev.map((q) => (q.id === id ? { ...q, completed: quest.completed } : q))
      );
    }
  };

  const [daysRemaining, setDaysRemaining] = useState<number | null>(null);

  useEffect(() => {
    const today = new Date();
    const endOfYear = new Date(today.getFullYear(), 11, 31);
    const diffTime = endOfYear.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    setDaysRemaining(diffDays);
  }, []);

  return (
    <main className="min-h-screen bg-black text-zinc-100 font-sans selection:bg-zinc-800">
      <div className="max-w-md mx-auto px-4 py-8 sm:py-12">

        {/* Header from screenshot */}
        <header className="flex items-center justify-between mb-8">
          <h1 className="text-[28px] font-bold text-white tracking-tight">
            Side Quests
          </h1>
          
          <div className="text-lg font-bold text-white tracking-widest">
            {daysRemaining !== null ? daysRemaining : "..."}
          </div>
        </header>

        {/* Input area */}
        <AddQuest onAdd={handleAddQuest} />
        
        {/* The Bento Box Grid */}
        <QuestList quests={quests} onToggle={handleToggleQuest} />

      </div>
    </main>
  );
}