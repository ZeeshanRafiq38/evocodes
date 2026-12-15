'use client'

import { useState } from 'react'
import Image from 'next/image'

// Poster first, YouTube only after a click: the page stays fast and nothing loads from YouTube
// until the visitor asks for it. Uses the privacy-enhanced youtube-nocookie domain.
export default function HeroVideo({ videoId, title, poster, posterAlt }) {
    const [playing, setPlaying] = useState(false)

    return (
        <div className='relative aspect-video w-full overflow-hidden rounded-3xl border border-white/10 bg-black shadow-[0_24px_60px_rgba(0,0,0,0.35)]'>
            {playing ? (
                <iframe
                    src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                    title={title}
                    allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
                    referrerPolicy='strict-origin-when-cross-origin'
                    allowFullScreen
                    className='absolute inset-0 h-full w-full'
                />
            ) : (
                <button
                    type='button'
                    onClick={() => setPlaying(true)}
                    aria-label={`Play video: ${title}`}
                    className='group absolute inset-0 h-full w-full focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-primary'
                >
                    <Image src={poster} alt={posterAlt} fill priority sizes='(min-width: 1024px) 50vw, 100vw' className='object-cover transition-transform duration-700 group-hover:scale-[1.03]' />
                    <span aria-hidden='true' className='absolute inset-0 bg-[rgba(24,34,48,0.25)] transition-colors duration-300 group-hover:bg-[rgba(24,34,48,0.1)]' />
                    <span aria-hidden='true' className='absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-white shadow-[0_12px_30px_rgba(196,81,34,0.45)] transition-transform duration-300 group-hover:scale-110 motion-safe:before:absolute motion-safe:before:inset-0 motion-safe:before:animate-ping motion-safe:before:rounded-full motion-safe:before:bg-primary motion-safe:before:opacity-30'>
                        <svg viewBox='0 0 24 24' fill='currentColor' className='relative ml-1 h-8 w-8'><path d='M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z' /></svg>
                    </span>
                    <span aria-hidden='true' className='absolute left-1/2 top-[calc(50%+3.5rem)] -translate-x-1/2 whitespace-nowrap rounded-full bg-[rgba(24,34,48,0.8)] px-4 py-1.5 text-sm font-medium text-white'>Watch the demo</span>
                </button>
            )}
        </div>
    )
}
