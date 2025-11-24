import React from 'react';
import Tile from './Tile';

function Rack({ tiles }) {
    return (
        <div className="rack-container">
            {tiles.map((tile, index) => (
                <Tile
                    key={tile.id}
                    id={tile.id}
                    letter={tile.letter}
                    points={tile.points}
                    isDraggable={true}
                />
            ))}
            {tiles.length === 0 && <div className="empty-rack">Empty Rack</div>}
        </div>
    );
}

export default Rack;
