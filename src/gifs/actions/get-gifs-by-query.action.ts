import type { GiphyResponse } from "../interfaces/giphy.response"
import type { Gif } from "../interfaces/gif.interface";
import { giphyApi } from "../api/giphy.api";

export const getGifsByQuery = async (query: string): Promise<Gif[]> => {

    // const response = await axios.get<GiphyResponse>(`https://api.giphy.com/v1/gifs/search`, {
    //     params: {
    //         q: query,
    //         limit: 25,
    //         rating: 'r',
    //         lang: 'en',
    //         api_key: import.meta.env.VITE_GIPHY_API_KEY,
    //     }
    // });

    const response = await giphyApi<GiphyResponse>(
        '/search',
        {
            params: {
                q: query,
                limit: 25,
            },
        }
    );

    // console.log(response.data);
    return response.data.data.map((gif) => ({
        id: gif.id,
        title: gif.title,
        url: gif.images.original.url,
        width: Number(gif.images.original.width),
        height: Number(gif.images.original.height)
    }));

};