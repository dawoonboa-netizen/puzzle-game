import { motion } from 'framer-motion';

export const Tile = ({ index, tileNumber, gridSize, imageSrc, onClick, width, height }) => {
    // Calculate position in the original image based on tileNumber (correct position)
    const originalRow = Math.floor(tileNumber / gridSize);
    const originalCol = tileNumber % gridSize;

    const bgPosX = (originalCol * 100) / (gridSize - 1);
    const bgPosY = (originalRow * 100) / (gridSize - 1);

    return (
        <motion.div
            layout
            className="relative cursor-pointer overflow-hidden rounded-md border border-white/20 shadow-lg"
            style={{
                width: `${width}px`,
                height: `${height}px`,
                backgroundImage: `url(${imageSrc})`,
                backgroundSize: `${gridSize * 100}%`,
                backgroundPosition: `${bgPosX}% ${bgPosY}%`,
            }}
            onClick={onClick}
            whileHover={{ scale: 1.02, zIndex: 10 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        >
            <div className="absolute top-1 left-1 text-xs font-bold text-white/50 bg-black/30 rounded px-1 backdrop-blur-sm">
                {tileNumber + 1}
            </div>
        </motion.div>
    );
};
