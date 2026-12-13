'use client'
import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'

// Counts from 0 to `value` the first time it scrolls into view.
// Shows the final number straight away for people who prefer less motion.
export default function CountUp({ value, prefix = '', suffix = '', duration = 1200 }) {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, amount: 0.6 })
    const reduceMotion = useReducedMotion()
    const [current, setCurrent] = useState(reduceMotion ? value : 0)

    useEffect(() => {
        if (!inView) return
        if (reduceMotion) { setCurrent(value); return }
        let frame
        const start = performance.now()
        const tick = now => {
            const progress = Math.min((now - start) / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            setCurrent(Math.round(value * eased))
            if (progress < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(frame)
    }, [inView, reduceMotion, value, duration])

    return (
        <span ref={ref}>
            <span aria-hidden='true'>{prefix}{current}{suffix}</span>
            {/* Screen readers and search engines always get the final number. */}
            <span className='sr-only'>{prefix}{value}{suffix}</span>
        </span>
    )
}
