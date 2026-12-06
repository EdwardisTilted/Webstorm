export default function SongRow({ cover, title, artist, isAdded, onToggleAdd, onDelete }) {
    return (
        <div className="flex items-center justify-between py-1.5 px-2 rounded-lg hover:bg-neutral-900 transition-colors">
            {/* cover + title and artist name */}
            <div className="flex items-center gap-3 min-w-0 flex-1 pr-3">
                <div className="w-12 h-12 rounded bg-neutral-800 shrink-0 overflow-hidden flex items-center justify-center">
                    {cover ? (
                        <img src={cover} alt={title} className="w-full h-full object-cover" />
                    ) : (
                        <span className="text-[10px] text-neutral-500">♪</span>
                    )}
                </div>

                <div className="min-w-0">
                    <p className="font-semibold text-sm text-white truncate">{title}</p>
                    <p className="text-xs text-neutral-400 truncate">Song · {artist}</p>
                </div>
            </div>

            {/* add to playlist and remove buttons*/}
            <div className="flex items-center gap-3.5 shrink-0">
                <button
                    onClick={onToggleAdd}
                    title={isAdded ? 'Added to Library' : 'Add to Library'}
                    className={`w-6 h-6 rounded-full border flex items-center justify-center text-xs transition-colors ${
                        isAdded
                            ? 'border-emerald-200 text-emerald-400'
                            : 'border-neutral-200 text-neutral-300 hover:border-white hover:text-white'
                    }`}
                >
                    {isAdded ? '+' : '+'}
                </button>

                <button
                    onClick={onDelete}
                    title="Remove from recent searches"
                    className="text-neutral-300 hover:text-red-400 text-base leading-none px-1 transition-colors"
                >
                    ✕
                </button>
            </div>
        </div>
    );
}
