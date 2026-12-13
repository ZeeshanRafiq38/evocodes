import Image from 'next/image'
import Link from 'next/link'
import app from '@/constants/app.constants'
import FadeOnScroll from '@/components/global/FadeOnScroll'
import pageMetadata from '@/utils/pageMetadata'
import ServiceTools from '@/components/services/ServiceTools'
import Testimonials from '@/components/home/testimonials'
import RelatedServices from '@/components/services/RelatedServices'
import Faqs from '@/components/home/faqs'

// URL kept as-is so the page keeps its search history.
const PATH = '/services/social-media-management'
const COVER = '/images/cover-social-media-management.jpg'
const COVER_ALT = 'Social media content being planned and managed'

const META_TITLE = 'Social Media Outsourcing Services | Vaforus'
const META_DESCRIPTION = 'Social media outsourcing without a full-time hire. Vaforus plans, creates and manages your content with founder-led oversight. Book a free call.'

const baseMetadata = pageMetadata(META_TITLE, META_DESCRIPTION, PATH)

export const metadata = {
    ...baseMetadata,
    robots: { index: true, follow: true },
    openGraph: {
        ...baseMetadata.openGraph,
        title: META_TITLE,
        description: META_DESCRIPTION,
        images: [{ url: COVER, alt: COVER_ALT }],
    },
    twitter: {
        ...baseMetadata.twitter,
        title: META_TITLE,
        description: META_DESCRIPTION,
    },
}

const capabilities = [
    { title: 'Social Media Strategy and Content Planning', text: 'Posting without a plan makes it difficult to build a recognizable presence. We help develop content calendars, identify relevant topics, and plan posts around your business objectives, audience, and brand identity.' },
    { title: 'Content Creation and Graphic Design', text: 'A good post needs more than a caption. Our team creates visual content, branded graphics, carousels, and other creative assets that make your business stand out in crowded social feeds.' },
    { title: 'Caption Writing and Copywriting', text: 'The right visual might stop someone from scrolling, but the message gives them a reason to engage. We write captions, post descriptions, and promotional copy that communicate your message in a way your audience understands.' },
    { title: 'Short-Form Video and Reels', text: "Static posts aren't the only way to capture attention. We support short-form video content, reels, and other platform-appropriate creative formats to give your brand more ways to connect with its audience." },
    { title: 'Content Scheduling and Publishing', text: 'Having content ready but never getting around to publishing it defeats the purpose. We manage scheduling and publishing to help maintain a consistent posting routine across your accounts.' },
    { title: 'Community Management and Engagement', text: "Social media is a conversation, not a billboard. We help manage comments, messages, and routine interactions so your audience isn't left talking to an inactive account." },
    { title: 'Social Media Account Management', text: 'Managing multiple accounts can become difficult when every platform requires different content and attention. Our team handles ongoing account management, content coordination, and publishing requirements.' },
    { title: 'Performance Monitoring and Reporting', text: "You shouldn't have to guess whether your social media activities are making a difference. We monitor relevant performance indicators and provide visibility into content performance, audience engagement, and areas for improvement." },
]

const platforms = [
    { title: 'Instagram Management', text: 'Need a more consistent Instagram presence? We help plan and publish posts, reels, stories, and branded visuals that keep your business visible and give followers reasons to interact.' },
    { title: 'Facebook Management', text: "An inactive Facebook page doesn't do much for your brand. We handle content creation, publishing, and routine engagement to help maintain an active business presence." },
    { title: 'LinkedIn Management', text: 'Your business has expertise worth sharing. We help turn your ideas, updates, and industry knowledge into professional content that strengthens your brand presence and keeps your audience informed.' },
    { title: 'TikTok Management', text: 'Short-form content gives businesses another opportunity to capture attention. We help plan and manage creative content suited to the platform and your audience.' },
    { title: 'Other Social Media Platforms', text: 'Have an audience somewhere else? We can discuss your requirements for other social platforms and tailor the scope around the accounts you want managed.' },
]

const benefits = [
    ['No additional full-time hires', 'Get access to ongoing social media support without committing to another permanent employee.'],
    ['Managed execution', 'Our internal team oversees content production, coordination, communication, and delivery.'],
    ['One team to work with', 'Avoid managing separate designers, copywriters, content creators, and social media managers.'],
    ['Consistent content production', 'Keep your accounts active without constantly reminding someone to prepare the next post.'],
    ['Flexible support', 'Scale your requirements based on the number of accounts, content volume, and work involved.'],
    ['More time for your business', 'Spend less time thinking about what to post tomorrow and more time on the work that actually grows your company.'],
]

