// Craveship product content, shared by every products-page layout.
// Text is taken from the product's own website (used with the owner's permission).
// Links to that website, its demo, WhatsApp and YouTube are intentionally left out:
// every call to action goes to Vaforus instead.

const IMG = '/images/products/craveship'

export const craveship = {
    name: 'Craveship',
    logo: `${IMG}/logo.svg`,
    icon: `${IMG}/icon.svg`,
    mascot: `${IMG}/bitey.svg`,
    // Shown beside the website screens, where the assistant first appears.
    assistant: { name: 'Meet Bitey', text: "The AI ordering assistant, in the customer's own language." },
    heroBanner: `${IMG}/hero-banner.jpg`,
    // Demo video in the hero. uploadDate and duration (ISO 8601) feed the VideoObject schema.
    video: {
        youtubeId: 'dEx1Bi7k-v0',
        title: 'Launch Your Own Food Delivery App in 7 Days | Craveship White-Label Platform Demo',
        description: 'A walkthrough of the Craveship food delivery system: the ordering website, admin console, and the customer, store and rider apps working together on one order.',
        uploadDate: '2026-12-08T07:02:35-08:00',
        duration: 'PT1M35S',
    },
    ogImage: `${IMG}/og-image.jpg`,
    appIcons: [`${IMG}/icon-teal.webp`, `${IMG}/icon-cyan.webp`, `${IMG}/icon-dark.webp`],

    // SEO
    path: '/products/food-delivery-system',
    seoTitle: 'Food Delivery System to Start Your Own Delivery Business | Vaforus',
    seoDescription: 'Start your own food delivery system with Vaforus. Get a customizable food delivery platform with customer apps, vendor management, rider management, and powerful admin controls.',

    eyebrow: 'White-label food delivery platform',
    // H1 as given in the SEO brief; the accent part renders in orange.
    title: 'Launch your own food delivery system',
    titleAccent: 'with a fully customizable delivery software.',
    // Main button on the products page; plan buttons keep their own labels.
    ctaLabel: 'Book a Free Demo',
    intro: 'Craveship is a complete, ready-made food delivery system: an ordering website, an admin console and three mobile apps, all under your name, your colours and your domain. Everything a food delivery business needs to take its first order.',

    // Count-up numbers: `value` animates, `prefix`/`suffix` stay fixed.
    stats: [
        { value: 1, suffix: '×', label: 'one-time price, no monthly fee to us' },
        { value: 3, label: 'mobile apps for iPhone and Android' },
        { prefix: '~$', value: 15, label: 'a month for hosting on your own server' },
    ],

    // One order told through every app, shown right after the hero.
    journeyIntro: {
        eyebrow: 'One order, start to finish',
        title: 'Follow a single order through the food delivery system',
        text: 'Five moments, four people, one connected food delivery platform. This is what your food delivery business runs on every day.',
    },
    journey: [
        { who: 'Customer app', title: 'The customer orders', text: 'They pick a store near them, build the order on the website or the app, and pay by card or cash.', device: 'phone', src: `${IMG}/app-cart.webp`, alt: 'The cart in the customer app' },
        { who: 'Store app', title: 'The restaurant says yes', text: 'The order rings out loud in the store app. Staff pick a ready time and accept it in one tap.', device: 'phone', src: `${IMG}/store-new-order.webp`, alt: 'A new order ringing in the store app' },
        { who: 'Rider app', title: 'A rider takes it to the door', text: 'A nearby rider gets an offer with the pay and the distance, then follows the route step by step.', device: 'phone', src: `${IMG}/rider-route.webp`, alt: 'The route to the customer in the rider app' },
        { who: 'Customer app', title: 'The customer watches it arrive', text: 'Every step shows live, with the time the order will reach them. No calls asking where it is.', device: 'phone', src: `${IMG}/app-tracking.webp`, alt: 'A live order in the customer app' },
        { who: 'Admin console', title: 'You see where every dollar went', text: 'The admin console of your food delivery software shows what customers paid, what each store earned and what your platform kept.', device: 'desktop', src: `${IMG}/admin-earnings.webp`, alt: 'Earnings by day in the admin console' },
    ],

    productsIntro: {
        eyebrow: 'What you get',
        title: 'Everything your food delivery business needs, already built',
        text: 'Five products that share one brain, so your food delivery system works as one from day one. Nothing to stitch together, nothing to wait for.',
    },
    products: [
        { key: 'web', heading: 'Food Ordering Website', audience: 'For customers', title: 'Ordering website', text: 'The front door of your food delivery platform. Customers find a store, build their order and follow it all the way to the door.', icon: 'globe' },
        { key: 'admin', heading: 'Delivery Admin Dashboard', audience: 'For your team', title: 'Admin console', text: 'The control room of your food delivery system. Vendor management, rider management, orders, payouts and support in one calm place.', icon: 'chart' },
        { key: 'app', heading: 'White-Label Food Delivery App for Customers', audience: 'iOS · Android', title: 'Customer app', text: 'A white-label food delivery app published under your own brand, with the same smooth ordering on iPhone and Android and live order tracking.', icon: 'phone' },
        { key: 'store', heading: 'Restaurant Store App', audience: 'iOS · Android', title: 'Store app', text: 'Restaurants get their own side of the food delivery app software. New orders ring out loud. Accept, prepare and hand over in a few taps.', icon: 'store' },
        { key: 'rider', heading: 'Delivery Rider App', audience: 'iOS · Android', title: 'Rider app', text: 'Delivery offers, the route on a map and proof at the door, connected live to the rest of the food delivery system.', icon: 'bike' },
    ],

    screensIntro: {
        eyebrow: 'See it working',
        title: 'Real screens from the working product',
        text: 'No mock-ups. What you see here is what your customers and your team will use.',
    },
    // `device`: 'desktop' (1920x1200) or 'phone' (640x1387).
    screens: [
        {
            key: 'web', label: 'Website', device: 'desktop', items: [
                { label: 'Home', src: `${IMG}/web-home-dark.webp`, alt: "The ordering website's home page", caption: 'The home page greets by the time of day, follows a live order and offers past orders again in one tap.' },
                { label: 'Search', src: `${IMG}/web-search.webp`, alt: 'Search results for dishes and stores', caption: "One search finds dishes and stores that deliver to the customer's address, with filters for price and offers." },
                { label: 'Store page', src: `${IMG}/web-store.webp`, alt: "A store's menu on the ordering website", caption: "A store's menu with photos, popular dishes and the choice of delivery or pickup." },
                { label: 'Cart', src: `${IMG}/web-bag.webp`, alt: "The customer's bag before checkout", caption: 'The bag shows every cost before checkout and suggests what goes well with the order.' },
                { label: 'Checkout', src: `${IMG}/web-checkout.webp`, alt: 'The checkout page', caption: 'Delivery or pickup, now or later, a tip and a promo code, all on one clear page.' },
                { label: 'Order tracking', src: `${IMG}/web-tracking.webp`, alt: 'A live order being followed', caption: 'After ordering, the customer follows each step live, with the time it will be ready.' },
                { label: 'AI assistant', src: `${IMG}/web-assistant.webp`, alt: 'The assistant suggesting dishes', caption: 'Customers ask in their own words. The assistant finds real dishes nearby and orders only after they confirm.' },
            ],
        },
        {
            key: 'admin', label: 'Admin console', device: 'desktop', items: [
                { label: 'Dashboard', src: `${IMG}/admin-dashboard-dark.webp`, alt: "A vendor's dashboard", caption: "A vendor sees orders, sales, the busiest hours and each store's numbers at a glance." },
                { label: 'Stores', src: `${IMG}/admin-stores.webp`, alt: 'The stores list in the admin console', caption: 'Every store with its status, orders, sales and rating. Approve, pause or open one in a tap.' },
                { label: 'Store page', src: `${IMG}/admin-store-page.webp`, alt: "One store's page in the admin console", caption: "One store's hours, numbers and go-live checklist, so nothing is missed before it opens." },
                { label: 'Earnings', src: `${IMG}/admin-earnings.webp`, alt: 'Earnings by day in the admin console', caption: 'What customers paid, what stores earned and what the platform kept, day by day.' },
                { label: 'Delivery partners', src: `${IMG}/admin-delivery-partner.webp`, alt: 'A delivery partner in the admin console', caption: 'Each delivery partner with its connection, pricing and mode, set per market.' },
            ],
        },
        {
            key: 'app', label: 'Customer app', device: 'phone', items: [
                { label: 'Home', src: `${IMG}/app-home.webp`, alt: "The customer app's home screen", caption: 'The app opens on the stores near the customer, with a live order always one tap away.' },
                { label: 'Cart', src: `${IMG}/app-cart.webp`, alt: 'The cart in the app', caption: 'The cart keeps the order clear: dishes, extras and the total, ready for checkout.' },
                { label: 'Order tracking', src: `${IMG}/app-tracking.webp`, alt: 'A live order in the app', caption: 'Each step of the order, with the expected time, on one calm screen.' },
                { label: 'AI assistant', src: `${IMG}/app-assistant.webp`, alt: 'The assistant in the app', caption: 'The same assistant in the app, by typing or by voice.' },
            ],
        },
        {
            key: 'store', label: 'Store app', device: 'phone', items: [
                { label: 'New order', src: `${IMG}/store-new-order.webp`, alt: 'A new order ringing in the store app', caption: 'A new order rings out loud with a countdown. Pick the ready time and accept in one tap.' },
                { label: 'Orders', src: `${IMG}/store-orders.webp`, alt: 'Orders being cooked in the store app', caption: 'Every order by stage: new, cooking, ready and out, each with its own clock.' },
                { label: 'Order details', src: `${IMG}/store-order-details.webp`, alt: 'One order in the store app', caption: 'One order in full: the dishes, the customer and when it must be ready.' },
                { label: 'Stock', src: `${IMG}/store-stock.webp`, alt: 'Dishes switched on and off in the store app', caption: 'Sold out? Switch a dish off and it leaves the menu at once.' },
            ],
        },
        {
            key: 'rider', label: 'Rider app', device: 'phone', items: [
                { label: 'Delivery offer', src: `${IMG}/rider-offer.webp`, alt: 'A delivery offer in the rider app', caption: 'An offer shows the pay, the store and the distance, and waits a few seconds for a yes.' },
                { label: 'Jobs', src: `${IMG}/rider-jobs.webp`, alt: 'The rider app with two jobs', caption: 'Riders go online when they want to work and see their jobs in one list.' },
                { label: 'Route', src: `${IMG}/rider-route.webp`, alt: 'The route to the customer in the rider app', caption: 'The route on a map, step by step: store, pick up, customer, hand over.' },
            ],
        },
    ],

    themes: {
        eyebrow: 'Light and dark',
        title: 'Beautiful by day, calm by night',
        text: 'Every screen of the food delivery software comes in both. Customers and staff pick what suits their eyes, or let it follow their device.',
        points: [
            'Both modes are designed with the same care, not one inverted from the other.',
            'Your brand colours adapt to each mode on their own.',
            'Website, console and all three apps: everywhere.',
        ],
        pairs: [
            { label: 'Website', light: `${IMG}/web-home-light.webp`, dark: `${IMG}/web-home-dark.webp`, altLight: 'The website in light mode', altDark: 'The website in dark mode' },
            { label: 'Admin console', light: `${IMG}/admin-dashboard-light.webp`, dark: `${IMG}/admin-dashboard-dark.webp`, altLight: 'The admin console in light mode', altDark: 'The admin console in dark mode' },
        ],
    },

    featuresIntro: {
        eyebrow: 'Features',
        title: 'The hard parts are already done',
        text: 'Years of delivery know-how, built into the food delivery app software from the first day.',
    },
    features: [
        { title: 'Many cities, many currencies', text: 'Run each city as its own market, with its own currency, fees and delivery zones.', icon: 'globe' },
        { title: 'Three languages', text: 'English, Spanish and Arabic out of the box, with a full right-to-left layout.', icon: 'lang' },
        { title: 'Cards and cash', text: 'Card payments through Stripe and cash on delivery. Store earnings and payouts are tracked for you.', icon: 'card' },
        { title: 'Your riders or a partner', text: 'Use your own couriers, or hand deliveries to a partner such as Uber Direct.', icon: 'bike' },
        { title: 'Promotions and rewards', text: 'Coupons, offers, reward points and a paid membership plan to bring customers back.', icon: 'gift' },
        { title: 'Vendors with many branches', text: 'One business can run several stores, each with its own menu, hours and sales.', icon: 'store' },
        { title: 'Reports and exports', text: 'Sales, orders and payouts for any dates, to read on screen or download as Excel and CSV.', icon: 'chart' },
        { title: 'Team roles and security', text: 'Give each person only what they need. Two-step sign-in and a full history of changes.', icon: 'shield' },
    ],

    howIntro: { eyebrow: 'How it works', title: 'From first chat to first order' },
    steps: [
        { title: 'See it on a call', text: 'We walk you through the food delivery app software as a customer, a store, a rider and the owner, and answer your questions.' },
        { title: 'We make it yours', text: 'Your name, logo, colours, domain, cities and payment account, set up in your food delivery system on your own server.' },
        { title: 'You launch', text: 'Your food delivery business goes live and the orders start. We stay with you through the first weeks.' },
    ],

    pricingIntro: {
        eyebrow: 'Pricing',
        title: 'Pay once. Keep everything you earn.',
        text: 'One-time pricing for the complete food delivery software. Choose the plan that matches how you want to launch.',
        note: 'Prices in US dollars. Hosting for your food delivery software is paid to your own provider, and the app store accounts are in your name.',
    },
    plans: [
        { name: 'Launch', tagline: 'Start taking orders on the web.', price: '$1,490', period: 'one time', cta: 'Start with Launch', items: ['Ordering website under your brand', 'Admin console for your team', 'Your domain, logo and colours', 'Card and cash payments set up', 'Installed on your own server', '30 days of support'] },
        { name: 'Growth', tagline: 'The whole business, apps included.', price: '$2,990', period: 'one time', cta: 'Choose Growth', popular: true, items: ['Everything in Launch', 'White-label food delivery app for iPhone and Android', 'Store app for your restaurants', 'Rider app for your couriers', 'Help publishing to the app stores', '60 days of support'] },
        { name: 'Own it', tagline: 'For teams that want the code.', price: "Let's talk", period: '', cta: 'Talk to us', items: ['Everything in Growth', 'The full source code', 'Features built for your business', 'Several countries or brands', 'Priority support'] },
    ],

    // Written as short, direct answers so search and AI answer engines can quote them.
    faqs: [
        { question: 'What is a food delivery system?', answer: 'A food delivery system is the software a delivery business runs on: an ordering website and app for customers, an app for restaurants, an app for riders and an admin console that connects them. Craveship is a complete food delivery system that you launch under your own brand.' },
        { question: 'What is a white-label food delivery app?', answer: 'A white-label food delivery app is a ready-made app that you publish under your own name, logo and colours instead of building one from scratch. In Craveship, the customer, store and rider apps are all white-label and part of the same food delivery platform.' },
        { question: 'How is this different from building food delivery app software from scratch?', answer: 'Building food delivery app software from scratch usually means months of design, development and testing. Craveship is already built and working, so the work is setting it up for your brand, cities and payments rather than writing it.' },
        { question: 'Can the food delivery software carry my own name and design?', answer: 'Yes. The name, logo, colours and domain are yours, and you can change them from the admin console without touching code.' },
        { question: 'Do you take a commission on my orders?', answer: 'No. You pay once for the food delivery software. What your stores earn stays between you and them.' },
        { question: 'Where does the food delivery platform run, and who owns the data?', answer: 'On your own server, so the customers and the data are yours. A small launch runs on one server, and a large one can move to managed cloud services without changing the product.' },
        { question: 'What do I need to start a food delivery business with Craveship?', answer: 'A domain and a server. For card payments, a Stripe account; cash on delivery works without one. For the apps, your own Apple and Google developer accounts. We help with each step.' },
        { question: 'Can you add a feature to the food delivery system?', answer: 'Yes. Tell us what your food delivery business needs and we will give you a price for it.' },
    ],

    cta: {
        title: 'Ready to launch your own food delivery system?',
        text: 'Tell us about your city and your plans, and we will show you the food delivery platform working under your brand. We usually reply within a day.',
    },
}

// Products shown on the products page. Add new products here.
const products = [craveship]
export default products
