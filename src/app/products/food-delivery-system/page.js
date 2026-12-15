import Image from 'next/image'
import Link from 'next/link'
import app from '@/constants/app.constants'
import { craveship as p } from '@/constants/products/craveship'
import pageMetadata from '@/utils/pageMetadata'
import SlideOnScroll from '@/components/global/SlideOnScroll'
import FadeOnScroll from '@/components/global/FadeOnScroll'
import Faqs from '@/components/home/faqs'
import ProductIcon from '@/components/products/ProductIcon'
import { BrowserFrame, PhoneFrame } from '@/components/products/DeviceFrame'
import ThemeCompare from '@/components/products/ThemeCompare'
import CountUp from '@/components/products/CountUp'
import HeroVideo from '@/components/products/HeroVideo'

const PAGE_URL = `https://vaforus.com${p.path}`
const baseMetadata = pageMetadata(p.seoTitle, p.seoDescription, p.path)

export const metadata = {
    ...baseMetadata,
    robots: { index: true, follow: true },
    openGraph: { ...baseMetadata.openGraph, images: [{ url: p.ogImage, width: 1200, height: 630, alt: `${p.name} food delivery system: ordering website and apps` }] },
    twitter: { ...baseMetadata.twitter, card: 'summary_large_image', images: [p.ogImage] },
}

// Structured data mirrors the visible content only. Organization is site-wide in layout.js.
const schema = [
    {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: p.name,
        alternateName: 'Food Delivery System',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web, iOS, Android',
        description: p.intro,
        url: PAGE_URL,
        image: `https://vaforus.com${p.ogImage}`,
        offers: p.plans.filter(plan => plan.price.startsWith('$')).map(plan => ({
            '@type': 'Offer',
            name: plan.name,
            price: plan.price.replace(/[^0-9.]/g, ''),
            priceCurrency: 'USD',
            description: plan.tagline,
        })),
    },
    {
        '@context': 'https://schema.org',
        '@type': 'VideoObject',
        name: p.video.title,
        description: p.video.description,
        thumbnailUrl: [`https://vaforus.com${p.heroBanner}`, `https://i.ytimg.com/vi/${p.video.youtubeId}/maxresdefault.jpg`],
        uploadDate: p.video.uploadDate,
        duration: p.video.duration,
        embedUrl: `https://www.youtube.com/embed/${p.video.youtubeId}`,
        contentUrl: `https://www.youtube.com/watch?v=${p.video.youtubeId}`,
    },
    {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://vaforus.com/' },
            { '@type': 'ListItem', position: 2, name: 'Food Delivery System', item: PAGE_URL },
        ],
    },
    {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: p.faqs.map(item => ({ '@type': 'Question', name: item.question, acceptedAnswer: { '@type': 'Answer', text: item.answer } })),
    },
]

const callClass = 'btn-primary inline-flex items-center justify-center gap-2 px-7 py-3 font-medium text-base focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4'
const darkEyebrow = 'mb-4 text-sm font-semibold uppercase tracking-[.14em] text-[#FFDCBE]'
const lift = 'transition-transform duration-500 hover:-translate-y-1.5'

const CallButton = ({ label = p.ctaLabel, className = '' }) => (
    <a href={app.discoveryCallUrl} target='_blank' rel='noopener noreferrer' className={`${callClass} ${className}`}>{label}</a>
)

// One product per section: its purpose and screen captions on one side, its screens on the other.
// Text and screens slide in from opposite sides; phones rise one after another.
const journeySrcs = new Set(p.journey.map(stop => stop.src))

