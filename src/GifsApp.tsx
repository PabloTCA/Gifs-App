import React from 'react'
import { mockGifs } from './mock-data/gifs.mock';

export const GifsApp = () => {
    return (
        <>
            {/* Header */}
            <div className="content-center">
                <h1>Gif searcher</h1>
                <p>Look for a gif and share it!</p>
            </div>
            {/* Search */}
            <div className="search-container">
                <input type='text' placeholder='Search for Gifs' />
                <button>Search</button>
            </div>

            {/* Previous Searches */}
            <div className="previous-searches">
                <h2>Last Searches</h2>
                <ul className="previous-searches-list">
                    <li>Angry</li>
                    <li>Anime</li>
                    <li>Funny</li>
                </ul>
            </div>

            {/* Gifs */}
            <div className='gifs-container'>
                {mockGifs.map((gif) => (
                    <div key={gif.id} className='gif-card'>
                        <img src={gif.url} alt={gif.title} />
                        <h3>{gif.title}</h3>
                        <p>
                            {gif.width}x{gif.height} (1.5mb)
                        </p>
                    </div>
                ))}
            </div>
        </>
    )
}
