import React, { useState, useEffect, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import { splitImage, shuffleTiles, isSolved } from '../utils/puzzle';
import { PlayIcon, ArrowPathIcon, EyeIcon, TrophyIcon, PhotoIcon, ExclamationCircleIcon, SparklesIcon } from '@heroicons/react/24/solid';
import clsx from 'clsx';

// A cute default image (Unsplash source)
const SAMPLE_IMAGE = "https://images.unsplash.com/photo-1570458446120-5f69402c39e0?q=80&w=1000&auto=format&fit=crop";

const Game = () => {
    const [image, setImage] = useState(null);
    const [gridSize, setGridSize] = useState(3);
    const [tiles, setTiles] = useState([]);
    const [gameState, setGameState] = useState([]);
    const [isPlaying, setIsPlaying] = useState(false);
    const [moves, setMoves] = useState(0);
    const [timer, setTimer] = useState(0);
    const [won, setWon] = useState(false);
    const [showHint, setShowHint] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const initializePuzzle = useCallback(async (imgSrc, size) => {
        setLoading(true);
        setError(null);
        setWon(false);
        setMoves(0);
        setTimer(0);
        setIsPlaying(false);

        try {
            const tileImages = await splitImage(imgSrc, size);
            setTiles(tileImages);
            // gameState: index i contains the tile that belongs at index i (initially solved)
            setGameState(Array.from({ length: size * size }, (_, i) => i === size * size - 1 ? null : i));
        } catch (e) {
            console.error("Failed to load image", e);
            setError("Failed to process image. Please try another one.");
        } finally {
            setLoading(false);
        }
    }, []);

    const onDrop = useCallback((acceptedFiles) => {
        const file = acceptedFiles[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                setImage(e.target.result);
                initializePuzzle(e.target.result, gridSize);
            };
            reader.onerror = () => setError("Failed to read file.");
            reader.readAsDataURL(file);
        }
    }, [gridSize, initializePuzzle]);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: { 'image/*': [] },
        maxFiles: 1
    });

    const loadSample = () => {
        setImage(SAMPLE_IMAGE);
        initializePuzzle(SAMPLE_IMAGE, gridSize);
    };

    const startGame = () => {
        const shuffled = shuffleTiles(gridSize);
        setGameState(shuffled);
        setIsPlaying(true);
        setMoves(0);
        setTimer(0);
        setWon(false);
    };

    const handleTileClick = (index) => {
        if (!isPlaying || won) return;

        const emptyIndex = gameState.indexOf(null);
        const row = Math.floor(index / gridSize);
        const col = index % gridSize;
        const emptyRow = Math.floor(emptyIndex / gridSize);
        const emptyCol = emptyIndex % gridSize;

        // Check adjacency
        const isAdjacent =
            (Math.abs(row - emptyRow) === 1 && col === emptyCol) ||
            (Math.abs(col - emptyCol) === 1 && row === emptyRow);

        if (isAdjacent) {
            const newState = [...gameState];
            newState[emptyIndex] = newState[index];
            newState[index] = null;
            setGameState(newState);
            setMoves(prev => prev + 1);

            if (isSolved(newState)) {
                setWon(true);
                setIsPlaying(false);
            }
        }
    };

    useEffect(() => {
        let interval;
        if (isPlaying && !won) {
            interval = setInterval(() => {
                setTimer(t => t + 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [isPlaying, won]);

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const changeDifficulty = (size) => {
        setGridSize(size);
        if (image) {
            initializePuzzle(image, size);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-brand-50 to-brand-100 flex flex-col items-center justify-center p-4 font-sans text-slate-800">

            {!image && !loading ? (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-md w-full"
                >
                    <div className="glass-panel p-8 text-center space-y-6">
                        <h1 className="text-3xl font-extrabold text-brand-600 tracking-tight flex items-center justify-center gap-2">
                            <SparklesIcon className="w-8 h-8 text-accent" />
                            Puzzle Pop
                        </h1>
                        <p className="text-slate-500">Upload a cute character or use our sample!</p>

                        {error && (
                            <div className="bg-red-50 text-red-500 p-3 rounded-lg text-sm flex items-center justify-center gap-2">
                                <ExclamationCircleIcon className="w-5 h-5" />
                                {error}
                            </div>
                        )}

                        <div
                            {...getRootProps()}
                            className={clsx(
                                "border-3 border-dashed rounded-2xl p-10 cursor-pointer transition-all duration-300",
                                isDragActive ? "border-brand-500 bg-brand-50 scale-105" : "border-slate-300 hover:border-brand-400 hover:bg-white/50"
                            )}
                        >
                            <input {...getInputProps()} />
                            <div className="flex flex-col items-center gap-4">
                                <div className="p-4 bg-brand-100 rounded-full text-brand-600">
                                    <PhotoIcon className="w-8 h-8" />
                                </div>
                                <p className="font-semibold text-slate-600">
                                    {isDragActive ? "Drop it here!" : "Drag & drop image"}
                                </p>
                                <p className="text-sm text-slate-400">or click to browse</p>
                            </div>
                        </div>

                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-slate-200"></div>
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-2 bg-white/70 text-slate-500">Or</span>
                            </div>
                        </div>

                        <button
                            onClick={loadSample}
                            className="w-full py-2 px-4 bg-white border border-slate-300 hover:bg-slate-50 text-slate-600 rounded-xl font-medium transition-colors"
                        >
                            Use Sample Image
                        </button>
                    </div>
                </motion.div>
            ) : (
                <div className="max-w-4xl w-full flex flex-col md:flex-row gap-8 items-start justify-center">
                    {/* Controls Panel */}
                    <motion.div
                        layout
                        className="w-full md:w-80 glass-panel p-6 space-y-6 order-2 md:order-1"
                    >
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-bold text-slate-700">Settings</h2>
                            <button onClick={() => setImage(null)} className="text-sm text-brand-600 hover:underline">Change Image</button>
                        </div>

                        {error ? (
                            <div className="bg-red-50 text-red-500 p-3 rounded-lg text-sm text-center">
                                <p>{error}</p>
                                <button onClick={() => setImage(null)} className="mt-2 text-red-700 underline">Go Back</button>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-500 mb-2">Difficulty</label>
                                    <div className="flex bg-slate-100 p-1 rounded-xl">
                                        {[3, 4, 5].map(size => (
                                            <button
                                                key={size}
                                                onClick={() => !isPlaying && changeDifficulty(size)}
                                                disabled={isPlaying}
                                                className={clsx(
                                                    "flex-1 py-2 rounded-lg text-sm font-bold transition-all",
                                                    gridSize === size
                                                        ? "bg-white text-brand-600 shadow-sm"
                                                        : "text-slate-400 hover:text-brand-500",
                                                    isPlaying && "opacity-50 cursor-not-allowed"
                                                )}
                                            >
                                                {size}x{size}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-brand-50 p-4 rounded-xl text-center">
                                        <p className="text-xs font-bold text-brand-400 uppercase tracking-wider">Moves</p>
                                        <p className="text-2xl font-black text-brand-700">{moves}</p>
                                    </div>
                                    <div className="bg-brand-50 p-4 rounded-xl text-center">
                                        <p className="text-xs font-bold text-brand-400 uppercase tracking-wider">Time</p>
                                        <p className="text-2xl font-black text-brand-700">{formatTime(timer)}</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {!error && (
                            <div className="pt-4 space-y-3">
                                {!isPlaying && !won ? (
                                    <button
                                        onClick={startGame}
                                        className="w-full py-4 bg-brand-600 hover:bg-brand-500 text-white rounded-xl font-bold shadow-lg shadow-brand-500/30 flex items-center justify-center gap-2 transition-transform active:scale-95"
                                        disabled={loading}
                                    >
                                        <PlayIcon className="w-5 h-5" /> Start Game
                                    </button>
                                ) : (
                                    <button
                                        onClick={startGame}
                                        className="w-full py-3 bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-xl font-bold flex items-center justify-center gap-2"
                                    >
                                        <ArrowPathIcon className="w-5 h-5" /> Restart
                                    </button>
                                )}

                                <button
                                    onMouseEnter={() => setShowHint(true)}
                                    onMouseLeave={() => setShowHint(false)}
                                    className="w-full py-3 bg-pink-50 text-pink-600 hover:bg-pink-100 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors"
                                >
                                    <EyeIcon className="w-5 h-5" /> Hold for Hint
                                </button>
                            </div>
                        )}
                    </motion.div>

                    {/* Game Board */}
                    <motion.div
                        layout
                        className="flex-1 flex flex-col items-center order-1 md:order-2"
                    >
                        <div className="relative glass-panel p-2 md:p-4 rounded-3xl shadow-2xl tile-shadow min-w-[320px] min-h-[320px] flex items-center justify-center">
                            {loading && (
                                <div className="absolute inset-0 z-50 bg-white/80 backdrop-blur-sm flex items-center justify-center rounded-3xl">
                                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-500"></div>
                                </div>
                            )}

                            {won && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="absolute inset-0 z-20 bg-white/80 backdrop-blur-sm flex flex-col items-center justify-center rounded-3xl"
                                >
                                    <TrophyIcon className="w-20 h-20 text-yellow-500 drop-shadow-lg mb-4 animate-bounce-slow" />
                                    <h2 className="text-4xl font-black text-slate-800 mb-2">You Won!</h2>
                                    <p className="text-slate-500 font-medium">
                                        {moves} moves in {formatTime(timer)}
                                    </p>
                                    <button onClick={startGame} className="mt-8 px-8 py-3 bg-brand-600 text-white rounded-full font-bold shadow-lg hover:bg-brand-500">
                                        Play Again
                                    </button>
                                </motion.div>
                            )}

                            {/* Hint Overlay */}
                            <AnimatePresence>
                                {showHint && image && !loading && (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="absolute inset-4 z-10 rounded-xl overflow-hidden pointer-events-none"
                                    >
                                        <img src={image} className="w-full h-full object-contain opacity-50" />
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {!loading && tiles.length > 0 && gameState.length > 0 && (
                                <div
                                    className="grid bg-slate-200 rounded-xl overflow-hidden gap-1 p-1"
                                    style={{
                                        gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
                                        width: 'min(80vw, 500px)',
                                        height: 'min(80vw, 500px)',
                                    }}
                                >
                                    {gameState.map((originalIndex, currentIndex) => {
                                        if (originalIndex === null) {
                                            return <div key={`empty-${currentIndex}`} className="bg-transparent" />;
                                        }

                                        // Ensure tile exists before rendering
                                        const tileSrc = tiles[originalIndex];
                                        if (!tileSrc) return null;

                                        return (
                                            <motion.div
                                                layout
                                                key={originalIndex}
                                                onClick={() => handleTileClick(currentIndex)}
                                                className={clsx(
                                                    "relative w-full h-full cursor-pointer overflow-hidden rounded-lg shadow-sm border border-black/5 hover:brightness-110 transition-all",
                                                    isPlaying && !won ? "active:scale-95" : ""
                                                )}
                                                initial={false}
                                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                            >
                                                <img
                                                    src={tileSrc}
                                                    className="w-full h-full object-cover pointer-events-none select-none"
                                                    alt=""
                                                />
                                            </motion.div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default Game;
