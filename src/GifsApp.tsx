import { CustomHeader } from './shared/components/CustomHeader';
import { SearchBar } from './shared/components/SearchBar';
import { PreviousSearches } from './gifs/components/PreviousSearches';
import { GifList } from './gifs/components/GifList';
import { useGifs } from './gifs/hooks/useGifs';

// const prevSearches = ['Anime', 'Games', 'Funny'];

export const GifsApp = () => {

    const { handleSearch, handleTermClicked, prevSearches, gifs } = useGifs();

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
