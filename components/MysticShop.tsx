
import React from 'react';
import { Ringtone } from '../types.ts';

interface Props {
  stardust: number;
  unlockedIds: string[];
  activeId: string;
  onUnlock: (id: string, cost: number) => void;
  onActivate: (id: string) => void;
}

const RINGTONES: Ringtone[] = [
  { id: 'classic', name: '温柔铃铛 (默认)', icon: '🔔', cost: 0, url: '' },
  { id: 'boss', name: '咆哮的老板', icon: '👺', cost: 150, url: '' },
  { id: 'ghost', name: '午夜幽灵', icon: '👻', cost: 300, url: '' },
  { id: 'chicken', name: '惨叫鸡', icon: '🐔', cost: 500, url: '' },
];

const MysticShop: React.FC<Props> = ({ stardust, unlockedIds, activeId, onUnlock, onActivate }) => {
  return (
    <div className="space-y-10 pb-20">
      <div className="space-y-2">
        <h2 className="text-3xl font-hand text-slate-800 underline decoration-pink-200 decoration-8 underline-offset-4">铃声工坊</h2>
        <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">选择那种能让你立刻想锁屏的噪音</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {RINGTONES.map(item => {
          const isUnlocked = unlockedIds.includes(item.id);
          const isActive = activeId === item.id;

          return (
            <div key={item.id} className={`sketch-border p-6 flex items-center justify-between transition-all ${isActive ? 'bg-pink-50 ring-2 ring-pink-400' : 'bg-white'}`}>
              <div className="flex items-center gap-4">
                <div className={`text-4xl w-16 h-16 sketch-border flex items-center justify-center ${isActive ? 'bg-pink-100' : 'bg-slate-50'}`}>
                  {item.icon}
                </div>
                <div>
                  <p className="font-hand text-xl text-slate-700">{item.name}</p>
                  <p className="text-[10px] text-slate-400 font-bold">
                    {isUnlocked ? (isActive ? '当前应用中' : '已在库中') : `需要 ✦ ${item.cost}`}
                  </p>
                </div>
              </div>
              
              <button 
                onClick={() => isUnlocked ? onActivate(item.id) : onUnlock(item.id, item.cost)}
                className={`px-8 py-3 sketch-border font-hand text-lg transition-all active:scale-95 ${
                  isActive ? 'bg-slate-100 text-slate-400 cursor-default' : (isUnlocked ? 'bg-indigo-400 text-white' : 'bg-[#FFB7C5] text-white')
                }`}
              >
                {isActive ? '使用中' : (isUnlocked ? '应用' : '购买')}
              </button>
            </div>
          );
        })}
      </div>

      <div className="p-8 sketch-border bg-slate-50 border-dashed text-center space-y-2">
        <p className="text-sm font-hand text-slate-500">更多魔性铃声正在构思中...</p>
      </div>
    </div>
  );
};

export default MysticShop;
