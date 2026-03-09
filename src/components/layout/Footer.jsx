import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-background-alternate border-t border-border">

            {/* Disclaimer */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
                <p className="text-[13px] text-text-muted mb-2">
                    DEX trading is offered by Coinbase Bermuda Technologies Ltd.
                </p>
                <p className="text-[12px] text-text-muted max-w-3xl mx-auto leading-relaxed">
                    <span className="text-primary">Products</span> and features may not be available in all regions. Information is for or{' '}
                    <span className="text-primary">Informational</span> purposes only, and is not (i) an offer, or solicitation of an offer, to invest in, or to buy or sell, any interests or shares, or to participate in any investment or{' '}
                    <span className="text-primary">trading</span> strategy or (ii) intended to provide accounting, legal, or tax advice, or investment recommendations.{' '}
                    <span className="text-primary">Trading</span> cryptocurrency comes with risk.
                </p>
            </div>

            <div className="border-t border-border">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">

                        {/* Logo */}
                        <div className="col-span-2 md:col-span-3 lg:col-span-1">
                            <Link to="/" aria-label="Coinbase Home">
                                <img
                                    src="https://static-assets.coinbase.com/ui-infra/illustration/v1/pictogram/svg/light/coinbaseLogoNavigation-4.svg"
                                    alt="Coinbase"
                                    className="h-6 w-auto mb-6"
                                />
                            </Link>
                        </div>

                        {/* Company */}
                        <div>
                            <h3 className="text-[14px] font-semibold text-text-main mb-4">Company</h3>
                            <ul className="space-y-2.5">
                                {['About', 'Careers', 'Affiliates', 'Blog', 'Press', 'Security', 'Investors', 'Vendors', 'Legal & privacy', 'Cookie policy', 'Cookie preferences'].map(item => (
                                    <li key={item}>
                                        <Link to="#" className="text-[13px] text-text-muted hover:text-primary transition-colors">{item}</Link>
                                    </li>
                                ))}
                            </ul>
                            <h3 className="text-[14px] font-semibold text-text-main mt-8 mb-4">Learn</h3>
                            <ul className="space-y-2.5">
                                {['Explore', 'Market statistics', 'Coinbase Bytes newsletter', 'Crypto basics', 'Tips & tutorials', 'Crypto glossary', 'Market updates', 'What is Bitcoin?', 'What is crypto?', 'What is a blockchain?', 'How to set up a crypto wallet?', 'How to send crypto?', 'Taxes'].map(item => (
                                    <li key={item}>
                                        <Link to="#" className="text-[13px] text-text-muted hover:text-primary transition-colors">{item}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Individuals + Businesses */}
                        <div>
                            <h3 className="text-[14px] font-semibold text-text-main mb-4">Individuals</h3>
                            <ul className="space-y-2.5 mb-8">
                                {['Buy & sell', 'Earn free crypto', 'Base App', 'Coinbase One', 'Debit Card'].map(item => (
                                    <li key={item}>
                                        <Link to="#" className="text-[13px] text-text-muted hover:text-primary transition-colors">{item}</Link>
                                    </li>
                                ))}
                            </ul>
                            <h3 className="text-[14px] font-semibold text-text-main mb-4">Businesses</h3>
                            <ul className="space-y-2.5">
                                {['Asset Listings', 'Coinbase Business', 'Payments', 'Commerce', 'Token Manager', 'Staking', 'Exchange', 'International Exchange', 'Derivatives Exchange', 'Verified Pools'].map(item => (
                                    <li key={item}>
                                        <Link to="#" className="text-[13px] text-text-muted hover:text-primary transition-colors">{item}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Developers */}
                        <div>
                            <h3 className="text-[14px] font-semibold text-text-main mb-4">Developers</h3>
                            <ul className="space-y-2.5">
                                {['Developer Platform', 'Base', 'Server Wallets', 'Embedded Wallets', 'Base Accounts (Smart Wallets)', 'Onramp & Offramp', 'x402', 'Trade API', 'Paymaster', 'OnchainKit', 'Data API', 'AgentKit', 'Staking', 'Faucet', 'Exchange API', 'International Exchange API', 'Prime API', 'Derivatives API'].map(item => (
                                    <li key={item}>
                                        <Link to="#" className="text-[13px] text-text-muted hover:text-primary transition-colors">{item}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Support + Asset/Stock Prices */}
                        <div>
                            <h3 className="text-[14px] font-semibold text-text-main mb-4">Support</h3>
                            <ul className="space-y-2.5 mb-8">
                                {['Help center', 'Contact us', 'Create account', 'ID verification', 'Account information', 'Payment methods', 'Account access', 'Supported crypto', 'Status'].map(item => (
                                    <li key={item}>
                                        <Link to="#" className="text-[13px] text-text-muted hover:text-primary transition-colors">{item}</Link>
                                    </li>
                                ))}
                            </ul>
                            <h3 className="text-[14px] font-semibold text-text-main mb-4">Asset prices</h3>
                            <ul className="space-y-2.5 mb-8">
                                {['Bitcoin price', 'Ethereum price', 'Dogecoin price', 'Solana price', 'XRP price'].map(item => (
                                    <li key={item}>
                                        <Link to="#" className="text-[13px] text-text-muted hover:text-primary transition-colors">{item}</Link>
                                    </li>
                                ))}
                            </ul>
                            <h3 className="text-[14px] font-semibold text-text-main mb-4">Stock prices</h3>
                            <ul className="space-y-2.5">
                                {['NVIDIA price', 'Apple price', 'Microsoft price', 'Amazon price'].map(item => (
                                    <li key={item}>
                                        <Link to="#" className="text-[13px] text-text-muted hover:text-primary transition-colors">{item}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                    </div>
                </div>
            </div>

            {/* Bottom bar */}
            <div className="border-t border-border">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                    {/* Left: Social icons + copyright */}
                    <div className="flex items-center gap-6">
                        {/* X / Twitter */}
                        <Link to="#" aria-label="X / Twitter" className="text-text-muted hover:text-text-main transition-colors">
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                            </svg>
                        </Link>
                        {/* LinkedIn */}
                        <Link to="#" aria-label="LinkedIn" className="text-text-muted hover:text-text-main transition-colors">
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                            </svg>
                        </Link>
                        {/* Instagram */}
                        <Link to="#" aria-label="Instagram" className="text-text-muted hover:text-text-main transition-colors">
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                            </svg>
                        </Link>
                        {/* TikTok */}
                        <Link to="#" aria-label="TikTok" className="text-text-muted hover:text-text-main transition-colors">
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.76a4.85 4.85 0 01-1.01-.07z" />
                            </svg>
                        </Link>
                    </div>

                    {/* Center: Copyright */}
                    <p className="text-[13px] text-text-muted order-last sm:order-none">
                        © 2026 Coinbase • <Link to="#" className="hover:text-primary transition-colors">Privacy</Link> • <Link to="#" className="hover:text-primary transition-colors">Terms & Conditions</Link>
                    </p>

                    {/* Right: Region selector */}
                    <div className="flex items-center gap-1 text-[13px] text-text-muted">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5a17.92 17.92 0 01-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
                        </svg>
                        <span>Global • English</span>
                    </div>
                </div>
            </div>

        </footer>
    );
};

export default Footer;
