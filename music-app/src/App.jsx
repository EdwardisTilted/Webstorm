import { useState } from 'react';
import homeData from './Data/HomeData.json';
import searchSongsData from './Data/SearchData.json';
import TopBar from './Components/TopBar';
import MediaCard from './Components/SongCards';
import SongRow from './Components/SearchSongs';
import BottomNav from './Components/FooterBar';
import PlayerScreen from './Components/PlayerScreen';

export default function App() {
    const [searchQuery, setSearchQuery] = useState('');
    const [activeTab, setActiveTab] = useState('home');
    const [recentSongs, setRecentSongs] = useState(searchSongsData);
    const [addedIds, setAddedIds] = useState([]);
    const [selectedSong, setSelectedSong] = useState(null);

    // 1. Delete a single song from Recent Searches
    const handleDeleteSong = (idToDelete) => {
        setRecentSongs(recentSongs.filter((song) => song.id !== idToDelete));
    };

    // 2. Clear all recent
    const handleClearAll = () => {
        setRecentSongs([]);
    };

    // 3. Add to playlist button state
    const handleToggleAdd = (id) => {
        setAddedIds((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        );
    };

    // 4. Filter search songs live
    const filteredSearchSongs = recentSongs.filter(
        (song) =>
            song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            song.artist.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // If a song is selected, show the full-screen PlayerScreen (Placed AFTER all hooks)
    if (selectedSong) {
        return (
            <PlayerScreen
                song={selectedSong}
                onBackClick={() => setSelectedSong(null)}
            />
        );
    }
    return (
        <div className="min-h-screen bg-neutral-950 text-white w-full mx-auto pb-24 relative">
            <TopBar
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                onSearchFocus={() => setActiveTab('search')}
                onBackClick={() => {
                    setSearchQuery('');
                    setActiveTab('home');
                }}
                onProfileClick={() => setActiveTab('profile')}
                isSearchScreen={activeTab === 'search'}
            />

            {activeTab === 'search' && (
                <main className="px-4 md:px-8">
                    <div className="flex justify-between items-center mt-1 mb-3">
                        <h2 className="font-bold text-base md:text-lg">Recent Searches</h2>
                        <button
                            onClick={handleClearAll}
                            className="text-xs text-neutral-300 hover:text-white"
                        >
                            Clear All
                        </button>
                    </div>

                    <div className="flex flex-col gap-1">
                        {filteredSearchSongs.map((song) => (
                            <SongRow
                                key={song.id}
                                cover={song.cover}
                                title={song.title}
                                artist={song.artist}
                                isAdded={addedIds.includes(song.id)}
                                onToggleAdd={() => handleToggleAdd(song.id)}
                                onDelete={() => handleDeleteSong(song.id)}
                            />
                        ))}
                    </div>
                </main>
            )}

            {activeTab === 'home' && (
                <main className="px-4 md:px-8">
                    {/* Section 1: My mix (Responsive Horizontal Carousel) */}
                    <section className="mt-2 mb-8">
                        <h2 className="text-2xl md:text-3xl font-bold mb-3 tracking-tight">My mix</h2>
                        <div onWheel={(e) => {e.currentTarget.scrollLeft += e.deltaY;}}
                            className="flex gap-3 md:gap-4 overflow-x-auto pb-2 no-scrollbar"
                        >
                            {homeData.myMix.map((mix) => (
                                <div key={mix.id} className="w-28 sm:w-36 md:w-44 shrink-0">
                                    <MediaCard
                                        cover={mix.cover}
                                        title={mix.title}
                                        artist={mix.artist}
                                        onSelect={() => setSelectedSong(mix)}
                                        centerText={true}
                                    />
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Section 2: Recommended for you */}
                    <section>
                        <h2 className="text-base md:text-xl font-bold mb-3">Recommended for you</h2>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 md:gap-5 text-center">
                            {homeData.recommended.map((item) => (
                                <MediaCard
                                    key={item.id}
                                    cover={item.cover}
                                    title={item.title}
                                    artist={item.artist}
                                />
                            ))}
                        </div>
                    </section>
                </main>
            )}

            <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
        </div>
    );
}
