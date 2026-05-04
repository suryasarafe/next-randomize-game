'use client';

import { useState } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { PackageSearch } from 'lucide-react';
import { allItems, getRandomItemWeighted, iconMap, Rarity } from './(data)/item';

export default function Home() {

  const [currentItem, setCurrentItem] = useState(allItems[0]);
  const [isRevealed, setIsRevealed] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleOpenChest = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setIsRevealed(false);

    const nextItem = getRandomItemWeighted(allItems);;

    setTimeout(() => {
      setCurrentItem(nextItem);
      setIsRevealed(true);
      setIsAnimating(false);
    }, 2000);
  };
  const getRarityColor = (rarity: Rarity) => {
    switch (rarity) {
      case 'Legendary': return 'text-amber-500 font-bold border-amber-500';
      case 'Rare': return 'text-blue-500 font-semibold border-blue-500';
      default: return 'text-gray-500';
    }
  };

  const containerVariants: Variants = {
    closed: { scale: 1, rotate: 0, backgroundColor: '#8B5A2B' },
    shake: {
      rotate: [0, -5, 5, -5, 5, 0],
      x: [0, -10, 10, -10, 10, 0],
      transition: { duration: 1, ease: 'easeInOut' },
    },
    open: { scale: 1.05, backgroundColor: '#ffffff', transition: { duration: 0.2 } },
  };

  const contentVariants: Variants = {
    hidden: { opacity: 0, scale: 0.5, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: "spring", stiffness: 150, damping: 10 }
    },
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4">

      <h1 className="text-3xl font-bold mb-8 text-gray-800">Loot Box</h1>

      <motion.div
        className={`w-[90%] max-w-sm p-8 shadow-2xl rounded-3xl ${isRevealed?'border-4':''} ${getRarityColor(currentItem.rarity)} text-center flex flex-col items-center justify-center min-h-[250px]`}
        variants={containerVariants}
        initial="closed"
        animate={isAnimating ? 'shake' : isRevealed ? 'open' : 'closed'}
      >
        <AnimatePresence mode="wait">
          {!isRevealed ? (
            <motion.div
              key="closed-state"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center gap-4"
            >
              <PackageSearch size={80} strokeWidth={1} className="text-white" />
              <p className="text-lg font-bold text-white tracking-wide">Mystery Box</p>
            </motion.div>
          ) : (
            <motion.div
              key="open-state"
              variants={contentVariants}
              initial="hidden"
              animate="visible"
              className="w-full flex flex-col justify-between flex-grow"
            >
              <div className="flex justify-between items-center mb-2">
                <span className={`text-sm ${getRarityColor(currentItem.rarity)}`}>
                  {currentItem.rarity}
                </span>
                <span className="text-sm font-mono text-gray-400">Val: Rp.{currentItem.value}</span>
              </div>


              <p className={`text-xs ${getRarityColor(currentItem.rarity)} uppercase tracking-widest`}>{currentItem.type}</p>
              <p className={`text-3xl font-extrabold ${getRarityColor(currentItem.rarity)} mt-1`}>
                {(() => {
                  const Icon = iconMap[currentItem.name] || iconMap['default'];
                  return (
                    <span className="inline-flex items-center gap-2">
                      <Icon size={38} className="shrink-0" />
                      {currentItem.name}
                    </span>
                  );
                })()}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>


      <button
        onClick={handleOpenChest}
        disabled={isAnimating}
        className="mt-10 w-[90%] max-w-sm py-5 bg-[#A0522D] text-white rounded-2xl font-bold hover:bg-[#8B4513] transition-colors shadow-lg disabled:bg-gray-400 text-lg active:scale-95"
      >
        {isAnimating ? 'Opening...' : 'Open Chest'}
      </button>

    </div>
  );
}