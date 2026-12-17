import About from "@/components/home/about";
import Clients from "@/components/home/clients";
import Faqs from "@/components/home/faqs";
import Hero from "@/components/home/Hero";
import Portfolio from "@/components/home/portfolio";
import Process from "@/components/home/process";
import Services from "@/components/home/services";
import Technologies from "@/components/home/technologies";
import Comparison from "@/components/home/comparison";
import Engagement from "@/components/home/engagement";
import Testimonials from "@/components/home/testimonials";
import Ticker from "@/components/home/Ticker";
import faqsData from '@/constants/faqs.constants'
import pageMetadata from '@/utils/pageMetadata'

export const metadata = {
    ...pageMetadata(
        'Business Process Outsourcing Services for Startups | Vaforus',
        'Front-office business process outsourcing for startups and small businesses. Development, marketing and sales run by one managed team. Book a free 15-minute call.',
        '/'
    ),
    keywords: ['business process outsourcing', 'BPO services', 'front-office BPO', 'BPO company for startups', 'outsourcing company for small businesses', 'outsourced marketing services', 'sales outsourcing', 'web development outsourcing']
}



const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqsData.map(item => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer }
    }))
}

// Tells Google the site's name, so search results show "Vaforus" instead of "vaforus.com".
// Google only reads this from the homepage. Keep `name` the same as og:site_name and the Organization name.
const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Vaforus',
    url: 'https://vaforus.com',
}

export default async function Home() {

    return (
        <div className='home-page'>
            <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
            <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <section>
                <Hero />
                <Ticker />
                {/* Short definition under the hero, without its own heading: a quotable answer for search and AI engines. */}
                <div className='bg-white'>
                    <p className='container mx-auto max-w-4xl px-5 pt-14 sm:pt-16 text-center text-lg leading-[1.75] text-gray-600'>
                        <strong className='font-semibold text-secondary'>Business process outsourcing (BPO)</strong> is when a company hands a business function to an external provider instead of hiring and managing every role in-house. Front-office BPO covers customer-facing work that helps attract, win and serve customers. Vaforus focuses on this customer-facing work, bringing development, marketing and sales execution together under one managed team.
                    </p>
                </div>
            </section>
            <section id='services'>
                <Services links />
            </section>
            <section id="about">
                <About />
            </section>
            <section id="compare">
                <Comparison />
            </section>
            <section id="process">
                <Process />
            </section>
            <section id="ways-to-work">
                <Engagement />
            </section>
            <section id="portfolio">
                <Portfolio />
            </section>
            <section id="testimonials">
                <Testimonials className='bg-[#F3F6F7]' />
            </section>
            <section id="technologies">
                <Technologies />
            </section>
            <section id="faqs">
                <Faqs faqsData={faqsData} />
            </section>
            <section id="clients">
                <Clients /> 
            </section>
        </div>
    );
}
