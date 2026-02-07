import { Play, RotateCcw, Upload, Image as ImageIcon } from 'lucide-react';

export const Controls = ({
    gridSize,
    setGridSize,
    moves,
    timer,
    onStart,
    onReset,
    onUpload,
    showOriginal,
    setShowOriginal
}) => {

    // Format timer (seconds -> mm:ss)
    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <div className="flex flex-col gap-6 w-full max-w-md mx-auto p-6 bg-gray-800/50 rounded-2xl backdrop-blur-md border border-white/10">
            {/* Stats */}
            <div className="flex justify-between items-center text-xl font-mono font-bold text-pink-400">
                <div className="flex flex-col items-center">
                    <span className="text-xs text-gray-400 uppercase">Moves</span>
                    {moves}
                </div>
                <div className="flex flex-col items-center">
                    <span className="text-xs text-gray-400 uppercase">Time</span>
                    {formatTime(timer)}
                </div>
            </div>

            {/* Difficulty Selector */}
            <div className="flex justify-center gap-2">
                {[3, 4, 5].map((size) => (
                    <button
                        key={size}
                        onClick={() => setGridSize(size)}
                        className={`px-4 py-2 rounded-lg font-bold transition-all ${gridSize === size
                                ? 'bg-pink-600 text-white shadow-lg shadow-pink-600/30'
                                : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
                            }`}
                    >
                        {size}x{size}
                    </button>
                ))}
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-3">
                <button
                    onClick={onStart}
                    className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 text-white py-3 rounded-xl font-bold transition-transform active:scale-95"
                >
                    <Play size={20} /> New Game
                </button>
                <button
                    onClick={onReset}
                    className="flex items-center justify-center gap-2 bg-gray-700 hover:bg-gray-600 text-white py-3 rounded-xl font-bold transition-transform active:scale-95"
                >
                    <RotateCcw size={20} /> Reset
                </button>

                {/* Upload Button (Invisible Input Trigger) */}
                <label className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl font-bold cursor-pointer transition-transform active:scale-95">
                    <Upload size={20} /> Custom Img
                    <input type="file" accept="image/*" onChange={onUpload} className="hidden" />
                </label>

                <button
                    onMouseDown={() => setShowOriginal(true)}
                    onMouseUp={() => setShowOriginal(false)}
                    onMouseLeave={() => setShowOriginal(false)}
                    className="flex items-center justify-center gap-2 bg-yellow-600 hover:bg-yellow-500 text-white py-3 rounded-xl font-bold transition-transform active:scale-95"
                >
                    <ImageIcon size={20} /> Hold to View
                </button>
            </div>
        </div>
    );
};
