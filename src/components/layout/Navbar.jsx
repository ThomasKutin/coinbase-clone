import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Button from '../common/Button';
import { CoinbaseLogo } from '../common/Icons';

const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    const navLinks = [
        { name: 'Explore', path: '/explore' },
        { name: 'Learn', path: '/learn' },
        { name: 'Individuals', path: '#' },
        { name: 'Businesses', path: '#' },
        { name: 'Developers', path: '#' },
        { name: 'Company', path: '#' },
    ];

    const isActive = (path) => {
        if (path === '#') return false;
        return location.pathname === path;
    };

    return (
        <header className="sticky top-0 z-50 w-full border-b border-border bg-white">
            <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

                {/* Left Side: Logo & Main Nav */}
                <div className="flex items-center gap-8">
                    <Link to="/" className="flex items-center" aria-label="Coinbase Home">
                        <CoinbaseLogo className="h-6 w-auto text-primary" />
                    </Link>

                    <nav className="hidden lg:flex lg:items-center lg:gap-6 text-[14px] font-semibold">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={`transition-colors duration-200 py-4 ${isActive(link.path) ? 'text-primary border-b-2 border-primary -mb-[2px]' : 'text-text-main hover:text-primary'
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </nav>
                </div>

                {/* Right Side: Auth & Actions */}
                <div className="hidden lg:flex items-center gap-4">
                    <Link to="/signin" className="text-[14px] font-semibold text-text-main hover:text-primary transition-colors">
                        Sign In
                    </Link>
                    <Link to="/signup">
                        <Button variant="primary" size="sm">Get Started</Button>
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <div className="flex lg:hidden items-center gap-4">
                    <Link to="/signup">
                        <Button variant="primary" size="sm">Get Started</Button>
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

            {/* Mobile Menu Dropdown */}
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
                                <Button variant="secondary" className="w-full">Sign In</Button>
                            </Link>
                        </div>
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Navbar;
