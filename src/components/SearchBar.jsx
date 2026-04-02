import React, { useState } from 'react';
import { Search, X } from 'lucide-react';
import './SearchBar.css';

const SearchBar = ({ onSearch, isLoading }) => {
    const [query, setQuery] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (query.trim()) {
            onSearch(query);
        }
    };

    const handleClear = () => {
        setQuery('');
    };

    return (
        <form className="search-container fade-in" onSubmit={handleSubmit}>
            <div className="input-wrapper">
                <Search className="search-icon" size={20} />
                <input
                    type="text"
                    placeholder="Busca una canción o artista..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    disabled={isLoading}
                />
                {query && (
                    <button type="button" className="clear-btn" onClick={handleClear}>
                        <X size={18} />
                    </button>
                )}
            </div>
            <button type="submit" className="btn btn-primary search-btn" disabled={isLoading}>
                {isLoading ? 'Buscando...' : 'Buscar'}
            </button>
        </form>
    );
};

export default SearchBar;
