import { useState } from 'react';
import { X, ImagePlus, Code2, Type, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { OdnixAvatar } from './OdnixAvatar';

interface ScribeCreatorProps {
  onClose: () => void;
}

type ScribeType = 'text' | 'image' | 'code';

export function ScribeCreator({ onClose }: ScribeCreatorProps) {
  const [scribeType, setScribeType] = useState<ScribeType>('text');
  const [text, setText] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [codeHtml, setCodeHtml] = useState('');
  const [codeCss, setCodeCss] = useState('');
  const [codeJs, setCodeJs] = useState('');
  const [showCodePreview, setShowCodePreview] = useState(false);

  const charLimit = 500;

  const handleImageSelect = () => {
    setImagePreview('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&h=400&fit=crop');
  };

  const getCodeSrcDoc = () => {
    return `<!DOCTYPE html><html><head><style>${codeCss}</style></head><body>${codeHtml}<script>${codeJs}<\/script></body></html>`;
  };

  const canPublish = text.trim().length > 0 || imagePreview || (codeHtml.trim().length > 0);

  return (
    <>
      {/* Overlay */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 z-50" onClick={onClose}
      />
      {/* Modal — centered popup instead of bottom sheet */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="fixed inset-x-3 top-[8vh] bottom-[8vh] md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-[480px] z-50 bg-card rounded-2xl flex flex-col border border-border shadow-elevated overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border flex-shrink-0">
          <button onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-muted">
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
          <h3 className="font-bold text-[16px]">New Scribe</h3>
          <button
            onClick={onClose}
            disabled={!canPublish}
            className="px-4 py-1.5 bg-primary text-primary-foreground text-[13px] font-bold rounded-lg disabled:opacity-40 active:scale-95 transition-all"
          >
            Post
          </button>
        </div>

        {/* Type selector */}
        <div className="flex gap-2 px-4 py-3 border-b border-border flex-shrink-0">
          {([
            { id: 'text' as ScribeType, icon: Type, label: 'Text' },
            { id: 'image' as ScribeType, icon: ImagePlus, label: 'Image' },
            { id: 'code' as ScribeType, icon: Code2, label: 'Code' },
          ]).map(t => (
            <button
              key={t.id}
              onClick={() => setScribeType(t.id)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[12px] font-semibold transition-all ${
                scribeType === t.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:text-foreground'
              }`}
            >
              <t.icon className="w-4 h-4" />
              {t.label}
            </button>
          ))}
        </div>

        {/* Content area */}
        <div className="flex-1 overflow-y-auto">
          <div className="px-4 pt-3 flex gap-3">
            <OdnixAvatar src="https://i.pravatar.cc/100?img=1" alt="you" size="sm" />
            <div className="flex-1">
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value.slice(0, charLimit))}
                placeholder="What's on your mind?"
                className="w-full bg-transparent text-[15px] placeholder:text-muted-foreground/50 focus:outline-none resize-none min-h-[80px] leading-relaxed"
                autoFocus
              />
              <div className="flex justify-end">
                <span className={`text-[11px] font-medium ${text.length > charLimit * 0.9 ? 'text-destructive' : 'text-muted-foreground'}`}>
                  {text.length}/{charLimit}
                </span>
              </div>
            </div>
          </div>

          {scribeType === 'image' && (
            <div className="px-4 pb-3">
              {imagePreview ? (
                <div className="relative">
                  <img src={imagePreview} alt="" className="w-full max-h-60 object-cover rounded-xl border border-border" />
                  <button onClick={() => setImagePreview(null)} className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/60 flex items-center justify-center">
                    <Trash2 className="w-4 h-4 text-white" />
                  </button>
                </div>
              ) : (
                <button onClick={handleImageSelect} className="w-full py-10 border-2 border-dashed border-border rounded-xl flex flex-col items-center gap-2 text-muted-foreground hover:border-primary/40 hover:bg-primary/5 transition-all">
                  <ImagePlus className="w-8 h-8" />
                  <span className="text-[13px] font-medium">Tap to add image</span>
                </button>
              )}
            </div>
          )}

          {scribeType === 'code' && (
            <div className="px-4 pb-3 space-y-3">
              <div>
                <label className="text-[11px] font-bold text-muted-foreground uppercase mb-1.5 block">HTML</label>
                <textarea value={codeHtml} onChange={(e) => setCodeHtml(e.target.value)} placeholder="<div>Hello World</div>"
                  className="w-full bg-muted/60 border border-border rounded-lg px-3 py-2 text-[13px] font-mono focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none min-h-[60px]" />
              </div>
              <div>
                <label className="text-[11px] font-bold text-muted-foreground uppercase mb-1.5 block">CSS</label>
                <textarea value={codeCss} onChange={(e) => setCodeCss(e.target.value)} placeholder="div { color: blue; }"
                  className="w-full bg-muted/60 border border-border rounded-lg px-3 py-2 text-[13px] font-mono focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none min-h-[60px]" />
              </div>
              <div>
                <label className="text-[11px] font-bold text-muted-foreground uppercase mb-1.5 block">JavaScript</label>
                <textarea value={codeJs} onChange={(e) => setCodeJs(e.target.value)} placeholder="console.log('Hello');"
                  className="w-full bg-muted/60 border border-border rounded-lg px-3 py-2 text-[13px] font-mono focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none min-h-[60px]" />
              </div>
              {codeHtml && (
                <div>
                  <button onClick={() => setShowCodePreview(!showCodePreview)} className="text-[12px] font-semibold text-primary mb-2">
                    {showCodePreview ? 'Hide Preview' : 'Show Preview'}
                  </button>
                  {showCodePreview && (
                    <div className="rounded-xl border border-border overflow-hidden bg-background">
                      <div className="flex items-center gap-2 px-3 py-1.5 bg-muted/60 border-b border-border">
                        <div className="flex gap-1">
                          <div className="w-2.5 h-2.5 rounded-full bg-destructive/50" />
                          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                          <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                        </div>
                        <span className="text-[10px] text-muted-foreground font-mono">Live Preview</span>
                      </div>
                      <iframe srcDoc={getCodeSrcDoc()} className="w-full h-[200px] border-none" sandbox="allow-scripts" title="Code preview" />
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </>
  );
}
