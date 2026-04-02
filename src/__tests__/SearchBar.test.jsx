import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import SearchBar from '../components/SearchBar';

describe('SearchBar Component', () => {
    it('renders correctly', () => {
        render(<SearchBar onSearch={() => { }} isLoading={false} />);
        expect(screen.getByPlaceholderText(/Busca una canción/i)).toBeInTheDocument();
    });

    it('calls onSearch with correct query', () => {
        const onSearchMock = vi.fn();
        render(<SearchBar onSearch={onSearchMock} isLoading={false} />);

        const input = screen.getByPlaceholderText(/Busca una canción/i);
        fireEvent.change(input, { target: { value: 'Coldplay' } });

        const submitButton = screen.getByRole('button', { name: /Buscar/i });
        fireEvent.click(submitButton);

        expect(onSearchMock).toHaveBeenCalledWith('Coldplay');
    });

    it('disables input and button when loading', () => {
        render(<SearchBar onSearch={() => { }} isLoading={true} />);

        const input = screen.getByPlaceholderText(/Busca una canción/i);
        const submitButton = screen.getByRole('button', { name: /Buscando/i });

        expect(input).toBeDisabled();
        expect(submitButton).toBeDisabled();
    });
});
