
import { CustomHeader } from './shared/components/CustomHeader';
import { SearchBar } from './shared/components/SearchBar';
import { PreviousSearches } from './gifs/components/PreviousSearches';
import { GifList } from './gifs/components/GifList';
import { useState } from 'react';

import { getGifsByQuery } from './gifs/actions/get-gifs-by-query.action';
import type { Gif } from './gifs/interfaces/gif.interface';

// const prevSearches = ['Anime', 'Games', 'Funny'];

export const GifsApp = () => {

    const [prevSearches, setPrevSearches] = useState<string[]>([]);
    const [gifs, setGifs] = useState<Gif[]>([]);

    const handleTermClicked = (term: string) => {
        console.log({ term });
    }

    const handleSearch = async (query: string) => {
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


        if (query.length === 0) return [];
        const gifs = await getGifsByQuery(query);
        setGifs(gifs);
        // console.log({ gifs })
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
            <GifList gifs={gifs} />
        </>
    )
}
