import type { Story, ChatItem, Scribe, OmzoVideo, ChatMessage, OmzoComment } from '@/stores/appStore';

export const mockStories: Story[] = [
  { id: '1', userId: 'u1', username: 'you', avatar: 'https://i.pravatar.cc/100?img=1', seen: false },
  { id: '2', userId: 'u2', username: 'alex_dev', avatar: 'https://i.pravatar.cc/100?img=2', seen: false },
  { id: '3', userId: 'u3', username: 'sara.ui', avatar: 'https://i.pravatar.cc/100?img=3', seen: false },
  { id: '4', userId: 'u4', username: 'mike_tsx', avatar: 'https://i.pravatar.cc/100?img=4', seen: true },
  { id: '5', userId: 'u5', username: 'rina.art', avatar: 'https://i.pravatar.cc/100?img=5', seen: true },
  { id: '6', userId: 'u6', username: 'jaycode', avatar: 'https://i.pravatar.cc/100?img=6', seen: false },
  { id: '7', userId: 'u7', username: 'nina.dev', avatar: 'https://i.pravatar.cc/100?img=7', seen: true },
  { id: '8', userId: 'u8', username: 'leo_ux', avatar: 'https://i.pravatar.cc/100?img=8', seen: false },
];

export const mockChats: ChatItem[] = [
  { id: 'c1', name: 'Alex Chen', avatar: 'https://i.pravatar.cc/100?img=2', lastMessage: 'Check out this new design!', time: '2m', unread: 3, online: true, isGroup: false },
  { id: 'c2', name: 'Design Team', avatar: 'https://i.pravatar.cc/100?img=10', lastMessage: 'Sara: Meeting at 3pm 👍', time: '15m', unread: 12, online: false, isGroup: true },
  { id: 'c3', name: 'Sara Kim', avatar: 'https://i.pravatar.cc/100?img=3', lastMessage: 'I love the new theme!', time: '1h', unread: 0, online: true, isGroup: false },
  { id: 'c4', name: 'Mike Torres', avatar: 'https://i.pravatar.cc/100?img=4', lastMessage: 'Let me send the file...', time: '2h', unread: 1, online: false, isGroup: false },
  { id: 'c5', name: 'Odnix Dev Group', avatar: 'https://i.pravatar.cc/100?img=11', lastMessage: 'Jay: PR merged ✅', time: '3h', unread: 0, online: false, isGroup: true },
  { id: 'c6', name: 'Rina Patel', avatar: 'https://i.pravatar.cc/100?img=5', lastMessage: 'Sent you a photo', time: '5h', unread: 0, online: false, isGroup: false },
  { id: 'c7', name: 'Jay Walker', avatar: 'https://i.pravatar.cc/100?img=6', lastMessage: 'That omzo was fire 🔥', time: '1d', unread: 0, online: true, isGroup: false },
  { id: 'c8', name: 'Nina Roberts', avatar: 'https://i.pravatar.cc/100?img=7', lastMessage: 'Thanks for the help!', time: '1d', unread: 0, online: false, isGroup: false },
];

