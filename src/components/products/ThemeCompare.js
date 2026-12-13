'use client'
import { useState } from 'react'
import Image from 'next/image'

// Light and dark screenshots stacked; a slider reveals the light one from the left.
export default function ThemeCompare({ pairs }) {
    const [pairIndex, setPairIndex] = useState(0)
    const [position, setPosition] = useState(50)
    const pair = pairs[pairIndex]

    return (
        <div>
            <div className='flex justify-center gap-2'>
                {pairs.map((p, index) => (
                    <button
                        key={p.label}
                        type='button'
                        aria-pressed={index === pairIndex}
                        onClick={() => setPairIndex(index)}
                        className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors ${index === pairIndex ? 'border-secondary bg-secondary text-white' : 'border-gray-300 text-gray-600 hover:border-secondary'}`}
                    >
                        {p.label}
                    </button>
                ))}
            </div>

            <div className='relative mx-auto mt-8 max-w-5xl overflow-hidden rounded-2xl border border-gray-200 shadow-[0_24px_60px_rgba(24,34,48,0.14)] select-none'>
                <Image src={pair.dark} alt={pair.altDark} width={1920} height={1200} sizes='(min-width: 1024px) 1000px, 100vw' className='block h-auto w-full' />
                <div className='absolute inset-0' style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
                    <Image src={pair.light} alt={pair.altLight} width={1920} height={1200} sizes='(min-width: 1024px) 1000px, 100vw' className='block h-auto w-full' />
                </div>
                <div aria-hidden='true' className='pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_0_1px_rgba(24,34,48,0.2)]' style={{ left: `${position}%` }}>
                    <span className='absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-secondary shadow-md'>
                        <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' className='h-5 w-5'><path d='m9 6-6 6 6 6M15 6l6 6-6 6' /></svg>
                    </span>
                </div>
                <span className='pointer-events-none absolute bottom-3 left-3 shadow-sm rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-secondary'>Light</span>
                <span className='pointer-events-none absolute bottom-3 right-3 shadow-sm rounded-full bg-[rgba(24,34,48,0.9)] px-3 py-1 text-xs font-semibold text-white'>Dark</span>
                <input
                    type='range'
                    min='0'
                    max='100'
                    value={position}
                    onChange={event => setPosition(Number(event.target.value))}
                    aria-label='Drag to compare light and dark'
                    className='absolute inset-0 h-full w-full cursor-ew-resize opacity-0'
                />
            </div>
            <p className='mt-4 text-center text-sm text-light'>Drag the line to compare</p>
        </div>
    )
}
