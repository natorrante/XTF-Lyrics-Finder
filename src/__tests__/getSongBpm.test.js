import { describe, it, expect, vi, beforeEach } from 'vitest';
import { searchSongs } from '../api/getSongBpm';

global.fetch = vi.fn();

describe('getSongBpm API', () => {
    beforeEach(() => {
        fetch.mockReset();
    });

    it('should fetch song search results correctly', async () => {
        const mockSongs = [
            { id: '1', name: 'Test Song', artist: { name: 'Test Artist' } }
        ];

        fetch.mockResolvedValueOnce({
            ok: true,
            json: async () => ({ search: mockSongs }),
        });

        const result = await searchSongs('Test Song');
        expect(result).toEqual(mockSongs);
        expect(fetch).toHaveBeenCalledWith(expect.stringContaining('lookup=Test%20Song'));
    });

    it('should throw an error when API Key is invalid', async () => {
        fetch.mockResolvedValueOnce({
            ok: false,
            status: 401,
        });

        await expect(searchSongs('Test')).rejects.toThrow('API_KEY_INVALID');
    });

    it('should return an empty array if query is empty', async () => {
        const result = await searchSongs('');
        expect(result).toEqual([]);
        expect(fetch).not.toHaveBeenCalled();
    });
});
