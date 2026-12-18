

type SearchBarProps = {
    searchQuery: string;
    setSearchQuery: (query: string) => void;
};

function SearchBar({ searchQuery, setSearchQuery }: SearchBarProps) {
    return (
        <input
            type="text"
            placeholder="Search by name or major..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-bar"
        />
    );
}

export default SearchBar;
