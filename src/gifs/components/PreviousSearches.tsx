import type { FC } from "react";

interface Props {
    title: string;
    lastSearches?: string[];
    onLabelClicked: (term: string) => void;
}

export const PreviousSearches: FC<Props> = ({ title, lastSearches, onLabelClicked }: Props) => {
    return (
        <div className="previous-searches">
            <h2>{title}</h2>
            <ul className="previous-searches-list">
                {lastSearches?.map((term) => (
                    <li
                        key={term}
                        onClick={() => onLabelClicked(term)}
                    >
                        {term}
                    </li>
                ))}

                {/* <li>Angry</li>
                <li>Anime</li>
                <li>Funny</li> */}
            </ul>
        </div>
    )
}