export const mockChatMessages: Record<string, ChatMessage[]> = {
  c1: [
    { id: 'm1', senderId: 'u2', text: 'Hey! Have you seen the latest mockups?', time: '10:30 AM', isOwn: false },
    { id: 'm2', senderId: 'u1', text: 'Not yet, send them over!', time: '10:31 AM', isOwn: true },
    { id: 'm3', senderId: 'u2', text: 'Here you go 👇', time: '10:32 AM', isOwn: false },
    { id: 'm4', senderId: 'u2', image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=300&fit=crop', time: '10:32 AM', isOwn: false },
    { id: 'm5', senderId: 'u1', text: 'Wow this looks amazing! 🔥\nThe color palette is perfect.\nLet me share it with the team.', time: '10:35 AM', isOwn: true },
    { id: 'm6', senderId: 'u2', text: 'Thanks! I spent all weekend on it.\nLet me know if you want any changes.', time: '10:36 AM', isOwn: false },
    { id: 'm7', senderId: 'u1', text: 'Check out this new design!', time: '10:40 AM', isOwn: true },
    { id: 'm8', senderId: 'u1', image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=300&fit=crop', time: '10:40 AM', isOwn: true },
  ],
  c2: [
    { id: 'm1', senderId: 'u3', senderName: 'Sara', text: 'Team meeting tomorrow at 3pm', time: '9:00 AM', isOwn: false },
    { id: 'm2', senderId: 'u4', senderName: 'Mike', text: 'Works for me!', time: '9:05 AM', isOwn: false },
    { id: 'm3', senderId: 'u1', text: 'I\'ll be there 👍', time: '9:10 AM', isOwn: true },
    { id: 'm4', senderId: 'u3', senderName: 'Sara', text: 'Great! Here\'s the agenda:\n1. Design review\n2. Sprint planning\n3. Bug triage\n4. Q&A', time: '9:15 AM', isOwn: false },
    { id: 'm5', senderId: 'u6', senderName: 'Jay', text: 'Can we also discuss the API changes?', time: '9:20 AM', isOwn: false },
    { id: 'm6', senderId: 'u3', senderName: 'Sara', text: 'Meeting at 3pm 👍', time: '2:50 PM', isOwn: false },
  ],
  c3: [
    { id: 'm1', senderId: 'u3', text: 'Have you tried the new theme system?', time: '3:00 PM', isOwn: false },
    { id: 'm2', senderId: 'u1', text: 'Yes! The Tokyo Night theme is gorgeous', time: '3:05 PM', isOwn: true },
    { id: 'm3', senderId: 'u3', text: 'I love the new theme!', time: '3:10 PM', isOwn: false },
    { id: 'm4', senderId: 'u3', image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=300&fit=crop', time: '3:11 PM', isOwn: false },
  ],
};

export const mockScribes: Scribe[] = [
  {
    id: 's1', userId: 'u2', username: 'alex_dev', displayName: 'Alex Chen', avatar: 'https://i.pravatar.cc/100?img=2',
    content: 'Just shipped the new feature! 🚀 #odnix #webdev #react',
    likes: 42, comments: 8, reposts: 5, saves: 12, liked: false, saved: false, createdAt: '2h ago',
  },
  {
    id: 's2', userId: 'u3', username: 'sara.ui', displayName: 'Sara Kim', avatar: 'https://i.pravatar.cc/100?img=3',
    content: 'Exploring new color palettes for the design system. Which one do you prefer? 🎨',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&h=400&fit=crop',
    likes: 89, comments: 23, reposts: 15, saves: 34, liked: true, saved: false, createdAt: '4h ago',
  },
  {
    id: 's3', userId: 'u6', username: 'jaycode', displayName: 'Jay Walker', avatar: 'https://i.pravatar.cc/100?img=6',
    content: 'Hot take: Zustand > Redux for 90% of apps. Fight me. #react #statemanagement',
    likes: 156, comments: 67, reposts: 32, saves: 18, liked: false, saved: true, createdAt: '6h ago',
  },
  {
    id: 's4', userId: 'u5', username: 'rina.art', displayName: 'Rina Patel', avatar: 'https://i.pravatar.cc/100?img=5',
    content: 'Late night coding sessions hit different 🌙✨ #devlife',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop',
    likes: 203, comments: 15, reposts: 8, saves: 45, liked: false, saved: false, createdAt: '12h ago',
  },
  {
    id: 's5', userId: 'u7', username: 'nina.dev', displayName: 'Nina Roberts', avatar: 'https://i.pravatar.cc/100?img=7',
    content: 'Just released my new open source library for React animations! Check it out on GitHub 🎉\n\nIt supports:\n- Spring physics\n- Gesture handling\n- Layout animations\n- Exit animations',
    likes: 312, comments: 45, reposts: 67, saves: 89, liked: false, saved: false, createdAt: '1d ago',
  },
  {
    id: 's6', userId: 'u8', username: 'leo_ux', displayName: 'Leo Martinez', avatar: 'https://i.pravatar.cc/100?img=8',
    content: 'Design tip: White space is not wasted space. It gives your content room to breathe. 🧘‍♂️ #design #uiux',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&h=400&fit=crop',
    likes: 445, comments: 32, reposts: 88, saves: 120, liked: true, saved: true, createdAt: '1d ago',
  },
  {
    id: 's7', userId: 'u6', username: 'jaycode', displayName: 'Jay Walker', avatar: 'https://i.pravatar.cc/100?img=6',
    content: 'Check out this CSS animation I built! 🎨 #css #webdev',
    codeHtml: '<div style="display:flex;align-items:center;justify-content:center;height:180px;background:linear-gradient(135deg,#667eea,#764ba2);font-family:sans-serif"><h1 style="color:white;font-size:24px;animation:pulse 2s infinite">Hello Odnix! 👋</h1></div><style>@keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.1)}}</style>',
    likes: 234, comments: 18, reposts: 42, saves: 56, liked: false, saved: false, createdAt: '8h ago',
  },
];

export const mockOmzos: OmzoVideo[] = [
  { id: 'o1', userId: 'u2', username: 'alex_dev', displayName: 'Alex Chen', avatar: 'https://i.pravatar.cc/100?img=2', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', caption: 'Building Odnix from scratch — the journey of creating a social platform 🛠️', likes: 1200, dislikes: 23, comments: 89, shares: 45, liked: false, disliked: false, hashtags: ['#coding', '#react', '#webdev'], thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=700&fit=crop' },
  { id: 'o2', userId: 'u3', username: 'sara.ui', displayName: 'Sara Kim', avatar: 'https://i.pravatar.cc/100?img=3', videoUrl: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4', caption: 'UI design tips you NEED to know ✨ Watch till the end!', likes: 3400, dislikes: 56, comments: 234, shares: 120, liked: true, disliked: false, hashtags: ['#design', '#ui', '#tips'], thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=700&fit=crop' },
  {
    id: 'oad1', userId: 'ad1', username: 'techgear_pro', displayName: 'TechGear Pro', avatar: 'https://i.pravatar.cc/100?img=12', videoUrl: 'https://samplelib.com/lib/preview/mp4/sample-5s.mp4', caption: 'The all-new wireless earbuds with 48h battery life 🎧 Get 30% off this week only!', likes: 8400, dislikes: 120, comments: 456, shares: 890, liked: false, disliked: false, hashtags: ['#ad', '#tech', '#earbuds'], thumbnail: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=700&fit=crop',
    isAd: true,
    adData: { brandName: 'TechGear Pro', brandLogo: 'https://i.pravatar.cc/100?img=12', ctaType: 'both', ctaUrl: 'https://example.com/shop', ctaLabel: 'Shop Now', messageLabel: 'Send Message' }
  },
  { id: 'o3', userId: 'u5', username: 'rina.art', displayName: 'Rina Patel', avatar: 'https://i.pravatar.cc/100?img=5', videoUrl: 'https://samplelib.com/lib/preview/mp4/sample-10s.mp4', caption: 'Painting session timelapse — 6 hours in 60 seconds 🎨', likes: 890, dislikes: 12, comments: 56, shares: 23, liked: false, disliked: false, hashtags: ['#art', '#timelapse', '#creative'], thumbnail: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&h=700&fit=crop' },
  { id: 'o4', userId: 'u7', username: 'nina.dev', displayName: 'Nina Roberts', avatar: 'https://i.pravatar.cc/100?img=7', videoUrl: 'https://www.learningcontainer.com/wp-content/uploads/2020/05/sample-mp4-file.mp4', caption: 'Day in the life of a software engineer at a startup 💻', likes: 2100, dislikes: 34, comments: 167, shares: 78, liked: false, disliked: false, hashtags: ['#techlife', '#startup', '#developer'], thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=700&fit=crop' },
  {
    id: 'oad2', userId: 'ad2', username: 'designstudio', displayName: 'Design Studio', avatar: 'https://i.pravatar.cc/100?img=15', videoUrl: 'https://www.w3schools.com/html/movie.mp4', caption: 'Learn UI/UX design from industry experts 🎨 Join 50K+ students today!', likes: 12300, dislikes: 89, comments: 678, shares: 1200, liked: false, disliked: false, hashtags: ['#ad', '#design', '#course'], thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=700&fit=crop',
    isAd: true,
    adData: { brandName: 'Design Studio', brandLogo: 'https://i.pravatar.cc/100?img=15', ctaType: 'link', ctaUrl: 'https://example.com/course', ctaLabel: 'Learn More' }
  },
  { id: 'o5', userId: 'u8', username: 'leo_ux', displayName: 'Leo Martinez', avatar: 'https://i.pravatar.cc/100?img=8', videoUrl: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4', caption: 'Redesigning a terrible UI — before and after 🎯', likes: 5600, dislikes: 78, comments: 342, shares: 210, liked: false, disliked: false, hashtags: ['#uiux', '#redesign', '#beforeafter'], thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=700&fit=crop' },
];

export const mockOmzoComments: OmzoComment[] = [
  { id: 'oc1', userId: 'u3', username: 'sara.ui', avatar: 'https://i.pravatar.cc/100?img=3', text: 'This is amazing work! 🔥', likes: 24, time: '2h ago' },
  { id: 'oc2', userId: 'u6', username: 'jaycode', avatar: 'https://i.pravatar.cc/100?img=6', text: 'How long did this take you?', likes: 8, time: '1h ago' },
  { id: 'oc3', userId: 'u5', username: 'rina.art', avatar: 'https://i.pravatar.cc/100?img=5', text: 'Love the attention to detail here. The transitions are so smooth!', likes: 15, time: '45m ago' },
  { id: 'oc4', userId: 'u7', username: 'nina.dev', avatar: 'https://i.pravatar.cc/100?img=7', text: 'Tutorial please!! 🙏', likes: 42, time: '30m ago' },
  { id: 'oc5', userId: 'u8', username: 'leo_ux', avatar: 'https://i.pravatar.cc/100?img=8', text: 'The color choices are perfect 👌', likes: 11, time: '15m ago' },
  { id: 'oc6', userId: 'u4', username: 'mike_tsx', avatar: 'https://i.pravatar.cc/100?img=4', text: 'Saved for later! Need to study this more carefully.', likes: 6, time: '5m ago' },
];

export const mockUsers = [
  { id: 'u1', username: 'you', displayName: 'Your Name', avatar: 'https://i.pravatar.cc/100?img=1', bio: 'Building the future of social 🚀', followers: 1243, following: 567, posts: 89 },
  { id: 'u2', username: 'alex_dev', displayName: 'Alex Chen', avatar: 'https://i.pravatar.cc/100?img=2', bio: 'Full-stack developer | Open source enthusiast', followers: 8923, following: 342, posts: 234 },
  { id: 'u3', username: 'sara.ui', displayName: 'Sara Kim', avatar: 'https://i.pravatar.cc/100?img=3', bio: 'UI/UX Designer at Odnix', followers: 12400, following: 890, posts: 156 },
  { id: 'u4', username: 'mike_tsx', displayName: 'Mike Torres', avatar: 'https://i.pravatar.cc/100?img=4', bio: 'TypeScript enthusiast & React dev', followers: 3200, following: 450, posts: 78 },
  { id: 'u5', username: 'rina.art', displayName: 'Rina Patel', avatar: 'https://i.pravatar.cc/100?img=5', bio: 'Digital artist & creative coder', followers: 15600, following: 234, posts: 312 },
  { id: 'u6', username: 'jaycode', displayName: 'Jay Walker', avatar: 'https://i.pravatar.cc/100?img=6', bio: 'Backend wizard | Coffee addict ☕', followers: 6700, following: 189, posts: 167 },
  { id: 'u7', username: 'nina.dev', displayName: 'Nina Roberts', avatar: 'https://i.pravatar.cc/100?img=7', bio: 'Software engineer building cool things', followers: 9800, following: 567, posts: 201 },
  { id: 'u8', username: 'leo_ux', displayName: 'Leo Martinez', avatar: 'https://i.pravatar.cc/100?img=8', bio: 'UX researcher & design thinker', followers: 11200, following: 345, posts: 145 },
];

export const suggestedUsers = [
  { id: 'u4', username: 'mike_tsx', displayName: 'Mike Torres', avatar: 'https://i.pravatar.cc/100?img=4', bio: 'TypeScript enthusiast & React dev', followers: 3200 },
  { id: 'u8', username: 'leo_ux', displayName: 'Leo Martinez', avatar: 'https://i.pravatar.cc/100?img=8', bio: 'UX researcher & design thinker', followers: 11200 },
  { id: 'u7', username: 'nina.dev', displayName: 'Nina Roberts', avatar: 'https://i.pravatar.cc/100?img=7', bio: 'Software engineer building cool things', followers: 9800 },
];
