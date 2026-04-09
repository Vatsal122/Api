import { useState, useRef } from 'react';
import { X, Type, Pen, Crop, ImagePlus, Undo2, Palette, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface StoryEditorProps {
  onClose: () => void;
  onPublish: () => void;
}

const textColors = ['#ffffff', '#ff4444', '#44ff44', '#4488ff', '#ffff44', '#ff44ff', '#ff8800', '#00ffff'];
const bgColors = ['transparent', '#000000cc', '#ff4444cc', '#4488ffcc', '#44ff44cc'];

export function StoryEditor({ onClose, onPublish }: StoryEditorProps) {
  const [image, setImage] = useState<string | null>(null);
  const [texts, setTexts] = useState<Array<{ id: number; text: string; x: number; y: number; color: string; bg: string; size: number }>>([]);
  const [activeTool, setActiveTool] = useState<'none' | 'text' | 'doodle' | 'crop'>('none');
  const [newText, setNewText] = useState('');
  const [doodlePaths, setDoodlePaths] = useState<Array<{ path: string; color: string; width: number }>>([]);
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentPath, setCurrentPath] = useState('');
  const [selectedColor, setSelectedColor] = useState('#ffffff');
  const [selectedBg, setSelectedBg] = useState('transparent');
  const [brushWidth, setBrushWidth] = useState(3);
  const [textSize, setTextSize] = useState(20);
  const [draggingText, setDraggingText] = useState<number | null>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        if (ev.target?.result) setImage(ev.target.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const addText = () => {
    if (!newText.trim()) return;
    setTexts(prev => [...prev, {
      id: Date.now(), text: newText, x: 50, y: 50,
      color: selectedColor, bg: selectedBg, size: textSize,
    }]);
    setNewText('');
    setActiveTool('none');
  };

  const deleteText = (id: number) => {
    setTexts(prev => prev.filter(t => t.id !== id));
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (activeTool !== 'doodle') return;
    setIsDrawing(true);
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCurrentPath(`M${x},${y}`);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDrawing || activeTool !== 'doodle') return;
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCurrentPath(prev => `${prev} L${x},${y}`);
  };

  const handlePointerUp = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    if (currentPath) {
      setDoodlePaths(prev => [...prev, { path: currentPath, color: selectedColor, width: brushWidth }]);
      setCurrentPath('');
    }
  };

  const undoDoodle = () => {
    setDoodlePaths(prev => prev.slice(0, -1));
  };

  const handleTextDrag = (e: React.PointerEvent, id: number) => {
    if (activeTool === 'doodle') return;
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setTexts(prev => prev.map(t => t.id === id ? { ...t, x: Math.max(5, Math.min(95, x)), y: Math.max(5, Math.min(95, y)) } : t));
  };

  const tools = [
    { id: 'text' as const, icon: Type, label: 'Text' },
    { id: 'doodle' as const, icon: Pen, label: 'Draw' },
    { id: 'crop' as const, icon: Crop, label: 'Crop' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="fixed inset-0 z-[100] bg-black flex flex-col"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-black/80 backdrop-blur-md border-b border-white/10 safe-top">
        <button onClick={onClose} className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center active:scale-90 transition-transform border border-white/10">
          <X className="w-5 h-5 text-white" />
        </button>
        <span className="font-bold text-[15px] text-white">Create Story</span>
        <button
          onClick={() => { onPublish(); onClose(); }}
          disabled={!image}
          className="px-5 py-2 bg-primary text-primary-foreground text-[13px] font-bold rounded-full disabled:opacity-30 active:scale-95 transition-transform"
        >
          Share
        </button>
      </div>

      {/* Canvas */}
      <div
        ref={canvasRef}
        className="flex-1 relative overflow-hidden bg-neutral-900"
        onPointerDown={handlePointerDown}
        onPointerMove={(e) => {
          handlePointerMove(e);
          if (draggingText !== null) handleTextDrag(e, draggingText);
        }}
        onPointerUp={() => { handlePointerUp(); setDraggingText(null); }}
        onPointerLeave={() => { handlePointerUp(); setDraggingText(null); }}
      >
        {!image ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-5">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => fileInputRef.current?.click()}
              className="w-24 h-24 rounded-3xl bg-white/10 border-2 border-dashed border-white/20 flex flex-col items-center justify-center gap-2 hover:bg-white/15 transition-colors"
            >
              <ImagePlus className="w-9 h-9 text-white/60" />
            </motion.button>
            <div className="text-center">
              <p className="text-[15px] text-white/80 font-semibold">Add a photo</p>
              <p className="text-[12px] text-white/40 mt-1">Choose from your gallery</p>
            </div>
            <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleImageSelect} />
          </div>
        ) : (
          <>
            <img src={image} alt="" className="absolute inset-0 w-full h-full object-contain" />
            {/* Doodle SVG */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              {doodlePaths.map((d, i) => (
                <path key={i} d={d.path} fill="none" stroke={d.color} strokeWidth={d.width} strokeLinecap="round" strokeLinejoin="round" />
              ))}
              {currentPath && (
                <path d={currentPath} fill="none" stroke={selectedColor} strokeWidth={brushWidth} strokeLinecap="round" strokeLinejoin="round" />
              )}
            </svg>
            {/* Text overlays */}
            {texts.map((t) => (
              <div
                key={t.id}
                onPointerDown={(e) => { e.stopPropagation(); setDraggingText(t.id); }}
                className="absolute cursor-move select-none group"
                style={{
                  left: `${t.x}%`,
                  top: `${t.y}%`,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                <span
                  className="px-3 py-1.5 rounded-lg font-bold drop-shadow-lg inline-block"
                  style={{
                    color: t.color,
                    backgroundColor: t.bg,
                    fontSize: `${t.size}px`,
                    textShadow: '0 2px 8px rgba(0,0,0,0.6)',
                  }}
                >
                  {t.text}
                </span>
                <button
                  onClick={(e) => { e.stopPropagation(); deleteText(t.id); }}
                  className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-red-500 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="w-3 h-3 text-white" />
                </button>
              </div>
            ))}
          </>
        )}
      </div>

      {/* Text input overlay */}
      <AnimatePresence>
        {activeTool === 'text' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="absolute bottom-[100px] left-3 right-3 z-10 bg-black/90 backdrop-blur-xl border border-white/15 rounded-2xl p-4 shadow-2xl"
          >
            <input
              type="text"
              value={newText}
              onChange={(e) => setNewText(e.target.value)}
              placeholder="Type your text..."
              autoFocus
              onKeyDown={(e) => e.key === 'Enter' && addText()}
              className="w-full bg-white/10 rounded-xl px-4 py-3 text-white text-[15px] focus:outline-none placeholder:text-white/30 border border-white/10 mb-3"
            />
            {/* Text size slider */}
            <div className="flex items-center gap-3 mb-3">
              <span className="text-white/50 text-[11px] w-8">Aa</span>
              <input
                type="range" min="14" max="40" value={textSize}
                onChange={(e) => setTextSize(Number(e.target.value))}
                className="flex-1 accent-white h-1"
              />
              <span className="text-white text-[11px] font-bold w-6">{textSize}</span>
            </div>
            {/* Colors */}
            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                {textColors.map(c => (
                  <button
                    key={c}
                    onClick={() => setSelectedColor(c)}
                    className={`w-7 h-7 rounded-full border-2 transition-transform ${selectedColor === c ? 'border-white scale-110' : 'border-white/20'}`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>
            {/* BG colors */}
            <div className="flex items-center gap-2 mt-2.5">
              <Palette className="w-3.5 h-3.5 text-white/40" />
              {bgColors.map(c => (
                <button
                  key={c}
                  onClick={() => setSelectedBg(c)}
                  className={`w-6 h-6 rounded-md border transition-transform ${selectedBg === c ? 'border-white scale-110' : 'border-white/20'} ${c === 'transparent' ? 'bg-transparent' : ''}`}
                  style={c !== 'transparent' ? { backgroundColor: c } : { background: 'repeating-conic-gradient(#666 0% 25%, #333 0% 50%) 0 0 / 8px 8px' }}
                />
              ))}
            </div>
            <button onClick={addText} className="w-full mt-3 py-2.5 bg-primary text-primary-foreground text-[13px] font-bold rounded-xl active:scale-[0.98] transition-transform">
              Add Text
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tools bar */}
      {image && (
        <div className="bg-black/80 backdrop-blur-md border-t border-white/10 safe-bottom">
          {/* Doodle controls */}
          <AnimatePresence>
            {activeTool === 'doodle' && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="px-4 py-3 flex items-center gap-4 border-b border-white/10">
                  <div className="flex gap-2">
                    {textColors.slice(0, 6).map(c => (
                      <button
                        key={c}
                        onClick={() => setSelectedColor(c)}
                        className={`w-6 h-6 rounded-full border-2 ${selectedColor === c ? 'border-white scale-110' : 'border-white/20'}`}
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </div>
                  <div className="flex-1 flex items-center gap-2">
                    <span className="text-white/40 text-[10px]">Size</span>
                    <input type="range" min="1" max="12" value={brushWidth} onChange={e => setBrushWidth(Number(e.target.value))} className="flex-1 accent-white h-1" />
                  </div>
                  <button onClick={undoDoodle} className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                    <Undo2 className="w-4 h-4 text-white" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          
          <div className="flex items-center justify-around px-4 py-3">
            {tools.map(tool => (
              <button
                key={tool.id}
                onClick={() => setActiveTool(activeTool === tool.id ? 'none' : tool.id)}
                className={`flex flex-col items-center gap-1 px-5 py-2 rounded-xl transition-all ${
                  activeTool === tool.id ? 'bg-white/15 text-white' : 'text-white/50 hover:text-white/80'
                }`}
              >
                <tool.icon className="w-5 h-5" />
                <span className="text-[10px] font-semibold">{tool.label}</span>
              </button>
            ))}
            {doodlePaths.length > 0 && (
              <button
                onClick={() => setDoodlePaths([])}
                className="flex flex-col items-center gap-1 px-5 py-2 rounded-xl text-red-400 hover:text-red-300"
              >
                <Trash2 className="w-5 h-5" />
                <span className="text-[10px] font-semibold">Clear</span>
              </button>
            )}
          </div>
        </div>
      )}
    </motion.div>
  );
}
