"use client"
import { CloseSvg } from '@/assets/svgs';
import HamburgerSvg from '@/assets/svgs/HamburgerSvg';
import navLinks, { productLinks } from '@/constants/nav.constants';
import React, { useEffect, useId, useRef, useState } from 'react'
import useClickOutside from '@/utils/clickOutside'
import Link from 'next/link';
import Image from 'next/image';
import ServicesDropdown from './ServicesDropdown';

const ProductsDropdown = ({ onNavigate }) => {
    const [open, setOpen] = useState(false)
    const id = useId()

    return (
        <div className='w-full'>
            <button
                type='button'
                aria-expanded={open}
                aria-controls={id}
                onClick={() => setOpen(value => !value)}
                className='flex items-center gap-1 rounded text-left hover:text-orange-200 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white'
            >
                <span className='flex items-center min-h-11 pl-3 pr-1 py-2'>Products</span>
                <span aria-hidden='true' className='w-11 h-11 shrink-0 flex items-center justify-center'>
                    <span className={`block w-2 h-2 border-b-2 border-r-2 border-current motion-safe:transition-transform motion-safe:duration-200 ${open ? 'rotate-[225deg]' : 'rotate-45'}`} />
                </span>
            </button>
            <div
                id={id}
                inert={open ? undefined : ''}
                aria-hidden={!open}
                className={`grid motion-safe:transition-all motion-safe:duration-200 ${open ? 'visible opacity-100 grid-rows-[1fr]' : 'invisible opacity-0 grid-rows-[0fr]'}`}
            >
                <div className='overflow-hidden min-h-0'>
                    <ul className='ml-3 mb-2 border-l border-white/20 pl-3'>
                        {productLinks.map(product => (
                            <li key={product.path}>
                                <Link href={product.path} onClick={onNavigate} tabIndex={open ? undefined : -1} className='flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm hover:bg-white/10 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white'>
                                    {product.icon && <Image src={product.icon} alt='' width={28} height={28} className='h-7 w-7 shrink-0 rounded-md' />}
                                    <span>
                                        <span className='block font-medium'>{product.name}</span>
                                        <span className='block text-xs text-gray-300'>{product.label}</span>
                                    </span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    )
}

const MobMenu = () => {
    const navRef = useRef();
    const triggerRef = useRef();
    const [showMenu , setShowMenu] = useState(false)

    useClickOutside(navRef , () => setShowMenu(false))

    useEffect(() => {
        if (!showMenu) return;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        navRef.current?.querySelector('button')?.focus();
        const onKeyDown = (event) => {
            if (event.key === 'Escape') {
                setShowMenu(false);
            }
            if (event.key === 'Tab') {
                const elements = Array.from(navRef.current.querySelectorAll('a[href], button'))
                    .filter(element => element.tabIndex >= 0 && element.getClientRects().length && !element.closest('[aria-hidden="true"]'));
                const first = elements[0];
                const last = elements[elements.length - 1];
                if (event.shiftKey && document.activeElement === first) {
                    event.preventDefault();
                    last?.focus();
                } else if (!event.shiftKey && document.activeElement === last) {
                    event.preventDefault();
                    first?.focus();
                }
            }
        };
        const desktop = window.matchMedia('(min-width: 1280px)');
        const onResize = () => { if (desktop.matches) setShowMenu(false); };
        document.addEventListener('keydown', onKeyDown);
        desktop.addEventListener('change', onResize);
        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener('keydown', onKeyDown);
            desktop.removeEventListener('change', onResize);
            triggerRef.current?.focus();
        };
    }, [showMenu]);

    return (
        <div>
            <button ref={triggerRef} className='w-11 h-11 flex items-center justify-center rounded hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary' aria-label='Open navigation' aria-controls='mobile-navigation' aria-haspopup='dialog' aria-expanded={showMenu} onClick={() => setShowMenu(true)}>
                <HamburgerSvg />
            </button>
            <div
                id='mobile-navigation'
                role='dialog'
                aria-modal={showMenu ? true : undefined}
                aria-label='Navigation menu'
                aria-hidden={!showMenu}
                ref={navRef}
                style={{
                    maxHeight: showMenu ? '85dvh' : '0px',
                    visibility: showMenu ? 'visible' : 'hidden',
                    overflowY: 'auto',
                }}
                className='bg-secondary fixed top-0 left-0 w-full flex items-center flex-col gap-4 z-[999] text-pure motion-safe:transition-[max-height,visibility] motion-safe:duration-300'
            >
                <button
                    aria-label='Close navigation'
                    className='absolute top-3 right-3 w-11 h-11 flex items-center justify-center rounded hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white'
                    onClick={() => setShowMenu(false)}
                >
                    <CloseSvg />
                </button>
                <ul className='flex flex-col gap-1 pt-16 pb-8 px-6 w-full max-w-lg text-left'>
                    {
                        navLinks.map(item => (
                            <li key={item.id} className='w-full min-w-0'>
                                {item.name === 'Services' ? <ServicesDropdown mobile onNavigate={() => setShowMenu(false)} /> : item.name === 'Products' ? <ProductsDropdown onNavigate={() => setShowMenu(false)} /> : <Link 
                                href={item.path} 
                                className='flex items-center min-h-11 px-3 py-2 rounded hover:bg-white/10 hover:text-orange-200 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white'
                                onClick={() => setShowMenu(false)}
                                >
                                    {item?.name}
                                </Link>}
                            </li>
                        ))
                    }
                </ul>

            </div>
        </div>
    )
}

export default MobMenu
