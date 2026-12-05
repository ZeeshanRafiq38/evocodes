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
const PATH = '/services/app-development'
const COVER = '/images/cover-app-development.jpg'
const COVER_ALT = 'Mobile app development project'

const META_TITLE = 'App Development Outsourcing Services | Vaforus'
const META_DESCRIPTION = 'Outsource app development without hiring a full-time team. Vaforus builds and manages your app team with founder-led supervision. Book a free call.'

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
    { title: 'iOS App Development', text: 'Building for iPhone and iPad users? iOS app development is scoped around your product requirements and essential first-release features, including agreed devices, screens, integrations, and testing.' },
    { title: 'Android App Development', text: 'An Android product needs to work across the devices your audience uses. Android app development can include feature implementation, interface behavior, device testing, and release preparation.' },
    { title: 'Cross-Platform App Development', text: 'To reach iOS and Android users through a shared codebase, cross-platform app development may be an option. The right approach depends on functionality, performance, integrations, and your roadmap — not simply the number of platforms.' },
    { title: 'UI/UX Design and Quality Assurance', text: 'A feature can work technically and still frustrate users. The scope can include interface planning, usability, and quality assurance, with testing against agreed user flows and functional requirements.' },
    { title: 'Post-Launch App Care', text: 'Launching is not the finish line. Apps may need fixes, compatibility updates, and improvements. Ongoing care can be scoped for an existing product or included in a continuing engagement.' },
]

const processSteps = [
    { title: 'Start With a Discovery Call', text: 'We discuss the problem, users, goals, and first-release needs, reviewing any existing brief.', receive: 'initial requirements, open questions, and next steps.' },
    { title: 'Define the Scope Before the Build', text: 'We define features, user journeys, platforms, integrations, design, testing, and launch needs, separating must-haves from later improvements.', receive: 'a documented scope for approval.' },
    { title: 'Assemble the Right Team', text: "Vaforus organizes roles for the approved scope, which may include design, development, and QA. You don't recruit specialists or coordinate availability.", receive: 'proposed roles and responsibilities.' },
    { title: 'Manage Execution and Keep Work Visible', text: 'When you outsource mobile app development, the team works through agreed tasks while Vaforus oversees coordination. Updates cover completed work, priorities, blockers, and next steps; frequency and tools are agreed during onboarding.', receive: 'progress visibility and deliverables at planned checkpoints.' },
    { title: "Test, Handover, and Plan What's Next", text: 'We review completed work against the scope and testing criteria, coordinate handover, and discuss follow-on improvements or support.', receive: 'agreed deliverables, handover information, and any remaining items.' },
]

const comparisonColumns = ['In-house team', 'Individual freelancers', 'Vaforus managed team']
const comparison = [
    ['Who manages the work?', 'Your business', 'Your business', 'Vaforus oversees coordination'],
    ['Roles covered', 'You recruit each role', 'You source each specialist', 'Team assembled around agreed scope'],
    ['Hiring effort', 'Recruitment and onboarding required', 'Repeated sourcing and selection', 'No individual recruitment by your team'],
    ['Continuity', 'Depends on your hires and retention', 'Can vary by freelancer availability', 'One managed engagement with internal oversight'],
    ['Day-to-day coordination', 'Your responsibility', 'Your responsibility', 'Managed by Vaforus, with agreed client communication'],
]

const engagementModels = [
    { title: 'A Specific Task or Feature', text: "Have a feature, integration, or backlog item holding up a release? Start with a defined task. It's useful when an existing product needs extra execution capacity, not another permanent role." },
    { title: 'A Complete App Build', text: 'Starting with an idea or brief? We can organize the agreed stages from scope and design to development, testing, and handover. For startups, MVP app development should focus on the smallest useful release that tests core product assumptions — not a wish list of features.' },
    { title: 'An Ongoing Dedicated Team', text: 'If your roadmap continues after launch, a dedicated app development team can work against an agreed backlog and communication rhythm, with Vaforus managing the engagement. This model suits businesses that need continuity without recruiting a permanent department. A dedicated app development team can also provide a consistent owner for an evolving backlog.' },
]

