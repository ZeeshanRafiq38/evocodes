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
const PATH = '/services/lead-generation-outbound-sales'
const COVER = '/images/cover-lead-generation-outbound-sales.jpg'
const COVER_ALT = 'Outbound sales pipeline and booked meetings'

const META_TITLE = 'Lead Generation Outsourcing Services | Vaforus'
const META_DESCRIPTION = 'Outsource lead generation to Vaforus: prospect research, cold email outreach, and appointment setting, without hiring an in-house team. Book a free call.'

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
    { title: 'B2B lead generation', text: 'Pipeline looking a little theoretical? Our B2B lead generation service builds a steady flow of conversations with companies that actually fit what you sell, instead of whoever happened to be on the list.' },
    { title: 'ICP and prospect research', text: 'Not sure who to target, or targeting everyone and hearing back from no one? We define your ideal customer profile, then research the companies and decision-makers worth contacting.' },
    { title: 'Lead list building and qualification', text: 'A bad list is just spam with extra steps. We build prospect lists around your ICP and qualify them, so your outreach goes to people who might actually reply.' },
    { title: 'Cold email campaigns', text: "Cold email works, right up until it sounds like everyone else's. We run cold email campaigns built on targeting and relevance, not on sending more of the same thing." },
    { title: 'Personalized outbound messaging', text: "“Hope this email finds you well” has never closed a deal. We write outbound messaging that speaks to your prospect's problem, not your product's feature list." },
    { title: 'Follow-up sequences', text: 'Most outbound dies in the gap between the first email and the follow-up nobody got around to sending. We build follow-up sequences and make sure they actually go out.' },
    { title: 'Response handling and appointment setting', text: "A positive reply sitting in an inbox is a lead going cold. We handle responses and book qualified meetings straight onto your sales team's calendar." },
    { title: 'Outbound campaign optimization', text: "Campaigns don't improve by sending the same email harder. We review what's getting replies and what isn't, then adjust targeting and messaging to match." },
]

const benefits = [
    ['No in-house outbound hires', 'Get lead generation support without adding researchers, copywriters, or SDRs to your payroll.'],
    ['Managed campaign execution', 'Our internal team supervises research, outreach, follow-ups, and day-to-day campaign management.'],
    ['One team to work with', 'Skip coordinating a list builder, a copywriter, and an outsourced SDR separately.'],
    ['Built around meetings, not activity', "The goal isn't more emails sent. It's more positive responses, qualified conversations, and meetings."],
    ['More time for selling', 'Your sales team spends its hours in conversations with prospects, not in prospect research.'],
]

const signals = [
    ['Your sales team is prospecting more than selling', 'Reps are researching accounts, writing emails, and updating spreadsheets when they should be on calls.'],
    ['Outbound happens in bursts', 'One week of enthusiasm, three weeks of silence. Pipeline does not love this schedule.'],
    ["You can't justify building an outbound team", 'Researchers, copywriters, and SDRs add up fast for a single channel.'],
    ["Your cold emails aren't getting replies", 'Poor targeting, weak prospect lists, and generic messaging are usually the culprits.'],
    ['Managing freelancers takes more time than the outreach itself', "You're spending your week coordinating people instead of talking to prospects."],
    ['You need consistent pipeline, not occasional luck', 'Your business needs a repeatable system, not one good month followed by a quiet one.'],
]

