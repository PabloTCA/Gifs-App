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
        // query = query.replace(/\s/g, "").toLocaleLowerCase();
        query = query.trim().toLocaleLowerCase();
        // if (query != "" && !prevSearches.find((search) => search.toLocaleLowerCase() === query)) {
        //     console.log({ query });
        //     if (prevSearches.length >= 8) {
        //         prevSearches.pop();

        //     } else {
        //         setPrevSearches([query, ...prevSearches]);
        //     }
        // }
        if (query.length === 0) return;
        if (prevSearches.includes(query)) return;

        setPrevSearches([query, ...prevSearches].splice(0, 7));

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