const benefits = [
    ['Founder-led supervision', 'Founder-led oversight, with communication and escalation arrangements agreed at the start.'],
    ['One team, not a chain of contractors', "Vaforus coordinates roles, so you're not chasing separate people for updates."],
    ['No full-time hiring commitment', 'Access the capabilities required without recruiting a permanent product department.'],
    ['A flexible remote model', 'Work with a remote team organized around your project requirements.'],
    ['Support for growing businesses', 'Startups and small businesses get structured execution without first building an internal team.'],
]

// "Confirm before publishing" notes from the brief are left out until Vaforus confirms the details.
const faqs = [
    { question: 'What is app development outsourcing?', answer: 'It means hiring an external team to design, build, test, and maintain an app instead of recruiting every specialist in-house. This gives businesses project-specific skills without permanent hiring. Vaforus coordinates the team and oversees the engagement.' },
    { question: 'Why should I outsource app development instead of hiring in-house?', answer: 'You can outsource app development to access the skills needed for a defined project without recruiting a full-time product team. It reduces hiring and coordination work. In-house hiring suits companies that need permanent product capacity and have a workload to support it.' },
    { question: 'How much does it cost to outsource app development?', answer: 'App development outsourcing cost depends on scope, platforms, integrations, design, testing, and support. As market context, Clutch data indicates many projects fall in the $10,000–$49,999 range. This is not Vaforus pricing; your estimate depends on the agreed deliverables.' },
    { question: 'How long does it take to build an app?', answer: 'Timelines depend on features, complexity, integrations, platform choices, design readiness, and feedback. An MVP differs from a full product.' },
    { question: 'Can you build both iOS and Android apps?', answer: 'Yes, mobile app development outsourcing can be scoped for iOS, Android, or both. Businesses can outsource mobile app development when they need a managed team for a multi-platform scope.' },
    { question: 'Who owns the source code and intellectual property?', answer: 'Ownership and IP transfer should be set out in the agreement, including when rights transfer and how repository and app-store access work.' },
    { question: 'Who manages my project day to day?', answer: 'Vaforus provides founder-led supervision and internal coordination, so you are not managing separate freelancers. The communication plan should identify the contact, update frequency, meeting cadence, and tools.' },
    { question: 'How is Vaforus different from hiring freelancers?', answer: 'With freelancers, your business sources people, aligns schedules, assigns tasks, and follows up. Vaforus builds and manages the team around the agreed scope, so you work with one managed team instead of coordinating each specialist.' },
    { question: 'Do you provide app maintenance and support after launch?', answer: 'Post-launch maintenance can be included when agreed. It may cover bug fixes, compatibility and operating-system updates, app-store requirements, and improvements.' },
    { question: 'Can US businesses work with your remote team?', answer: 'Yes. Vaforus works remotely with businesses.' },
]

