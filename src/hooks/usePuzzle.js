import { useState, useEffect, useCallback } from 'react';
import { shuffleTiles, isSolved } from '../utils/puzzle';

export const usePuzzle = (gridSize = 3) => {
    const [tiles, setTiles] = useState([]);
    const [isComplete, setIsComplete] = useState(false);
    const [moves, setMoves] = useState(0);
    const [timer, setTimer] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);

    // Initialize game
    const startGame = useCallback(() => {
        setTiles(shuffleTiles(gridSize));
        setIsComplete(false);
        setMoves(0);
        setTimer(0);
        setIsPlaying(true);
    }, [gridSize]);

    // Timer logic
    useEffect(() => {
        let interval;
        if (isPlaying && !isComplete) {
            interval = setInterval(() => {
                setTimer((prev) => prev + 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [isPlaying, isComplete]);

    // Handle tile click
    const moveTile = (index) => {
        if (isComplete || !isPlaying) return;

        const emptyIndex = tiles.indexOf(null);
        const row = Math.floor(index / gridSize);
        const col = index % gridSize;
        const emptyRow = Math.floor(emptyIndex / gridSize);
        const emptyCol = emptyIndex % gridSize;

        // Check adjacency (up, down, left, right)
        const isAdjacent =
            (Math.abs(row - emptyRow) === 1 && col === emptyCol) ||
            (Math.abs(col - emptyCol) === 1 && row === emptyRow);

        if (isAdjacent) {
            const newTiles = [...tiles];
            [newTiles[index], newTiles[emptyIndex]] = [newTiles[emptyIndex], newTiles[index]];
            setTiles(newTiles);
            setMoves((prev) => prev + 1);

            if (isSolved(newTiles)) {
                setIsComplete(true);
                setIsPlaying(false);
            }
        }
    };

    return {
        tiles,
        moveTile,
        isComplete,
        moves,
        timer,
        startGame,
        isPlaying
    };
};
