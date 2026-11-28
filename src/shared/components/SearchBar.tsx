
interface Props {
    type: string;
    buttonName: string;
    customPlaceholder?: string;
}

export const SearchBar = ({ type, buttonName, customPlaceholder = 'Search' }: Props) => {
    return (
        <div className="search-container">
            <input type={type} placeholder={customPlaceholder} />
            <button>{buttonName}</button>
        </div>
    )
}
