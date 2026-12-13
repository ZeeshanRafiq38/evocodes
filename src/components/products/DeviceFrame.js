import Image from 'next/image'

// Desktop screenshots (1920x1200) inside a simple browser window.
export function BrowserFrame({ src, alt, priority = false, sizes = '(min-width: 1024px) 900px, 100vw', className = '' }) {
    return (
        <div className={`overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_24px_60px_rgba(24,34,48,0.14)] ${className}`}>
            <div aria-hidden='true' className='flex items-center gap-1.5 border-b border-gray-200 bg-[#F3F6F7] px-4 py-2.5'>
                <span className='h-2.5 w-2.5 rounded-full bg-[#F87171]' />
                <span className='h-2.5 w-2.5 rounded-full bg-[#FBBF24]' />
                <span className='h-2.5 w-2.5 rounded-full bg-[#34D399]' />
                <span className='ml-3 h-5 flex-1 max-w-[260px] rounded-md bg-white' />
            </div>
            <Image src={src} alt={alt} width={1920} height={1200} priority={priority} sizes={sizes} className='block h-auto w-full' />
        </div>
    )
}

// Phone screenshots (640x1387) inside a rounded phone body.
export function PhoneFrame({ src, alt, priority = false, sizes = '280px', className = '' }) {
    return (
        <div className={`rounded-[2.2rem] bg-secondary p-2 shadow-[0_24px_50px_rgba(24,34,48,0.22)] ${className}`}>
            <Image src={src} alt={alt} width={640} height={1387} priority={priority} sizes={sizes} className='block h-auto w-full rounded-[1.8rem]' />
        </div>
    )
}

export default function DeviceFrame({ device, ...props }) {
    return device === 'phone' ? <PhoneFrame {...props} /> : <BrowserFrame {...props} />
}
