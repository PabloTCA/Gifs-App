

interface Props {
    title: string;
    lastSearches?: string[]
}

export const PreviousSearches = ({ title, lastSearches }: Props) => {
    return (
        <div className="previous-searches">
            <h2>{title}</h2>
            <ul className="previous-searches-list">
                {lastSearches?.map((name) => (
                    <li>{name}</li>
                ))}

                {/* <li>Angry</li>
                <li>Anime</li>
                <li>Funny</li> */}
            </ul>
        </div>
    )
}