// Structured data mirrors the visible content only. Organization is site-wide in layout.js.
const schema = [
    {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'App Development Outsourcing Services',
        serviceType: 'App development outsourcing',
        url: `https://vaforus.com${PATH}`,
        description: 'Managed app development outsourcing covering iOS, Android, and cross-platform app development, UI/UX design and quality assurance, and post-launch app care, delivered by a team Vaforus assembles and supervises.',
        provider: { '@type': 'Organization', name: 'Vaforus', url: 'https://vaforus.com' },
    },
    {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://vaforus.com/' },
            { '@type': 'ListItem', position: 2, name: 'App Development Outsourcing', item: `https://vaforus.com${PATH}` },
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

export default function AppDevelopmentPage() {
    const last = comparisonColumns.length - 1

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
                        <span aria-current='page'>App Development Outsourcing</span>
                    </nav>
                    <p className={darkEyebrow}>Managed app team</p>
                    <h1 className='page-title max-w-[24ch]'>App Development Outsourcing Services That Turn Your Vision Into a Working App</h1>
                    <p className='service-hook mt-5 max-w-3xl font-clash'>Your app idea shouldn&apos;t become another full-time job.</p>
                    <div className='mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center'>
                        <CallButton />
                        <span className='text-sm text-gray-300'>{app.ctaNote}</span>
                    </div>
                </div>
            </section>

            {/* Intro + 2. What we build */}
            <section className='section bg-white'>
                <div className='container px-5'>
                    <FadeOnScroll>
                        <div className='grid gap-10 border-b border-gray-200 pb-12 md:grid-cols-[1fr_280px] md:items-center'>
                            <div className='max-w-3xl'>
                                <p className='home-eyebrow mb-4'>The problem we solve</p>
                                <div className='space-y-4 text-lg text-gray-600'>
                                    <p>You have a product to launch and a business to run. Turning an idea into a working app takes more than finding a developer: you need design, engineering, testing, and oversight, without weeks spent recruiting or managing specialists.</p>
                                    <p>Our app development outsourcing services help growing businesses outsource app development through an internally managed team. We coordinate the work, so you have one team moving the project forward &mdash; whether you&apos;re validating an MVP, building a product, or improving an existing app.</p>
                                    <p>Our app development outsourcing services are built around your goals, scope, and required capabilities.</p>
                                    <p className='font-semibold text-secondary'>Vaforus is an outsourcing company that builds and manages app development teams for businesses. Our founder-led supervision keeps coordination and delivery under one roof.</p>
                                </div>
                            </div>
                            <ServiceTools title='App Development' />
                        </div>
                    </FadeOnScroll>

                    {/* What is app development outsourcing (short definition, useful for answer engines) */}
                    <FadeOnScroll>
                        <div className='mx-auto mt-14 max-w-3xl rounded-2xl border border-gray-200 bg-[#F3F6F7] p-7 sm:p-9'>
                            <h2 className='font-clash text-2xl sm:text-3xl font-semibold text-secondary'>What Is App Development Outsourcing?</h2>
                            <p className='mt-4 text-lg text-gray-600'>App development outsourcing is hiring an external team to plan, design, build, test, and maintain an application instead of recruiting every role in-house. It gives businesses project-specific skills without the overhead of assembling a permanent team.</p>
                            <p className='mt-4 font-semibold text-secondary'>At Vaforus, one managed team coordinates execution and keeps you informed. Learn more about our <Link href='/' className={textLink}>business outsourcing services</Link>.</p>
                        </div>
                    </FadeOnScroll>

                    <div className='mt-14 text-center'>
                        <p className='home-eyebrow mb-4'>What we build</p>
                        <h2 className='section-heading'>Mobile App Development Outsourcing: What We Build</h2>
                        <p className='sub-text mx-auto mt-5 max-w-2xl text-gray-600'>The right build depends on your users, goals, and budget. Our mobile app development outsourcing support can take an agreed scope through development and testing. For a new product, custom mobile app development should begin with clear users, priorities, and deliverables.</p>
                    </div>

                    <div className='mt-10 grid gap-5 md:grid-cols-2'>
                        {capabilities.map((item, index) => (
                            <div key={item.title} className={index === capabilities.length - 1 ? 'md:col-span-2' : ''}>
                                <FadeOnScroll>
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
                            </div>
                        ))}
                    </div>
                    <p className='mt-8 mx-auto max-w-3xl text-center text-gray-600'>Need a website alongside your app? See our <Link href='/services/web-development-outsourcing' className={textLink}>web development outsourcing</Link> services.</p>
                </div>
            </section>

            {/* 3. Process */}
            <section className='section bg-[#F3F6F7]'>
                <div className='container grid gap-10 px-5 lg:grid-cols-[.85fr_1.15fr] lg:gap-16'>
                    <FadeOnScroll>
                        <div className='lg:sticky lg:top-28 lg:self-start'>
                            <p className='home-eyebrow mb-4'>Our process</p>
                            <h2 className='section-heading'>How We Run Your App Project</h2>
                            <p className='mt-6 text-xl text-dark'>You shouldn&apos;t have to become a project manager to build an app.</p>
                            <p className='mt-4 text-gray-600'>If you outsource mobile app development, our managed process gives each stage a clear purpose and agreed output.</p>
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
                                            <p className='mt-4 rounded-xl bg-[rgba(248,237,231,0.7)] px-4 py-3 text-[15px] text-secondary'><span className='font-semibold'>You receive:</span> {step.receive}</p>
                                        </div>
                                    </div>
                                </FadeOnScroll>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* 4. Comparison */}
            <section className='section bg-white'>
                <div className='container px-5'>
                    <FadeOnScroll>
                        <div className='max-w-3xl'>
                            <p className='home-eyebrow mb-4'>Compare your options</p>
                            <h2 className='section-heading'>In-House vs. Freelancer vs. Managed Outsourced Team</h2>
                            <p className='mt-5 text-lg text-gray-600'>The difference is who finds, coordinates, and manages the people. Offshore app development can widen the talent pool, but location alone doesn&apos;t solve oversight.</p>
                        </div>
                    </FadeOnScroll>

                    {/* Phones: one card per row so the Vaforus column is never hidden off-screen. */}
                    <ul className='mt-10 space-y-4 md:hidden'>
                        {comparison.map(([label, ...cells]) => (
                            <li key={label} className='rounded-2xl border border-gray-200 bg-white p-5'>
                                <h3 className='font-clash text-lg font-semibold text-secondary'>{label}</h3>
                                <dl className='mt-3 space-y-3 text-[15px]'>
                                    {cells.map((cell, index) => (
                                        <div key={comparisonColumns[index]} className={index === last ? 'rounded-xl bg-[rgba(248,237,231,0.7)] p-3' : ''}>
                                            <dt className={`text-xs font-semibold uppercase tracking-[.12em] ${index === last ? 'text-primary' : 'text-light'}`}>{comparisonColumns[index]}</dt>
                                            <dd className={`mt-1 ${index === last ? 'flex items-start gap-2 font-medium text-secondary' : 'text-gray-600'}`}>
                                                {index === last && <span aria-hidden='true' className='mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-[11px] text-white'>✓</span>}
                                                {cell}
                                            </dd>
                                        </div>
                                    ))}
                                </dl>
                            </li>
                        ))}
                    </ul>

                    <FadeOnScroll>
                        <div className='relative mt-10 hidden overflow-x-auto rounded-2xl border border-gray-200 bg-white md:block'>
                            <table className='w-full min-w-[720px] text-left'>
                                <caption className='sr-only'>Comparison of an in-house team, individual freelancers, and a Vaforus managed team</caption>
                                <thead>
                                    <tr className='border-b border-gray-200'>
                                        <th scope='col' className='p-5 w-[24%] font-clash text-lg font-semibold text-secondary'>What matters</th>
                                        {comparisonColumns.map((column, index) => (
                                            <th key={column} scope='col' className={`p-5 font-clash text-lg font-semibold ${index === last ? 'bg-secondary text-white' : 'text-secondary'}`}>{column}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {comparison.map(([label, ...cells]) => (
                                        <tr key={label} className='border-b border-gray-100 last:border-0'>
                                            <th scope='row' className='p-5 text-[15px] font-semibold text-secondary align-top'>{label}</th>
                                            {cells.map((cell, index) => (
                                                <td key={comparisonColumns[index]} className={`p-5 text-[15px] align-top ${index === last ? 'bg-[rgba(248,237,231,0.7)] font-medium text-secondary' : 'text-gray-600'}`}>
                                                    {index === last ? (
                                                        <span className='flex items-start gap-3'>
                                                            <span aria-hidden='true' className='mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-[11px] text-white'>✓</span>
                                                            {cell}
                                                        </span>
                                                    ) : cell}
                                                </td>
                                            ))}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </FadeOnScroll>

                    <p className='mt-8 max-w-3xl text-gray-600'>
                        Related reading:{' '}
                        <Link href='/blogs/in-house-vs-outsourcing' className={textLink}>In-House vs. Outsourcing: Costs, Benefits and How to Choose</Link>
                    </p>
                </div>
            </section>

            {/* 5. Engagement models */}
            <section className='section bg-[#F3F6F7]'>
                <div className='container px-5'>
                    <FadeOnScroll>
                        <div className='mx-auto max-w-3xl text-center'>
                            <p className='home-eyebrow mb-4'>Ways to work with us</p>
                            <h2 className='section-heading'>Choose How You Outsource App Development</h2>
                            <p className='mt-5 text-lg text-gray-600'>You don&apos;t need to outsource an entire build if you only need help with one part. Shape the engagement around the work at hand, from one feature to an ongoing roadmap.</p>
                        </div>
                    </FadeOnScroll>
                    <div className='mt-10 grid gap-5 lg:grid-cols-3'>
                        {engagementModels.map(item => (
                            <FadeOnScroll key={item.title}>
                                <article className={cardClass}>
                                    <h3 className='font-clash text-xl font-semibold text-secondary'>{item.title}</h3>
                                    <p className='mt-4 text-gray-600'>{item.text}</p>
                                </article>
                            </FadeOnScroll>
                        ))}
                    </div>
                </div>
            </section>

            {/* 6. Why Vaforus */}
            <section className='section bg-white'>
                <div className='container grid gap-10 px-5 lg:grid-cols-[.85fr_1.15fr] lg:gap-16'>
                    <FadeOnScroll>
                        <div className='lg:sticky lg:top-28 lg:self-start'>
                            <p className='home-eyebrow mb-4'>Why Vaforus</p>
                            <h2 className='section-heading'>Why Choose Vaforus as Your App Development Outsourcing Company?</h2>
                            <p className='mt-6 text-xl text-dark'>You shouldn&apos;t have to hire a project manager to manage the people building your app.</p>
                            <p className='mt-4 text-gray-600'>Vaforus is an app development outsourcing company that combines remote delivery with internal supervision. We organize the team and oversee the work, giving your business one point of coordination and a clearer way to keep the project moving.</p>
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
                            <p className='font-semibold text-secondary'>Without a technical cofounder, you may also need help clarifying requirements and organizing the work.</p>
                            <p>
                                Comparing providers?{' '}
                                <Link href='/blogs/how-to-choose-outsourcing-company' className={textLink}>How to choose an outsourcing company</Link>
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 7. Ownership */}
            <section className='section bg-secondary bg-[image:var(--section-gradient)] text-pure'>
                <div className='container px-5'>
                    <FadeOnScroll>
                        <div className='mx-auto max-w-3xl text-center'>
                            <p className={darkEyebrow}>Ownership &amp; protection</p>
                            <h2 className='section-heading !text-pure mx-auto'>What You Own and How We Protect It</h2>
                            <p className='mt-5 text-xl text-white'>Your app is part of your business. Agree on ownership, access, and handover before development begins.</p>
                            <div className='mt-4 space-y-4 text-gray-200'>
                                <p>The contract should identify source-code and IP ownership, transfer timing, and access to repositories, hosting, developer, and app store accounts. Document confidentiality, security, and handover requirements too.</p>
                            </div>
                        </div>
                    </FadeOnScroll>
                </div>
            </section>

            <Testimonials category={PATH} />

            {/* 8. FAQ */}
            <Faqs faqsData={faqs} />

            {/* 9. Final CTA */}
            <section id='discovery-call' className='section bg-secondary bg-[image:var(--section-gradient)] text-pure'>
                <div className='container px-5 text-center'>
                    <FadeOnScroll>
                        <p className={darkEyebrow}>Your next step</p>
                        <h2 className='section-heading !text-pure mx-auto max-w-3xl'>Ready to Use Our App Development Outsourcing Services?</h2>
                        <p className='mt-5 text-xl text-white'>Your product needs room to move.</p>
                        <p className='mx-auto mt-4 max-w-3xl text-gray-200'>Need an MVP, a new app, or extra capacity? Our app development outsourcing services can help define the team and scope. Let&apos;s discuss the work. Vaforus can organize execution while you focus on the business.</p>
                        <CallButton className='mt-8' />
                        <p className='mt-3 text-sm text-gray-300'>{app.ctaNote}</p>
                        <p className='mt-4 text-sm text-gray-200'>Prefer to write to us? <Link href='/contact' className='font-semibold underline underline-offset-4 hover:text-white'>Send us a message</Link></p>
                        <div className='mt-6'><Link href='/#services' className='text-sm underline underline-offset-4 hover:text-white'>Explore all services</Link></div>
                    </FadeOnScroll>
                </div>
            </section>
            <RelatedServices href={PATH} />
        </div>
    )
}
