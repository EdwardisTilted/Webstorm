export default function TopBar({ searchQuery, onSearchChange, onProfileClick }) {
    return (
        <header className="flex items-center gap-3 pt-4 pb-3 px-4 sticky top-0 bg-neutral-950/95 backdrop-blur z-10">
            <div className="flex items-center bg-white text-black rounded-full px-3.5 py-2 flex-1 shadow">
                <span className="text-neutral-500 mr-2 text-sm font-bold">←</span>
                <input
                    type="text"
                    placeholder="Search"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className="bg-transparent outline-none text-sm flex-1 placeholder-neutral-500"
                />
                {searchQuery && (
                    <button
                        onClick={() => onSearchChange('')}
                        className="text-neutral-500 hover:text-black text-xs mr-2"
                    >
                        ✕
                    </button>
                )}
                <span className="text-neutral-800 text-sm">🔍</span>
            </div>

            <button
                onClick={onProfileClick}
                className="w-9 h-9 rounded-full overflow-hidden border border-neutral-700 bg-teal-900 flex items-center justify-center shrink-0 hover:border-white transition"
                title="User Profile"
            >
                <span className="text-xs font-bold text-teal-200">LZ</span>
            </button>
        </header>
    );
}
