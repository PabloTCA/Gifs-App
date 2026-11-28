import { useEffect, useState, type KeyboardEvent } from 'react';

interface Props {
    type: string;
    buttonName: string;
    customPlaceholder?: string;
    onQuery: (query: string) => void;
}

export const SearchBar = ({ type, buttonName, customPlaceholder = 'Search', onQuery }: Props) => {

    const [query, setQuery] = useState('');

    useEffect(() => {

        const timeoutId = setTimeout(() => {
            onQuery(query)
        }, 700);

        return () => {
            clearTimeout(timeoutId)
        }
    }, [query, onQuery])

    const handleSearch = () => {
        onQuery(query);
        setQuery('');
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter') handleSearch();
    };

    return (
        <div className="search-container">
            <input
                type={type}
                placeholder={customPlaceholder}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={handleKeyDown}
            />
            <button onClick={handleSearch}>{buttonName}</button>
        </div >
    )
}
