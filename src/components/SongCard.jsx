import React from 'react';
import { Music, Activity, Hash, Layers } from 'lucide-react';
import './SongCard.css';

const SongCard = ({ song }) => {
    const {
        id,
        name,
        artist,
        tempo,
        key_of,
        mode,
        time_sig
    } = song;

    return (
        <div className="glass-card song-card fade-in">
            <div className="song-header">
                <div className="song-title-group">
                    <h3 className="song-title">{name}</h3>
                    <p className="artist-name">{artist?.name || 'Artista desconocido'}</p>
                </div>
                <div className="song-id-badge">
                    ID: {id}
                </div>
            </div>

            <div className="song-meta-grid">
                <div className="meta-item">
                    <Activity size={16} className="meta-icon" />
                    <div className="meta-content">
                        <span className="meta-label">BPM (Tempo)</span>
                        <span className="meta-value">{tempo || '--'}</span>
                    </div>
                </div>

                <div className="meta-item">
                    <Music size={16} className="meta-icon" />
                    <div className="meta-content">
                        <span className="meta-label">Tonalidad</span>
                        <span className="meta-value">{key_of || '--'}</span>
                    </div>
                </div>

                <div className="meta-item">
                    <Layers size={16} className="meta-icon" />
                    <div className="meta-content">
                        <span className="meta-label">Modo</span>
                        <span className="meta-value">{mode === '1' ? 'Mayor' : mode === '0' ? 'Menor' : '--'}</span>
                    </div>
                </div>

                <div className="meta-item">
                    <Hash size={16} className="meta-icon" />
                    <div className="meta-content">
                        <span className="meta-label">Time Signature</span>
                        <span className="meta-value">{time_sig || '--'}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SongCard;
