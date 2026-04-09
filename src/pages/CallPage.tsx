import { useState, useEffect } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { Phone, PhoneOff, Video, VideoOff, Mic, MicOff, Volume2, X } from 'lucide-react';
import { OdnixAvatar } from '@/components/OdnixAvatar';
import { mockChats } from '@/data/mockData';
import { motion } from 'framer-motion';

const CallPage = () => {
  const navigate = useNavigate();
  const { chatId } = useParams();
  const [searchParams] = useSearchParams();
  const callType = searchParams.get('type') || 'voice';
  const chat = mockChats.find(c => c.id === chatId);

  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(callType === 'video');
  const [isSpeaker, setIsSpeaker] = useState(false);
  const [callTime, setCallTime] = useState(0);
  const [status, setStatus] = useState<'ringing' | 'connected'>('ringing');

  useEffect(() => {
    const timeout = setTimeout(() => setStatus('connected'), 2500);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (status !== 'connected') return;
    const interval = setInterval(() => setCallTime(t => t + 1), 1000);
    return () => clearInterval(interval);
  }, [status]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  if (!chat) {
    navigate('/');
    return null;
  }

  return (
    <div className="h-[100dvh] bg-background flex flex-col items-center justify-between relative overflow-hidden">
      {/* Background for video call */}
      {callType === 'video' && (
        <div className="absolute inset-0 bg-muted">
          <img src={chat.avatar} alt="" className="w-full h-full object-cover opacity-20 blur-3xl scale-150" />
        </div>
      )}

      {/* Top bar */}
      <div className="relative z-10 w-full flex items-center justify-between px-4 pt-4">
        <button
          onClick={() => navigate(-1)}
          className="w-9 h-9 rounded-full border border-border flex items-center justify-center bg-card hover:bg-muted transition-colors"
        >
          <X className="w-4 h-4 text-muted-foreground" />
        </button>
        <span className="text-[12px] font-medium text-muted-foreground uppercase tracking-wider">
          {callType === 'video' ? 'Video Call' : 'Voice Call'}
        </span>
        <div className="w-9" />
      </div>

      {/* Center — Avatar & Info */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative z-10 flex flex-col items-center gap-4"
      >
        <div className="relative">
          <OdnixAvatar src={chat.avatar} alt={chat.name} size="xl" />
          {status === 'ringing' && (
            <motion.div
              animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0, 0.6] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="absolute inset-0 rounded-[var(--avatar-radius)] border-2 border-primary"
            />
          )}
        </div>
        <div className="text-center">
          <h2 className="text-[20px] font-bold text-foreground">{chat.name}</h2>
          <p className="text-[14px] text-muted-foreground mt-1">
            {status === 'ringing' ? 'Ringing...' : formatTime(callTime)}
          </p>
        </div>
      </motion.div>

      {/* Bottom controls */}
      <div className="relative z-10 w-full px-6 pb-10 safe-bottom">
        <div className="flex items-center justify-around">
          <button
            onClick={() => setIsMuted(!isMuted)}
            className={`w-14 h-14 rounded-full flex items-center justify-center transition-all active:scale-95 ${
              isMuted ? 'bg-destructive/20 border border-destructive/40' : 'bg-muted border border-border'
            }`}
          >
            {isMuted ? <MicOff className="w-6 h-6 text-destructive" /> : <Mic className="w-6 h-6 text-foreground" />}
          </button>

          {callType === 'video' && (
            <button
              onClick={() => setIsVideoOn(!isVideoOn)}
              className={`w-14 h-14 rounded-full flex items-center justify-center transition-all active:scale-95 ${
                !isVideoOn ? 'bg-destructive/20 border border-destructive/40' : 'bg-muted border border-border'
              }`}
            >
              {isVideoOn ? <Video className="w-6 h-6 text-foreground" /> : <VideoOff className="w-6 h-6 text-destructive" />}
            </button>
          )}

          <button
            onClick={() => setIsSpeaker(!isSpeaker)}
            className={`w-14 h-14 rounded-full flex items-center justify-center transition-all active:scale-95 ${
              isSpeaker ? 'bg-primary/20 border border-primary/40' : 'bg-muted border border-border'
            }`}
          >
            <Volume2 className={`w-6 h-6 ${isSpeaker ? 'text-primary' : 'text-foreground'}`} />
          </button>

          <button
            onClick={() => navigate(-1)}
            className="w-14 h-14 rounded-full bg-destructive flex items-center justify-center active:scale-95 transition-transform"
          >
            <PhoneOff className="w-6 h-6 text-destructive-foreground" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CallPage;
