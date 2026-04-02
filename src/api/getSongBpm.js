const API_KEY = import.meta.env.VITE_GETSONGBPM_API_KEY;
const BASE_URL = 'https://getsongbpm.com/api/v1';

export const searchSongs = async (query) => {
    if (!query) return [];

    try {
        const response = await fetch(`${BASE_URL}/search/?api_key=${API_KEY}&type=song&lookup=${encodeURIComponent(query)}`);

        if (!response.ok) {
            if (response.status === 401) throw new Error('API_KEY_INVALID');
            throw new Error('NETWORK_ERROR');
        }

        const data = await response.json();
        return data.search || [];
    } catch (error) {
        console.error('Error fetching songs:', error);
        throw error;
    }
};

export const getSongDetails = async (songId) => {
    if (!songId) return null;

    try {
        const response = await fetch(`${BASE_URL}/get/song/?api_key=${API_KEY}&id=${songId}`);

        if (!response.ok) {
            throw new Error('NETWORK_ERROR');
        }

        const data = await response.json();
        return data.song || null;
    } catch (error) {
        console.error('Error fetching song details:', error);
        throw error;
    }
};
