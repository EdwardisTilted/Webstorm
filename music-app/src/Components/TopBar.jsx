export default function TopBar(
    {searchQuery,onSearchChange,onSearchFocus, onBackClick, onProfileClick, isSearchScreen = false,})
{
    return (
        <header className="flex items-center gap-3 pt-4 pb-3 px-4 md:px-8 sticky top-0 bg-neutral-950/95 backdrop-blur z-10">
            {/* Back button*/}
            {isSearchScreen && (
                <button
                    onClick={onBackClick}
                    className="text-white text-xl font-light pr-1 hover:text-neutral-300"
                    title="Back to Home"
                >
                    ↩
                </button>
            )}

            {/* Search Bar */}
            <div
                onClick={onSearchFocus}
                className="flex items-center bg-white text-black rounded-full px-3.5 py-2 flex-1 shadow cursor-text"
            >
                {!isSearchScreen && (
                    <span className="text-neutral-500 mr-2 text-sm font-bold">‹</span>
                )}
                <input
                    type="text"
                    placeholder="Search"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    onFocus={onSearchFocus}
                    className="bg-transparent outline-none text-sm flex-1 placeholder-neutral-500"
                />
                <span className="text-neutral-800 text-sm">🔍</span>
            </div>

            {/* Hide profile avatar when on the Search screen */}
            {!isSearchScreen && (
                <button
                    onClick={onProfileClick}
                    className="w-9 h-9 rounded-full overflow-hidden border border-neutral-700 bg-teal-900 flex items-center justify-center shrink-0"
                >
                    <span className="text-xs font-bold text-teal-200">LZ</span>
                </button>
            )}
        </header>
    );
}
