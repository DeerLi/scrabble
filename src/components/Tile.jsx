import React from 'react';

function Tile({ letter, points, id, onDragStart, isDraggable = true }) {
    const handleDragStart = (e) => {
        if (!isDraggable) return;
        e.dataTransfer.setData('text/plain', JSON.stringify({ id, letter, points }));
        e.dataTransfer.effectAllowed = 'move';
        if (onDragStart) onDragStart(e);
    };

    return (
        <div
            className={`tile ${!isDraggable ? 'placed' : ''}`}
            draggable={isDraggable}
            onDragStart={handleDragStart}
        >
            <span className="letter">{letter}</span>
            <span className="points">{points}</span>
        </div>
    );
}

export default Tile;
