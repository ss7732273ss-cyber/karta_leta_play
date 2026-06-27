import React, { useState } from 'react';
import { Edit2, Check, Sparkles } from 'lucide-react';

interface HeaderHeroProps {
  childName: string;
  onNameChange: (name: string) => void;
}

export default function HeaderHero({ childName, onNameChange }: HeaderHeroProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [tempName, setTempName] = useState(childName);

  const handleSave = () => {
    onNameChange(tempName.trim());
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave();
    }
  };

  return (
    <div className="relative bg-gradient-to-br from-white via-[#fcfcf0] to-[#f5f9ed] border-4 border-[#eae5c9] rounded-[32px] p-6 sm:p-8 overflow-hidden shadow-md mb-6 no-print">
      {/* Decorative stars / bubbles */}
      <div className="absolute top-4 right-4 text-amber-500 opacity-80 animate-bounce">
        <Sparkles className="w-8 h-8" />
      </div>
      <div className="absolute -bottom-6 -right-6 text-7xl select-none opacity-15 pointer-events-none">
        🧭
      </div>
      <div className="absolute bottom-4 left-4 text-emerald-500 opacity-20 text-4xl select-none pointer-events-none">
        📚
      </div>

      <div className="max-w-2xl">
        <span className="inline-block bg-[#ff9f29]/15 text-[#b36200] font-black text-xs font-display uppercase tracking-widest px-4 py-1.5 rounded-full mb-3 border border-[#ff9f29]/25">
          🎠 ТВОЯ КНИЖНАЯ ЭКСПЕДИЦИЯ
        </span>

        <h1 className="text-4xl sm:text-5xl font-black font-display text-slate-800 leading-tight tracking-tight mb-2">
          Карта летних приключений 🗺️
        </h1>
        <p className="text-sm sm:text-base font-black font-display text-[#5d8233] mb-6">
          Интерактивный читательский дневник после 3 класса • 28 волшебных станций, полных чудес и улыбок!
        </p>

        {/* Kid's name block */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 bg-white/95 border-2 border-[#cbd2be] p-4 rounded-2xl w-full sm:w-max shadow-2xs">
          <span className="text-sm font-black text-slate-800 font-display flex items-center gap-1.5">
            {childName ? `Привет, смелый капитан ${childName}! 🧑‍✈️` : 'Привет, таинственный путешественник! 👋'}
          </span>
          {isEditing ? (
            <div className="flex items-center gap-2">
              <input
                type="text"
                id="kid-name-input"
                value={tempName}
                onChange={(e) => setTempName(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Введи своё имя..."
                className="bg-[#fdfcf7] border-2 border-[#eae5c9] rounded-xl px-3 py-1.5 text-xs font-display text-slate-700 focus:outline-none focus:border-[#ff9f29]"
                maxLength={20}
              />
              <button
                type="button"
                id="save-kid-name-btn"
                onClick={handleSave}
                className="bg-emerald-500 hover:bg-emerald-600 text-white p-2 rounded-xl transition-transform active:scale-95 cursor-pointer flex items-center justify-center"
              >
                <Check className="w-3.5 h-3.5 stroke-[3]" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              id="edit-kid-name-trigger"
              onClick={() => {
                setTempName(childName);
                setIsEditing(true);
              }}
              className="inline-flex items-center gap-1 text-xs text-[#5d8233] hover:text-[#3c541e] font-black font-display underline underline-offset-4 decoration-dotted cursor-pointer"
            >
              <Edit2 className="w-3 h-3" />
              {childName ? 'Изменить имя' : 'Записать моё имя во флаг корабля! 🚩'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
