// 24px line icons used on the products page.
const paths = {
    globe: <><circle cx='12' cy='12' r='9' /><path d='M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18' /></>,
    chart: <><path d='M4 20V10M10 20V4M16 20v-7M22 20H2' /></>,
    phone: <><rect x='6' y='2' width='12' height='20' rx='3' /><path d='M10 5h4M11 19h2' /></>,
    store: <><path d='M4 9l1.5-5h13L20 9M4 9h16v2a3 3 0 0 1-5.3 2 3 3 0 0 1-5.4 0A3 3 0 0 1 4 11V9ZM5 13v7h14v-7M10 20v-4h4v4' /></>,
    bike: <><circle cx='5.5' cy='17' r='3.5' /><circle cx='18.5' cy='17' r='3.5' /><path d='M5.5 17 9 9h5l4.5 8M9 9 7.5 6H5M14 9l-2.5 8' /></>,
    lang: <><path d='M4 5h9M8.5 3v2M6 5c1 4 3.5 7 6.5 8.5M11 5c-1 4-3.5 7-6.5 8.5M13 21l4.5-10L22 21M14.5 18h6' /></>,
    card: <><rect x='2.5' y='5' width='19' height='14' rx='2.5' /><path d='M2.5 10h19M6 15h4' /></>,
    pin: <><path d='M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z' /><circle cx='12' cy='9.5' r='2.5' /></>,
    gift: <><rect x='3' y='8' width='18' height='5' rx='1' /><path d='M5 13v8h14v-8M12 8v13M12 8S10.5 3 8 4s.5 4 4 4ZM12 8s1.5-5 4-4-.5 4-4 4Z' /></>,
    spark: <><path d='M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z' /><path d='M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z' /></>,
    shield: <><path d='M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6l8-3Z' /><path d='m9 12 2 2 4-4' /></>,
    clock: <><circle cx='12' cy='12' r='9' /><path d='M12 7v5l3 2' /></>,
    moon: <><path d='M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z' /></>,
    check: <><path d='m5 12 5 5 9-10' /></>,
}

export default function ProductIcon({ name, className = 'w-6 h-6' }) {
    return (
        <svg aria-hidden='true' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round' strokeLinejoin='round' className={className}>
            {paths[name]}
        </svg>
    )
}
