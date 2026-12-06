import React from 'react';

const STEM_ICONS = {
    // 1. Microphone
    mic: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth={1.7} viewBox="0 0 24 24">
            <circle cx="15.5" cy="7.5" r="3.2" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.2 5.2l4.6 4.6" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 9.5L6.5 16l2.5 2.5 6.5-6.5" />
            <path strokeLinecap="round" d="M5 17.5c-1 1-1 2.5 0 3.5s2.5 1 4 .5" />
        </svg>
    ),
    // 2. Acoustic
    acoustic: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth={1.7} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 3v3M14 3v3" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.5 6h7c1.1 0 2 .9 2 2v1.5c0 .8-.5 1.5-1.2 1.8.7.4 1.2 1.1 1.2 2V18c0 1.7-1.3 3-3 3h-5c-1.7 0-3-1.3-3-3v-4.7c0-.9.5-1.6 1.2-2-.7-.3-1.2-1-1.2-1.8V8c0-1.1.9-2 2-2z" />
            <circle cx="12" cy="11.5" r="1.6" />
            <path strokeLinecap="round" d="M10 16.5h4M5.5 8.5v2M5.5 13v2M18.5 8.5v2M18.5 13v2" />
        </svg>
    ),
    // 3. Electric Guitar
    eg: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth={1.7} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 21v-5.5L8.2 13c-.7-1-.7-2.3 0-3.3l3.2-4.7c.6-.9 1.9-.9 2.4.1l1.2 2.4c.4.8.3 1.7-.2 2.4L13.5 12v9" />
            <path strokeLinecap="round" d="M6.8 11h1.2M7.5 8.8h1.2M8.5 6.8h1.2" />
        </svg>
    ),
    // 4. Drums
    drums: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth={1.7} viewBox="0 0 24 24">
            <ellipse cx="12" cy="7" rx="7" ry="3" />
            <path d="M5 7v10c0 1.66 3.13 3 7 3s7-1.34 7-3V7" />
            <path d="M8 10v9M12 10v10M16 10v9" />
        </svg>
    ),
    // 5. Bass
    bass: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth={1.7} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.5 4.5l4 4m-2-2l-7 7m-1.5 1.5a3.5 3.5 0 11-4.95 4.95 3.5 3.5 0 014.95-4.95z" />
        </svg>
    ),
};

const STEM_LABELS = {
    mic: 'Mic',
    acoustic: 'Acoustic Guitar',
    eg: 'Electric Guitar',
    drums: 'Drums',
    bass: 'Bass',
};

export function StemSlider({ icon, value, onChange, label }) {
    return (
        <div className="flex items-center gap-3.5" title={label}>
            <div className="w-7 flex justify-center shrink-0">
                {icon}
            </div>
            <input
                type="range"
                min={0}
                max={100}
                value={value}
                onChange={(e) => onChange(Number(e.target.value))}
                style={{
                    background: `linear-gradient(to right, #38bdf8 ${value}%, #2b2b2b ${value}%)`,
                }}
                className="w-full h-3 rounded-full appearance-none cursor-pointer
          [&::-webkit-slider-thumb]:appearance-none
          [&::-webkit-slider-thumb]:w-5
          [&::-webkit-slider-thumb]:h-5
          [&::-webkit-slider-thumb]:rounded-full
          [&::-webkit-slider-thumb]:bg-[#333333]
          [&::-webkit-slider-thumb]:border
          [&::-webkit-slider-thumb]:border-neutral-400
          [&::-webkit-slider-thumb]:shadow"
            />
        </div>
    );
}

export default function StemFaders({ stems, onStemChange, customIcons = {} }) {
    const icons = { ...STEM_ICONS, ...customIcons };

    return (
        <div className="w-full h-[132px] overflow-y-auto px-3 py-1 space-y-5 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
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