const processSteps = [
    { title: 'Understand who you want to reach', text: 'Before we start looking for prospects, we need to know what a good prospect actually looks like for your business. We work with you to understand your services, target market, ideal customer profile, and sales objectives. This helps establish which companies and decision-makers your campaigns should focus on.' },
    { title: 'Find the right people', text: "Your next customer probably isn't hiding in a spreadsheet of 10,000 random contacts. Our team researches relevant companies, identifies decision-makers, and builds targeted prospect lists based on your agreed criteria. The focus is on finding the people who are most relevant to your offering, not simply increasing contact volume." },
    { title: 'Get your outreach moving', text: 'Now comes the part where your business gets introduced to potential customers. We develop outreach messaging based on your offering and target audience, then manage cold email outreach campaigns to start relevant conversations with decision-makers.' },
    { title: 'Keep the conversations going', text: "Not everyone responds to the first email. Not everyone responds to the second, either. We manage follow-ups, monitor campaign responses, and identify interested prospects. The aim is to keep your outreach organised and ensure potential opportunities don't get overlooked." },
    { title: 'Turn interest into sales conversations', text: 'Once prospects meet your agreed qualification criteria, we coordinate the next step and hand them over to your sales team. Your team can spend its time understanding customer needs, presenting solutions, and closing deals instead of starting every day with another prospecting backlog.' },
]

const outboundServices = [
    { title: 'Cold email outreach services', text: 'Reach relevant decision-makers through structured cold email campaigns. We manage prospect targeting, outreach messaging, campaign execution, and follow-ups to help your business start conversations with potential customers.' },
    { title: 'B2B appointment setting', text: 'Your sales calendar should contain potential customers, not just meetings for the sake of looking busy. We support appointment setting by engaging prospects and coordinating meetings with those who match your agreed qualification criteria.' },
    { title: 'Outsourced SDR support', text: 'Need someone to keep prospecting moving without hiring another sales development representative? Our outsourced SDR support covers the prospect research, outreach, follow-ups, and qualification activities that keep outbound sales running.' },
]

const comparison = [
    ['Prospect research', 'Managed by employees', 'Managed by our team'],
    ['Cold email outreach', 'Requires internal resources', 'Handled by our team'],
    ['Follow-ups', 'Dependent on employee capacity', 'Managed as part of the service'],
    ['Project coordination', 'Your responsibility', 'Managed internally'],
    ['Recruitment and onboarding', 'Required', 'No additional full-time recruitment'],
    ['Ongoing supervision', 'Your responsibility', 'Overseen by Vaforus'],
]

const audiences = [
    { title: 'SaaS and technology companies', text: 'You have a product to sell, but getting in front of the right decision-makers is another challenge. We help identify relevant businesses and manage outbound outreach to introduce your solution to potential buyers.' },
    { title: 'B2B service businesses', text: 'Whether you provide consulting, professional services, or specialised business solutions, we help you reach companies that could benefit from what you offer.' },
    { title: 'Startups and growing businesses', text: "You're trying to grow revenue without growing your overhead at the same pace. Outsourcing your prospecting activities gives you outbound support without committing to a full-time SDR team." },
    { title: 'Marketing and digital agencies', text: "Client delivery already keeps your team busy. We help manage prospect research and outbound activities so business development doesn't get forgotten between client deadlines." },
    { title: 'Businesses expanding into new markets', text: "Entering a new market takes more than changing your website's location settings. We help research target companies, identify relevant decision-makers, and manage outreach to potential customers in new markets." },
]

const metrics = [
    ['Prospects researched', 'Are we reaching enough of the right companies and decision-makers?'],
    ['Emails delivered', 'Are outreach messages successfully reaching their intended recipients?'],
    ['Reply rate', 'Are prospects responding to the communication?'],
    ['Positive reply rate', 'Are those responses showing genuine interest?'],
    ['Qualified meetings booked', 'Are we getting relevant prospects onto your sales calendar?'],
    ['Meetings held', 'Are scheduled conversations actually taking place?'],
]

const costFactors = [
    ['Target audience', 'Industry, company size, and decision-maker seniority affect the research involved.'],
    ['Prospect volume', 'The number of companies and contacts you want to reach influences campaign requirements.'],
    ['Outreach channels', 'The channels involved in your outbound strategy affect the work required.'],
    ['Qualification depth', 'Defining and verifying specific prospect requirements can involve additional research and engagement.'],
    ['Service scope', 'Whether you need prospect research, cold email outreach, follow-ups, appointment setting, or a combination of services affects the overall requirements.'],
]

