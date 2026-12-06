export default function SongCards({ cover, title, artist, centerText = false, onSelect }) {
    return (
        <div
            onClick={onSelect}
            className="group cursor-pointer flex flex-col"
        >
            <div className="aspect-square w-full overflow-hidden rounded-md bg-neutral-800 mb-1.5 flex items-center justify-center border border-neutral-800/80">
                {cover ? (
                    <img
                        src={cover}
                        alt={title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                    />
                ) : (
                    <span className="text-neutral-500 text-xs px-2 text-center">
            {title}
          </span>
                )}
            </div>
            <h3
                className={`font-semibold text-white truncate ${
                    centerText ? 'text-[11px] md:text-sm text-center' : 'text-xs md:text-sm'
                }`}
            >
                {title}
            </h3>
            <p
                className={`text-neutral-400 truncate ${
                    centerText ? 'text-[10px] md:text-xs text-center' : 'text-[11px] md:text-xs'
                }`}
            >
                {artist}
            </p>
        </div>
    );
}
