import React from 'react';

function GameControls({ onPlay, onPass, onSwap, canPlay }) {
    return (
        <div className="game-controls">
            <button className="btn btn-primary" onClick={onPlay} disabled={!canPlay}>
                Play
            </button>
            <button className="btn btn-secondary" onClick={onPass}>
                Pass
            </button>
            <button className="btn btn-secondary" onClick={onSwap}>
                Swap
            </button>
        </div>
    );
}

export default GameControls;
