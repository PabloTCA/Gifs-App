import { mockGifs } from './mock-data/gifs.mock';
import { CustomHeader } from './shared/components/CustomHeader';
import { SearchBar } from './shared/components/SearchBar';
import { PreviousSearches } from './gifs/components/PreviousSearches';
import { GifList } from './gifs/components/GifList';

const prevSearches = ['Anime', 'Games', 'Funny'];

export const GifsApp = () => {
    return (
        <>
            {/* Header */}
            <CustomHeader title="Gifs Searcher!" description='Look for a perfect gif and share it!' />

            {/* Search */}
            <SearchBar type='text' buttonName='Search' customPlaceholder='Search for a gif' />

            {/* Previous Searches */}
            <PreviousSearches title='Last Searches' lastSearches={prevSearches} />

            {/* Gifs */}
            <GifList gifs={mockGifs} />
        </>
    )
}
