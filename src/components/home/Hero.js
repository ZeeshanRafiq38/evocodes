import Image from 'next/image'
import app from '@/constants/app.constants'

const serviceChips = ['Websites & apps', 'SEO', 'Social media', 'Advertising', 'Email', 'Lead generation']

export default function Hero() {
    return (
        <section className="home-hero relative isolate overflow-hidden bg-[image:var(--section-gradient)] text-white flex items-center lg:min-h-[calc(100svh-80px)]">
            <div aria-hidden='true' className='pointer-events-none absolute -right-32 -top-40 -z-10 h-[640px] w-[640px] rounded-full bg-[radial-gradient(circle,rgba(196,81,34,0.35),transparent_65%)] blur-[10px]' />
            <div className='container relative grid items-center gap-12 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[1.25fr_0.75fr] lg:gap-12 xl:grid-cols-[1.2fr_0.8fr] xl:gap-14 lg:py-8'>
                <div>
                    <span className='hero-reveal inline-flex items-center gap-2.5 rounded-full border border-[rgba(255,220,190,0.35)] bg-[rgba(255,220,190,0.08)] px-4 py-2 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.08em] text-orange-200'>
                        <i aria-hidden='true' className='h-2 w-2 rounded-full bg-primary shadow-[0_0_0_4px_rgba(196,81,34,0.25)]' />
                        Front-office BPO for startups
                    </span>
                    <h1 className='hero-reveal mt-5 font-clash text-[34px] sm:text-[44px] lg:text-[40px] xl:text-[50px] leading-[1.1] font-semibold tracking-[-0.01em] text-balance'>
                        Outsource Your Business Tasks{' '}
                        <span className='text-orange-200'>Without Building Another Full&#8209;Time Team</span>
                    </h1>
                    <p className='hero-reveal hero-reveal-2 mt-6 sm:mt-7 max-w-[600px] text-lg sm:text-xl leading-[1.55] text-gray-100 text-balance'>
                        Discover how Vaforus business process outsourcing services can save you time and money.
                    </p>
                    <p className='hero-reveal hero-reveal-2 mt-6 max-w-[620px] border-l-[3px] border-primary pl-5 text-[15px] sm:text-base leading-[1.7] text-[#cbd2dc] text-pretty'>
                        Vaforus is a BPO company for growing businesses and startups focused on <strong className='font-semibold text-white'>front-office work</strong>. We take on the work that attracts and serves customers: websites and apps, SEO, social media, advertising, email and lead generation. <strong className='font-semibold text-white'>One fully managed team, with each project supervised by the founder.</strong>
                    </p>
                    <div className='hero-reveal hero-reveal-3 mt-7 flex flex-col items-stretch gap-4 sm:flex-row sm:flex-wrap sm:items-center'>
                        <a href={app.discoveryCallUrl} target='_blank' rel='noopener noreferrer' className='btn-primary px-6 py-4 font-medium'>{app.ctaLabel}</a>
                        <a href='#services' className='home-secondary-button px-6 py-4 font-medium'>Explore Services</a>
                    </div>
                </div>

                <div className='hero-reveal hero-reveal-3 relative mx-auto w-full max-w-[560px] sm:pb-8 lg:max-w-[480px] lg:pb-6'>
                    <div className='relative aspect-[4/3.6] sm:aspect-[4/4.3] lg:aspect-auto lg:h-[min(560px,calc(100svh-240px))] lg:min-h-[420px] overflow-hidden rounded-[28px] border border-white/10 shadow-[0_40px_80px_rgba(0,0,0,0.45)]'>
                        <Image src='/images/hero.png' alt='The Vaforus team at work' fill priority quality={70} sizes='(min-width: 1024px) 480px, (min-width: 640px) 560px, 100vw' className='object-cover object-[60%_40%]' />
                    </div>

                    <div className='absolute right-3 top-3 hidden flex-col sm:flex rounded-2xl bg-white/95 px-4 py-3 text-secondary shadow-[0_24px_50px_rgba(0,0,0,0.3)] sm:px-5 lg:-right-7 lg:top-4'>
                        <strong className='font-clash text-3xl sm:text-[34px] font-semibold leading-none text-primary'>9</strong>
                        <span className='mt-1 text-xs sm:text-[13px] text-gray-600'>services, one team</span>
                    </div>

                    <div className='absolute bottom-8 left-3 hidden items-center sm:flex gap-3 rounded-2xl bg-white/95 px-4 py-3 text-secondary shadow-[0_24px_50px_rgba(0,0,0,0.3)] sm:bottom-28 lg:-left-12 lg:bottom-36 xl:bottom-28'>
                        <Image src='/images/team/uzair-rasheed.jpg' alt='Uzair Rasheed, founder of Vaforus' width={52} height={52} className='h-11 w-11 sm:h-[52px] sm:w-[52px] rounded-full border-2 border-primary object-cover object-top' />
                        <div>
                            <small className='block text-[11px] font-bold uppercase tracking-[0.08em] text-primary'>Founder-led</small>
                            <strong className='font-clash text-base sm:text-lg font-semibold'>Uzair Rasheed</strong>
                        </div>
                    </div>

                    <ul aria-label='Services we manage' className='absolute bottom-0 left-1/2 hidden w-max max-w-[330px] -translate-x-1/2 flex-wrap justify-center gap-2 rounded-2xl border border-white/15 bg-secondary p-3.5 shadow-[0_24px_50px_rgba(0,0,0,0.3)] sm:flex'>
                        {serviceChips.map(chip => (
                            <li key={chip} className='rounded-full border border-white/20 px-2.5 py-1 text-xs text-gray-200'>{chip}</li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    )
}
