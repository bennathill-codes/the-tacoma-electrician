import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
    Zap,
    Shield,
    Wrench,
    Check,
    ChevronDown,
    Star,
    Phone,
    Mail,
    MapPin,
    Clock,
    Calculator,
    AlertTriangle,
    Menu,
    X,
    Award,
    ArrowRight,
    Sparkles,
    Sliders,
    ShieldAlert
} from 'lucide-react';
import heroBg from './assets/electrician-hero.webp';
import bioImg from './assets/tacoma-electrician.webp';


// Curated high-quality Unsplash image URLs
const HERO_BG = heroBg; // Electrician working
const BIO_IMG = bioImg; // Brien Briggs / Tacoma Electrician
const CTA_BG = "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1600&q=80"; // Tech/detail lighting

export default function App() {
    // Navigation states
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    // FAQ Accordion State
    const [openFAQIndex, setOpenFAQIndex] = useState<number | null>(0);

    // Form states
    const [bookingForm, setBookingForm] = useState({
        name: '',
        email: '',
        phone: '',
        service: 'Troubleshooting',
        message: '',
        squareFootage: '',
        hours: ''
    });
    const [isSuccess, setIsSuccess] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    // Interactive Calculator State
    const [calcService, setCalcService] = useState<'troubleshooting' | 'remodel' | 'new_construction'>('troubleshooting');
    const [calcInput, setCalcInput] = useState<number>(1); // Hours or Sq Ft
    const [calcCommercial, setCalcCommercial] = useState<boolean>(false);

    const calculateEstimate = () => {
        if (calcService === 'troubleshooting') {
            const base = calcCommercial ? 250 : 200;
            const additional = calcCommercial ? 200 : 150;
            if (calcInput <= 1) return base;
            return base + (calcInput - 1) * additional;
        } else if (calcService === 'remodel') {
            const rateMin = 14;
            const rateMax = 20;
            const minBid = 9000;
            const rawMin = calcInput * rateMin;
            const rawMax = calcInput * rateMax;
            const finalMin = Math.max(rawMin, minBid);
            const finalMax = Math.max(rawMax, minBid);
            return { min: finalMin, max: finalMax, isMinApplied: rawMin < minBid };
        } else {
            // New Construction
            return { min: calcInput * 10, max: calcInput * 14 };
        }
    };

    const handleBookingSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            setIsSuccess(true);
            setBookingForm({
                name: '',
                email: '',
                phone: '',
                service: 'Troubleshooting',
                message: '',
                squareFootage: '',
                hours: ''
            });
        }, 1200);
    };

    const serviceCategories = [
        {
            id: "large-scale-construction",
            title: "Construction & Installations",
            desc: "Major, structural electrical work for new properties or significant structural layout changes. We ensure clean blueprints, code-perfect wiring, and timely completion.",
            features: ["New Construction", "Tenant Improvements", "Complete Rewire"]
        },
        {
            id: "renovations-upgrades",
            title: "Renovations & Upgrades",
            desc: "Modifying, expanding, or modernizing existing electrical infrastructure to safely handle modern demands, additions, or service modifications.",
            features: ["Remodel/Addition", "Service Upgrade/Panel Change", "Whole-Home Surge Protection"]
        },
        {
            id: "maintenance-safety",
            title: "Maintenance, Safety, & Diagnostics",
            desc: "Focused on identifying underlying hazards, ensuring safety compliance, and resolving immediate electrical issues or emergency malfunctions.",
            features: ["Troubleshooting and Repair", "Knob & Tube Inspection", "Thermal Safety Scanning"]
        },
        {
            id: "modern-comfort",
            title: "Modern Comfort & Specialized Solutions",
            desc: "Targeted electrical installations designed to enhance the style, convenience, efficiency, and day-to-day comfort of your living space.",
            features: ["Lighting Solutions", "Heating Solutions", "Smart Home Integration"]
        },
        {
            id: "high-power-eco",
            title: "High-Power & Eco-Friendly Additions",
            desc: "Dedicated heavy-duty circuits designed for high-demand, green energy technologies and modern outdoor amenities.",
            features: ["EV Chargers", "Hot Tubs", "Generator Interlock Kits"]
        }
    ];

    const faqs = [
        {
            question: "Why should I upgrade my electrical panel?",
            answer: "Older panels (especially Zinsco, Federal Pacific, or Challenger) are known fire hazards that fail to trip under overload conditions. A modern panel upgrade ensures your home handles current appliances safely, supports EV charging, and adds essential Arc-Fault (AFCI) and Ground-Fault (GFCI) safety breakers required by current WA state code."
        },
        {
            question: "What is your hourly rate for troubleshooting?",
            answer: "We offer completely transparent pricing. For residential troubleshooting, it is $200 for the first hour and $150 for each additional hour. For commercial diagnostics, it is $250 for the first hour and $200 for each additional hour. These flat-rate diagnostic fees keep estimates predictable."
        },
        {
            question: "Do you specialize in knob and tube wiring replacement?",
            answer: "Yes. Many of our local Pacific Northwest city homes still contain knob & tube wiring, which is a significant safety hazard and prevents you from getting homeowner's insurance. We specialize in surgical, low-damage rewires that protect your home's historic plaster and brickwork."
        },
        {
            question: "Are you licensed, bonded, and insured?",
            answer: "Absolutely. We are fully licensed, bonded, and insured in Washington State. Our WA State License #: TACOMTE815NB is actively registered, guaranteeing that all work matches or exceeds state and local building codes."
        },
        {
            question: "How long does a full home rewire take?",
            answer: "A standard residential rewire takes anywhere from 5 to 10 working days, depending on the square footage, building materials (like plaster walls), and accessibility. We utilize specialized tools to route wires with minimal drywall damage, restoring electrical integrity quickly and cleanly."
        }
    ];

    const reviews = [
        {
            title: "Brien is a true master craftsman. Absolute perfection.",
            text: "We had Brien rewire our entire 1920s brick home in Tacoma. He managed to replace all the active knob and tube wiring with barely any drywall cuts. His cleanup was immaculate—he swept and vacuumed at the end of every single day. The new custom dimmable lighting makes our living room feel like a high-end gallery.",
            author: "Julian & Clara M.",
            location: "Tacoma, WA"
        },
        {
            title: "Transparent pricing and incredibly fast response.",
            text: "Our panel started making a buzzing sound on a Friday night. I called City Home Electrician, and Brien explained the troubleshooting fees clearly upfront. He arrived promptly, diagnosed a failing main breaker, and had it swapped and verified within an hour. Excellent communication, very trustworthy.",
            author: "Marcus T.",
            location: "North End, WA"
        },
        {
            title: "Exceptional smart home installation and panel cleanup.",
            text: "We upgraded to a smart panel and added an EV charger in our garage. Brien did an incredibly clean job routing the conduits and organizing the panel box—it looks like a work of art. Everything is labeled perfectly and connects seamlessly to our home automation setup. Highly recommend!",
            author: "Marie L.",
            location: "West Seattle, WA"
        }
    ];

    const scrollToSection = (id: string) => {
        const el = document.getElementById(id);
        if (el) {
            const navbarHeight = 96; // h-24 is 96px
            const elementPosition = el.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.scrollY - navbarHeight;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
        setMobileMenuOpen(false);
    };

    return (
        <div className="min-h-screen bg-white text-charcoal-900 selection:bg-copper-500 selection:text-white antialiased font-sans">

            {/* HEADER / NAVIGATION */}
            <header className="sticky top-0 z-50 w-full bg-charcoal-950/90 backdrop-blur-md border-b border-charcoal-800 transition-colors duration-300">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-24">

                        {/* Logo */}
                        <div className="flex items-center gap-3 cursor-pointer shrink-0" onClick={() => scrollToSection('hero')}>
                            <div className="flex flex-col">
                                <span className="font-serif text-xl lg:text-2xl font-bold text-white tracking-wide uppercase">
                                    The Tacoma <span className="text-copper-500">Electrician</span>
                                </span>
                                <span className="text-[10px] text-charcoal-100/60 uppercase tracking-widest -mt-1">
                                    Brien Briggs • Lic# TACOMTE815NB
                                </span>
                            </div>
                        </div>

                        {/* Desktop Navigation Links */}
                        <nav className="hidden lg:flex flex-1 justify-between items-center mx-6 xl:mx-10">
                            <button onClick={() => scrollToSection('craftsmanship')} className="text-base font-semibold text-charcoal-100 hover:text-copper-400 transition-colors uppercase tracking-wider">
                                Craftsmanship
                            </button>
                            <button onClick={() => scrollToSection('services')} className="text-base font-semibold text-charcoal-100 hover:text-copper-400 transition-colors uppercase tracking-wider">
                                Services
                            </button>
                            <button onClick={() => scrollToSection('pricing')} className="text-base font-semibold text-charcoal-100 hover:text-copper-400 transition-colors uppercase tracking-wider">
                                Rates
                            </button>
                            <button onClick={() => scrollToSection('reviews')} className="text-base font-semibold text-charcoal-100 hover:text-copper-400 transition-colors uppercase tracking-wider">
                                Reviews
                            </button>
                            <button onClick={() => scrollToSection('emergency')} className="text-base font-semibold text-copper-400 hover:text-copper-300 transition-colors uppercase tracking-wider flex items-center gap-1.5 font-bold">
                                <AlertTriangle className="w-4.5 h-4.5 animate-pulse" />
                                Emergency
                            </button>
                        </nav>

                        {/* Desktop Booking CTA */}
                        <div className="hidden lg:flex items-center shrink-0">
                            <button
                                onClick={() => scrollToSection('booking')}
                                className="bg-leather-600 hover:bg-leather-700 active:bg-leather-700 text-white px-6 py-3 rounded border border-copper-500/20 shadow-[0_4px_14px_rgba(140,90,48,0.3)] transition-all font-bold tracking-wide uppercase text-sm hover:scale-[1.02]"
                            >
                                Book Consultation
                            </button>
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="lg:hidden flex items-center">
                            <button
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                className="text-white hover:text-copper-400 focus:outline-none transition-colors"
                                aria-label="Toggle menu"
                            >
                                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                            </button>
                        </div>

                    </div>
                </div>

                {/* Mobile Navigation Drawer */}
                <AnimatePresence>
                    {mobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="lg:hidden bg-charcoal-950 border-t border-charcoal-800"
                        >
                            <div className="px-4 pt-4 pb-6 space-y-4">
                                <button
                                    onClick={() => scrollToSection('craftsmanship')}
                                    className="block w-full text-left py-2 text-base font-medium text-charcoal-100 hover:text-copper-400 transition-colors uppercase tracking-wider"
                                >
                                    Our Craftsmanship
                                </button>
                                <button
                                    onClick={() => scrollToSection('services')}
                                    className="block w-full text-left py-2 text-base font-medium text-charcoal-100 hover:text-copper-400 transition-colors uppercase tracking-wider"
                                >
                                    Services
                                </button>
                                <button
                                    onClick={() => scrollToSection('pricing')}
                                    className="block w-full text-left py-2 text-base font-medium text-charcoal-100 hover:text-copper-400 transition-colors uppercase tracking-wider"
                                >
                                    Rates & Estimator
                                </button>
                                <button
                                    onClick={() => scrollToSection('reviews')}
                                    className="block w-full text-left py-2 text-base font-medium text-charcoal-100 hover:text-copper-400 transition-colors uppercase tracking-wider"
                                >
                                    Reviews
                                </button>
                                <button
                                    onClick={() => scrollToSection('emergency')}
                                    className="block w-full text-left py-2 text-base font-bold text-copper-400 hover:text-copper-300 transition-colors uppercase tracking-wider"
                                >
                                    ⚡ Emergency Contact
                                </button>
                                <button
                                    onClick={() => scrollToSection('booking')}
                                    className="w-full bg-leather-600 hover:bg-leather-700 text-white py-3 rounded text-center font-bold tracking-wide uppercase text-sm block"
                                >
                                    Book Inspection
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </header>

            {/* HERO SECTION */}
            <section id="hero" className="relative min-h-[calc(100vh-6rem)] bg-charcoal-950 flex items-center overflow-hidden">
                {/* Background Image & Espresso Gradient Overlay */}
                <div className="absolute inset-0 z-0">
                    <img
                        src={HERO_BG}
                        alt="Professional residential electrician meticulously inspecting home panel"
                        className="w-full h-full object-cover opacity-50 filter grayscale-[10%] scale-105"
                        loading="eager"
                    />
                    {/* Espresso Gradient: blends deep copper/espresso tones with the dark canvas */}
                    <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950 via-espresso-950/50 to-transparent"></div>
                    <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-charcoal-950 to-transparent"></div>
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 w-full">
                    <div className="grid lg:grid-cols-12 gap-12 items-center">

                        {/* Left Content */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="lg:col-span-7 flex flex-col items-start"
                        >
                            {/* Stamped badge */}
                            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded bg-copper-500/10 border border-copper-500/30 text-copper-400 text-xs font-semibold uppercase tracking-widest mb-6">
                                <span>Local - Professional - Quality</span>
                            </div>

                            {/* Bold Authoritative Headline */}
                            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-[1.1] mb-6 tracking-tight">
                                Electrical Services. <br />
                                <span className="md:text-5xl text-copper-400 filter drop-shadow-[0_2px_10px_rgba(212,122,60,0.2)]">
                                    From Consultation to Final Inspection.
                                </span>
                            </h1>

                            {/* Authoritative Subheadline */}
                            <p className="text-xl text-slate-200 mb-8 leading-relaxed max-w-2xl font-light">
                                Your local Tacoma electrician. Specializing in smart panel systems, custom lighting design, historic knob & tube replacement, safety audits and more.
                            </p>

                            {/* Glowing CTA Button */}
                            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                                <button
                                    onClick={() => scrollToSection('booking')}
                                    className="bg-copper-500 hover:bg-copper-600 active:bg-copper-600 text-white px-8 py-4 rounded font-bold text-base transition-all shadow-[0_0_20px_rgba(212,122,60,0.4)] hover:shadow-[0_0_30px_rgba(212,122,60,0.6)] hover:-translate-y-0.5 text-center uppercase tracking-wider"
                                >
                                    Schedule A Consultation
                                </button>
                                <button
                                    onClick={() => scrollToSection('services')}
                                    className="bg-charcoal-900/80 hover:bg-charcoal-800 text-white px-8 py-4 rounded font-semibold text-base transition-all border border-charcoal-800 hover:border-charcoal-100/30 text-center uppercase tracking-wider"
                                >
                                    Explore Services
                                </button>
                            </div>

                            {/* Credential Badges */}
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-12 pt-8 border-t border-charcoal-800 w-full">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 rounded bg-charcoal-900 text-copper-400 border border-charcoal-800">
                                        <Award className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-md font-bold text-white">10+ Years</p>
                                        <p className="text-s text-charcoal-100/60">Craftsmanship</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <div className="p-2 rounded bg-charcoal-900 text-copper-400 border border-charcoal-800">
                                        <Shield className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-md font-bold text-white">Licensed & Bonded</p>
                                        <p className="text-s text-charcoal-100/60">Lic. TACOMTE815NB</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3 col-span-2 md:col-span-1">
                                    <div className="p-2 rounded bg-charcoal-900 text-copper-400 border border-charcoal-800">
                                        <Check className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-md font-bold text-white">Pristine Clean</p>
                                        <p className="text-s text-charcoal-100/60">Dust-Free Guarantee</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Right Side Visual Block (Glassmorphism card detailing Tacoma Electrician context) */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="lg:col-span-5 hidden lg:block"
                        >
                            <div className="bg-charcoal-900/60 border border-charcoal-800 p-8 rounded-lg backdrop-blur-md relative overflow-hidden shadow-2xl">
                                {/* Accent line */}
                                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-leather-600 via-copper-500 to-leather-700"></div>

                                <h3 className="font-serif text-3xl text-white font-bold mb-4 flex items-center gap-2">
                                    <Wrench className="w-5 h-5 text-copper-400" />
                                    PNW Master Electrician
                                </h3>
                                <p className="text-md text-charcoal-100/70 mb-6 leading-relaxed">
                                    Owned and operated by local electrician <strong>Brien Briggs</strong>. We bring the highest standards of safety, planning, and clean execution to Tacoma and King County.
                                </p>

                                <div className="space-y-4">
                                    <div className="flex items-start gap-3">
                                        <div className="mt-1 flex-shrink-0 w-2 h-2 rounded-full bg-copper-500"></div>
                                        <p className="text-md text-white">
                                            <strong>Knob & Tube Mitigation:</strong> Safe upgrades keeping historic molding intact.
                                        </p>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <div className="mt-1 flex-shrink-0 w-2 h-2 rounded-full bg-copper-500"></div>
                                        <p className="text-md text-white">
                                            <strong>Smart Living:</strong> Panel changes ready for smart loads, storage, and EV charging.
                                        </p>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <div className="mt-1 flex-shrink-0 w-2 h-2 rounded-full bg-copper-500"></div>
                                        <p className="text-md text-white">
                                            <strong>Pristine Workspace:</strong> Fully vacuumed areas with zero post-work drywall dust.
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-8 pt-6 border-t border-charcoal-800 flex justify-between items-center text-xs text-charcoal-100/40 uppercase tracking-widest font-semibold">
                                    <span>Code Compliant</span>
                                    <span>100% Quality Audited</span>
                                </div>
                            </div>
                        </motion.div>

                    </div>
                </div>
            </section>

            {/* THE PERSONAL TOUCH (Brien Briggs Bio) */}
            <section id="craftsmanship" className="py-20 md:py-28 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">

                        {/* Visual Column: tools, blueprint close up */}
                        <motion.div
                            initial={{ opacity: 0, x: -25 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="relative order-2 lg:order-1"
                        >
                            <div className="relative group">
                                {/* Rugged border outline decoration */}
                                <div className="absolute -inset-3 border border-leather-500/20 rounded-lg -z-10 translate-x-2 translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-300"></div>
                                <img
                                    src={BIO_IMG}
                                    alt="High-end electrical equipment, copper wire spool, and blueprint plans"
                                    className="w-full h-[550px] object-cover rounded-lg shadow-xl"
                                />

                                {/* Float Badge */}
                                <motion.div
                                    animate={{ x: [-4, 4] }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                        repeatType: "reverse",
                                        ease: "easeInOut"
                                    }}
                                    className="absolute -bottom-6 -right-6 bg-charcoal-800 border border-charcoal-900 text-white p-6 rounded shadow-xl hidden md:block"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="bg-copper-500/10 p-3 rounded text-copper-400 border border-copper-500/20">
                                            <Zap className="w-6 h-6 filter drop-shadow-[0_0_6px_rgba(212,122,60,0.4)]" />
                                        </div>
                                        <div>
                                            <p className="text-xs uppercase tracking-widest text-charcoal-100/60 font-semibold">WA State License</p>
                                            <p className="font-mono text-sm font-bold text-white tracking-wide">TACOMTE815NB</p>
                                        </div>
                                    </div>
                                </motion.div>
                            </div>
                        </motion.div>

                        {/* Content Column */}
                        <motion.div
                            initial={{ opacity: 0, x: 25 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="order-1 lg:order-2"
                        >
                            <span className="text-s uppercase tracking-widest text-leather-600 font-bold mb-3 block">
                                Craftsmanship & Values
                            </span>
                            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal-950 mb-6 leading-tight">
                                Who is the The Tacoma Electrician?
                            </h2>

                            <div className="space-y-6 text-charcoal-800 text-base leading-relaxed font-light">
                                <p>
                                    The Tacoma Electrician is a sole-member LLC owned and operated by lifelong electrician, <strong>Brien Briggs</strong>. With over 10+ years of dedicated experience working on premium residential electrical systems all over the Pacific Northwest, Brien is fully experienced in all phases of electrical craft, from structural wiring design to installation, safety diagnostics, and code rectification.
                                </p>

                                <blockquote className="border-l-4 border-copper-500 pl-6 my-6 bg-charcoal-50 py-4 pr-4 italic rounded-r text-charcoal-900 font-medium">
                                    "Our goal at The Tacoma Electrician is to provide you with an outstanding solution to any electrical problem. From first consultation to final walkthrough, we pride ourselves on completing clean, safe and reliable electrical work in a timely manner. "
                                    <span className="block mt-2 text-sm text-leather-600 font-semibold not-italic">— Brien Briggs, Founder</span>
                                </blockquote>

                                <p>
                                    When Brien isn’t pulling copper wire, wiring complex smart panels, or running diagnostic sweeps, he is usually exploring the streets of Tacoma, drinking local espresso, eating Thai food, and spending quality time with his wife Chloe and their two young sons, Silas and Elliot.
                                </p>

                                <p className="font-semibold text-charcoal-950">
                                    Every service includes our Pristine Clean-Up Guarantee—we leave your plaster walls, baseboards, and closets vacuumed and completely dust-free.
                                </p>
                            </div>

                            {/* Small Action buttons */}
                            <div className="flex flex-wrap gap-4 mt-8">
                                <button
                                    onClick={() => scrollToSection('booking')}
                                    className="bg-leather-600 hover:bg-leather-700 text-white px-6 py-3 rounded font-bold transition-all text-sm uppercase tracking-wider"
                                >
                                    Schedule A Walkthrough
                                </button>
                                <a
                                    href="tel:+12535550199"
                                    className="border border-charcoal-800 hover:bg-charcoal-50 text-charcoal-950 px-6 py-3 rounded font-semibold transition-all text-sm flex items-center gap-2 uppercase tracking-wider"
                                >
                                    <Phone className="w-4 h-4" />
                                    Call (253) 555-0199
                                </a>
                            </div>
                        </motion.div>

                    </div>
                </div>
            </section>

            {/* SERVICES SECTION */}
            <section id="services" className="py-20 md:py-28 bg-charcoal-50 border-t border-b border-charcoal-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    {/* Section Header */}
                    <div className="text-center mb-16 max-w-3xl mx-auto">
                        <span className="text-s uppercase tracking-widest text-leather-600 font-bold mb-3 block">
                            Specialty Services
                        </span>
                        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal-950 mb-4 tracking-tight">
                            Our Electrical Solutions
                        </h2>
                        <p className="text-md text-base text-charcoal-800 font-light">
                            We provide clean, safe, and code-compliant electrical work, prioritizing customer communication and meticulous craftsmanship through every phase of the project.
                        </p>
                    </div>

                    {/* Grid Layout of services with high-end craftsman detailing */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {serviceCategories.map((service, index) => (
                            <motion.div
                                key={service.id}
                                initial={{ opacity: 0, y: 15 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                                className="bg-white p-8 rounded-lg border border-charcoal-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group relative overflow-hidden"
                            >
                                {/* Accent corner line */}
                                <div className="absolute top-0 left-0 w-12 h-1 bg-transparent group-hover:bg-copper-500 transition-colors duration-300"></div>
                                <div className="absolute top-0 left-0 w-1 h-12 bg-transparent group-hover:bg-copper-500 transition-colors duration-300"></div>

                                <div>
                                    {/* Icon and title */}
                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="p-3 bg-charcoal-50 text-charcoal-900 rounded group-hover:bg-copper-50 group-hover:text-copper-600 transition-colors duration-300 border border-charcoal-100">
                                            {service.id === "large-scale-construction" && <Sliders className="w-6 h-6" />}
                                            {service.id === "renovations-upgrades" && <Zap className="w-6 h-6" />}
                                            {service.id === "maintenance-safety" && <Shield className="w-6 h-6" />}
                                            {service.id === "modern-comfort" && <Sparkles className="w-6 h-6" />}
                                            {service.id === "high-power-eco" && <Wrench className="w-6 h-6" />}
                                        </div>
                                        <h3 className="font-serif text-lg md:text-xl font-bold text-charcoal-950">
                                            {service.title}
                                        </h3>
                                    </div>

                                    <p className="text-sm text-charcoal-800 leading-relaxed font-light mb-6">
                                        {service.desc}
                                    </p>
                                </div>

                                <div>
                                    <ul className="space-y-2 mb-6 pt-4 border-t border-charcoal-50">
                                        {service.features.map((feat, idx) => (
                                            <li key={idx} className="flex items-center gap-2 text-xs text-charcoal-800 font-medium">
                                                <Check className="w-3.5 h-3.5 text-copper-500" />
                                                <span>{feat}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <button
                                        onClick={() => {
                                            setBookingForm(prev => ({ ...prev, service: service.title }));
                                            scrollToSection('booking');
                                        }}
                                        className="w-full py-2.5 bg-charcoal-50 hover:bg-leather-600 group-hover:bg-leather-600 hover:text-white group-hover:text-white text-charcoal-900 border border-charcoal-100 group-hover:border-leather-600 text-xs font-bold uppercase tracking-wider rounded transition-all duration-300 flex items-center justify-center gap-2"
                                    >
                                        <span>Request Estimate</span>
                                        <ArrowRight className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </motion.div>
                        ))}

                        {/* CTA card: Electrician Callout */}
                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.5 }}
                            className="bg-charcoal-900 text-white p-8 rounded-lg border border-charcoal-800 flex flex-col justify-between relative overflow-hidden group"
                        >
                            <div className="absolute inset-0 z-0">
                                <div className="absolute inset-0 bg-gradient-to-b from-espresso-950 to-charcoal-950 opacity-95"></div>
                            </div>

                            <div className="relative z-10">
                                <span className="text-[10px] uppercase tracking-widest text-copper-400 font-bold block mb-2">
                                    Transparent & Upfront
                                </span>
                                <h3 className="font-serif text-2xl font-bold mb-4 text-white leading-tight">
                                    Need custom work or a complete home inspection?
                                </h3>
                                <p className="text-xs text-charcoal-100/70 leading-relaxed font-light mb-6">
                                    We schedule walkthroughs, review wiring layouts, check knob & tube installations, and draft detailed estimates for remodels and new builds.
                                </p>
                                <div className="bg-charcoal-950 border border-charcoal-800 p-4 rounded mb-6 flex items-start gap-3">
                                    <Clock className="w-5 h-5 text-copper-400 flex-shrink-0 mt-0.5" />
                                    <div>
                                        <h4 className="text-xs font-bold text-white uppercase">Direct Response</h4>
                                        <p className="text-[11px] text-charcoal-100/60">Brien replies to all estimates within 2 business hours.</p>
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={() => scrollToSection('booking')}
                                className="relative z-10 w-full py-3.5 bg-copper-500 hover:bg-copper-600 text-white text-xs font-bold uppercase tracking-wider rounded transition-all duration-300 text-center shadow-[0_0_15px_rgba(212,122,60,0.2)]"
                            >
                                Schedule A Walkthrough
                            </button>
                        </motion.div>
                    </div>

                </div>
            </section>

            {/* RATES & INTERACTIVE ESTIMATOR */}
            <section id="pricing" className="py-20 md:py-28 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    {/* Header */}
                    <div className="text-center mb-16 max-w-2xl mx-auto">
                        <span className="text-md uppercase tracking-widest text-leather-600 font-bold mb-3 block">
                            Transparent Pricing
                        </span>
                        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal-950 mb-4 tracking-tight">
                            Fair Rates, No Surprises
                        </h2>
                        <p className="text-md text-charcoal-800 font-light">
                            We provide clean estimation models for troubleshooting, remodels, and new construction. Review our standard pricing structures or run an instant estimate below.
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-12 gap-12 items-stretch">

                        {/* Standard Rates Table (Left Column) */}
                        <div className="lg:col-span-6 flex flex-col">
                            <h3 className="font-serif text-xl font-bold text-charcoal-950 pb-2 border-b border-charcoal-100 flex items-center gap-2 mb-6">
                                <Clock className="w-5 h-5 text-copper-500" />
                                Standard Electrical Rates
                            </h3>

                            <div className="divide-y divide-charcoal-100 border border-charcoal-100 rounded-lg overflow-hidden bg-white flex-1 flex flex-col">
                                <div className="p-5 sm:p-6 flex-1 flex justify-between items-center gap-4">
                                    <div>
                                        <h4 className="font-bold text-charcoal-950">Residential Troubleshooting</h4>
                                        <p className="text-xs text-charcoal-800 font-light mt-1">Diagnostic scans, fault finding, fixing outlets, short circuits.</p>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-lg font-bold text-copper-500">$200</span>
                                        <span className="text-xs text-charcoal-800 block">First hour</span>
                                        <span className="text-xs text-charcoal-800 block font-light mt-0.5">($150/add. hour)</span>
                                    </div>
                                </div>

                                <div className="p-5 sm:p-6 flex-1 flex justify-between items-center gap-4">
                                    <div>
                                        <h4 className="font-bold text-charcoal-950">Commercial Troubleshooting</h4>
                                        <p className="text-xs text-charcoal-800 font-light mt-1">Commercial diagnostics, retail panels, load testing, light fixtures.</p>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-lg font-bold text-charcoal-950">$250</span>
                                        <span className="text-xs text-charcoal-800 block">First hour</span>
                                        <span className="text-xs text-charcoal-800 block font-light mt-0.5">($200/add. hour)</span>
                                    </div>
                                </div>

                                <div className="p-5 sm:p-6 flex-1 flex justify-between items-center gap-4">
                                    <div>
                                        <h4 className="font-bold text-charcoal-950">Residential Remodels</h4>
                                        <p className="text-xs text-charcoal-800 font-light mt-1">Whole house upgrades, kitchen rewires, bath additions.</p>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-lg font-bold text-charcoal-950">$14 - $20</span>
                                        <span className="text-xs text-charcoal-800 block">Per square foot</span>
                                        <span className="text-xs text-charcoal-800 block font-light mt-0.5">($9,000 minimum)</span>
                                    </div>
                                </div>

                                <div className="p-5 sm:p-6 flex-1 flex justify-between items-center gap-4">
                                    <div>
                                        <h4 className="font-bold text-charcoal-950">New Residential Construction</h4>
                                        <p className="text-xs text-charcoal-800 font-light mt-1">Brand new structures, design build layouts, service installations.</p>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-lg font-bold text-charcoal-950">$10 - $14</span>
                                        <span className="text-xs text-charcoal-800 block">Per square foot</span>
                                    </div>
                                </div>
                            </div>

                        </div>

                        {/* Interactive Estimate Calculator (Right Column) */}
                        <div className="lg:col-span-6 flex flex-col">
                            <div className="bg-charcoal-50 border border-charcoal-200 rounded-lg p-8 text-charcoal-950 relative overflow-hidden shadow-lg flex-1 flex flex-col">
                                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-copper-400 to-copper-600"></div>

                                <div className="flex items-center gap-2 mb-6">
                                    <Calculator className="w-5 h-5 text-copper-600" />
                                    <h3 className="font-serif text-xl font-bold text-charcoal-950">Instant Bid Estimator</h3>
                                </div>

                                <p className="text-xs text-charcoal-800 mb-6 font-light leading-relaxed">
                                    Estimate the approximate cost of your project instantly. Simply select the type of service and enter details.
                                </p>

                                {/* Tabs */}
                                <div className="grid grid-cols-3 gap-2 mb-6">
                                    <button
                                        onClick={() => {
                                            setCalcService('troubleshooting');
                                            setCalcInput(1);
                                        }}
                                        className={`py-2 px-3 rounded text-xs font-bold uppercase tracking-wider transition-all ${calcService === 'troubleshooting'
                                            ? 'bg-copper-500 text-white shadow-sm'
                                            : 'bg-white text-charcoal-800 hover:text-charcoal-950 border border-charcoal-200'
                                            }`}
                                    >
                                        Diagnostics
                                    </button>
                                    <button
                                        onClick={() => {
                                            setCalcService('remodel');
                                            setCalcInput(600); // default sqft
                                        }}
                                        className={`py-2 px-3 rounded text-xs font-bold uppercase tracking-wider transition-all ${calcService === 'remodel'
                                            ? 'bg-copper-500 text-white shadow-sm'
                                            : 'bg-white text-charcoal-800 hover:text-charcoal-950 border border-charcoal-200'
                                            }`}
                                    >
                                        Remodel
                                    </button>
                                    <button
                                        onClick={() => {
                                            setCalcService('new_construction');
                                            setCalcInput(1000); // default sqft
                                        }}
                                        className={`py-2 px-3 rounded text-xs font-bold uppercase tracking-wider transition-all ${calcService === 'new_construction'
                                            ? 'bg-copper-500 text-white shadow-sm'
                                            : 'bg-white text-charcoal-800 hover:text-charcoal-950 border border-charcoal-200'
                                            }`}
                                    >
                                        New Build
                                    </button>
                                </div>

                                {/* Dynamic Inputs */}
                                <div className="space-y-6">
                                    {calcService === 'troubleshooting' ? (
                                        <>
                                            <div>
                                                <label className="block text-xs uppercase tracking-widest text-charcoal-800/60 mb-2 font-bold">
                                                    Troubleshooting Hours Needed
                                                </label>
                                                <div className="flex items-center gap-3">
                                                    <input
                                                        type="range"
                                                        min="1"
                                                        max="10"
                                                        value={calcInput}
                                                        onChange={(e) => setCalcInput(parseInt(e.target.value))}
                                                        className="w-full accent-copper-500"
                                                    />
                                                    <span className="font-mono text-lg font-bold bg-white px-3 py-1.5 rounded border border-charcoal-200 w-16 text-center text-charcoal-950 shadow-sm">
                                                        {calcInput}h
                                                    </span>
                                                </div>
                                            </div>

                                            <div className="flex items-center justify-between p-3 bg-white rounded border border-charcoal-200 shadow-sm">
                                                <div>
                                                    <h4 className="text-sm font-bold uppercase text-charcoal-950">Commercial Diagnostic</h4>
                                                    <h5 className="text-[13px] text-charcoal-800/60">Toggle for business load troubleshooting rates.</h5>
                                                </div>
                                                <button
                                                    onClick={() => setCalcCommercial(!calcCommercial)}
                                                    className={`w-12 h-6 rounded-full p-1 transition-all ${calcCommercial ? 'bg-copper-500' : 'bg-charcoal-200'
                                                        }`}
                                                >
                                                    <div
                                                        className={`w-4 h-4 rounded-full bg-white transition-all transform ${calcCommercial ? 'translate-x-6' : 'translate-x-0'
                                                            }`}
                                                    />
                                                </button>
                                            </div>
                                        </>
                                    ) : (
                                        <div>
                                            <label className="block text-xs uppercase tracking-widest text-charcoal-800/60 mb-2 font-bold">
                                                Estimated Area Size (Square Feet)
                                            </label>
                                            <div className="flex items-center gap-4">
                                                <input
                                                    type="number"
                                                    min="100"
                                                    max="10000"
                                                    value={calcInput}
                                                    onChange={(e) => setCalcInput(parseInt(e.target.value) || 0)}
                                                    className="w-full bg-white border border-charcoal-200 p-3 rounded text-charcoal-950 font-mono focus:outline-none focus:border-copper-500 shadow-sm"
                                                />
                                                <span className="text-sm text-charcoal-800 uppercase font-bold flex-shrink-0">Sq. Ft.</span>
                                            </div>

                                            {calcService === 'remodel' && calcInput * 14 < 9000 && (
                                                <p className="text-[11px] text-copper-600 mt-2 font-semibold">
                                                    ⚠️ Note: Remodel projects carry a $9,000 minimum project bid.
                                                </p>
                                            )}
                                        </div>
                                    )}
                                </div>

                                {/* Dynamic Cost Output Box */}
                                <div className="mt-8 lg:mt-auto p-6 bg-white border border-charcoal-200 rounded relative overflow-hidden shadow-sm">
                                    <span className="text-[9px] uppercase tracking-widest text-charcoal-800/60 block mb-1 font-semibold">
                                        Estimated Pricing Range
                                    </span>

                                    {calcService === 'troubleshooting' ? (
                                        <div className="flex items-baseline gap-2">
                                            <span className="text-3xl font-mono font-bold text-charcoal-950">${calculateEstimate() as number}</span>
                                            <span className="text-xs text-charcoal-800/60 font-light">plus tax</span>
                                        </div>
                                    ) : (
                                        <div className="flex items-baseline gap-2">
                                            <span className="text-3xl font-mono font-bold text-charcoal-950">
                                                ${(calculateEstimate() as { min: number; max: number }).min.toLocaleString()} - ${(calculateEstimate() as { min: number; max: number }).max.toLocaleString()}
                                            </span>
                                            <span className="text-xs text-charcoal-800/60 font-light">rough range</span>
                                        </div>
                                    )}

                                    <div className="mt-4 pt-4 border-t border-charcoal-100 flex justify-end items-center">
                                        <button onClick={() => {
                                            setBookingForm(prev => ({
                                                ...prev,
                                                service: calcService === 'troubleshooting' ? 'Troubleshooting' : calcService === 'remodel' ? 'Remodel' : 'New Construction',
                                                message: `Rough estimator results: ${calcInput} ${calcService === 'troubleshooting' ? 'hours' : 'sq ft'}`
                                            }));
                                            scrollToSection('booking');
                                        }} className="text-xs sm:text-sm text-copper-600 hover:text-copper-700 flex items-center gap-1.5 transition-all font-bold uppercase tracking-wider group">
                                            Request Service <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* Estimation Note Row */}
                    <div className="grid lg:grid-cols-12 gap-12 mt-6">
                        <div className="lg:col-start-7 lg:col-span-6">
                            <div className="bg-charcoal-50 p-4 rounded-lg flex items-start gap-3 border border-charcoal-100">
                                <AlertTriangle className="w-5 h-5 text-leather-600 flex-shrink-0 mt-0.5" />
                                <p className="text-sm text-charcoal-800 leading-relaxed font-light">
                                    <strong>Estimation Note:</strong> These prices represent standard parameters for rough estimation purposes. Final proposals require an on-site walkthrough with Brien to verify panel access, masonry barriers, and load limitations.
                                </p>
                            </div>
                        </div>
                    </div>

                </div>
            </section>

            {/* SOCIAL PROOF (Homeowner Reviews) */}
            <section id="reviews" className="py-20 md:py-28 bg-charcoal-950 text-white relative overflow-hidden">
                {/* Subtle espresso gradients */}
                <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950 via-espresso-950/80 to-charcoal-950 z-0"></div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    {/* Header */}
                    <div className="text-center mb-16 max-w-2xl mx-auto">
                        <span className="text-md uppercase tracking-widest text-copper-400 font-bold mb-3 block">
                            Verified Review Feedback
                        </span>
                        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tight">
                            Endorsed Craftsmanship
                        </h2>
                        <p className="text-lg text-charcoal-100/60 font-light">
                            Read how Brien maintains clean sites, code-perfect installations, and total safety across the Puget Sound region.
                        </p>
                    </div>

                    {/* Cards Grid */}
                    <div className="grid md:grid-cols-3 gap-8">
                        {reviews.map((review, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: i * 0.1 }}
                                className="bg-charcoal-900 border border-charcoal-800 p-8 rounded-lg flex flex-col justify-between"
                            >
                                <div>
                                    <div className="flex text-copper-500 mb-6">
                                        {[...Array(5)].map((_, idx) => (
                                            <Star key={idx} className="w-4 h-4 fill-current text-copper-500" />
                                        ))}
                                    </div>
                                    <h4 className="font-serif text-lg font-bold text-white mb-4 leading-tight">
                                        "{review.title}"
                                    </h4>
                                    <p className="text-sm text-charcoal-100/70 leading-relaxed font-light mb-6">
                                        {review.text}
                                    </p>
                                </div>
                                <div className="pt-4 border-t border-charcoal-800 flex justify-between items-center text-xs">
                                    <span className="font-bold text-white">{review.author}</span>
                                    <span className="text-charcoal-100/40 uppercase tracking-wider">{review.location}</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Real estate certification banner */}
                    <div className="mt-16 bg-charcoal-900 border border-charcoal-800 rounded p-6 flex flex-col sm:flex-row justify-between items-center gap-6">
                        <div className="flex items-center gap-4 text-left">
                            <div className="bg-copper-500/10 p-3 rounded border border-copper-500/20 text-copper-400 hidden sm:block">
                                <ShieldAlert className="w-6 h-6 animate-pulse" />
                            </div>
                            <div>
                                <h4 className="font-serif text-lg font-bold text-white">Selling your local home?</h4>
                                <p className="text-xs text-charcoal-100/60 font-light">We perform real-estate compliance sweeps and panel inspections to clear your escrow conditions smoothly.</p>
                            </div>
                        </div>
                        <button onClick={() => scrollToSection('booking')} className="bg-leather-600 hover:bg-leather-700 text-white text-xs font-bold uppercase tracking-wider py-3 px-6 rounded transition-all whitespace-nowrap">
                            Schedule Escrow Inspection
                        </button>
                    </div>

                </div>
            </section>

            {/* ACCORDION FAQ SECTION */}
            <section className="py-20 md:py-28 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

                    {/* Header */}
                    <div className="text-center mb-16">
                        <span className="text-md uppercase tracking-widest text-leather-600 font-bold mb-3 block">
                            Core Information
                        </span>
                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal-950 mb-4 tracking-tight">
                            Frequently Asked Questions
                        </h2>
                        <p className="text-sm text-charcoal-800 font-light">
                            Clear answers to common questions about residential wiring, safety panels, and our operational guidelines.
                        </p>
                    </div>

                    {/* FAQ Accordion list */}
                    <div className="space-y-4">
                        {faqs.map((faq, index) => {
                            const isOpen = openFAQIndex === index;
                            return (
                                <div
                                    key={index}
                                    className="bg-white border border-charcoal-100 rounded-lg overflow-hidden transition-all duration-300"
                                >
                                    <button
                                        onClick={() => setOpenFAQIndex(isOpen ? null : index)}
                                        className="w-full p-5 sm:p-6 text-left flex justify-between items-center focus:outline-none hover:bg-charcoal-50 transition-colors"
                                    >
                                        <span className="font-bold text-charcoal-950 text-sm sm:text-base pr-4">
                                            {faq.question}
                                        </span>
                                        <ChevronDown className={`w-5 h-5 text-charcoal-800 flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-copper-500' : ''}`} />
                                    </button>

                                    <AnimatePresence initial={false}>
                                        {isOpen && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.25, ease: 'easeInOut' }}
                                            >
                                                <div className="px-5 pb-6 sm:px-6 sm:pb-6 text-sm text-charcoal-800 leading-relaxed font-light border-t border-charcoal-50/50 pt-4">
                                                    {faq.answer}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            );
                        })}
                    </div>

                </div>
            </section>

            {/* EMERGENCY RESPONSE & CTA SECTION */}
            <section id="emergency" className="relative py-16 bg-charcoal-900 text-white overflow-hidden border-t border-b border-charcoal-800">
                <div className="absolute inset-0 z-0">
                    <img src={CTA_BG} alt="Detail of modern glowing electrical light filament" className="w-full h-full object-cover opacity-15 filter grayscale" />
                    <div className="absolute inset-0 bg-gradient-to-r from-espresso-950 via-charcoal-950 to-transparent"></div>
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-12 gap-8 items-center">

                        <div className="lg:col-span-8 space-y-4">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-copper-500/20 border border-copper-500/40 text-copper-400 text-xs font-bold uppercase tracking-widest">
                                <AlertTriangle className="w-4 h-4 animate-bounce" />
                                <span>24/7 Home Emergency Priority</span>
                            </div>
                            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">
                                Facing a burning smell, sparks, or critical power failure?
                            </h2>
                            <p className="text-lg text-charcoal-100/70 max-w-2xl font-light">
                                Do not wait. Main panel faults or burning wiring require immediate professional isolation. Call or text Brien directly to trigger emergency priority dispatch.
                            </p>
                        </div>

                        <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-4 justify-end">
                            <a
                                href="tel:+12535550199"
                                className="bg-copper-500 hover:bg-copper-600 active:bg-copper-600 text-white font-bold py-4 px-8 rounded text-center text-base tracking-wider uppercase transition-all shadow-[0_0_20px_rgba(212,122,60,0.3)] flex items-center justify-center gap-3"
                            >
                                <Phone className="w-5 h-5" />
                                <span>Call: (253) 555-0199</span>
                            </a>
                            <button
                                onClick={() => scrollToSection('booking')}
                                className="bg-charcoal-950 border border-charcoal-800 hover:border-charcoal-100/20 text-white font-semibold py-4 px-8 rounded text-center text-sm tracking-wider uppercase transition-all"
                            >
                                Submit Consultation Request
                            </button>
                        </div>

                    </div>
                </div>
            </section>

            {/* BOOKING / ESTIMATE FORM */}
            <section id="booking" className="py-20 md:py-28 bg-charcoal-50">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="bg-white border border-charcoal-100 rounded-lg p-8 md:p-12 shadow-xl relative">
                        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-leather-600 to-copper-500"></div>

                        <div className="text-center mb-10">
                            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-950 mb-3">
                                Schedule Service or Walkthrough
                            </h2>
                            <p className="text-sm text-charcoal-800 font-light max-w-md mx-auto">
                                Fill out the request below. Brien will review your scope of work and contact you to lock in a consultation timeframe.
                            </p>
                        </div>

                        {isSuccess ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="p-8 bg-copper-50/50 border border-copper-500/20 text-center rounded space-y-4"
                            >
                                <div className="w-12 h-12 rounded-full bg-copper-500/10 text-copper-600 flex items-center justify-center mx-auto border border-copper-500/20">
                                    <Check className="w-6 h-6" />
                                </div>
                                <h3 className="font-serif text-xl font-bold text-charcoal-950">Walkthrough Request Received!</h3>
                                <p className="text-sm text-charcoal-800 leading-relaxed font-light">
                                    Thank you for reaching out. Brien is reviewing your details and will text or email you within 2 business hours to confirm scheduling.
                                </p>
                                <button
                                    onClick={() => setIsSuccess(false)}
                                    className="text-xs uppercase tracking-widest text-leather-600 hover:text-leather-700 font-bold underline transition-colors"
                                >
                                    Submit another request
                                </button>
                            </motion.div>
                        ) : (
                            <form onSubmit={handleBookingSubmit} className="space-y-6">
                                <div className="grid sm:grid-cols-2 gap-6">

                                    <div>
                                        <label className="block text-xs uppercase tracking-widest text-charcoal-800 font-bold mb-2">
                                            Your Full Name
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            placeholder="e.g. Marcus Thorne"
                                            value={bookingForm.name}
                                            onChange={(e) => setBookingForm(p => ({ ...p, name: e.target.value }))}
                                            className="w-full bg-charcoal-50 border border-charcoal-100 p-3.5 rounded text-sm text-charcoal-950 focus:outline-none focus:border-copper-500 focus:bg-white transition-all"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-xs uppercase tracking-widest text-charcoal-800 font-bold mb-2">
                                            Phone Number
                                        </label>
                                        <input
                                            type="tel"
                                            required
                                            placeholder="e.g. (253) 555-0199"
                                            value={bookingForm.phone}
                                            onChange={(e) => setBookingForm(p => ({ ...p, phone: e.target.value }))}
                                            className="w-full bg-charcoal-50 border border-charcoal-100 p-3.5 rounded text-sm text-charcoal-950 focus:outline-none focus:border-copper-500 focus:bg-white transition-all"
                                        />
                                    </div>

                                </div>

                                <div className="grid sm:grid-cols-2 gap-6">

                                    <div>
                                        <label className="block text-xs uppercase tracking-widest text-charcoal-800 font-bold mb-2">
                                            Email Address
                                        </label>
                                        <input
                                            type="email"
                                            required
                                            placeholder="e.g. marcus@domain.com"
                                            value={bookingForm.email}
                                            onChange={(e) => setBookingForm(p => ({ ...p, email: e.target.value }))}
                                            className="w-full bg-charcoal-50 border border-charcoal-100 p-3.5 rounded text-sm text-charcoal-950 focus:outline-none focus:border-copper-500 focus:bg-white transition-all"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-xs uppercase tracking-widest text-charcoal-800 font-bold mb-2">
                                            Primary Service Area
                                        </label>
                                        <select
                                            value={bookingForm.service}
                                            onChange={(e) => setBookingForm(p => ({ ...p, service: e.target.value }))}
                                            className="w-full bg-charcoal-50 border border-charcoal-100 p-3.5 rounded text-sm text-charcoal-950 focus:outline-none focus:border-copper-500 focus:bg-white transition-all"
                                        >
                                            <option value="Troubleshooting">Troubleshooting & Repair ($200/hr)</option>
                                            <option value="Custom Lighting">Custom Lighting Design</option>
                                            <option value="Panel Upgrade">Panel Upgrade & Service Change</option>
                                            <option value="Home Rewire">Home Rewiring (Knob & Tube)</option>
                                            <option value="Smart Home">Smart Home Load Centers</option>
                                            <option value="Escrow Inspection">Escrow / Real Estate Audit</option>
                                        </select>
                                    </div>

                                </div>

                                {/* Conditional inputs to match estimator pricing */}
                                {(bookingForm.service === "Panel Upgrade" || bookingForm.service === "Home Rewire" || bookingForm.service === "Custom Lighting") && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        className="p-4 bg-charcoal-50 rounded border border-charcoal-100"
                                    >
                                        <label className="block text-xs uppercase tracking-widest text-charcoal-800 font-bold mb-2">
                                            Approximate Area Square Footage (Optional)
                                        </label>
                                        <input
                                            type="number"
                                            placeholder="e.g. 1200"
                                            value={bookingForm.squareFootage}
                                            onChange={(e) => setBookingForm(p => ({ ...p, squareFootage: e.target.value }))}
                                            className="w-full bg-white border border-charcoal-100 p-3 rounded text-sm focus:outline-none focus:border-copper-500"
                                        />
                                    </motion.div>
                                )}

                                <div>
                                    <label className="block text-xs uppercase tracking-widest text-charcoal-800 font-bold mb-2">
                                        Project Goals / Description
                                    </label>
                                    <textarea
                                        rows={4}
                                        placeholder="Describe what electrical issues you are facing, or detailing your goals for smart panel changes, custom fixtures, etc."
                                        value={bookingForm.message}
                                        onChange={(e) => setBookingForm(p => ({ ...p, message: e.target.value }))}
                                        className="w-full bg-charcoal-50 border border-charcoal-100 p-3.5 rounded text-sm text-charcoal-950 focus:outline-none focus:border-copper-500 focus:bg-white transition-all"
                                    ></textarea>
                                </div>

                                <div className="flex items-center gap-3">
                                    <div className="bg-copper-500/10 p-2 rounded text-copper-600 border border-copper-500/20">
                                        <Clock className="w-4 h-4" />
                                    </div>
                                    <span className="text-xs text-charcoal-800 leading-normal font-light">
                                        Inquiries responded to within 2 business hours
                                    </span>
                                </div>

                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="w-full py-4 bg-copper-500 hover:bg-copper-600 disabled:bg-copper-500/50 text-white font-bold rounded uppercase tracking-wider text-sm transition-all shadow-[0_4px_14px_rgba(212,122,60,0.3)] flex items-center justify-center gap-2"
                                >
                                    {isLoading ? (
                                        <>
                                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                            <span>Verifying Scope...</span>
                                        </>
                                    ) : (
                                        <span>Submit Consultation Request</span>
                                    )}
                                </button>
                            </form>
                        )}

                    </div>

                </div>
            </section>

            {/* FOOTER */}
            <footer className="bg-charcoal-950 text-white pt-16 pb-8 border-t border-charcoal-800 relative z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-charcoal-800">

                        {/* Column 1: Brand details */}
                        <div className="md:col-span-5 space-y-4">
                            <div className="flex items-center gap-3">
                                <span className="font-serif text-lg md:text-xl font-bold text-white tracking-wide uppercase">
                                    The Tacoma <span className="text-copper-500">Electrician</span>
                                </span>
                            </div>
                            <p className="text-sm text-charcoal-200 leading-relaxed font-light max-w-sm">
                                Premium electrical upgrades, smart panel load management, custom layouts, and comprehensive wiring checks for the Greater Tacoma area.
                            </p>
                            <div className="pt-2">
                                <span>Licensed, Bonded, and Insured.</span>
                            </div>
                        </div>

                        {/* Column 2: Navigation Links */}
                        <div className="md:col-span-3 space-y-4">
                            <h4 className="font-serif text-base font-bold text-white uppercase tracking-wider">Expertise Hub</h4>
                            <ul className="space-y-3 text-sm">
                                <li>
                                    <button onClick={() => scrollToSection('craftsmanship')} className="text-charcoal-200 hover:text-copper-400 transition-colors text-left">
                                        Brien Briggs Story
                                    </button>
                                </li>
                                <li>
                                    <button onClick={() => scrollToSection('services')} className="text-charcoal-200 hover:text-copper-400 transition-colors text-left">
                                        Services Grid
                                    </button>
                                </li>
                                <li>
                                    <button onClick={() => scrollToSection('pricing')} className="text-charcoal-200 hover:text-copper-400 transition-colors text-left">
                                        Diagnostic Estimator
                                    </button>
                                </li>
                                <li>
                                    <button onClick={() => scrollToSection('reviews')} className="text-charcoal-200 hover:text-copper-400 transition-colors text-left">
                                        Customer Reviews
                                    </button>
                                </li>
                            </ul>
                        </div>

                        {/* Column 3: Contact details */}
                        <div className="md:col-span-4 space-y-4">
                            <h4 className="font-serif text-base font-bold text-white uppercase tracking-wider">Office Information</h4>
                            <ul className="space-y-4 text-sm text-charcoal-200 font-light">
                                <li className="flex gap-2 items-start">
                                    <MapPin className="w-4 h-4 text-copper-500 flex-shrink-0 mt-0.5" />
                                    <span>Tacoma, WA 98402</span>
                                </li>
                                <li className="flex gap-2 items-start">
                                    <Phone className="w-4 h-4 text-copper-500 flex-shrink-0 mt-0.5" />
                                    <span>(253) 555-0199 (Urgent dispatch texts welcome)</span>
                                </li>
                                <li className="flex gap-2 items-start">
                                    <Mail className="w-4 h-4 text-copper-500 flex-shrink-0 mt-0.5" />
                                    <span>brien@thetacomaelectrician.com</span>
                                </li>
                                <li className="flex gap-2 items-start">
                                    <Clock className="w-4 h-4 text-copper-500 flex-shrink-0 mt-0.5" />
                                    <span>Mon - Fri: 8:00 AM - 6:00 PM (Emergency calls 24/7)</span>
                                </li>
                            </ul>
                        </div>

                    </div>

                    {/* Copyrights */}
                    <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-charcoal-400 uppercase tracking-widest font-semibold">
                        <span>© {new Date().getFullYear()} The Tacoma Electrician LLC. All rights reserved.</span>
                        <div className="flex gap-6">
                            <span className="inline-block text-xs text-charcoal-400 uppercase tracking-widest font-mono border border-charcoal-800 px-3 py-1 bg-charcoal-900/40">
                                WA License: TACOMTE815NB
                            </span>
                        </div>
                    </div>

                </div>
            </footer>

        </div>
    );
}
