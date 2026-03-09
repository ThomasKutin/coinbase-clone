import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    const footerLinks = {
        Company: [
            { name: 'About', path: '#' },
            { name: 'Careers', path: '#' },
            { name: 'Affiliates', path: '#' },
            { name: 'Blog', path: '#' },
            { name: 'Press', path: '#' },
            { name: 'Security', path: '#' },
            { name: 'Investors', path: '#' },
            { name: 'Vendors', path: '#' },
            { name: 'Legal & Privacy', path: '#' },
        ],
        Individuals: [
            { name: 'Buy & Sell', path: '#' },
            { name: 'Earn free crypto', path: '#' },
            { name: 'Wallet', path: '#' },
            { name: 'Card', path: '#' },
        ],
        Businesses: [
            { name: 'Institutional', path: '#' },
            { name: 'Prime', path: '#' },
            { name: 'Asset Hub', path: '#' },
            { name: 'Commerce', path: '#' },
        ],
        Developers: [
            { name: 'Cloud', path: '#' },
            { name: 'Wallet SDK', path: '#' },
            { name: 'Coinbase Pay', path: '#' },
            { name: 'Node', path: '#' },
        ],
        Support: [
            { name: 'Help Center', path: '#' },
            { name: 'Contact Us', path: '#' },
            { name: 'Create Account', path: '#' },
            { name: 'ID Verification', path: '#' },
            { name: 'Account Information', path: '#' },
            { name: 'Payment Methods', path: '#' },
            { name: 'Account Access', path: '#' },
            { name: 'Supported Crypto', path: '#' },
        ],
    };

    return (
        <footer className="bg-white pt-16 pb-8 border-t border-border">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">

                    {/* Brand Column */}
                    <div className="col-span-2 lg:col-span-2">
                        <Link to="/" className="flex items-center mb-6" aria-label="Coinbase Home">
                            <span className="text-2xl font-bold tracking-tight text-primary">coinbase</span>
                        </Link>
                        <div className="mb-6 bg-surface py-2 px-4 rounded-md inline-block">
                            <span className="text-sm font-semibold">Ready to get started?</span>
                        </div>
                        <p className="text-sm text-text-muted mb-6">
                            © {new Date().getFullYear()} Coinbase Clone Inc.
                        </p>
                        <div className="flex gap-4 text-sm text-text-muted">
                            <Link to="#" className="hover:text-primary transition-colors">Blog</Link>
                            <Link to="#" className="hover:text-primary transition-colors">Twitter</Link>
                            <Link to="#" className="hover:text-primary transition-colors">Facebook</Link>
                        </div>
                    </div>

                    {/* Links Columns */}
                    <div>
                        <h3 className="text-[16px] font-semibold mb-4 text-text-main">Company</h3>
                        <ul className="space-y-3">
                            {footerLinks.Company.map((link) => (
                                <li key={link.name}>
                                    <Link to={link.path} className="text-[14px] text-text-muted hover:text-primary transition-colors">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-[16px] font-semibold mb-4 text-text-main">Individuals</h3>
                        <ul className="space-y-3 mb-8">
                            {footerLinks.Individuals.map((link) => (
                                <li key={link.name}>
                                    <Link to={link.path} className="text-[14px] text-text-muted hover:text-primary transition-colors">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <h3 className="text-[16px] font-semibold mb-4 text-text-main">Businesses</h3>
                        <ul className="space-y-3">
                            {footerLinks.Businesses.map((link) => (
                                <li key={link.name}>
                                    <Link to={link.path} className="text-[14px] text-text-muted hover:text-primary transition-colors">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-[16px] font-semibold mb-4 text-text-main">Developers</h3>
                        <ul className="space-y-3 mb-8">
                            {footerLinks.Developers.map((link) => (
                                <li key={link.name}>
                                    <Link to={link.path} className="text-[14px] text-text-muted hover:text-primary transition-colors">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-[16px] font-semibold mb-4 text-text-main">Support</h3>
                        <ul className="space-y-3">
                            {footerLinks.Support.map((link) => (
                                <li key={link.name}>
                                    <Link to={link.path} className="text-[14px] text-text-muted hover:text-primary transition-colors">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>
            </div>
        </footer>
    );
};

export default Footer;
