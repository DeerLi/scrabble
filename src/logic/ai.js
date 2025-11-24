import { BOARD_SIZE, isValidWord, calculateScore } from './game';

export function calculateNextLetterProbabilities(bag, rack) {
    // Calculate probability of drawing each letter next
    // Total unknown tiles = bag size + opponent rack (unknown)
    // We only know bag size here usually, or we track unseen tiles.
    // For simplicity, we use the bag content.

    const totalTiles = bag.length;
    if (totalTiles === 0) return {};

    const counts = {};
    for (const tile of bag) {
        counts[tile.letter] = (counts[tile.letter] || 0) + 1;
    }

    const probabilities = {};
    for (const letter in counts) {
        probabilities[letter] = counts[letter] / totalTiles;
    }

    return probabilities;
}

export function evaluateBoard(board) {
    // Simple evaluation: count total points on board?
    // Or maybe potential hooks?
    // For MVP AI, we just want to maximize current score.
    return 0;
}

export function findBestMove(board, rack, bag) {
    // Heuristic AI
    // 1. Identify anchor squares (adjacent to existing tiles)
    // 2. Generate possible words using rack + anchors
    // 3. Score them
    // 4. Pick best score
    // 5. Tie-breaker: leave good tiles in rack (probability based?)

    // This is a complex problem (DAWG structure usually used).
    // We will implement a simplified "Monkey" AI that tries to place words randomly or scans for simple fits.

    // For the purpose of this demo, the AI will try to find a valid word from the rack
    // and place it on the center if empty, or attached to something.

    // Very simplified: Just try to form a word from rack and place it horizontally at 12,12 if empty

    const rackLetters = rack.map(t => t.letter);
    const possibleWords = generateWords(rackLetters); // Mock function

    // If board is empty (center is null)
    const center = Math.floor(BOARD_SIZE / 2);
    if (!board[center][center].tile) {
        // First move
        for (const word of possibleWords) {
            // Try to center it
            const startCol = center - Math.floor(word.length / 2);
            if (startCol >= 0 && startCol + word.length < BOARD_SIZE) {
                return {
                    word,
                    row: center,
                    col: startCol,
                    direction: 'horizontal',
                    score: 10 // Mock score
                };
            }
        }
    }

    // If not empty, we need to scan board.
    // This is too heavy for a simple JS file without a dictionary structure.
    // We will return null (pass) or a dummy move if we can't find one.

    return null;
}

function generateWords(letters) {
    // Mock dictionary of a few words for testing
    const dictionary = ['HELLO', 'WORLD', 'TEST', 'GAME', 'AI', 'CODE', 'VITE', 'REACT', 'SCRABBLE'];
    const valid = [];

    // Find words that can be formed by letters
    // Naive check
    for (const word of dictionary) {
        const available = [...letters];
        let possible = true;
        for (const char of word) {
            const idx = available.indexOf(char);
            if (idx === -1) {
                possible = false;
                break;
            }
            available.splice(idx, 1);
        }
        if (possible) valid.push(word);
    }
    return valid;
}
