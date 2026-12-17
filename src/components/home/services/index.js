import React from 'react'
import Link from 'next/link'
import { ServicesShapeRightSvg, ServicesShapLeftSvg } from '@/assets/svgs'
import SlideOnScroll from '@/components/global/SlideOnScroll'
import ServiceCard from './ServiceCard'

import services from '@/constants/services.constants'

const groups = [
    {
        title: 'Outsource Website Development, Apps & AI',
        hrefs: ['/services/web-development-outsourcing', '/services/app-development', '/services/ui-ux-graphic-design', '/services/ai-integrations'],
    },
    {
        title: 'Outsource Digital Marketing & Sales',
        hrefs: ['/services/seo-outsourcing', '/services/lead-generation-outbound-sales', '/services/social-media-management', '/services/email-marketing', '/services/digital-advertising'],
    },
]

const linkClass = 'font-medium text-primary underline underline-offset-4 hover:text-primary-hover'

// `links` adds the homepage paragraph that links to every service page (kept off location pages to avoid repeated copy).
const Services = ({ shapes = true, links = false }) => {
    return (
        <div className='relative overflow-hidden px-3'>
                <div className='section container mx-auto relative z-10'>
                    <SlideOnScroll direction='bottom'>
                    <header className='text-center'>
                        <p className='home-eyebrow mb-4'>Our services</p>
                        <h3 className='section-heading'>
                            What Can We Take Off Your Plate?
                        </h3>
                        <p className='sub-text'>
                            Choose the expertise you need through business process outsourcing services across development, marketing and sales. Vaforus coordinates specialists and manages delivery through one team.
                        </p>
                    </header>
                    </SlideOnScroll>
                    {groups.map((group, index) => (
                        <div key={group.title} className={index === 0 ? 'mt-14' : 'mt-16'}>
                            <h4 className='text-center font-clash text-xl sm:text-2xl font-semibold text-secondary'>{group.title}</h4>
                            {/* Flex-wrap instead of grid so a short last row sits centred under the full rows. */}
                            <div className='mt-8 flex flex-wrap justify-center gap-6'>
                                {group.hrefs.map(href => services.find(service => service.href === href)).map(service => (
                                    <SlideOnScroll key={service.title} direction='bottom' className='w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] min-w-0'>
                                        <ServiceCard {...service} />
                                    </SlideOnScroll>
                                ))}
                            </div>
                        </div>
                    ))}

                    {/* Supporting copy: one contextual link to each service page. */}
                    {links && <SlideOnScroll direction='bottom'>
                        <p className='mx-auto mt-14 max-w-4xl text-center leading-[1.8] text-gray-600'>
                            For website projects, explore <Link href='/services/web-development-outsourcing' className={linkClass}>web development outsourcing</Link> and ongoing web development outsourcing. For mobile products, consider <Link href='/services/app-development' className={linkClass}>app development outsourcing</Link>. Our team can also provide <Link href='/services/ai-integrations' className={linkClass}>AI integration services</Link> and <Link href='/services/ui-ux-graphic-design' className={linkClass}>UI/UX design outsourcing</Link>. On the growth side, Vaforus supports <Link href='/services/seo-outsourcing' className={linkClass}>SEO outsourcing</Link> and ongoing SEO outsourcing, <Link href='/services/social-media-management' className={linkClass}>social media management outsourcing</Link>, <Link href='/services/email-marketing' className={linkClass}>email marketing outsourcing</Link>, <Link href='/services/lead-generation-outbound-sales' className={linkClass}>lead generation outsourcing</Link> and outbound sales outsourcing, as well as <Link href='/services/digital-advertising' className={linkClass}>PPC and digital advertising outsourcing</Link>. Each service can be scoped on its own or coordinated with related work.
                        </p>
                    </SlideOnScroll>}
                </div>

            {
                shapes && (
                    <>
                        <div className='absolute -left-[3%] -top-[15%] sm:block hidden'>
                            <ServicesShapLeftSvg />
                        </div>
                        <div className='absolute -right-[0%] -bottom-[100%] md:block hidden'>
                            <ServicesShapeRightSvg />
                        </div>
                    </>
                )
            }
        </div>
    )
}

export default Services
