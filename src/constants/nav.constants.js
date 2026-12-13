const navLinks = [
    {
        id : 1 ,
        name : 'About Us' ,
        path : '/about-us' ,
        group : 'company' ,
        description : 'Our story and the people behind Vaforus'
    } ,
    {
        id : 2 ,
        name : 'Services' ,
        path : '/#services'
    } ,
    {
        id : 7 ,
        name : 'Products' ,
        path : '/products/food-delivery-system'
    } ,
    {
        id : 3 ,
        name : 'Portfolio' ,
        path : '/#portfolio' ,
        group : 'company' ,
        description : 'Selected projects we have delivered'
    } ,
    {
        id : 4 ,
        name : 'Blogs' ,
        path : '/blogs'
    } ,
    {
        id : 5 ,
        name : 'Locations' ,
        path : '/locations' ,
        group : 'company' ,
        description : 'Where we are based and who we serve'
    } ,
    {
        id : 6 ,
        name : 'Contact Us' ,
        path : '/contact' ,
        group : 'primary' ,
        description : 'Send us a message, we reply within 24 hours'
    } ,
]

// Desktop navbar folds About Us, Portfolio and Locations into "Company"; Contact Us stays directly visible.
export const companyLinks = navLinks.filter(link => link.group === 'company')

// Desktop navbar shows these under a "Products" hover dropdown. Add new products here.
export const productLinks = [
    {
        name : 'Craveship' ,
        // Footer link text: the page's main keyword, which also helps search.
        label : 'Food Delivery System' ,
        path : '/products/food-delivery-system' ,
        description : 'Food delivery system: website, admin and apps' ,
        icon : '/images/products/craveship/icon.svg'
    } ,
]

export default navLinks;