const faqs = [
    { question: 'What is lead generation outsourcing?', answer: 'Lead generation outsourcing is the practice of hiring an external team to manage prospect research, lead generation, outbound outreach, and appointment setting instead of handling these activities entirely in-house. It allows businesses to access dedicated prospecting support without the recruitment and management responsibilities of building a full-time sales development team.' },
    { question: 'What does an outsourced lead generation team do?', answer: 'An outsourced lead generation team identifies potential customers, builds targeted prospect lists, manages cold email outreach, follows up with prospects, and helps qualify interested leads. Depending on the agreed scope, the team may also handle appointment setting and meeting coordination. Essentially, it manages the work involved in getting your business in front of potential buyers.' },
    { question: 'Is outsourced lead generation effective?', answer: 'It can be, provided the campaign targets the right audience, communicates a relevant offer, and follows a structured outreach process. Effectiveness depends on your market, product or service, targeting, messaging, and campaign execution. Outsourcing also helps businesses maintain consistent prospecting without taking their existing sales team away from other responsibilities.' },
    { question: 'How is lead generation different from appointment setting?', answer: 'Lead generation involves identifying and engaging potential customers who may be interested in your products or services. Appointment setting focuses specifically on arranging meetings with interested or qualified prospects. Appointment setting is therefore one part of a broader lead generation process. You need to find the right people before you can book the right meetings.' },
    { question: 'When should a business outsource lead generation?', answer: "Consider outsourcing when your sales team struggles to maintain consistent prospecting, your business needs additional outbound support, or hiring full-time SDRs doesn't make financial sense. It's also worth considering when managing freelancers or coordinating different parts of your outbound process starts taking more time than the actual selling." },
    { question: 'What affects the cost of lead generation outsourcing?', answer: 'Lead generation outsourcing cost depends on your target audience, prospect volume, outreach channels, qualification requirements, and the level of campaign management needed. The more involved the research, engagement, and qualification process, the greater the scope of work required.' },
    { question: 'How long does it take for outsourced outbound to produce meetings?', answer: "There isn't a universal timeline. It depends on your target market, offer, audience, messaging, and outreach strategy. Prospect research, campaign preparation, outreach, and follow-ups all take time. Campaign performance should be evaluated through actual engagement and meeting results rather than assuming that sending the first batch of emails will immediately fill your calendar." },
]

