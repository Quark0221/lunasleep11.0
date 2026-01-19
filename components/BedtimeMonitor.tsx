
import React, { useState, useEffect, useRef } from 'react';

interface Props {
  stardust: number;
  onUpdateStardust: (val: number) => void;
  activeRingtoneId: string;
}

const STORAGE_KEY = 'luna_focus_timer_v2';
const GOAL_SECONDS = 300; 

// 铃声 URL 映射
const RINGTONE_MAP: Record<string, string> = {
  'classic': 'https://www.soundjay.com/buttons/beep-01a.mp3',
  'boss': 'https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3',
  'ghost': 'https://www.soundjay.com/nature/wind-chime-1.mp3',
  'chicken': 'https://www.soundjay.com/buttons/beep-07a.mp3'
};

const BedtimeMonitor: React.FC<Props> = ({ stardust, onUpdateStardust, activeRingtoneId }) => {
  const [isActive, setIsActive] = useState(false);
  const [isAlerting, setIsAlerting] = useState(false);
  const [elapsed, setElapsed] = useState(0); 
  
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const intervalRef = useRef<number | null>(null);

  // 初始化逻辑：处理页面重载或退出后回来的情况
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const { startAt, active } = JSON.parse(saved);
      if (active) {
        const diff = Math.floor((Date.now() - startAt) / 1000);
        if (diff >= GOAL_SECONDS) {
          handleSuccess();
        } else {
          setIsActive(true);
          setElapsed(diff);
          // 如果回来时页面是可见的，立刻开响
          if (!document.hidden) startAlarm();
        }
      }
    }
  }, []);

  const handleSuccess = () => {
    localStorage.removeItem(STORAGE_KEY);
    setIsActive(false);
    onUpdateStardust(100);
    alert("🌙 挑战成功！你战胜了手机依赖，获得 100 ✦！");
    setElapsed(0);
    stopAlarm();
  };

  useEffect(() => {
    if (!isActive) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      stopAlarm();
      return;
    }

    intervalRef.current = window.setInterval(() => {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return;
      const { startAt } = JSON.parse(saved);
      const currentElapsed = Math.floor((Date.now() - startAt) / 1000);
      setElapsed(currentElapsed);

      if (!document.hidden && currentElapsed < GOAL_SECONDS) {
        startAlarm();
      } else {
        stopAlarm();
      }

      if (currentElapsed >= GOAL_SECONDS) {
        handleSuccess();
      }
    }, 1000);

    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [isActive]);

  const startAlarm = () => {
    setIsAlerting(true);
    if (audioRef.current) {
      audioRef.current.play().catch(() => {});
    }
  };

  const stopAlarm = () => {
    setIsAlerting(false);
    if (audioRef.current) {
      audioRef.current.pause();
    }
  };

  const formatTime = (s: number) => {
    const rem = Math.max(0, GOAL_SECONDS - s);
    const m = Math.floor(rem / 60);
    const sc = rem % 60;
    return `${m}:${sc.toString().padStart(2, '0')}`;
  };

  return (
    <div className={`sketch-border p-8 relative overflow-hidden transition-all duration-700 ${isAlerting ? 'ring-[20px] ring-red-400 bg-red-50' : 'bg-white'}`}>
      <audio ref={audioRef} src={RINGTONE_MAP[activeRingtoneId] || RINGTONE_MAP['classic']} loop />
      
      <div className="flex justify-between items-start mb-8 relative z-10">
        <div>
          <h3 className="text-2xl font-hand text-slate-800">入睡监控</h3>
          <p className={`text-[10px] font-bold uppercase tracking-widest mt-1 ${isAlerting ? 'text-red-500 animate-pulse' : 'text-slate-400'}`}>
            {isAlerting ? '警告：别偷看！快去睡！' : (isActive ? 'Luna 正在守卫你的梦境' : '强制放下手机挑战')}
          </p>
        </div>
        <button 
          onClick={() => {
            if(!isActive) {
              localStorage.setItem(STORAGE_KEY, JSON.stringify({ startAt: Date.now(), active: true }));
              setIsActive(true);
              if(audioRef.current) {
                audioRef.current.volume = 0;
                audioRef.current.play().then(() => { audioRef.current!.pause(); audioRef.current!.volume = 1; });
              }
            } else {
              if(confirm("放弃挑战，星尘奖励会消失哦？")) {
                localStorage.removeItem(STORAGE_KEY);
                setIsActive(false);
                setElapsed(0);
                stopAlarm();
              }
            }
          }}
          className={`px-6 py-4 sketch-border font-hand text-lg transition-all active:scale-95 ${
            isActive ? 'bg-pink-100 text-pink-600' : 'bg-[#FFB7C5] text-white'
          }`}
        >
          {isActive ? '取消' : '开启 5min 挑战'}
        </button>
      </div>

      <div className="flex flex-col items-center py-6 relative z-10">
        <div className={`w-36 h-36 sketch-border flex items-center justify-center text-6xl mb-8 transition-all duration-1000 ${
          isAlerting ? 'bg-red-400 scale-110 rotate-12' : (isActive ? 'bg-indigo-50 shadow-inner' : 'bg-slate-50 opacity-40')
        }`}>
          {isAlerting ? '👿' : (isActive ? '🌙' : '😴')}
        </div>

        <div className="text-center w-full">
          {isActive ? (
            <div className="space-y-4">
              <div className={`text-6xl font-hand bg-white sketch-border inline-block px-12 py-5 shadow-sm ${isAlerting ? 'text-red-500 border-red-500 border-4' : 'text-indigo-400'}`}>
                {formatTime(elapsed)}
              </div>
              <p className="text-[11px] text-slate-400 font-bold uppercase mt-6">锁屏即静音，偷看即鸣叫</p>
            </div>
          ) : (
            <p className="text-slate-400 font-hand text-lg">“如果不睡，Luna 就会一直叫。”</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default BedtimeMonitor;
