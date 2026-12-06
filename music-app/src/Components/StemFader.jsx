import React from 'react';

const STEM_ICONS = {
    mic: (
        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
        </svg>
    ),
    drums: (
        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
            <ellipse cx="12" cy="7" rx="7" ry="3" />
            <path d="M5 7v10c0 1.66 3.13 3 7 3s7-1.34 7-3V7" />
            <path d="M8 10v9M12 10v10M16 10v9" />
        </svg>
    ),
    eg: (
        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c-4.5 0-7 2.5-7 6.5 0 4.5 5 10.5 7 11.5 2-1 7-7 7-11.5C19 5.5 16.5 3 12 3z" />
        </svg>
    ),
    bass: (
        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.5 4.5l4 4m-2-2l-7 7m-1.5 1.5a3.5 3.5 0 11-4.95 4.95 3.5 3.5 0 014.95-4.95z" />
        </svg>
    ),
    acoustic: (
        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
            <circle cx="10" cy="14" r="5" />
            <circle cx="10" cy="14" r="1.5" />
            <path strokeLinecap="round" d="M13.5 10.5L20 4m-2 0h2v2" />
        </svg>
    ),
};

const STEM_LABELS = {
    mic: 'Mic',
    drums: 'Drums',
    eg: 'Electric Guitar',
    bass: 'Bass',
    acoustic: 'Acoustic',
};

export function StemSlider({ icon, value, onChange, label }) {
    return (
        <div className="flex items-center gap-4" title={label}>
            <div className="w-6 flex justify-center shrink-0">
                {icon}
            </div>
            <input
                type="range"
                min={0}
                max={100}
                value={value}
                onChange={(e) => onChange(Number(e.target.value))}
                style={{
                    background: `linear-gradient(to right, #38bdf8 ${value}%, #2e2e2e ${value}%)`,
                }}
                className="w-full h-2.5 rounded-full appearance-none cursor-pointer
          [&::-webkit-slider-thumb]:appearance-none
          [&::-webkit-slider-thumb]:w-5
          [&::-webkit-slider-thumb]:h-5
          [&::-webkit-slider-thumb]:rounded-full
          [&::-webkit-slider-thumb]:bg-[#3a3a3a]
          [&::-webkit-slider-thumb]:border-2
          [&::-webkit-slider-thumb]:border-neutral-400
          [&::-webkit-slider-thumb]:shadow-md"
            />
        </div>
    );
}

export default function StemFaders({ stems, onStemChange, customIcons = {} }) {
    const icons = { ...STEM_ICONS, ...customIcons };

    return (
        <div className="flex-1 min-h-0 my-4 overflow-y-auto px-2 pr-3 space-y-6 scrollbar-thin scrollbar-thumb-neutral-700 scrollbar-track-transparent">
            {Object.entries(stems).map(([key, value]) => (
                <StemSlider
                    key={key}
                    label={STEM_LABELS[key] || key}
                    value={value}
                    onChange={(newVal) => onStemChange(key, newVal)}
                    icon={icons[key]}
                />
            ))}
        </div>
    );
}
