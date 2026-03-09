import React, { useState, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Button from '../common/Button';

// ── Dropdown data ──────────────────────────────────────────────────────────────
const megaMenus = {
    Individuals: {
        columns: [
            [
                { icon: '⬤', label: 'Buy and sell', desc: 'Buy, sell, and use crypto', path: '#' },
                { icon: '■', label: 'Base App', desc: 'Post, earn, trade, and chat, all in one place', path: '#' },
                { icon: '◎', label: 'Coinbase One', desc: 'Get zero trading fees and more', path: '#' },
                { icon: '◈', label: 'Private Client', desc: 'For trusts, family offices, UHNWIs', path: '#' },
                { icon: '⬡', label: 'Onchain', desc: 'Take self-custody of your crypto assets', path: '#' },
            ],
            [
                { icon: '≡', label: 'Advanced', desc: 'Professional-grade trading tools', path: '#' },
                { icon: '%', label: 'Earn', desc: 'Stake your crypto and earn rewards', path: '#' },
                { icon: '◇', label: 'Coinbase Wealth', desc: 'Institutional-grade services for UHNW', path: '#' },
                { icon: '▣', label: 'Credit Card', desc: 'Earn up to 4% bitcoin back', path: '#' },
                { icon: '▤', label: 'Debit Card', desc: 'Spend your crypto anywhere', path: '#' },
            ],
        ],
        featured: {
            title: 'System Update 2025',
            desc: 'The next chapter of Coinbase. Live on X 12/17.',
            cta: 'Learn more',
            path: '#',
        },
    },
    Businesses: {
        columns: [
            [
                { icon: '◎', label: 'Asset Listings', desc: 'List your asset on Coinbase', path: '#' },
                { icon: '▣', label: 'Coinbase Business', desc: 'Business accounts and tools', path: '#' },
                { icon: '≡', label: 'Payments', desc: 'Accept crypto payments globally', path: '#' },
                { icon: '⬡', label: 'Commerce', desc: 'Crypto payment infrastructure', path: '#' },
            ],
            [
                { icon: '■', label: 'Token Manager', desc: 'Manage your token on Coinbase', path: '#' },
                { icon: '%', label: 'Staking', desc: 'Institutional staking services', path: '#' },
                { icon: '▤', label: 'Exchange', desc: 'Trade with deep liquidity', path: '#' },
                { icon: '◇', label: 'Verified Pools', desc: 'Compliant DeFi liquidity', path: '#' },
            ],
        ],
        featured: null,
    },
    Institutions: {
        columns: [
            [
                { icon: '◎', label: 'Coinbase Prime', desc: 'Advanced trading for institutions', path: '#' },
                { icon: '▣', label: 'Custody', desc: 'Secure institutional custody', path: '#' },
                { icon: '≡', label: 'Prime Financing', desc: 'Access crypto liquidity', path: '#' },
            ],
            [
                { icon: '⬡', label: 'Derivatives', desc: 'Trade crypto derivatives', path: '#' },
                { icon: '%', label: 'Staking', desc: 'Institutional staking solutions', path: '#' },
                { icon: '■', label: 'Research', desc: 'Crypto market intelligence', path: '#' },
            ],
        ],
        featured: null,
    },
    Developers: {
        columns: [
            [
                { icon: '⬡', label: 'Developer Platform', desc: 'APIs and developer tools', path: '#' },
                { icon: '■', label: 'Base', desc: 'Build on the Base L2 network', path: '#' },
                { icon: '▣', label: 'OnchainKit', desc: 'React components for onchain apps', path: '#' },
                { icon: '◎', label: 'AgentKit', desc: 'Build AI agents with crypto', path: '#' },
                { icon: '≡', label: 'Trade API', desc: 'Programmatic crypto trading', path: '#' },
            ],
            [
                { icon: '%', label: 'Paymaster', desc: 'Gas sponsorship for users', path: '#' },
                { icon: '◇', label: 'Embedded Wallets', desc: 'Wallets inside your app', path: '#' },
                { icon: '▤', label: 'Onramp & Offramp', desc: 'Fiat-to-crypto rails', path: '#' },
                { icon: '■', label: 'Exchange API', desc: 'Access exchange liquidity', path: '#' },
                { icon: '⬤', label: 'Data API', desc: 'Real-time market data', path: '#' },
            ],
        ],
        featured: null,
    },
    Company: {
        columns: [
            [
                { icon: '⬤', label: 'About', desc: 'Our mission and story', path: '#' },
                { icon: '■', label: 'Careers', desc: 'Join the Coinbase team', path: '#' },
                { icon: '◎', label: 'Blog', desc: 'News and updates', path: '#' },
                { icon: '◇', label: 'Press', desc: 'Media resources', path: '#' },
            ],
            [
                { icon: '%', label: 'Investors', desc: 'Investor relations', path: '#' },
                { icon: '▣', label: 'Security', desc: 'Our trust and security', path: '#' },
                { icon: '≡', label: 'Legal & privacy', desc: 'Terms and policies', path: '#' },
            ],
        ],
        featured: null,
    },
};

// ── Icon component ─────────────────────────────────────────────────────────────
const NavIcon = ({ icon }) => (
    <div className="w-9 h-9 rounded-[10px] bg-background-alternate border border-border flex items-center justify-center flex-shrink-0 text-text-muted text-sm font-bold">
        {icon}
    </div>
);

// ── Mega dropdown panel ────────────────────────────────────────────────────────
const MegaMenu = ({ menu }) => {
    if (!menu) return null;
    return (
        <div className="absolute top-full left-0 w-full bg-white border-b border-border shadow-elevation2 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex gap-8">
                {/* Link columns */}
                <div className="flex gap-8 flex-1">
                    {menu.columns.map((col, ci) => (
                        <div key={ci} className="flex-1 flex flex-col gap-1 min-w-[220px]">
                            {col.map((item) => (
                                <Link
                                    key={item.label}
                                    to={item.path}
                                    className="flex items-start gap-3 px-3 py-2.5 rounded-[12px] hover:bg-background-alternate transition-colors group"
                                >
                                    <NavIcon icon={item.icon} />
                                    <div>
                                        <p className="text-[14px] font-semibold text-text-main group-hover:text-primary transition-colors leading-tight">{item.label}</p>
                                        <p className="text-[12px] text-text-muted mt-0.5 leading-snug">{item.desc}</p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    ))}
                </div>

                {/* Featured card */}
                {menu.featured && (
                    <div className="w-64 flex-shrink-0 flex items-start gap-4 pl-8 border-l border-border">
                        {/* Coinbase app icon */}
                        <div className="w-16 h-16 rounded-[18px] flex-shrink-0 overflow-hidden shadow-md"
                            style={{ background: 'linear-gradient(135deg, #0052FF 0%, #1A6FFF 50%, #0036CC 100%)' }}>
                            <div className="w-full h-full flex items-center justify-center">
                                <img
                                    src="https://static-assets.coinbase.com/ui-infra/illustration/v1/pictogram/svg/light/coinbaseLogoNavigation-4.svg"
                                    alt="Coinbase"
                                    className="w-10 h-auto brightness-200 invert"
                                />
                            </div>
                        </div>
                        <div>
                            <p className="text-[15px] font-bold text-text-main leading-snug mb-1">{menu.featured.title}</p>
                            <p className="text-[13px] text-text-muted leading-snug mb-3">{menu.featured.desc}</p>
                            <Link to={menu.featured.path} className="text-[13px] font-bold text-text-main underline underline-offset-2 hover:text-primary transition-colors">
                                {menu.featured.cta}
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

// ── Navbar ─────────────────────────────────────────────────────────────────────
const Navbar = () => {
    const [activeMenu, setActiveMenu] = useState(null);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();
    const timeoutRef = useRef(null);

    const navLinks = [
        { name: 'Cryptocurrencies', path: '/explore', hasMega: false },
        { name: 'Individuals', path: '#', hasMega: true },
        { name: 'Businesses', path: '#', hasMega: true },
        { name: 'Institutions', path: '#', hasMega: true },
        { name: 'Developers', path: '#', hasMega: true },
        { name: 'Company', path: '#', hasMega: true },
    ];

    const handleMouseEnter = (name) => {
        clearTimeout(timeoutRef.current);
        if (megaMenus[name]) setActiveMenu(name);
        else setActiveMenu(null);
    };

    const handleMouseLeave = () => {
        timeoutRef.current = setTimeout(() => setActiveMenu(null), 150);
    };

    const isActive = (path) => {
        if (path === '#') return false;
        return location.pathname === path;
    };

    return (
        <header
            className="sticky top-0 z-50 w-full border-b border-border bg-white"
            onMouseLeave={handleMouseLeave}
        >
            <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

                {/* Left: Logo + Nav */}
                <div className="flex items-center gap-8">
                    <Link to="/" className="flex items-center flex-shrink-0" aria-label="Coinbase Home">
                        <img
                            src="https://static-assets.coinbase.com/ui-infra/illustration/v1/pictogram/svg/light/coinbaseLogoNavigation-4.svg"
                            alt="Coinbase"
                            className="h-7 w-auto"
                        />
                    </Link>

                    <nav className="hidden lg:flex lg:items-center lg:gap-6 text-[14px] font-semibold">
                        {navLinks.map((link) => (
                            <div
                                key={link.name}
                                className="relative"
                                onMouseEnter={() => handleMouseEnter(link.name)}
                            >
                                <Link
                                    to={link.path}
                                    className={`flex items-center gap-0.5 transition-colors duration-200 py-5 ${isActive(link.path) || activeMenu === link.name
                                            ? 'text-primary'
                                            : 'text-text-main hover:text-primary'
                                        }`}
                                >
                                    {link.name}
                                    {link.hasMega && (
                                        <svg
                                            className={`w-3.5 h-3.5 ml-0.5 transition-transform duration-200 ${activeMenu === link.name ? 'rotate-180' : ''}`}
                                            fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                                        </svg>
                                    )}
                                </Link>
                                {isActive(link.path) && (
                                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full"></div>
                                )}
                            </div>
                        ))}
                    </nav>
                </div>

                {/* Right: Icons + Auth */}
                <div className="hidden lg:flex items-center gap-4">
                    <button className="text-text-main hover:text-primary transition-colors p-1" aria-label="Search">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z" />
                        </svg>
                    </button>
                    <button className="text-text-main hover:text-primary transition-colors p-1" aria-label="Language">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253" />
                        </svg>
                    </button>
                    <Link to="/signin" className="text-[14px] font-semibold text-text-main hover:text-primary transition-colors">
                        Sign in
                    </Link>
                    <Link to="/signup">
                        <Button variant="primary" size="sm">Sign up</Button>
                    </Link>
                </div>

                {/* Mobile Button */}
                <div className="flex lg:hidden items-center gap-3">
                    <Link to="/signup">
                        <Button variant="primary" size="sm">Sign up</Button>
                    </Link>
                    <button
                        type="button"
                        className="text-text-main p-2"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>
            </div>

            {/* Mega Menu Panel */}
            {activeMenu && (
                <div onMouseEnter={() => clearTimeout(timeoutRef.current)}>
                    <MegaMenu menu={megaMenus[activeMenu]} />
                </div>
            )}

            {/* Mobile Dropdown */}
            {isMobileMenuOpen && (
                <div className="lg:hidden absolute top-[68px] left-0 w-full bg-white border-b border-border shadow-lg z-40 h-screen overflow-y-auto pb-24">
                    <nav className="flex flex-col px-4 pt-4 pb-6 space-y-4">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className="text-lg font-semibold text-text-main py-2 border-b border-surface"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <div className="pt-4 flex flex-col gap-4">
                            <Link to="/signin" onClick={() => setIsMobileMenuOpen(false)}>
                                <Button variant="secondary" className="w-full">Sign in</Button>
                            </Link>
                        </div>
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Navbar;
