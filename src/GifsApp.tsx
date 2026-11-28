import { mockGifs } from './mock-data/gifs.mock';
import { CustomHeader } from './shared/components/CustomHeader';
import { SearchBar } from './shared/components/SearchBar';
import { PreviousSearches } from './gifs/components/PreviousSearches';
import { GifList } from './gifs/components/GifList';
import { useState } from 'react';

// const prevSearches = ['Anime', 'Games', 'Funny'];

export const GifsApp = () => {

    const [prevSearches, setPrevSearches] = useState(['anime']);

    const handleTermClicked = (term: string) => {
        console.log({ term });
    }

    const handleSearch = (query: string) => {
        console.log({ query });
    }

    return (
        <>
            {/* Header */}
            <CustomHeader title="Gifs Searcher!" description='Look for a perfect gif and share it!' />

            {/* Search */}
            <SearchBar type='text' buttonName='Search' customPlaceholder='Search for a gif' onQuery={handleSearch} />

            {/* Previous Searches */}
            <PreviousSearches title='Last Searches' lastSearches={prevSearches} onLabelClicked={handleTermClicked} />

            {/* Gifs */}
            <GifList gifs={mockGifs} />
        </>
    )
}