const signals = [
    ['Your accounts are becoming inactive', 'You started posting regularly, but business priorities keep getting in the way.'],
    ['Content creation takes too much time', 'You spend hours thinking of ideas, writing captions, designing graphics, and preparing posts instead of focusing on your core responsibilities.'],
    ['Your marketing team is already overloaded', 'Your existing employees have other priorities, and maintaining social media has become another task on their list.'],
    ["You can't justify hiring a full-time manager", "Your requirements are ongoing, but they don't warrant another permanent salary."],
    ['Managing freelancers is becoming a headache', "You're spending more time coordinating different people than actually getting content published."],
    ['You need a more consistent brand presence', 'Your business needs regular content across multiple platforms, but nobody has the time to manage everything.'],
    ['You want to grow your social presence', 'You need more creative output and consistent execution without expanding your in-house team.'],
]

const processSteps = [
    { title: 'Understand Your Business', text: 'We start by learning about your business, target audience, existing social presence, brand guidelines, and objectives. This helps us understand what your content should communicate and who it needs to reach.' },
    { title: 'Define the Scope', text: 'We discuss the platforms you want managed, content requirements, posting frequency, creative formats, and any additional responsibilities. This gives both sides a clear understanding of the work involved.' },
    { title: 'Plan and Create Content', text: 'Our team develops content ideas, prepares graphics, writes captions, and organizes the publishing calendar according to your agreed requirements.' },
    { title: 'Review and Approval', text: 'You retain control over your brand. Content can be shared for your review and approval before publishing, with feedback incorporated into the process.' },
    { title: 'Publishing and Ongoing Management', text: 'Once approved, our team handles scheduling, publishing, and agreed account management activities.' },
    { title: 'Monitor and Improve', text: 'We review relevant performance indicators, identify content opportunities, and make adjustments based on what is working.' },
]

const costFactors = [
    'Number of platforms and accounts',
    'Monthly content volume and posting frequency',
    'Complexity of graphic design and video production',
    'Community management and response requirements',
    'Whether paid advertising management is included',
    'Reporting and strategy requirements',
]

const faqs = [
    { question: 'How much does social media outsourcing cost?', answer: 'The cost depends on the number of platforms, monthly content volume, video production requirements, and whether paid advertising management is included. As a market reference, most outsourcing companies estimate $500–$5,000 per month. Vaforus provides a tailored quote after a discovery call.' },
    { question: 'Which platforms do your social media outsourcing services cover?', answer: "Vaforus can manage your business presence across the social platforms you use. This includes platforms such as Instagram, Facebook, LinkedIn, TikTok, and other networks. We'll discuss your preferred accounts, content requirements, and audience before defining the scope of work." },
    { question: 'Should I outsource social media management or hire in-house?', answer: 'Outside support is suitable when you need recurring content creation, publishing, and account management but cannot justify another full-time salary. Hiring in-house makes more sense when the role requires constant on-site access, immediate availability, or daily collaboration within your physical workplace.' },
    { question: 'Will I keep control of my accounts and brand voice?', answer: 'Yes. Your business retains ownership of its accounts and login credentials. You can establish approval requirements before content is published, and we follow your brand guidelines. Sensitive comments, complaints, and customer issues can be escalated to your designated contact rather than handled without authorization.' },
    { question: 'How do I choose a social media outsourcing partner?', answer: 'Evaluate who actually produces the content, who supervises delivery, and how quality is maintained. Ask to review sample work, understand reporting arrangements, and clarify communication processes. Also check contract duration, cancellation terms, account ownership, and what happens to your content and access when the engagement ends.' },
    { question: 'Can I outsource social media marketing for just one platform or task?', answer: "Yes. Vaforus offers flexible service arrangements based on your requirements. For example, you could outsource Instagram content creation and scheduling while continuing to manage Facebook and LinkedIn internally. We'll define the responsibilities and deliverables before starting." },
    { question: 'How long before social media management outsourcing shows results?', answer: "Early improvements, such as consistent publishing and faster response times, can become noticeable once the workflow is established. Generating meaningful organic engagement, audience growth, and leads usually takes months of consistent activity. Results depend on your industry, content quality, audience, and strategy, so we don't promise a fixed timeline." },
    { question: 'Does the monthly fee include ad spend?', answer: 'Advertising budgets are normally separate from management fees. Vaforus can help plan, set up, manage, and monitor paid social campaigns according to your agreed scope. Your business determines the advertising budget, while our team handles the agreed campaign activities and provides performance visibility.' },
]

