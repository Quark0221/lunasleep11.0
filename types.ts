
export type AppTab = 'home' | 'cat' | 'mystic' | 'social';

export interface DreamRecord {
  id: string;
  date: string;
  text: string;
  imageUrl?: string | null;
}

export interface CatState {
  name: string;
  happiness: number;
  hunger: number;
  level: number;
  exp: number;
  outfit: 'none' | 'hat' | 'scarf' | 'crown';
  status: 'happy' | 'sleepy' | 'haggard';
}

export interface Ringtone {
  id: string;
  name: string;
  url: string;
  icon: string;
  cost: number;
}

export interface Friend {
  id: string;
  name: string;
  avatar: string;
  stardust: number;
  cat: CatState;
  lastInteraction: string;
  dreams?: DreamRecord[];
}

export interface UserState {
  isRegistered: boolean;
  profile: {
    id: string;
    name: string;
    avatar: string;
  };
  stardust: number;
  unlockedRingtones: string[]; // 存储已解锁铃声的 ID
  activeRingtoneId: string;    // 当前激活的铃声 ID
  friends: Friend[];
  cat: CatState;
  streak: number;
  dreams: DreamRecord[]; 
}
