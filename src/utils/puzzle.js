// Check if a puzzle state is solvable
// For odd grid sizes (3x3, 5x5): Solvable if inversions are even.
// For even grid sizes (4x4):
// - If empty is on an even row from bottom, inversions must be odd.
// - If empty is on an odd row from bottom, inversions must be even.
export const isSolvable = (tiles, gridSize) => {
    let inversions = 0;
    const flatTiles = tiles.filter(t => t !== null); // Ignore empty tile

    for (let i = 0; i < flatTiles.length - 1; i++) {
        for (let j = i + 1; j < flatTiles.length; j++) {
            if (flatTiles[i] > flatTiles[j]) {
                inversions++;
            }
        }
    }

    if (gridSize % 2 !== 0) {
        return inversions % 2 === 0;
    } else {
        const emptyIndex = tiles.indexOf(null);
        const emptyRowFromBottom = gridSize - Math.floor(emptyIndex / gridSize);

        if (emptyRowFromBottom % 2 === 0) {
            return inversions % 2 !== 0;
        } else {
            return inversions % 2 === 0;
        }
    }
};

export const shuffleTiles = (gridSize) => {
    const totalTiles = gridSize * gridSize;
    let tiles = Array.from({ length: totalTiles - 1 }, (_, i) => i);
    tiles.push(null); // The empty space

    do {
        // Fisher-Yates shuffle
        for (let i = tiles.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
        }
    } while (!isSolvable(tiles, gridSize)); // Ensure solvability

    return tiles;
};

export const isSolved = (tiles) => {
    for (let i = 0; i < tiles.length - 1; i++) {
        if (tiles[i] !== i) return false;
    }
    return tiles[tiles.length - 1] === null;
};
