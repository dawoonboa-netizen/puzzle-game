import { useState, useEffect } from 'react';
import { usePuzzle } from './hooks/usePuzzle';
import { PuzzleBoard } from './components/PuzzleBoard';
import { Controls } from './components/Controls';
import { motion, AnimatePresence } from 'framer-motion';

// Default Image (Placeholder until we generate one or user uploads)
const DEFAULT_IMAGE = "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop";

function App() {
  const [gridSize, setGridSize] = useState(3);
  const [imageSrc, setImageSrc] = useState(DEFAULT_IMAGE);
  const [showOriginal, setShowOriginal] = useState(false);

  const { tiles, moveTile, isComplete, moves, timer, startGame, isPlaying } = usePuzzle(gridSize);

  // Start game on first load or grid change
  useEffect(() => {
    startGame();
  }, [startGame]); // startGame dependency includes gridSize

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImageSrc(event.target.result);
        startGame(); // Restart with new image
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center py-10 px-4">
      <h1 className="text-4xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-violet-500">
        T1 Oner Puzzle
      </h1>
      <p className="text-gray-400 mb-8">Slide to solve! 🎮</p>

      <div className="flex flex-col lg:flex-row gap-10 items-start">

        {/* Game Board Area */}
        <div className="relative">
          <PuzzleBoard
            tiles={tiles}
            gridSize={gridSize}
            imageSrc={imageSrc}
            onMove={moveTile}
            isComplete={isComplete}
          />

          {/* Hint Overlay */}
          <AnimatePresence>
            {showOriginal && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-30 rounded-xl overflow-hidden pointer-events-none border-4 border-yellow-500"
              >
                <img src={imageSrc} alt="Original" className="w-full h-full object-cover" />
                <div className="absolute bottom-2 right-2 bg-black/70 px-2 py-1 rounded text-xs font-bold text-yellow-400">
                  SNEAK PEEK
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Controls Area */}
        <Controls
          gridSize={gridSize}
          setGridSize={setGridSize}
          moves={moves}
          timer={timer}
          onStart={startGame}
          onReset={startGame}
          onUpload={handleUpload}
          showOriginal={showOriginal}
          setShowOriginal={setShowOriginal}
        />
      </div>
    </div>
  );
}

export default App;
