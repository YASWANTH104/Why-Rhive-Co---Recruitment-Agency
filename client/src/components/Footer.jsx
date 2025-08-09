

const Footer = () => {
    return (
        <footer className="bg-black text-white px-4 sm:px-8 md:px-16 lg:pl-40 py-12 md:py-20 text-pretty">
            <div className="mx-auto grid grid-cols-1 md:grid-cols-4 lg:grid-cols-12 gap-10 md:gap-8 lg:gap-4">
                {/* Logo and Mission */}
                <div className="col-span-1 md:col-span-4 lg:col-span-3 flex flex-col items-start">
                    <img src='https://uploads-ssl.webflow.com/608e9cc36cbcc089f0998643/648175fc7332de3fb931061a_intervue.svg' alt="logo" className="w-28 sm:w-32 md:w-36 lg:w-32" />
                    <h1 className="text-yellow-500 font-normal text-lg sm:text-xl md:text-2xl mt-6 sm:mt-8 md:mt-10 text-left">On a mission to change how the world interviews forever</h1>
                </div>
                {/* Footer Columns */}
                <div className="col-span-1 md:col-span-8 lg:col-span-9 w-full flex flex-col items-start">
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 w-full">
                        {/* Products */}
                        <div className="flex flex-col items-start text-left">
                            <h1 className="font-semibold text-base sm:text-lg md:text-2xl mb-3 md:mb-5">Products</h1>
                            <ul className="text-white-50 grid gap-y-2 md:gap-y-4 text-xs sm:text-sm w-3/4">
                                <li>Outsource tech interviews</li>
                                <li>Practice mock interviews</li>
                            </ul>
                        </div>
                        {/* Solutions */}
                        <div className="flex flex-col items-start text-left">
                            <h1 className="font-semibold text-base sm:text-lg md:text-2xl mb-3 md:mb-5">Solutions</h1>
                            <ul className="text-white-50 grid gap-y-2 md:gap-y-4 text-xs sm:text-sm w-3/4">
                                <li>Product Enterprises</li>
                                <li>IT Services</li>
                                <li>IT Staffing</li>
                                <li>Startups</li>
                                <li>Universities/Colleges</li>
                            </ul>
                        </div>
                        {/* Resources */}
                        <div className="flex flex-col items-start text-left">
                            <h1 className="font-semibold text-base sm:text-lg md:text-2xl mb-3 md:mb-5">Resources</h1>
                            <ul className="text-white-50 grid gap-y-2 md:gap-y-4 text-xs sm:text-sm w-3/4">
                                <li>Blog</li>
                                <li>Case Studies</li>
                                <li>Ebooks</li>
                                <li>Whitepapers</li>
                                <li>Sitemap</li>
                            </ul>
                        </div>
                        {/* Company */}
                        <div className="flex flex-col items-start text-left">
                            <h1 className="font-semibold text-base sm:text-lg md:text-2xl mb-3 md:mb-5">Company</h1>
                            <ul className="text-white-50 grid gap-y-2 md:gap-y-4 text-xs sm:text-sm w-3/4">
                                <li>Why Intervue?</li>
                                <li>Pricing</li>
                                <li>Contact Us</li>
                            </ul>
                        </div>
                        {/* Compare */}
                        <div className="flex flex-col items-start text-left">
                            <h1 className="font-semibold text-base sm:text-lg md:text-2xl mb-3 md:mb-5">Compare</h1>
                            <ul className="text-white-50 grid gap-y-2 md:gap-y-4 text-xs sm:text-sm w-3/4">
                                <li>Vs Karat</li>
                                <li>Vs Incruiter</li>
                                <li>Vs Interviewvector</li>
                                <li>Vs Barraiser</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
            <h1 className="text-start mt-10 text-4xl font-normal">Follow us</h1>
            <div>
                
            </div>
        </footer>
    );
};

export default Footer;