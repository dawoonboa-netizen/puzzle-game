import { motion } from 'framer-motion';
import { Tile } from './Tile';

export const PuzzleBoard = ({ tiles, gridSize, imageSrc, onMove, isComplete }) => {
    // Calculate tile size based on container width (responsive)
    // For simplicity, let's assume a fixed max width for now, or use percentages.
    // Using CSS Grid is easier for layout.

    const containerSize = 400; // px
    const tileSize = containerSize / gridSize;

    return (
        <div
            className="relative bg-gray-800 p-2 rounded-xl shadow-2xl border-4 border-gray-700 mx-auto"
            style={{ width: containerSize + 20, height: containerSize + 20 }}
        >
            <div
                className="grid gap-1"
                style={{
                    gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
                    width: containerSize,
                    height: containerSize
                }}
            >
                {tiles.map((tileNumber, index) => {
                    if (tileNumber === null) {
                        return <div key={`empty-${index}`} className="w-full h-full bg-gray-900/50 rounded-md inner-shadow" />;
                    }
                    return (
                        <Tile
                            key={tileNumber}
                            index={index}
                            tileNumber={tileNumber}
                            gridSize={gridSize}
                            imageSrc={imageSrc}
                            width={tileSize}
                            height={tileSize}
                            onClick={() => onMove(index)}
                        />
                    );
                })}
            </div>

            {isComplete && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="absolute inset-0 flex items-center justify-center bg-black/60 rounded-xl backdrop-blur-sm z-20"
                >
                    <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-500 drop-shadow-lg text-center">
                        🎉 VICTORY! 🎉
                        <div className="text-white text-lg mt-2 font-mono">T1 Oner approves!</div>
                    </div>
                </motion.div>
            )}
        </div>
    );
};
