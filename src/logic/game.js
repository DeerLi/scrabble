export const BOARD_SIZE = 24;

// Standard Scrabble distribution (scaled x2 for 24x24 board)
const LETTER_DISTRIBUTION = {
    'A': 9, 'B': 2, 'C': 2, 'D': 4, 'E': 12, 'F': 2, 'G': 3, 'H': 2, 'I': 9, 'J': 1, 'K': 1, 'L': 4, 'M': 2,
    'N': 6, 'O': 8, 'P': 2, 'Q': 1, 'R': 6, 'S': 4, 'T': 6, 'U': 4, 'V': 2, 'W': 2, 'X': 1, 'Y': 2, 'Z': 1, '_': 2
};

const LETTER_POINTS = {
    'A': 1, 'B': 3, 'C': 3, 'D': 2, 'E': 1, 'F': 4, 'G': 2, 'H': 4, 'I': 1, 'J': 8, 'K': 5, 'L': 1, 'M': 3,
    'N': 1, 'O': 1, 'P': 3, 'Q': 10, 'R': 1, 'S': 1, 'T': 1, 'U': 1, 'V': 4, 'W': 4, 'X': 8, 'Y': 4, 'Z': 10, '_': 0
};

export function createBag() {
    let bag = [];
    // Scale by 2 for larger board
    const scale = 2;
    for (const [letter, count] of Object.entries(LETTER_DISTRIBUTION)) {
        for (let i = 0; i < count * scale; i++) {
            bag.push({ id: `${letter}-${i}-${Math.random()}`, letter, points: LETTER_POINTS[letter] });
        }
    }
    // Shuffle
    for (let i = bag.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [bag[i], bag[j]] = [bag[j], bag[i]];
    }
    return bag;
}

export function createBoard() {
    const board = Array(BOARD_SIZE).fill(null).map(() => Array(BOARD_SIZE).fill(null));

    // Define multipliers for 24x24 (extending standard pattern)
    // This is a simplified procedural generation of a symmetric board
    const center = Math.floor(BOARD_SIZE / 2); // 12

    for (let r = 0; r < BOARD_SIZE; r++) {
        for (let c = 0; c < BOARD_SIZE; c++) {
            let type = null;

            // Distance from center
            const dr = Math.abs(r - center);
            const dc = Math.abs(c - center);
            const dist = Math.max(dr, dc);

            // Center star
            if (r === center && c === center) type = 'center';

            // Triple Word (TW) - Corners and periodic
            else if ((r === 0 || r === BOARD_SIZE - 1) && (c === 0 || c === BOARD_SIZE - 1)) type = 'tw';
            else if (r === center && (c === 0 || c === BOARD_SIZE - 1)) type = 'tw';
            else if (c === center && (r === 0 || r === BOARD_SIZE - 1)) type = 'tw';
            else if (dr === dc && (dr === 7 || dr === 11)) type = 'dw'; // Diagonals

            // Double Word (DW)
            else if (dr === dc && (dr === 1 || dr === 2 || dr === 3 || dr === 4 || dr === 5 || dr === 6)) type = 'dw';

            // Triple Letter (TL)
            else if ((dr % 4 === 0 && dc % 4 === 0) && type === null) type = 'tl';

            // Double Letter (DL)
            else if (((dr === 0 && dc === 3) || (dc === 0 && dr === 3)) && type === null) type = 'dl';

            // Just some basic pattern logic to fill it up somewhat symmetrically

            board[r][c] = { type, tile: null };
        }
    }
    return board;
}

export function calculateScore(word, placement, board) {
    // Simplified scoring for now
    let score = 0;
    let wordMultiplier = 1;

    // placement is array of {r, c, tile}
    // This function assumes 'word' is the string and placement has the details
    // But actually we need to know which tiles are newly placed to apply multipliers

    // For MVP, simple sum of points
    // In real game, we need to check cross-words too.

    for (let p of placement) {
        let tilePoints = p.tile.points;
        const cell = board[p.r][p.c];

        // Only apply multipliers if the tile is newly placed (in a real game we'd track this)
        // For this function, we assume all in 'placement' are new.

        if (cell.type === 'dl') tilePoints *= 2;
        if (cell.type === 'tl') tilePoints *= 3;
        if (cell.type === 'dw') wordMultiplier *= 2;
        if (cell.type === 'tw') wordMultiplier *= 3;
        if (cell.type === 'center') wordMultiplier *= 2;

        score += tilePoints;
    }

    return score * wordMultiplier;
}

// Basic dictionary check (mock)
export function isValidWord(word) {
    // In a real app, check against a large set.
    // Here we just return true to allow gameplay, or maybe check length > 1
    return word.length > 1;
}