// Structured data mirrors the visible content only. Organization is site-wide in layout.js.
const schema = [
    {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Social Media Outsourcing Services',
        serviceType: 'Social media outsourcing',
        url: `https://vaforus.com${PATH}`,
        description: 'Managed social media outsourcing covering strategy and content planning, graphic design, copywriting, short-form video, scheduling and publishing, community management, and reporting across Instagram, Facebook, LinkedIn, TikTok, and other platforms.',
        provider: { '@type': 'Organization', name: 'Vaforus', url: 'https://vaforus.com' },
    },
    {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://vaforus.com/' },
            { '@type': 'ListItem', position: 2, name: 'Social Media Outsourcing', item: `https://vaforus.com${PATH}` },
        ],
    },
    {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map(item => ({ '@type': 'Question', name: item.question, acceptedAnswer: { '@type': 'Answer', text: item.answer } })),
    },
]

const callClass = 'btn-primary inline-flex items-center justify-center gap-2 px-7 py-3 font-medium text-base focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4'
const cardClass = 'group h-full rounded-2xl border border-gray-200 bg-white p-6 shadow-[0_10px_30px_rgba(24,34,48,.04)] transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-[0_16px_36px_rgba(24,34,48,.09)] sm:p-7'
const darkEyebrow = 'mb-4 text-sm font-semibold uppercase tracking-[.14em] text-[#FFDCBE]'
const textLink = 'font-semibold text-primary underline underline-offset-4 hover:text-primary-hover'

const Tick = () => (
    <span aria-hidden='true' className='mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm text-white'>✓</span>
)

const StepNumber = ({ value }) => (
    <span className='flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[rgba(196,81,34,.1)] text-sm font-bold text-primary'>{String(value).padStart(2, '0')}</span>
)

const CallButton = ({ className = '' }) => (
    <a href={app.discoveryCallUrl} target='_blank' rel='noopener noreferrer' className={`${callClass} ${className}`}>{app.ctaLabel}</a>
)

