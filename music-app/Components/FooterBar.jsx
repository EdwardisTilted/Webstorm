export default function FooterBar({ activeTab, onTabChange }) {
    const navItems = [
        { id: 'home', label: 'Home', icon: '⌂' },
        { id: 'create', label: 'Create', icon: '+' },
        { id: 'library', label: 'Your Library', icon: '|||' },
    ];

    return (
        <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-black/95 border-t border-neutral-800 px-6 py-2.5 flex justify-around items-center z-20">
            {navItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                    <button
                        key={item.id}
                        onClick={() => onTabChange(item.id)}
                        className={`flex flex-col items-center gap-0.5 transition-colors ${
                            isActive ? 'text-white font-semibold' : 'text-neutral-400 hover:text-neutral-200'
                        }`}
                    >
                        <span className="text-lg leading-none">{item.icon}</span>
                        <span className="text-[11px]">{item.label}</span>
                    </button>
                );
            })}
        </nav>
    );
}