const ProductStory = ({ product, group, index }) => {
    const flip = index % 2 === 1
    const phone = group.device === 'phone'
    // Screens already shown in the journey above are skipped here, so no screenshot appears twice.
    const phones = group.items.filter(item => !journeySrcs.has(item.src)).slice(0, 3)
    return (
        <section id={product.key} className={`section scroll-mt-24 ${flip ? 'bg-[#F3F6F7]' : 'bg-white'}`}>
            <div className={`container grid gap-10 px-5 lg:grid-cols-2 lg:items-center lg:gap-16 ${flip ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                <SlideOnScroll direction={flip ? 'right' : 'left'}>
                    <div className='flex items-center gap-3'>
                        <span className='flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgba(196,81,34,.1)] text-primary'><ProductIcon name={product.icon} /></span>
                        <span className='text-sm font-semibold uppercase tracking-[.12em] text-light'>{product.audience}</span>
                    </div>
                    <h2 className='section-heading mt-5'>{product.heading}</h2>
                    <p className='mt-4 text-xl text-dark'>{product.text}</p>
                    <ul className='mt-6 space-y-4'>
                        {group.items.map(item => (
                            <li key={item.label} className='flex gap-3'>
                                <ProductIcon name='check' className='mt-1 h-5 w-5 shrink-0 text-primary' />
                                <span className='text-gray-600'><strong className='font-semibold text-secondary'>{item.label}.</strong> {item.caption}</span>
                            </li>
                        ))}
                    </ul>
                </SlideOnScroll>
                <div>
                    {phone ? (
                        <div className='mx-auto flex max-w-lg items-end justify-center gap-3 sm:gap-5'>
                            {phones.map((item, i) => (
                                <SlideOnScroll key={item.src} direction='bottom' delay={0.12 * i} className={phones.length === 3 ? 'w-1/3' : 'w-[38%]'}>
                                    {/* Offset lives on an inner div: the animation sets its own transform on the wrapper. */}
                                    <div className={i === 1 && phones.length === 3 ? '-translate-y-6' : i === 1 ? 'translate-y-6' : ''}>
                                        <PhoneFrame src={item.src} alt={item.alt} className={lift} sizes='(min-width: 1024px) 170px, 30vw' />
                                    </div>
                                </SlideOnScroll>
                            ))}
                        </div>
                    ) : (
                        <SlideOnScroll direction={flip ? 'left' : 'right'}>
                            <div className='relative pb-10 sm:pb-16'>
                                <BrowserFrame src={group.items[0].src} alt={group.items[0].alt} className={`w-[92%] ${lift}`} />
                                {product.key === 'web' && (
                                    <SlideOnScroll direction='bottom' delay={0.35} className='absolute -top-8 right-0 z-10 sm:-top-10'>
                                        <div className='float-soft flex items-center gap-3 rounded-2xl border border-gray-200 bg-white py-2 pl-2 pr-4 shadow-[0_16px_36px_rgba(24,34,48,0.14)]'>
                                            <Image src={p.mascot} alt='' width={260} height={250} className='h-14 w-14 sm:h-16 sm:w-16' />
                                            <span className='max-w-[180px] text-sm leading-snug'>
                                                <span className='block font-clash text-base font-semibold text-secondary'>{p.assistant.name}</span>
                                                <span className='block text-gray-600'>{p.assistant.text}</span>
                                            </span>
                                        </div>
                                    </SlideOnScroll>
                                )}
                                <SlideOnScroll direction='bottom' delay={0.2} className='absolute bottom-0 right-0 w-[55%]'>
                                    <BrowserFrame src={group.items[1].src} alt={group.items[1].alt} className={lift} sizes='(min-width: 1024px) 320px, 55vw' />
                                </SlideOnScroll>
                            </div>
                        </SlideOnScroll>
                    )}
                </div>
            </div>
        </section>
    )
}

export default function FoodDeliverySystemPage() {
    return (
        <div className='service-page overflow-hidden'>
            <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* 1. Hero */}
            <section className='relative isolate overflow-hidden bg-secondary bg-[image:var(--section-gradient)] text-pure'>
                <div className='container grid gap-12 px-5 py-14 md:py-20 lg:grid-cols-[1fr_1.05fr] lg:items-center'>
                    <SlideOnScroll direction='left'>
                        <nav aria-label='Breadcrumb' className='mb-8 text-sm text-gray-200'>
                            <Link href='/' className='underline underline-offset-4 hover:text-white'>Home</Link>
                            <span aria-hidden='true' className='mx-3'>/</span>
                            <span aria-current='page'>Food Delivery System</span>
                        </nav>
                        <Image src={p.logo} alt={p.name} width={225} height={48} priority className='h-9 w-auto' />
                        <p className={`${darkEyebrow} mt-8`}>{p.eyebrow}</p>
                        <h1 className='page-title max-w-[18ch]'>
                            {p.title} <span className='text-primary'>{p.titleAccent}</span>
                        </h1>
                        <p className='mt-6 max-w-xl text-lg text-gray-200'>{p.intro}</p>
                        <div className='mt-8 flex flex-col items-start gap-3'>
                            <CallButton />
                        </div>
                        <dl className='mt-10 grid grid-cols-3 gap-6 border-t border-white/15 pt-8'>
                            {p.stats.map(stat => (
                                <div key={stat.label} className='flex flex-col'>
                                    <dt className='order-2 mt-1 text-sm text-gray-300'>{stat.label}</dt>
                                    <dd className='order-1 font-clash text-3xl sm:text-4xl font-semibold text-[#FFDCBE]'>
                                        <CountUp value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </SlideOnScroll>
                    <SlideOnScroll direction='right' delay={0.15}>
                        <div className='relative'>
                            <HeroVideo videoId={p.video.youtubeId} title={p.video.title} poster={p.heroBanner} posterAlt={`${p.name} food delivery system with white-label food delivery app`} />
                            <div className='absolute -bottom-6 left-6 flex gap-3'>
                                {p.appIcons.map((src, i) => (
                                    <SlideOnScroll key={src} direction='bottom' delay={0.35 + i * 0.1}>
                                        <Image src={src} alt='' width={64} height={64} className='h-14 w-14 rounded-2xl border-4 border-secondary shadow-md' />
                                    </SlideOnScroll>
                                ))}
                            </div>
                        </div>
                    </SlideOnScroll>
                </div>
            </section>

            {/* 2. One order through every app: how the products connect, before the detail */}
            <section className='section bg-[#F3F6F7]'>
                <div className='container px-5'>
                    <FadeOnScroll>
                        <div className='mx-auto max-w-3xl text-center'>
                            <p className='home-eyebrow mb-4'>{p.journeyIntro.eyebrow}</p>
                            <h2 className='section-heading'>{p.journeyIntro.title}</h2>
                            <p className='sub-text mx-auto mt-5 text-gray-600'>{p.journeyIntro.text}</p>
                        </div>
                    </FadeOnScroll>
                    {/* Alternating timeline: text and screen swap sides around a centre line on large screens. */}
                    <ol className='relative mt-14 space-y-16 lg:space-y-24 lg:before:absolute lg:before:bottom-0 lg:before:left-1/2 lg:before:top-0 lg:before:w-px lg:before:bg-gray-300'>
                        {p.journey.map((stop, index) => {
                            const flip = index % 2 === 1
                            const phone = stop.device === 'phone'
                            return (
                                <li key={stop.title} className='relative grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-20'>
                                    <span aria-hidden='true' className='absolute left-1/2 top-1/2 z-10 hidden h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary font-clash text-lg font-semibold text-white ring-8 ring-[#F3F6F7] lg:flex'>{index + 1}</span>
                                    <SlideOnScroll direction={flip ? 'right' : 'left'} className={flip ? 'lg:order-2' : 'lg:text-right'}>
                                        <p className='text-sm font-semibold uppercase tracking-[.12em] text-primary'><span className='lg:hidden'>{index + 1}. </span>{stop.who}</p>
                                        <h3 className='mt-3 font-clash text-2xl font-semibold text-secondary sm:text-3xl'>{stop.title}</h3>
                                        <p className={`mt-3 max-w-md text-lg text-gray-600 ${flip ? '' : 'lg:ml-auto'}`}>{stop.text}</p>
                                    </SlideOnScroll>
                                    <SlideOnScroll direction={flip ? 'left' : 'right'} delay={0.1} className={phone ? `mx-auto w-full max-w-[220px] ${flip ? 'lg:mr-0' : 'lg:ml-0'}` : ''}>
                                        {phone
                                            ? <PhoneFrame src={stop.src} alt={stop.alt} className={lift} sizes='220px' />
                                            : <BrowserFrame src={stop.src} alt={stop.alt} className={lift} sizes='(min-width: 1024px) 560px, 100vw' />}
                                    </SlideOnScroll>
                                </li>
                            )
                        })}
                    </ol>
                </div>
            </section>

            {/* 3. What you get, then one section per product */}
            <section className='section bg-white !pb-0'>
                <div className='container px-5'>
                    <FadeOnScroll>
                        <div className='mx-auto max-w-3xl text-center'>
                            <p className='home-eyebrow mb-4'>{p.productsIntro.eyebrow}</p>
                            <h2 className='section-heading'>{p.productsIntro.title}</h2>
                            <p className='sub-text mx-auto mt-5 text-gray-600'>{p.productsIntro.text}</p>
                        </div>
                    </FadeOnScroll>
                </div>
            </section>
            {p.products.map((product, index) => (
                <ProductStory key={product.key} product={product} group={p.screens.find(g => g.key === product.key)} index={index} />
            ))}

            {/* 4. Light and dark: drag to compare */}
            <section className='section bg-[#F3F6F7]'>
                <div className='container px-5'>
                    <FadeOnScroll>
                        <div className='mx-auto mb-10 max-w-3xl text-center'>
                            <p className='home-eyebrow mb-4'>{p.themes.eyebrow}</p>
                            <h2 className='section-heading'>{p.themes.title}</h2>
                            <p className='sub-text mx-auto mt-5 text-gray-600'>{p.themes.text}</p>
                        </div>
                    </FadeOnScroll>
                    <FadeOnScroll>
                        <ThemeCompare pairs={p.themes.pairs} />
                    </FadeOnScroll>
                    <ul className='mx-auto mt-10 grid max-w-4xl gap-4 md:grid-cols-3'>
                        {p.themes.points.map((point, i) => (
                            <li key={point}>
                                <SlideOnScroll direction='bottom' delay={0.08 * i} className='flex gap-3 text-gray-600'>
                                    <ProductIcon name='check' className='mt-0.5 h-5 w-5 shrink-0 text-primary' />
                                    {point}
                                </SlideOnScroll>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* 5. Features */}
            <section className='section bg-secondary bg-[image:var(--section-gradient)] text-pure'>
                <div className='container px-5'>
                    <FadeOnScroll>
                        <div className='mx-auto max-w-3xl text-center'>
                            <p className={darkEyebrow}>{p.featuresIntro.eyebrow}</p>
                            <h2 className='section-heading !text-pure mx-auto'>{p.featuresIntro.title}</h2>
                            <p className='mt-5 text-lg text-gray-200'>{p.featuresIntro.text}</p>
                        </div>
                    </FadeOnScroll>
                    <div className='mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
                        {p.features.map((feature, i) => (
                            <SlideOnScroll key={feature.title} direction='bottom' delay={0.06 * (i % 4)}>
                                <article className='group h-full rounded-2xl border border-white/15 bg-white/[.06] p-6 transition-[transform,border-color,background-color] duration-300 hover:-translate-y-1 hover:border-[#FFDCBE]/60 hover:bg-white/[.1]'>
                                    <span className='flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-white transition-transform duration-300 group-hover:scale-110'><ProductIcon name={feature.icon} className='h-5 w-5' /></span>
                                    <h3 className='mt-4 font-clash text-lg font-semibold text-white'>{feature.title}</h3>
                                    <p className='mt-2 text-gray-300'>{feature.text}</p>
                                </article>
                            </SlideOnScroll>
                        ))}
                    </div>
                </div>
            </section>

            {/* 6. How it works: connected timeline */}
            <section className='section bg-[#F3F6F7]'>
                <div className='container px-5'>
                    <FadeOnScroll>
                        <div className='mx-auto max-w-3xl text-center'>
                            <p className='home-eyebrow mb-4'>{p.howIntro.eyebrow}</p>
                            <h2 className='section-heading'>{p.howIntro.title}</h2>
                        </div>
                    </FadeOnScroll>
                    <ol className='relative mt-12 grid gap-10 md:grid-cols-3 md:gap-6 md:before:absolute md:before:left-[16.6%] md:before:right-[16.6%] md:before:top-6 md:before:h-px md:before:bg-gray-300'>
                        {p.steps.map((step, index) => (
                            <li key={step.title} className='relative text-center'>
                                <SlideOnScroll direction='bottom' delay={0.15 * index}>
                                    <span className='relative z-10 mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary font-clash text-lg font-semibold text-white ring-8 ring-[#F3F6F7]'>{index + 1}</span>
                                    <h3 className='mt-5 font-clash text-xl font-semibold text-secondary'>{step.title}</h3>
                                    <p className='mx-auto mt-2 max-w-xs text-gray-600'>{step.text}</p>
                                </SlideOnScroll>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* 7. Pricing */}
            <section className='section bg-white'>
                <div className='container px-5'>
                    <FadeOnScroll>
                        <div className='mx-auto max-w-3xl text-center'>
                            <p className='home-eyebrow mb-4'>{p.pricingIntro.eyebrow}</p>
                            <h2 className='section-heading'>{p.pricingIntro.title}</h2>
                            <p className='sub-text mx-auto mt-5 text-gray-600'>{p.pricingIntro.text}</p>
                        </div>
                    </FadeOnScroll>
                    <FadeOnScroll>
                        <div className='mt-10 grid overflow-hidden rounded-3xl border border-gray-200 lg:grid-cols-3'>
                            {p.plans.map((plan, index) => (
                                <article key={plan.name} className={`flex flex-col p-7 sm:p-9 transition-colors duration-300 ${index > 0 ? 'border-t lg:border-t-0 lg:border-l border-gray-200' : ''} ${plan.popular ? 'bg-[rgba(248,237,231,0.6)]' : 'bg-white hover:bg-[#FAFBFB]'}`}>
                                    <div className='flex items-center justify-between gap-3'>
                                        <h3 className='font-clash text-2xl font-semibold text-secondary'>{plan.name}</h3>
                                        {plan.popular && <span className='rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white'>Most popular</span>}
                                    </div>
                                    <p className='mt-2 text-gray-600'>{plan.tagline}</p>
                                    <p className='mt-6'>
                                        <span className='font-clash text-4xl font-semibold text-secondary'>{plan.price}</span>
                                        {plan.period && <span className='ml-2 text-sm text-light'>{plan.period}</span>}
                                    </p>
                                    <ul className='mt-6 flex-1 space-y-3'>
                                        {plan.items.map(item => (
                                            <li key={item} className='flex gap-3 text-gray-600'>
                                                <ProductIcon name='check' className='mt-0.5 h-5 w-5 shrink-0 text-primary' />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                    <CallButton label={plan.cta} className='mt-8 w-full' />
                                </article>
                            ))}
                        </div>
                    </FadeOnScroll>
                    <p className='mx-auto mt-8 max-w-3xl text-center text-sm text-light'>{p.pricingIntro.note}</p>
                </div>
            </section>

            {/* 8. FAQ */}
            <Faqs faqsData={p.faqs} />

            {/* 9. Final CTA */}
            <section id='discovery-call' className='section bg-secondary bg-[image:var(--section-gradient)] text-pure'>
                <div className='container grid gap-8 px-5 md:grid-cols-[1fr_auto] md:items-center'>
                    <SlideOnScroll direction='left'>
                        <h2 className='section-heading !text-pure'>{p.cta.title}</h2>
                        <p className='mt-4 max-w-2xl text-gray-200'>{p.cta.text}</p>
                    </SlideOnScroll>
                    <SlideOnScroll direction='right' delay={0.1} className='flex flex-col items-start gap-3 md:items-end'>
                        <CallButton />
                        <Link href='/contact' className='text-sm font-semibold text-gray-200 underline underline-offset-4 hover:text-white'>Or send us a message</Link>
                    </SlideOnScroll>
                </div>
            </section>
        </div>
    )
}
