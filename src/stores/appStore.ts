import { create } from 'zustand';

export interface Story {
  id: string;
  userId: string;
  username: string;
  avatar: string;
  seen: boolean;
}

export interface ChatItem {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
  isGroup: boolean;
}

export interface SharedContent {
  type: 'omzo' | 'scribe';
  thumbnail?: string;
  username?: string;
  avatar?: string;
  content?: string;
  image?: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName?: string;
  text?: string;
  image?: string;
  time: string;
  isOwn: boolean;
  oneTimeView?: boolean;
  viewed?: boolean;
  sharedContent?: SharedContent;
  p2pTransfer?: {
    fileName: string;
    fileSize: string;
    status: 'pending' | 'transferring' | 'completed';
  };
}

export interface Scribe {
  id: string;
  userId: string;
  username: string;
  displayName: string;
  avatar: string;
  content: string;
  image?: string;
  codeHtml?: string;
  likes: number;
  comments: number;
  reposts: number;
  saves: number;
  liked: boolean;
  saved: boolean;
  createdAt: string;
}

export interface OmzoVideo {
  id: string;
  userId: string;
  username: string;
  displayName: string;
  avatar: string;
  videoUrl: string;
  caption: string;
  likes: number;
  dislikes: number;
  comments: number;
  shares: number;
  liked: boolean;
  disliked: boolean;
  hashtags: string[];
  thumbnail?: string;
  isAd?: boolean;
  adData?: {
    brandName: string;
    brandLogo: string;
    ctaType: 'link' | 'message' | 'both';
    ctaUrl?: string;
    ctaLabel?: string;
    messageLabel?: string;
  };
}

export interface OmzoComment {
  id: string;
  userId: string;
  username: string;
  avatar: string;
  text: string;
  likes: number;
  time: string;
}

interface AppStore {
  chatMode: 'private' | 'public' | 'groups';
  setChatMode: (mode: 'private' | 'public' | 'groups') => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  sharedMessages: Record<string, ChatMessage[]>;
  addSharedMessage: (chatId: string, message: ChatMessage) => void;
}

export const useAppStore = create<AppStore>((set) => ({
  chatMode: 'private',
  setChatMode: (mode) => set({ chatMode: mode }),
  activeTab: 'home',
  setActiveTab: (tab) => set({ activeTab: tab }),
  sharedMessages: {},
  addSharedMessage: (chatId, message) =>
    set((state) => ({
      sharedMessages: {
        ...state.sharedMessages,
        [chatId]: [...(state.sharedMessages[chatId] || []), message],
      },
    })),
}));