export default function SocialMediaManagementPage() {
    return (
        <div className='service-page overflow-hidden'>
            <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* 1. Hero */}
            <section className='relative isolate overflow-hidden bg-secondary text-pure'>
                <Image src={COVER} alt={COVER_ALT} fill priority sizes='100vw' className='object-cover object-center -z-20' />
                <div className='absolute inset-0 bg-[image:var(--service-overlay)] -z-10' />
                <div className='container px-5 py-12 md:py-20'>
                    <nav aria-label='Breadcrumb' className='mb-10 text-sm text-gray-200'>
                        <Link href='/#services' className='underline underline-offset-4 hover:text-white'>Our Services</Link>
                        <span aria-hidden='true' className='mx-3'>/</span>
                        <span aria-current='page'>Social Media Outsourcing</span>
                    </nav>
                    <p className={darkEyebrow}>Managed social media team</p>
                    <h1 className='page-title max-w-[24ch]'>Social Media Outsourcing Services That Keep Your Business Visible While You Focus on Growth</h1>
                    <p className='service-hook mt-5 max-w-3xl font-clash'>Your social media shouldn&apos;t go quiet just because you&apos;re busy running a business.</p>
                    <div className='mt-8 flex flex-col items-start gap-3'>
                        <CallButton />
                    </div>
                </div>
            </section>

            {/* Intro + 2. What we can help with */}
            <section className='section bg-white'>
                <div className='container px-5'>
                    <FadeOnScroll>
                        <div className='grid gap-10 border-b border-gray-200 pb-12 md:grid-cols-[1fr_280px] md:items-center'>
                            <div className='max-w-3xl'>
                                <p className='home-eyebrow mb-4'>The problem we solve</p>
                                <div className='space-y-4 text-lg text-gray-600'>
                                    <p>Your audience is scrolling every day. Your competitors are posting, engaging, and staying visible. Meanwhile, your social media accounts are waiting for someone to find the time to manage them.</p>
                                    <p>Between planning content, creating graphics, writing captions, scheduling posts, and responding to comments, maintaining an active social presence can quickly become another full-time responsibility.</p>
                                    <p>Vaforus provides social media outsourcing services, giving your business a dedicated team to plan, create, and manage your social media presence without the cost of hiring an in-house team. Whether you need consistent content, better engagement, or someone to take social media off your plate, we help you outsource social media management while you focus on growing your business.</p>
                                    <p className='font-semibold text-secondary'>Our team handles content execution and day-to-day management, while our internal team oversees communication, coordination, and quality.</p>
                                </div>
                            </div>
                            <ServiceTools title='Social Media Outsourcing' />
                        </div>
                    </FadeOnScroll>

                    <div className='mt-14 text-center'>
                        <p className='home-eyebrow mb-4'>What we do</p>
                        <h2 className='section-heading'>What We Can Help With</h2>
                        <p className='sub-text mx-auto mt-5 max-w-2xl text-gray-600'>Your social media needs more than occasional posts. It needs a plan, consistent execution, and content that gives people a reason to pay attention. Our social media outsourcing covers the creative and operational work involved in maintaining your business presence.</p>
                    </div>

                    <div className='mt-10 grid gap-5 md:grid-cols-2'>
                        {capabilities.map((item, index) => (
                            <FadeOnScroll key={item.title}>
                                <article className={cardClass}>
                                    <div className='flex items-start gap-4'>
                                        <StepNumber value={index + 1} />
                                        <div>
                                            <h3 className='font-clash text-xl font-semibold text-secondary'>{item.title}</h3>
                                            <p className='mt-3 text-gray-600'>{item.text}</p>
                                        </div>
                                    </div>
                                </article>
                            </FadeOnScroll>
                        ))}
                    </div>
                    <p className='mt-8 mx-auto max-w-3xl text-center text-gray-600'>Want your content to be found in search too? See our <Link href='/services/seo-outsourcing' className={textLink}>SEO outsourcing</Link> services.</p>
                </div>
            </section>

            {/* 3. Platforms */}
            <section className='section bg-[#F3F6F7]'>
                <div className='container px-5'>
                    <FadeOnScroll>
                        <div className='mx-auto max-w-3xl text-center'>
                            <p className='home-eyebrow mb-4'>Platforms</p>
                            <h2 className='section-heading'>Social Media Management Across the Platforms You Use</h2>
                            <p className='mt-5 text-lg text-gray-600'>Your customers aren&apos;t necessarily spending their time on just one platform. Depending on your industry, audience, and business model, your brand might need to maintain a presence across several social networks. Whether you&apos;re building a professional presence, promoting products, or creating a community around your brand, we adapt content and management activities to the platform.</p>
                        </div>
                    </FadeOnScroll>
                    <div className='mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-6'>
                        {platforms.map((item, index) => (
                            <div key={item.title} className={index < 3 ? 'lg:col-span-2' : 'lg:col-span-3'}>
                                <FadeOnScroll>
                                    <article className={cardClass}>
                                        <h3 className='font-clash text-xl font-semibold text-secondary'>{item.title}</h3>
                                        <p className='mt-4 text-gray-600'>{item.text}</p>
                                    </article>
                                </FadeOnScroll>
                            </div>
                        ))}
                    </div>
                    <p className='mt-10 text-center font-clash text-xl font-semibold text-secondary'>One managed team. Multiple platforms. No need to coordinate separate freelancers for every account.</p>
                </div>
            </section>

            {/* 4. Why Vaforus */}
            <section className='section bg-white'>
                <div className='container grid gap-10 px-5 lg:grid-cols-[.85fr_1.15fr] lg:gap-16'>
                    <FadeOnScroll>
                        <div className='lg:sticky lg:top-28 lg:self-start'>
                            <p className='home-eyebrow mb-4'>Why Vaforus</p>
                            <h2 className='section-heading'>Why Outsource Social Media to Vaforus?</h2>
                            <p className='mt-6 text-xl text-dark'>You don&apos;t need another person on your payroll every time your business needs a few more posts.</p>
                            <div className='mt-4 space-y-4 text-gray-600'>
                                <p>Hiring an in-house social media manager means recruitment, salaries, employee management, and additional overhead. Building a complete creative team requires even more resources. Working with individual freelancers creates a different challenge: finding reliable people, coordinating different deliverables, and making sure everything gets published on time.</p>
                                <p>Vaforus operates as a managed social media outsourcing company, giving your business access to creative and management support without requiring you to build an entire department. You tell us what your business needs. Our team handles the execution.</p>
                            </div>
                        </div>
                    </FadeOnScroll>
                    <div>
                        <div className='divide-y divide-gray-200 rounded-2xl border border-gray-200 bg-white px-6 sm:px-8'>
                            {benefits.map(([title, text]) => (
                                <FadeOnScroll key={title}>
                                    <div className='flex gap-4 py-6'>
                                        <Tick />
                                        <div>
                                            <h3 className='font-clash text-lg font-semibold text-secondary'>{title}</h3>
                                            <p className='mt-1 text-gray-600'>{text}</p>
                                        </div>
                                    </div>
                                </FadeOnScroll>
                            ))}
                        </div>
                        <div className='mt-6 space-y-3 text-gray-600'>
                            <p className='font-semibold text-secondary'>With an outsourced social media team, you&apos;re not left managing a collection of independent contractors. Vaforus supervises the work internally, giving you one point of coordination and a team that works alongside your business.</p>
                            <p>
                                Comparing providers?{' '}
                                <Link href='/blogs/how-to-choose-outsourcing-company' className={textLink}>How to choose an outsourcing company</Link>
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. When to outsource */}
            <section className='section bg-[#F3F6F7]'>
                <div className='container px-5'>
                    <FadeOnScroll>
                        <div className='mx-auto max-w-3xl text-center'>
                            <p className='home-eyebrow mb-4'>Is it the right time?</p>
                            <h2 className='section-heading'>When Should You Outsource Social Media Management?</h2>
                            <p className='mt-5 text-lg text-gray-600'>You probably don&apos;t need another employee. You need someone to take responsibility for the social media work that keeps getting pushed to tomorrow.</p>
                        </div>
                    </FadeOnScroll>
                    <div className='mt-10 grid gap-5 md:grid-cols-2'>
                        {signals.map(([title, text], index) => (
                            <div key={title} className={index === signals.length - 1 ? 'md:col-span-2' : ''}>
                                <FadeOnScroll>
                                    <article className={cardClass}>
                                        <div className='flex items-start gap-4'>
                                            <Tick />
                                            <div>
                                                <h3 className='font-clash text-lg font-semibold text-secondary'>{title}</h3>
                                                <p className='mt-2 text-gray-600'>{text}</p>
                                            </div>
                                        </div>
                                    </article>
                                </FadeOnScroll>
                            </div>
                        ))}
                    </div>
                    <p className='mx-auto mt-8 max-w-3xl text-center text-gray-600'>
                        An outsourced social media team gives you the support to keep your accounts moving without making social media another responsibility you have to manage personally. Still weighing it up? Read{' '}
                        <Link href='/blogs/in-house-vs-outsourcing' className={textLink}>In-House vs. Outsourcing: Costs, Benefits and How to Choose</Link>.
                    </p>
                </div>
            </section>

            {/* 6. Process */}
            <section className='section bg-white'>
                <div className='container grid gap-10 px-5 lg:grid-cols-[.85fr_1.15fr] lg:gap-16'>
                    <FadeOnScroll>
                        <div className='lg:sticky lg:top-28 lg:self-start'>
                            <p className='home-eyebrow mb-4'>Our process</p>
                            <h2 className='section-heading'>How Does Working With Vaforus Work?</h2>
                            <p className='mt-6 text-xl text-dark'>Outsourcing shouldn&apos;t mean handing over your accounts and hoping everything works out.</p>
                            <p className='mt-4 text-gray-600'>We follow an internally managed delivery model that keeps communication, execution, and quality under one roof. You work with one coordinated team rather than supervising individual contributors yourself.</p>
                        </div>
                    </FadeOnScroll>
                    <ol className='relative space-y-5 before:absolute before:left-5 before:top-5 before:bottom-5 before:w-px before:bg-gray-300'>
                        {processSteps.map((step, index) => (
                            <li key={step.title} className='relative'>
                                <FadeOnScroll>
                                    <div className='flex gap-4'>
                                        <span className='relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white'>{String(index + 1).padStart(2, '0')}</span>
                                        <div className='flex-1 rounded-2xl border border-gray-200 bg-white p-6 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-[0_16px_36px_rgba(24,34,48,.09)]'>
                                            <h3 className='font-clash text-xl font-semibold text-secondary'>{step.title}</h3>
                                            <p className='mt-3 text-gray-600'>{step.text}</p>
                                        </div>
                                    </div>
                                </FadeOnScroll>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* 7. Cost */}
            <section className='section bg-[#F3F6F7]'>
                <div className='container grid gap-10 px-5 lg:grid-cols-2 lg:items-center lg:gap-16'>
                    <FadeOnScroll>
                        <div>
                            <p className='home-eyebrow mb-4'>Pricing</p>
                            <h2 className='section-heading'>What Does Social Media Outsourcing Cost?</h2>
                            <p className='mt-6 text-xl text-dark'>The cost depends on how much work your business needs and how involved the management process will be.</p>
                            <div className='mt-4 space-y-4 text-gray-600'>
                                <p>Managing one account with a few weekly posts is very different from maintaining several platforms with regular video production, community management, and reporting. Some businesses need help with a single platform, while others need a broader content operation.</p>
                                <p>At Vaforus, we discuss your requirements before recommending a scope. This allows us to put together a service arrangement based on the actual work rather than charging for support you don&apos;t need.</p>
                            </div>
                        </div>
                    </FadeOnScroll>
                    <FadeOnScroll>
                        <div className='rounded-2xl border border-gray-200 bg-white p-6 sm:p-8'>
                            <h3 className='font-clash text-xl font-semibold text-secondary'>What to consider when comparing options</h3>
                            <ul className='mt-5 space-y-4'>
                                {costFactors.map(item => (
                                    <li key={item} className='flex gap-3 text-gray-600'>
                                        <span aria-hidden='true' className='mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-[11px] text-white'>✓</span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <p className='mt-6 text-sm text-gray-600'>Need paid campaigns as well? See our <Link href='/services/digital-advertising' className={textLink}>digital advertising</Link> services.</p>
                        </div>
                    </FadeOnScroll>
                </div>
            </section>

            {/* 8. Build a presence without a department */}
            <section className='section bg-secondary bg-[image:var(--section-gradient)] text-pure'>
                <div className='container px-5'>
                    <FadeOnScroll>
                        <div className='mx-auto max-w-3xl text-center'>
                            <p className={darkEyebrow}>Without the overhead</p>
                            <h2 className='section-heading !text-pure mx-auto'>Build a Social Presence Without Building Another Department</h2>
                            <p className='mt-5 text-xl text-white'>Your social media shouldn&apos;t depend on whether you have a spare hour to create a post.</p>
                            <div className='mt-4 space-y-4 text-gray-200'>
                                <p>Whether you need consistent content production, multiple accounts managed, or ongoing creative support, Vaforus gives you access to an outsourced social media team that handles execution while our internal team oversees the work. Our social media outsourcing services are designed to help businesses maintain their online presence without recruiting employees, coordinating individual freelancers, or taking on unnecessary operational overhead.</p>
                                <p className='font-semibold text-white'>You bring the business, the brand, and the direction. We bring the team to keep your social presence moving.</p>
                            </div>
                            <p className='mt-8 font-clash text-xl font-semibold text-[#FFDCBE]'>Get your social media off your to-do list.</p>
                            <CallButton className='mt-5' />
                        </div>
                    </FadeOnScroll>
                </div>
            </section>

            <Testimonials category={PATH} />

            {/* 9. FAQ */}
            <Faqs faqsData={faqs} />

            {/* 10. Final CTA */}
            <section id='discovery-call' className='section bg-secondary bg-[image:var(--section-gradient)] text-pure'>
                <div className='container px-5 text-center'>
                    <FadeOnScroll>
                        <p className={darkEyebrow}>Your next step</p>
                        <h2 className='section-heading !text-pure mx-auto max-w-3xl'>Ready to Take Social Media Off Your To-Do List?</h2>
                        <p className='mt-5 text-xl text-white'>Your business has enough to keep you busy.</p>
                        <p className='mx-auto mt-4 max-w-3xl text-gray-200'>Need consistent content, better engagement, or someone to manage your social accounts? Our social media outsourcing services give you a dedicated team to handle the planning, creation, and day-to-day management. Vaforus keeps your social presence moving while you focus on growing your business.</p>
                        <CallButton className='mt-8' />
                        <p className='mt-4 text-sm text-gray-200'>Prefer to write to us? <Link href='/contact' className='font-semibold underline underline-offset-4 hover:text-white'>Send us a message</Link></p>
                        <div className='mt-6'><Link href='/#services' className='text-sm underline underline-offset-4 hover:text-white'>Explore all services</Link></div>
                    </FadeOnScroll>
                </div>
            </section>
            <RelatedServices href={PATH} />
        </div>
    )
}
