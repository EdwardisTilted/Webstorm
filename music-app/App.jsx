import { useState } from 'react';
import homeData from './Data/HomeData.json';
import TopBar from './Components/TopBar.jsx';
import MediaCard from './Components/SongCards.jsx';
import BottomNav from './Components/FooterBar.jsx';


export default function App() {
    const [searchQuery, setSearchQuery] = useState('');
    const [activeTab, setActiveTab] = useState('home');

    // Filter recommended cards live as the user types
    const filteredRecommended = homeData.recommended.filter(
        (item) =>
            item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.artist.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-neutral-950 text-white max-w-md mx-auto pb-20 relative font-sans">
            {/* Top Search Bar + Profile Icon */}
            <TopBar
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                onProfileClick={() => setActiveTab('profile')}
            />

            {/* Home Screen Content */}
            {activeTab === 'home' && (
                <main className="px-4">
                    {/* My Mix (3-Column Row) */}
                    <section className="mt-2 mb-6">
                        <h2 className="text-2xl font-bold mb-3 tracking-tight">My mix</h2>
                        <div className="grid grid-cols-3 gap-2.5">
                            {homeData.myMix.map((mix) => (
                                <MediaCard
                                    key={mix.id}
                                    cover={mix.cover}
                                    title={mix.title}
                                    artist={mix.artist}
                                    centerText={true}
                                />
                            ))}
                        </div>
                    </section>

                    {/* Recommended for you (2-Column Grid) */}
                    <section>
                        <h2 className="text-base font-bold mb-3">Recommended for you</h2>
                        {filteredRecommended.length > 0 ? (
                            <div className="grid grid-cols-2 gap-3.5">
                                {filteredRecommended.map((item) => (
                                    <MediaCard
                                        key={item.id}
                                        cover={item.cover}
                                        title={item.title}
                                        artist={item.artist}
                                    />
                                ))}
                            </div>
                        ) : (
                            <p className="text-neutral-400 text-sm text-center py-10">
                                No songs found matching "{searchQuery}".
                            </p>
                        )}
                    </section>
                </main>
            )}

            {/* Placeholder for other tabs until we build them */}
            {activeTab !== 'home' && (
                <main className="px-4 py-16 text-center">
                    <p className="text-neutral-400 text-sm mb-4">
                        {activeTab.toUpperCase()} screen coming next!
                    </p>
                    <button
                        onClick={() => setActiveTab('home')}
                        className="px-4 py-2 bg-white text-black rounded-full text-xs font-semibold"
                    >
                        Back to Home
                    </button>
                </main>
            )}

            {/* Pinned Bottom Navigation */}
            <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
        </div>
    );
}
