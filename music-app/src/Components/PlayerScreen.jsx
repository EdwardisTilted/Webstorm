import React, { useState } from 'react';
import StemFaders from './StemFader';

export default function PlayerScreen({ song, onBackClick }) {
    const [isPlaying, setIsPlaying] = useState(false);
    const [progress, setProgress] = useState(28); // 0:28
    const duration = song?.duration || 219; // 3:39

    // Ordered to show Mic, Acoustic, and Electric Guitar first, with Drums & Bass on scroll
    const [stems, setStems] = useState({
        mic: 50,
        acoustic: 50,
        eg: 50,
        drums: 50,
        bass: 50,
    });

    const handleStemChange = (key, newValue) => {
        setStems((prev) => ({ ...prev, [key]: newValue }));
    };

    const formatTime = (secs) => {
        const mins = Math.floor(secs / 60);
        const remainingSecs = Math.floor(secs % 60);
        return `${mins}:${remainingSecs < 10 ? '0' : ''}${remainingSecs}`;
    };

    return (
        <div className="h-screen w-full bg-gradient-to-b from-[#4ebcc0] via-[#1c383a] via-45% to-[#121212] to-60% text-white flex justify-center overflow-hidden select-none">
            <div className="w-full max-w-md h-full flex flex-col justify-between px-5 py-5">

                {/* Top Back Chevron */}
                <div className="flex items-center shrink-0">
                    <button
                        onClick={onBackClick}
                        className="text-white hover:text-neutral-200 transition p-1 -ml-1"
                        title="Back to Home"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.5 19l-7-7 7-7" />
                        </svg>
                    </button>
                </div>

                {/* Album pic */}
                <div className="flex flex-col items-center text-center shrink-0">
                    <div className="w-full min-w-0 rounded-2xl overflow-hidden shadow-2xl bg-neutral-800 mb-3.5">
                        <img
                            src={song?.cover || 'https://gstatic.com'}
                            alt={song?.title || 'Collide With The Sky'}
                            className="w-full h-full object-cover"
                        />
                    </div>

                    <h1 className="text-[15px] font-normal tracking-wide leading-snug max-w-[270px] text-white">
                        {song?.title || 'Stained Glass Eyes and Colorful Tears'}
                    </h1>

                    <p className="text-xs text-neutral-400 mt-1">
                        {song?.artist || 'Pierce The Veil'}
                    </p>
                </div>

                {/* Stem Faders */}
                <div className="my-2 flex items-center">
                    <StemFaders stems={stems} onStemChange={handleStemChange} />
                </div>

                {/* Bottom Scrubber & Transport Controls */}
                <div className="w-full pb-1 shrink-0">
                    {/* Timestamps */}
                    <div className="flex justify-between text-[11px] text-neutral-300 mb-1.5 px-1">
                        <span>{formatTime(progress)}</span>
                        <span>{formatTime(duration)}</span>
                    </div>

                    {/* Progress Scrubber */}
                    <div className="relative w-full flex items-center mb-5 px-1">
                        <input
                            type="range"
                            min={0}
                            max={duration}
                            value={progress}
                            onChange={(e) => setProgress(Number(e.target.value))}
                            style={{
                                background: `linear-gradient(to right, #9ca3af ${(progress / duration) * 100}%, #ffffff ${(progress / duration) * 100}%)`,
                            }}
                            className="w-full h-1 rounded-lg appearance-none cursor-pointer
                            [&::-webkit-slider-thumb]:appearance-none
                            [&::-webkit-slider-thumb]:w-3.5
                            [&::-webkit-slider-thumb]:h-3.5
                            [&::-webkit-slider-thumb]:rounded-full
                            [&::-webkit-slider-thumb]:bg-neutral-400"
                        />
                    </div>

                    {/* Bottom Controls */}
                    <div className="flex items-center justify-between px-2">
                        {/* Mirror Icon */}
                        <button className="text-white hover:text-neutral-300 transition" title="Mirror / Stage View">
                            <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                                <circle cx="12" cy="9.5" r="6" />
                                <circle cx="12" cy="9.5" r="4.2" strokeWidth={1.2} />
                                <path strokeLinecap="round" d="M9.5 7.5l2-2M10.5 10l2.5-2.5" strokeWidth={1.2} />
                                <rect x="10.7" y="15.5" width="2.6" height="5.5" rx="1.3" />
                            </svg>
                        </button>

                        {/* Center: Rewind, Play/Pause, Fast-Forward */}
                        <div className="flex items-center gap-7">
                            <button className="text-white hover:text-neutral-300 transition" title="Previous">
                                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                                    <path d="M11.5 18V6l-8 6 8 6zm.5-6l8 6V6l-8 6z" />
                                </svg>
                            </button>

                            <button
                                onClick={() => setIsPlaying(!isPlaying)}
                                className="text-white hover:scale-105 transition"
                                title={isPlaying ? 'Pause' : 'Play'}
                            >
                                {isPlaying ? (
                                    <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
                                        <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                                    </svg>
                                ) : (
                                    <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
                                        <path d="M8 5v14l11-7z" />
                                    </svg>
                                )}
                            </button>

                            <button className="text-white hover:text-neutral-300 transition" title="Next">
                                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                                    <path d="M4 18l8-6-8-6v12zm8.5-12v12l8-6-8-6z" />
                                </svg>
                            </button>
                        </div>

                        {/* Bottom-Right: Guitar Distortion Pedal Icon */}
                        <button className="text-white hover:text-neutral-300 transition" title="Effects Pedal">
                            <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 3h9l1 2v14a2 2 0 01-2 2h-7a2 2 0 01-2-2V5l1-2z" />
                                <circle cx="9.5" cy="7.5" r="1" fill="currentColor" />
                                <circle cx="14.5" cy="7.5" r="1" fill="currentColor" />
                                <rect x="8.5" y="11" width="7" height="3.2" rx="0.8" />
                                <circle cx="12" cy="17.5" r="1.2" />
                            </svg>
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
}
