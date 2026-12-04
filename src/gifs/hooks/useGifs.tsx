import { useRef, useState } from "react";
import { getGifsByQuery } from "../actions/get-gifs-by-query.action";
import type { Gif } from '../interfaces/gif.interface';

// const gifsCache: Record<string, Gif[]> = {};


export const useGifs = () => {

    const [prevSearches, setPrevSearches] = useState<string[]>([]);
    const [gifs, setGifs] = useState<Gif[]>([]);

    //Cache Setting
    const gifsCache = useRef<Record<string, Gif[]>>({});



    const handleTermClicked = async (term: string) => {
        gifsCache.current
        if (gifsCache.current[term]) {
            setGifs(gifsCache.current[term]);
            return;
        }


        const gifs = await getGifsByQuery(term);
        setGifs(gifs)
    }

    const handleSearch = async (query: string) => {
        // query = query.replace(/\s/g, "").toLocaleLowerCase();
        // if (query != "" && !prevSearches.find((search) => search.toLocaleLowerCase() === query)) {
        //     console.log({ query });
        //     if (prevSearches.length >= 8) {
        //         prevSearches.pop();

        //     } else {
        //         setPrevSearches([query, ...prevSearches]);
        //     }
        // }

        query = query.trim().toLocaleLowerCase();
        if (query.length === 0) return [];
        const gifs = await getGifsByQuery(query);
        setGifs(gifs);
        gifsCache.current[query] = gifs;
        // console.log({ gifs })
        if (prevSearches.includes(query)) return;

        setPrevSearches([query, ...prevSearches].splice(0, 7));
    }



    return {
        //Properties
        prevSearches,
        gifs,
        //Methods
        handleSearch,
        handleTermClicked
    }
}