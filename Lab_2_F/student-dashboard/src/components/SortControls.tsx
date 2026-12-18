type SortControlsProps = {
    sortOrder: string;
    setSortOrder: (order: string) => void;
};

function SortControls({ sortOrder, setSortOrder }: SortControlsProps) {
    return (
        <div className="sort-controls">
            <button onClick={() => setSortOrder("default")}>
                Default
            </button>

            <button onClick={() => setSortOrder("name")}>
                Name A-Z
            </button>

            <button onClick={() => setSortOrder("gpa")}>
                GPA High to Low
            </button>
        </div>
    );
}

export default SortControls;
