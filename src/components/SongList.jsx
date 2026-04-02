import React from 'react';
import SongCard from './SongCard';
import './SongList.css';

const SongList = ({ songs }) => {
    if (songs.length === 0) {
        return (
            <div className="no-results fade-in">
                <p>No se encontraron canciones. Prueba con otra búsqueda.</p>
            </div>
        );
    }

    return (
        <div className="song-list">
            {songs.map((song) => (
                <SongCard key={song.id} song={song} />
            ))}
        </div>
    );
};

export default SongList;
