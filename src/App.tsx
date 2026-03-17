import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { tables, TableInfo } from './data';
import { ChevronLeft, BookOpen, Sparkles, X } from 'lucide-react';

export default function App() {
  const [selectedTableId, setSelectedTableId] = useState<number | null>(null);

  // Parse URL path to get table slug: /table/紫羅蘭 -> 紫羅蘭
  useEffect(() => {
    const path = window.location.pathname;
    // Extract slug from path like /table/紫羅蘭
    const match = path.match(/^\/table\/(.+)$/);
    if (match) {
      const slug = decodeURIComponent(match[1]);
      const table = tables.find(t => t.slug === slug);
      if (table) {
        setSelectedTableId(table.id);
      }
    }
  }, []);

  // Update page title based on selected table
  useEffect(() => {
    if (selectedTableId !== null) {
      const table = tables.find(t => t.id === selectedTableId);
      if (table) {
        document.title = `${table.name} - ${table.creator}`;
      }
    } else {
      document.title = '入座指南';
    }
  }, [selectedTableId]);

  const handleSelectTable = (id: number) => {
    const table = tables.find(t => t.id === id);
    if (table) {
      setSelectedTableId(id);
      window.history.pushState({}, '', `/table/${table.slug}`);
    }
  };

  const handleBack = () => {
    setSelectedTableId(null);
    window.history.pushState({}, '', '/table/');
  };

  return (
    <div className="min-h-screen bg-vintage-bg text-vintage-ink font-serif selection:bg-vintage-gold/30">
      <AnimatePresence mode="wait">
        {selectedTableId === null ? (
          <TableSelector key="selector" onSelect={handleSelectTable} />
        ) : (
          <TableDetail 
            key="detail" 
            table={tables.find(t => t.id === selectedTableId)!} 
            onBack={handleBack} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function TableSelector({ onSelect }: { onSelect: (id: number) => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-md mx-auto p-6 min-h-screen flex flex-col"
    >
      <div className="text-center mt-12 mb-10">
        <h1 className="text-3xl font-bold text-vintage-red mb-3 tracking-widest font-title">入座指南</h1>
        <p className="text-sm text-vintage-ink/70 tracking-widest">請選擇您的桌號，開啟專屬迎賓</p>
        <div className="w-12 h-px bg-vintage-gold mx-auto mt-6"></div>
      </div>

      <div className="grid grid-cols-2 gap-4 flex-grow content-start">
        {tables.map((table) => {
          const isMainTable = table.id === 1;
          return (
            <button
              key={table.id}
              onClick={() => onSelect(table.id)}
              className={`relative overflow-hidden group rounded-xl border p-4 text-center transition-all active:scale-95 ${
                isMainTable 
                  ? 'bg-vintage-red/10 border-vintage-red/30 hover:bg-vintage-red/20 hover:shadow-md' 
                  : 'bg-white/50 border-vintage-ink/10 hover:bg-white hover:shadow-md hover:border-vintage-gold/50'
              }`}
            >
              <div className={`text-xs mb-1 tracking-widest ${isMainTable ? 'text-vintage-red/70' : 'text-vintage-ink/60'}`}>
                {table.theme}
              </div>
              <div className="text-xl font-bold text-vintage-red font-title">
                {table.name}
              </div>
              {isMainTable && (
                <div className="absolute -top-6 -right-6 w-16 h-16 bg-vintage-gold/20 rounded-full blur-xl pointer-events-none"></div>
              )}
            </button>
          );
        })}
      </div>
      
      <div className="mt-12 text-center text-xs text-vintage-ink/40 tracking-widest pb-8">
        百年好合 · 永結同心
      </div>
    </motion.div>
  );
}

function TableDetail({ table, onBack }: { table: TableInfo, onBack: () => void }) {
  const [showImageModal, setShowImageModal] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="max-w-md mx-auto min-h-screen bg-vintage-bg pb-12"
    >
      {/* Header Image */}
      <div className="relative h-72 w-full overflow-hidden">
        <img
          src={table.imageUrl ? `${import.meta.env.BASE_URL}${table.imageUrl}` : `https://picsum.photos/seed/${table.imageSeed}/800/600?grayscale`}
          alt={table.name}
          className="w-full h-full object-cover opacity-80 cursor-pointer hover:opacity-100 transition-opacity"
          referrerPolicy="no-referrer"
          onClick={() => setShowImageModal(true)}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-vintage-bg via-vintage-bg/20 to-transparent pointer-events-none"></div>

        <button
          onClick={onBack}
          className="absolute top-6 left-4 w-10 h-10 rounded-full bg-white/80 backdrop-blur flex items-center justify-center text-vintage-ink shadow-sm z-10"
        >
          <ChevronLeft size={20} />
        </button>
      </div>

      {/* Image Preview Modal */}
      <AnimatePresence>
        {showImageModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
            onClick={() => setShowImageModal(false)}
          >
            <button
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-white hover:bg-white/30 transition-colors"
              onClick={() => setShowImageModal(false)}
            >
              <X size={20} />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={table.imageUrl ? `${import.meta.env.BASE_URL}${table.imageUrl}` : `https://picsum.photos/seed/${table.imageSeed}/800/600?grayscale`}
              alt={table.name}
              className="max-w-full max-h-full object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Content */}
      <div className="px-6 -mt-16 relative z-10">
        {/* Title Card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-vintage-ink/5 text-center mb-6">
          <div className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-vintage-gold/10 text-vintage-gold text-xs font-medium tracking-widest mb-4">
            {table.theme}
          </div>
          <h1 className="text-4xl font-bold text-vintage-red mb-2 tracking-wider font-title">{table.name}</h1>
          <div className="flex items-center justify-center text-sm text-vintage-ink/60 mt-3">
            <BookOpen size={14} className="mr-1.5" />
            <span>創辦人 / 創作者：{table.creator}</span>
          </div>
        </div>

        {/* Welcome Message */}
        <div className="mb-8 text-center px-4">
          <Sparkles size={20} className="mx-auto text-vintage-gold mb-4 opacity-70" />
          <div className="text-lg leading-relaxed text-vintage-ink font-medium tracking-wide font-body">
            {table.welcome.split('。').filter(Boolean).map((line, i) => (
              <p key={i} className="mb-2 last:mb-0">{line.replace(/[「」]/g, '')}。</p>
            ))}
          </div>
        </div>

        {/* Story Section */}
        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-px bg-vintage-gold/30"></div>
          
          <div className="pl-10 relative">
            <div className="absolute left-[11px] top-1 w-2 h-2 rounded-full bg-vintage-gold"></div>
            <h3 className="text-sm font-bold text-vintage-ink/50 tracking-widest mb-2 uppercase">桌名故事</h3>
            <p className="text-base leading-loose text-vintage-ink/90 text-justify font-body font-light">
              {table.story}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
