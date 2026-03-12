import { useState, FormEvent } from "react";

interface AddQuestProps {
  onAdd: (title: string) => void;
}

export default function AddQuest({ onAdd }: AddQuestProps) {
  const [title, setTitle] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onAdd(title.trim());
      setTitle("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative flex items-center w-full mb-6">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Add a new side quest..."
        className="w-full bg-[#1a1a1a] border-none rounded-2xl py-4 pl-5 pr-14 text-[15px] font-medium text-white placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-700 transition-all"
      />
      
      <button
        type="submit"
        disabled={!title.trim()}
        className="absolute right-2 top-2 bottom-2 w-10 bg-white text-black rounded-xl flex items-center justify-center hover:bg-zinc-200 active:scale-95 transition-all disabled:opacity-0 disabled:scale-90"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
        </svg>
      </button>
    </form>
  );
}