import React from 'react';
import Tile from './Tile';

function Board({ grid, onDrop }) {
    const handleDragOver = (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
    };

    const handleDrop = (e, r, c) => {
        e.preventDefault();
        const data = e.dataTransfer.getData('text/plain');
        if (!data) return;

        const tileData = JSON.parse(data);
        onDrop(r, c, tileData);
    };

    if (!grid || grid.length === 0) return <div>Loading Board...</div>;

    return (
        <div className="scrabble-board">
            {grid.map((row, r) => (
                row.map((cell, c) => (
                    <div
                        key={`${r}-${c}`}
                        className={`board-cell ${cell.type || ''}`}
                        onDragOver={handleDragOver}
                        onDrop={(e) => handleDrop(e, r, c)}
                    >
                        {cell.tile ? (
                            <Tile
                                letter={cell.tile.letter}
                                points={cell.tile.points}
                                id={cell.tile.id}
                                isDraggable={false}
                            />
                        ) : (
                            <span className="cell-text">
                                {cell.type === 'tw' && 'TW'}
                                {cell.type === 'dw' && 'DW'}
                                {cell.type === 'tl' && 'TL'}
                                {cell.type === 'dl' && 'DL'}
                                {cell.type === 'center' && '★'}
                            </span>
                        )}
                    </div>
                ))
            ))}
        </div>
    );
}

export default Board;