// Structured data mirrors the visible content only (Service + FAQ). Organization is site-wide in layout.js.
const schema = [
    {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Lead Generation Outsourcing Services',
        serviceType: 'Lead generation outsourcing',
        url: `https://vaforus.com${PATH}`,
        description: 'Managed B2B lead generation outsourcing covering ICP and prospect research, lead list building, cold email outreach, follow-up sequences, response handling, appointment setting, and outsourced SDR support.',
        provider: { '@type': 'Organization', name: 'Vaforus', url: 'https://vaforus.com' },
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

const Tick = () => (
    <span aria-hidden='true' className='mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm text-white'>✓</span>
)

const StepNumber = ({ value }) => (
    <span className='flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[rgba(196,81,34,.1)] text-sm font-bold text-primary'>{String(value).padStart(2, '0')}</span>
)

const CallButton = ({ className = '' }) => (
    <a href={app.discoveryCallUrl} target='_blank' rel='noopener noreferrer' className={`${callClass} ${className}`}>{app.ctaLabel}</a>
)

export default function LeadGenerationPage() {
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
                        <span aria-current='page'>Lead Generation Outsourcing</span>
                    </nav>
                    <p className={darkEyebrow}>Managed outbound team</p>
                    <h1 className='page-title max-w-[24ch]'>Lead Generation Outsourcing That Fills Your Calendar, Not Just Your Inbox</h1>
                    <p className='service-hook mt-5 max-w-3xl font-clash'>Your sales team was hired to sell, not to spend Monday morning building prospect lists.</p>
                    <div className='mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center'>
                        <CallButton />
                        <span className='text-sm text-gray-300'>{app.ctaNote}</span>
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
                                    <p>Good outbound takes more than a login to an email tool and a lot of optimism. It takes the right prospects, messaging that doesn&apos;t read like a mail merge, follow-ups that actually get sent, and someone to answer replies before they go cold.</p>
                                    <p>When outreach happens &ldquo;whenever there&apos;s time,&rdquo; pipeline gets built whenever there&apos;s time, which is to say rarely. If that sounds familiar, it&apos;s time to outsource lead generation.</p>
                                    <p>Vaforus provides lead generation outsourcing for B2B teams, giving you a managed outbound team without the cost and commitment of hiring researchers, copywriters, and SDRs of your own.</p>
                                    <p className='font-semibold text-secondary'>Our team handles the research, list building, outreach, and follow-ups while our internal team supervises the work, keeping strategy, execution, and quality under one roof.</p>
                                </div>
                            </div>
                            <ServiceTools title='Lead Generation & Outbound Sales' />
                        </div>
                    </FadeOnScroll>

                    <div className='mt-14 text-center'>
                        <p className='home-eyebrow mb-4'>What we can help with</p>
                        <h2 className='section-heading'>What We Can Help With</h2>
                        <p className='sub-text mx-auto mt-5 max-w-2xl text-gray-600'>From figuring out who you should be talking to, to getting them onto your calendar, our lead generation outsourcing services cover everything between &ldquo;we need more meetings&rdquo; and &ldquo;meeting booked.&rdquo;</p>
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
                </div>
            </section>

            {/* 4. Why outsource to Vaforus */}
            <section className='section bg-[#F3F6F7]'>
                <div className='container grid gap-10 px-5 lg:grid-cols-[.85fr_1.15fr] lg:gap-16'>
                    <FadeOnScroll>
                        <div className='lg:sticky lg:top-28 lg:self-start'>
                            <p className='home-eyebrow mb-4'>Why Vaforus</p>
                            <h2 className='section-heading'>Why Outsource Lead Generation to Vaforus?</h2>
                            <p className='mt-6 text-xl text-dark'>You don&apos;t need to build an outbound department to book more meetings.</p>
                            <div className='mt-4 space-y-4 text-gray-600'>
                                <p>Doing it in-house means hiring researchers, copywriters, and SDRs, then managing all of them, plus the tools, the data, and the inevitable &ldquo;why did reply rates drop?&rdquo; meeting. Freelancers create a different problem: briefing everyone separately and hoping the person writing the emails and the person sending the follow-ups are on speaking terms.</p>
                                <p>Vaforus provides an alternative.</p>
                                <p>Our remote outbound team gives you ongoing lead generation without the overhead of building a full-time sales development function. You tell us who you want to reach. Our team handles the outreach.</p>
                            </div>
                        </div>
                    </FadeOnScroll>
                    <div>
                        <p className='mb-4 font-semibold text-secondary'>Here&apos;s what that means for your business:</p>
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
                        <p className='mt-6 font-semibold text-secondary'>Your campaigns are managed internally by Vaforus, so you&apos;re not left stitching together tools, lists, and freelancers yourself.</p>
                    </div>
                </div>
            </section>

            {/* 5. When it makes sense */}
            <section className='section bg-secondary bg-[image:var(--section-gradient)] text-pure'>
                <div className='container px-5'>
                    <FadeOnScroll>
                        <div className='max-w-3xl'>
                            <p className={darkEyebrow}>Is it time to outsource?</p>
                            <h2 className='section-heading !text-pure'>When Does Lead Generation Outsourcing Make Sense?</h2>
                            <p className='mt-5 text-lg text-gray-200'>You probably don&apos;t need another SDR. You need the outreach that&apos;s been &ldquo;on the list&rdquo; since last quarter to actually happen.</p>
                            <p className='mt-6 font-semibold text-white'>Lead generation outsourcing makes sense when:</p>
                        </div>
                    </FadeOnScroll>
                    <div className='mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3'>
                        {signals.map(([title, text]) => (
                            <FadeOnScroll key={title}>
                                <article className='h-full rounded-2xl border border-white/15 bg-white/[.06] p-6 backdrop-blur-sm transition-colors duration-300 hover:border-[#FFDCBE]/60 hover:bg-white/[.1]'>
                                    <h3 className='font-clash text-lg font-semibold text-white'>{title}</h3>
                                    <p className='mt-3 text-gray-300'>{text}</p>
                                </article>
                            </FadeOnScroll>
                        ))}
                    </div>
                    <p className='mt-10 max-w-3xl text-gray-200'>Instead of letting outbound slide, or hiring a whole team to fix it, you can work with an outsourced lead generation team that handles execution while you focus on closing.</p>
                </div>
            </section>

            {/* 6. Mid-page CTA */}
            <section className='section bg-white'>
                <div className='container px-5'>
                    <FadeOnScroll>
                        <div className='card-accent mx-auto max-w-4xl rounded-3xl border border-gray-200 bg-[#F3F6F7] p-8 text-center sm:p-12'>
                            <h2 className='section-heading mx-auto max-w-3xl'>Build Pipeline Without Building Another Team</h2>
                            <div className='mx-auto mt-6 max-w-3xl space-y-4 text-gray-600'>
                                <p>Whether you&apos;re starting outbound from scratch or fixing a campaign that keeps getting crickets, Vaforus can work alongside your business as your outsourced lead generation team.</p>
                                <p>From prospect research and cold email outreach to follow-ups and appointment setting, our team handles the execution while our internal team manages the work.</p>
                                <p>You get consistent outbound without recruiting SDRs, managing freelancers, or expanding your in-house team.</p>
                            </div>
                            <p className='mt-6 font-semibold text-secondary'>Get the meetings. Skip the hiring.</p>
                            <CallButton className='mt-8' />
                            <p className='mt-3 text-sm text-light'>{app.ctaNote}</p>
                        </div>
                    </FadeOnScroll>
                </div>
            </section>

            {/* 7. Detailed process */}
            <section className='section bg-[#F3F6F7]'>
                <div className='container grid gap-10 px-5 lg:grid-cols-[.85fr_1.15fr] lg:gap-16'>
                    <FadeOnScroll>
                        <div className='lg:sticky lg:top-28 lg:self-start'>
                            <p className='home-eyebrow mb-4'>Our process</p>
                            <h2 className='section-heading'>How Our Outsourced Lead Generation Process Works</h2>
                            <p className='mt-6 text-xl text-dark'>No throwing a list together, sending 500 emails, and calling it a campaign.</p>
                            <div className='mt-4 space-y-4 text-gray-600'>
                                <p>Good outbound starts long before the first email goes out. And it takes more than a few follow-ups to turn a stranger into a potential customer.</p>
                                <p>Our process keeps every stage connected, from identifying the right prospects to getting qualified conversations onto your sales calendar.</p>
                            </div>
                        </div>
                    </FadeOnScroll>
                    <div>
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
                        <div className='mt-8 space-y-2 font-semibold text-secondary'>
                            <p>We handle the prospecting process. You handle the business conversations.</p>
                            <p>One managed outbound team. One process. No juggling lists, tools, and freelancers.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 8. Outbound services */}
            <section className='section bg-white'>
                <div className='container px-5'>
                    <FadeOnScroll>
                        <div className='mx-auto max-w-3xl text-center'>
                            <p className='home-eyebrow mb-4'>Outbound services</p>
                            <h2 className='section-heading'>Outbound Lead Generation Services That Do More Than Fill Your Spreadsheet</h2>
                            <p className='mt-5 text-xl text-dark'>Because a list of names isn&apos;t a sales pipeline.</p>
                            <div className='mt-4 space-y-4 text-lg text-gray-600'>
                                <p>Finding prospects is only one part of outbound sales. Your business needs a process that connects research, outreach, engagement, and appointment setting.</p>
                                <p>Vaforus provides managed outbound lead generation services to help businesses reach new markets and keep their sales development activities moving.</p>
                            </div>
                        </div>
                    </FadeOnScroll>
                    <div className='mt-10 grid gap-5 lg:grid-cols-3'>
                        {outboundServices.map(item => (
                            <FadeOnScroll key={item.title}>
                                <article className={cardClass}>
                                    <h3 className='font-clash text-xl font-semibold text-secondary'>{item.title}</h3>
                                    <p className='mt-4 text-gray-600'>{item.text}</p>
                                </article>
                            </FadeOnScroll>
                        ))}
                    </div>
                    <p className='mt-8 mx-auto max-w-3xl text-center text-gray-600'>Whether you need support with one part of your outbound operation or ongoing lead generation management, our team works alongside your business to handle the execution.</p>
                </div>
            </section>

            {/* 9. Outsourcing vs in-house */}
            <section className='section bg-[#F3F6F7]'>
                <div className='container px-5'>
                    <FadeOnScroll>
                        <div className='max-w-3xl'>
                            <p className='home-eyebrow mb-4'>Compare your options</p>
                            <h2 className='section-heading'>Outsourcing vs. Building an In-House Outbound Team</h2>
                            <p className='mt-5 text-xl text-dark'>One gets you more sales support. The other gives you another department to manage.</p>
                            <div className='mt-4 space-y-4 text-gray-600'>
                                <p>When your pipeline needs attention, hiring an SDR might seem like the obvious answer. But finding the right person is only the beginning.</p>
                                <p>There&apos;s recruitment, onboarding, training, management, tools, and the ongoing responsibility of keeping everything on track.</p>
                                <p>Then there&apos;s the freelancer route. One person handles research, another manages outreach, and suddenly you&apos;re the project manager of a team you didn&apos;t plan to build.</p>
                                <p className='font-semibold text-secondary'>Lead generation outsourcing offers a different approach.</p>
                            </div>
                        </div>
                    </FadeOnScroll>

                    {/* Phones: one card per row so the Vaforus column is never hidden off-screen. */}
                    <ul className='mt-10 space-y-4 md:hidden'>
                        {comparison.map(([need, inHouse, vaforus]) => (
                            <li key={need} className='rounded-2xl border border-gray-200 bg-white p-5'>
                                <h3 className='font-clash text-lg font-semibold text-secondary'>{need}</h3>
                                <dl className='mt-3 space-y-3 text-[15px]'>
                                    <div>
                                        <dt className='text-xs font-semibold uppercase tracking-[.12em] text-light'>In-house team</dt>
                                        <dd className='mt-1 text-gray-600'>{inHouse}</dd>
                                    </div>
                                    <div className='rounded-xl bg-[rgba(248,237,231,0.7)] p-3'>
                                        <dt className='text-xs font-semibold uppercase tracking-[.12em] text-primary'>Vaforus</dt>
                                        <dd className='mt-1 flex items-start gap-2 font-medium text-secondary'>
                                            <span aria-hidden='true' className='mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-[11px] text-white'>✓</span>
                                            {vaforus}
                                        </dd>
                                    </div>
                                </dl>
                            </li>
                        ))}
                    </ul>

                    <FadeOnScroll>
                        <div className='relative mt-10 hidden overflow-x-auto rounded-2xl border border-gray-200 bg-white md:block'>
                            <table className='w-full min-w-[560px] text-left'>
                                <caption className='sr-only'>Comparison of an in-house outbound team and Vaforus</caption>
                                <thead>
                                    <tr className='border-b border-gray-200'>
                                        <th scope='col' className='p-5 w-[34%] font-clash text-lg font-semibold text-secondary'>What you need</th>
                                        <th scope='col' className='p-5 font-clash text-lg font-semibold text-secondary'>In-house team</th>
                                        <th scope='col' className='p-5 font-clash text-lg font-semibold bg-secondary text-white'>Vaforus</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {comparison.map(([need, inHouse, vaforus]) => (
                                        <tr key={need} className='border-b border-gray-100 last:border-0'>
                                            <th scope='row' className='p-5 text-[15px] font-semibold text-secondary align-top'>{need}</th>
                                            <td className='p-5 text-[15px] text-gray-600 align-top'>{inHouse}</td>
                                            <td className='p-5 text-[15px] font-medium text-secondary align-top bg-[rgba(248,237,231,0.7)]'>
                                                <span className='flex items-start gap-3'>
                                                    <span aria-hidden='true' className='mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-[11px] text-white'>✓</span>
                                                    {vaforus}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </FadeOnScroll>

                    <div className='mt-8 max-w-3xl space-y-4 text-gray-600'>
                        <p>With Vaforus, you&apos;re not simply outsourcing a few tasks to different individuals. You&apos;re working with one managed team responsible for overseeing the execution.</p>
                        <p>You don&apos;t have to manage individual freelancers, coordinate different service providers, or build another department just to keep prospecting active.</p>
                        <p className='font-semibold text-secondary'>One team. One managed process. Fewer things competing for your attention.</p>
                        <p>
                            Related reading:{' '}
                            <Link href='/blogs/in-house-vs-outsourcing' className='font-semibold text-primary underline underline-offset-4 hover:text-primary-hover'>
                                In-House vs. Outsourcing: Which Is Better for Your Business?
                            </Link>
                        </p>
                    </div>
                </div>
            </section>

            {/* 10. Who is this for */}
            <section className='section bg-white'>
                <div className='container px-5'>
                    <FadeOnScroll>
                        <div className='mx-auto max-w-3xl text-center'>
                            <p className='home-eyebrow mb-4'>Who we work with</p>
                            <h2 className='section-heading'>Who Is This For?</h2>
                            <p className='mt-5 text-xl text-dark'>If finding new customers keeps falling to the bottom of your to-do list, we should talk.</p>
                            <p className='mt-4 text-lg text-gray-600'>Not every business needs an entire in-house sales development department. Lead generation outsourcing gives growing B2B businesses a way to maintain consistent prospecting without building that department themselves.</p>
                        </div>
                    </FadeOnScroll>
                    {/* Flex-wrap so the short last row sits centred. */}
                    <div className='mt-10 flex flex-wrap justify-center gap-5'>
                        {audiences.map(item => (
                            <div key={item.title} className='w-full md:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]'>
                                <FadeOnScroll>
                                    <article className={cardClass}>
                                        <h3 className='font-clash text-xl font-semibold text-secondary'>{item.title}</h3>
                                        <p className='mt-3 text-gray-600'>{item.text}</p>
                                    </article>
                                </FadeOnScroll>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 11. How we measure performance */}
            <section className='section bg-secondary bg-[image:var(--section-gradient)] text-pure'>
                <div className='container px-5'>
                    <FadeOnScroll>
                        <div className='max-w-3xl'>
                            <p className={darkEyebrow}>Reporting</p>
                            <h2 className='section-heading !text-pure'>How Do We Measure Lead Generation Performance?</h2>
                            <p className='mt-5 text-xl text-white'>More emails sent isn&apos;t necessarily more business generated.</p>
                            <div className='mt-4 space-y-4 text-gray-200'>
                                <p>A campaign can send thousands of emails and still struggle to create meaningful sales conversations. Activity is easy to measure. Progress requires a little more attention.</p>
                                <p>We monitor the metrics that help us understand how your outbound campaigns are performing:</p>
                            </div>
                        </div>
                    </FadeOnScroll>
                    <dl className='mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
                        {metrics.map(([title, text]) => (
                            <FadeOnScroll key={title}>
                                <div className='h-full rounded-2xl border border-white/15 bg-white/[.06] p-6'>
                                    <dt className='font-clash text-lg font-semibold text-[#FFDCBE]'>{title}</dt>
                                    <dd className='mt-2 text-gray-200'>{text}</dd>
                                </div>
                            </FadeOnScroll>
                        ))}
                    </dl>
                    <div className='mt-10 max-w-3xl space-y-4 text-gray-200'>
                        <p>These metrics help identify what&apos;s working, where campaigns need attention, and whether outreach is contributing to your sales objectives.</p>
                        <p className='font-semibold text-white'>The goal isn&apos;t to win a competition for the most emails sent. It&apos;s to make your outbound efforts count.</p>
                    </div>
                </div>
            </section>

            {/* 12. Cost factors */}
            <section className='section bg-[#F3F6F7]'>
                <div className='container grid gap-10 px-5 lg:grid-cols-[.85fr_1.15fr] lg:gap-16'>
                    <FadeOnScroll>
                        <div className='lg:sticky lg:top-28 lg:self-start'>
                            <p className='home-eyebrow mb-4'>Pricing</p>
                            <h2 className='section-heading'>What Affects the Cost of Lead Generation Outsourcing?</h2>
                            <p className='mt-6 text-xl text-dark'>It&apos;s not just about how many emails you want to send.</p>
                            <div className='mt-4 space-y-4 text-gray-600'>
                                <p>The cost of lead generation outsourcing depends on the work involved in reaching and engaging your target audience.</p>
                                <p>A campaign targeting a handful of senior executives requires a different level of research and qualification than one targeting a broader audience.</p>
                            </div>
                        </div>
                    </FadeOnScroll>
                    <div>
                        <p className='mb-4 font-semibold text-secondary'>Some of the factors that influence the scope include:</p>
                        <div className='divide-y divide-gray-200 rounded-2xl border border-gray-200 bg-white px-6 sm:px-8'>
                            {costFactors.map(([title, text]) => (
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
                            <p>At Vaforus, we first understand your business and outbound objectives before defining the right lead generation outsourcing scope and level of support.</p>
                            <p className='font-semibold text-secondary'>After all, you shouldn&apos;t have to pay for an outbound operation built around requirements you don&apos;t actually have.</p>
                        </div>
                        <div className='mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center'>
                            <CallButton />
                            <span className='text-sm text-light'>{app.ctaNote}</span>
                        </div>
                    </div>
                </div>
            </section>

            <Testimonials category={PATH} />

            {/* 13. FAQ */}
            <Faqs faqsData={faqs} />

            {/* 14. Final CTA */}
            <section id='discovery-call' className='section bg-secondary bg-[image:var(--section-gradient)] text-pure'>
                <div className='container px-5 text-center'>
                    <FadeOnScroll>
                        <p className={darkEyebrow}>Your next step</p>
                        <h2 className='section-heading !text-pure mx-auto max-w-3xl'>Give Your Sales Team More People to Talk To. Not More Work to Do.</h2>
                        <div className='mx-auto mt-6 max-w-3xl space-y-4 text-gray-200'>
                            <p>Your salespeople shouldn&apos;t have to choose between finding new prospects and closing the opportunities already in front of them.</p>
                            <p>And you shouldn&apos;t have to hire, train, and manage another team just to keep your pipeline moving.</p>
                            <p>With Vaforus, you get a managed lead generation team that handles prospect research, cold email outreach, follow-ups, and appointment setting while our internal team oversees execution.</p>
                            <p>No coordinating multiple freelancers. No adding another full-time department. Just a managed team working alongside your business to keep outbound moving.</p>
                        </div>
                        <p className='mt-6 font-semibold text-white'>Let us handle the prospecting. Give your sales team more time to sell.</p>

                        <div className='mx-auto mt-10 max-w-2xl border-t border-white/15 pt-10'>
                            <h3 className='font-clash text-2xl font-semibold text-white'>Still Not Sure?</h3>
                            <p className='mt-4 text-gray-200'>You don&apos;t need to have your entire outbound strategy figured out before speaking with us.</p>
                            <p className='mt-2 text-gray-200'>Let&apos;s discuss your target audience, sales goals, and where your current prospecting process is falling short.</p>
                            <CallButton className='mt-8' />
                            <p className='mt-3 text-sm text-gray-300'>{app.ctaNote}</p>
                        </div>
                        <div className='mt-6'><Link href='/#services' className='text-sm underline underline-offset-4 hover:text-white'>Explore all services</Link></div>
                    </FadeOnScroll>
                </div>
            </section>
            <RelatedServices href={PATH} />
        </div>
    )
}
