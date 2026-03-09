import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import { cryptoAssets } from '../data/mockData';

const Home = () => {
    return (
        <div className="flex flex-col min-h-screen">

            {/* Hero Section */}
            <section className="bg-white px-4 sm:px-6 lg:px-8 py-16 md:py-24 max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center gap-12">
                {/* Image — LEFT on desktop */}
                <div className="flex-1 w-full max-w-md md:max-w-full">
                    <picture>
                        <source
                            srcSet="https://images.ctfassets.net/o10es7wu5gm1/4lbSrfvF333XkPz7WycixQ/afbeefb68eab9405594b2e9bfbb9a152/Hero__4_.png?fm=avif&w=1800&h=1800&q=65"
                            type="image/avif"
                        />
                        <source
                            srcSet="https://images.ctfassets.net/o10es7wu5gm1/4lbSrfvF333XkPz7WycixQ/afbeefb68eab9405594b2e9bfbb9a152/Hero__4_.png?fm=webp&w=1800&h=1800&q=75"
                            type="image/webp"
                        />
                        <img
                            src="https://images.ctfassets.net/o10es7wu5gm1/4lbSrfvF333XkPz7WycixQ/afbeefb68eab9405594b2e9bfbb9a152/Hero__4_.png?w=1800&h=1800&q=75"
                            alt="Coinbase app preview"
                            className="w-full h-auto object-cover"
                            width={1800}
                            height={1800}
                            loading="eager"
                        />
                    </picture>
                </div>
                {/* Text — RIGHT on desktop */}
                <div className="flex-1 space-y-8 text-center md:text-left">
                    <h1 className="text-[40px] md:text-[64px] font-bold leading-tight text-text-main tracking-tight">
                        The future of finance is here.
                    </h1>
                    <p className="text-[20px] text-text-muted font-medium max-w-2xl mx-auto md:mx-0">
                        Trade crypto and more on a platform you can trust.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto md:mx-0">
                        <Input
                            type="email"
                            placeholder="satoshi@nakamoto.com"
                        />
                        <Link to="/signup" className="shrink-0">
                            <Button className="w-full sm:w-auto">
                                Sign up
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Featured Crypto Section */}
            <section className="bg-background-alternate px-4 sm:px-6 lg:px-8 py-20 w-full">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start gap-12">

                    {/* Left: Text + CTA */}
                    <div className="flex-1 flex flex-col justify-center gap-6 md:pt-8">
                        <h2 className="text-[40px] md:text-[48px] font-bold text-text-main leading-tight">
                            Explore crypto like Bitcoin, Ethereum, and Dogecoin.
                        </h2>
                        <p className="text-[18px] text-text-muted">
                            Simply and securely buy, sell, and manage hundreds of cryptocurrencies.
                        </p>
                        <Link to="/explore" className="inline-block w-fit">
                            <Button variant="tertiary" size="default">
                                See more assets
                            </Button>
                        </Link>
                    </div>

                    {/* Right: Dark Crypto Widget */}
                    <div className="flex-1 w-full rounded-[24px] bg-background-inverse overflow-hidden shadow-elevation2">
                        {/* Tabs */}
                        <div className="flex items-center gap-1 px-4 pt-4 pb-2">
                            {['Tradable', 'Top gainers', 'New on Coinbase'].map((tab) => (
                                <button
                                    key={tab}
                                    className={`px-4 py-2 rounded-full text-[14px] font-semibold transition-colors ${tab === 'Tradable'
                                        ? 'bg-background-alternate text-text-main'
                                        : 'text-text-muted hover:text-text-inverse'
                                        }`}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>

                        {/* Crypto Rows */}
                        <div className="flex flex-col">
                            {cryptoAssets.slice(0, 6).map((asset, idx) => {
                                const isPositive = asset.change24h >= 0;
                                return (
                                    <Link
                                        key={asset.id}
                                        to={`/explore/${asset.id}`}
                                        className="flex items-center justify-between px-4 py-4 hover:bg-white/5 transition-colors border-t border-white/10 first:border-t-0"
                                    >
                                        {/* Icon + Name */}
                                        <div className="flex items-center gap-3">
                                            <div
                                                className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                                                style={{ backgroundColor: asset.color }}
                                            >
                                                {asset.symbol[0]}
                                            </div>
                                            <span className="font-semibold text-white text-[16px]">
                                                {asset.name}
                                            </span>
                                        </div>

                                        {/* Price + Change */}
                                        <div className="text-right">
                                            <div className="text-white font-semibold text-[14px]">
                                                GHS {(asset.price * 15.2).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                            </div>
                                            <div className={`text-[13px] font-semibold ${isPositive ? 'text-success' : 'text-error'}`}>
                                                {isPositive ? '↗' : '↘'} {Math.abs(asset.change24h).toFixed(2)}%
                                            </div>
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                    </div>

                </div>
            </section>


            {/* Advanced Trader Section */}
            <section className="bg-white px-4 sm:px-6 lg:px-8 py-20 w-full">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">

                    {/* Left: Real Coinbase Advanced Trade image */}
                    <div className="flex-1 w-full">
                        <picture>
                            <source
                                srcSet="https://images.ctfassets.net/o10es7wu5gm1/3FwiGvu5fYVsludi8jgOY7/14e7039558786f182123e658c6940151/Advanced.png?fm=avif&w=2014&h=1612&q=65"
                                type="image/avif"
                            />
                            <source
                                srcSet="https://images.ctfassets.net/o10es7wu5gm1/3FwiGvu5fYVsludi8jgOY7/14e7039558786f182123e658c6940151/Advanced.png?fm=webp&w=2014&h=1612&q=75"
                                type="image/webp"
                            />
                            <img
                                src="https://images.ctfassets.net/o10es7wu5gm1/3FwiGvu5fYVsludi8jgOY7/14e7039558786f182123e658c6940151/Advanced.png?w=2014&h=1612&q=75"
                                alt="Coinbase Advanced Trade platform"
                                className="w-full h-auto rounded-[24px] object-cover"
                                width={2014}
                                height={1612}
                                loading="lazy"
                            />
                        </picture>
                    </div>

                    {/* Right: Text + CTA */}
                    <div className="flex-1 flex flex-col gap-6">
                        <h2 className="text-[40px] md:text-[48px] font-bold text-text-main leading-tight">
                            Powerful tools, designed for the advanced trader.
                        </h2>
                        <p className="text-[18px] text-text-muted leading-relaxed">
                            Powerful analytical tools with the safety and security of Coinbase deliver the ultimate trading experience. Tap into sophisticated charting capabilities, real-time order books, and deep liquidity across hundreds of markets.
                        </p>
                        <Link to="/signup" className="inline-block w-fit">
                            <Button variant="tertiary" size="default">
                                Start trading
                            </Button>
                        </Link>
                    </div>

                </div>
            </section>

            {/* Coinbase One Section */}
            <section className="bg-white px-4 sm:px-6 lg:px-8 py-20 w-full">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">

                    {/* Left: Text + CTA */}
                    <div className="flex-1 flex flex-col gap-6">
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 w-fit border border-border rounded-full px-3 py-1.5">
                            <div className="w-3 h-3 rounded-full bg-primary flex items-center justify-center">
                                <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
                            </div>
                            <span className="text-[12px] font-bold tracking-widest text-text-main uppercase">Coinbase One</span>
                        </div>
                        <h2 className="text-[40px] md:text-[48px] font-bold text-text-main leading-tight">
                            Zero trading fees, more rewards.
                        </h2>
                        <p className="text-[18px] text-text-muted leading-relaxed">
                            Get more out of crypto with one membership: zero trading fees, boosted rewards, priority support, and more.
                        </p>
                        <Link to="/signup" className="inline-block w-fit">
                            <Button variant="tertiary" size="default">
                                Claim free trial
                            </Button>
                        </Link>
                    </div>

                    {/* Right: Mobile App Mockup Card */}
                    <div className="flex-1 w-full flex justify-center">
                        <div className="bg-background-alternate rounded-[32px] p-6 w-full max-w-[420px] shadow-sm">
                            {/* Phone status bar */}
                            <div className="flex justify-between items-center mb-6 px-1">
                                <span className="text-[13px] font-semibold text-text-main">3:57</span>
                                <div className="flex items-center gap-1">
                                    <svg className="w-4 h-3" viewBox="0 0 17 12" fill="currentColor"><rect x="0" y="3" width="3" height="9" rx="1" opacity="0.3" /><rect x="4.5" y="2" width="3" height="10" rx="1" opacity="0.5" /><rect x="9" y="0" width="3" height="12" rx="1" opacity="0.7" /><rect x="13.5" y="0" width="3" height="12" rx="1" /></svg>
                                    <svg className="w-4 h-3" viewBox="0 0 20 12" fill="currentColor"><rect x="0" y="2" width="17" height="9" rx="2" stroke="currentColor" strokeWidth="1.5" fill="none" /><rect x="17.5" y="4" width="2" height="4" rx="1" /><rect x="1.5" y="3.5" width="14" height="6" rx="1" opacity="0.9" /></svg>
                                </div>
                            </div>

                            {/* Success icon */}
                            <div className="flex flex-col items-center text-center mb-6">
                                <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center mb-4 shadow-elevation1">
                                    <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <h3 className="text-[20px] font-bold text-text-main">Trade successful!</h3>
                                <p className="text-[14px] text-text-muted mt-1">You got 0.012423 BTC</p>
                            </div>

                            {/* No fees card */}
                            <div className="bg-background rounded-[16px] px-4 py-3 flex items-center gap-3 mb-3 shadow-sm">
                                <span className="text-[14px] font-semibold text-text-muted">$14.68</span>
                                <div className="w-px h-4 bg-border"></div>
                                <div className="w-4 h-4 rounded-full bg-primary flex-shrink-0"></div>
                                <span className="text-[13px] font-semibold text-text-main">No trading fees with Coinbase One</span>
                            </div>

                            {/* Member benefits card */}
                            <div className="bg-background rounded-[16px] px-4 py-3 flex items-start justify-between gap-3 shadow-sm">
                                <div>
                                    <p className="text-[13px] font-bold text-text-main mb-0.5">Exclusive member benefits</p>
                                    <p className="text-[12px] text-text-muted">Coinbase One members get boosted staking rewards.</p>
                                    <button className="text-[12px] font-semibold text-primary mt-1 hover:underline">Learn more</button>
                                </div>
                                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                                    <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </section>

            {/* Base App Section */}
            <section className="bg-white px-4 sm:px-6 lg:px-8 py-20 w-full">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">

                    {/* Left: Real Base App image */}
                    <div className="flex-1 w-full">
                        <picture>
                            <source
                                srcSet="https://images.ctfassets.net/o10es7wu5gm1/5bELGzAuqD4Kh1UhKOOuut/c1f4c17cc78ce3505ec04b0eb0522895/CB_LOLP__1_.png?fm=avif&w=1200&h=960&q=65"
                                type="image/avif"
                            />
                            <source
                                srcSet="https://images.ctfassets.net/o10es7wu5gm1/5bELGzAuqD4Kh1UhKOOuut/c1f4c17cc78ce3505ec04b0eb0522895/CB_LOLP__1_.png?fm=webp&w=1200&h=960&q=75"
                                type="image/webp"
                            />
                            <img
                                src="https://images.ctfassets.net/o10es7wu5gm1/5bELGzAuqD4Kh1UhKOOuut/c1f4c17cc78ce3505ec04b0eb0522895/CB_LOLP__1_.png?w=1200&h=960&q=75"
                                alt="Coinbase Base App"
                                className="w-full h-auto rounded-[24px] object-cover"
                                width={1200}
                                height={960}
                                loading="lazy"
                            />
                        </picture>
                    </div>

                    {/* Right: Text + CTA */}
                    <div className="flex-1 flex flex-col gap-6">
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 w-fit border border-border rounded-full px-3 py-1.5">
                            <div className="w-3 h-3 rounded-full bg-text-main flex items-center justify-center">
                                <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
                            </div>
                            <span className="text-[12px] font-bold tracking-widest text-text-main uppercase">Base App</span>
                        </div>
                        <h2 className="text-[40px] md:text-[48px] font-bold text-text-main leading-tight">
                            Countless ways to earn crypto with the Base App.
                        </h2>
                        <p className="text-[18px] text-text-muted leading-relaxed">
                            An everything app to trade, create, discover, and chat, all in one place.
                        </p>
                        <Link to="#" className="inline-block w-fit">
                            <Button variant="tertiary" size="default">
                                Learn more
                            </Button>
                        </Link>
                    </div>

                </div>
            </section>

            {/* Learn Section */}
            <section className="bg-background-alternate px-4 sm:px-6 lg:px-8 py-20 w-full">
                <div className="max-w-7xl mx-auto">

                    {/* Header row */}
                    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
                        <h2 className="text-[40px] md:text-[48px] font-bold text-text-main leading-tight max-w-sm">
                            New to crypto? Learn some crypto basics
                        </h2>
                        <div className="flex flex-col gap-4 max-w-sm">
                            <p className="text-[16px] text-primary leading-relaxed">
                                Beginner guides, practical tips, and market updates for first-timers, experienced investors, and everyone in between
                            </p>
                            <Link to="/learn" className="inline-block w-fit">
                                <Button variant="tertiary" size="default">
                                    Read More
                                </Button>
                            </Link>
                        </div>
                    </div>

                    {/* Article cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                        {/* Card 1 — USDC */}
                        <Link to="/learn" className="group flex flex-col gap-4 cursor-pointer">
                            <div className="w-full aspect-[4/3] rounded-[16px] overflow-hidden bg-black flex items-center justify-center">
                                {/* Orbit rings + dollar icon */}
                                <div className="relative w-32 h-32 flex items-center justify-center">
                                    <div className="absolute inset-0 rounded-full border-2 border-white/10 scale-100"></div>
                                    <div className="absolute inset-0 rounded-full border border-red-500/40 scale-125 rotate-12"></div>
                                    <div className="absolute inset-0 rounded-full border border-blue-400/30 scale-150 -rotate-12"></div>
                                    <div className="absolute inset-0 rounded-full border border-yellow-400/20 scale-[1.75] rotate-45"></div>
                                    <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center shadow-lg z-10">
                                        <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <h3 className="text-[18px] font-bold text-text-main leading-snug mb-2 group-hover:text-primary transition-colors">
                                    USDC: The digital dollar for the global crypto economy
                                </h3>
                                <p className="text-[14px] text-text-muted leading-relaxed line-clamp-3">
                                    Coinbase believes crypto will be part of the solution for creating an open financial system that is both more efficient and more...
                                </p>
                            </div>
                        </Link>

                        {/* Card 2 — Bank */}
                        <Link to="/learn" className="group flex flex-col gap-4 cursor-pointer">
                            <div className="w-full aspect-[4/3] rounded-[16px] overflow-hidden bg-blue-500 flex items-center justify-center relative">
                                {/* Phone with bank */}
                                <div className="relative w-28 h-36 bg-white rounded-[16px] shadow-lg flex flex-col items-center justify-center gap-2 border-4 border-white">
                                    <svg className="w-10 h-10 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
                                    </svg>
                                    <div className="flex gap-1">
                                        <div className="w-3 h-3 rounded-full bg-yellow-400 border border-yellow-500"></div>
                                        <div className="w-3 h-3 rounded-full bg-yellow-400 border border-yellow-500"></div>
                                    </div>
                                </div>
                                {/* Coins floating */}
                                <div className="absolute top-4 left-6 w-6 h-6 rounded-full bg-yellow-400 flex items-center justify-center">
                                    <span className="text-[8px] font-bold text-yellow-800">$</span>
                                </div>
                                <div className="absolute top-6 right-6 w-5 h-5 rounded-full bg-yellow-400 flex items-center justify-center">
                                    <span className="text-[7px] font-bold text-yellow-800">$</span>
                                </div>
                            </div>
                            <div>
                                <h3 className="text-[18px] font-bold text-text-main leading-snug mb-2 group-hover:text-primary transition-colors">
                                    Can crypto really replace your bank account?
                                </h3>
                                <p className="text-[14px] text-text-muted leading-relaxed line-clamp-3">
                                    If you're a big enough fan of crypto, you've probably heard the phrase "be your own bank" or the term "bankless" — the idea being that...
                                </p>
                            </div>
                        </Link>

                        {/* Card 3 — Best time to invest */}
                        <Link to="/learn" className="group flex flex-col gap-4 cursor-pointer">
                            <div className="w-full aspect-[4/3] rounded-[16px] overflow-hidden bg-[#b8c9b5] flex items-center justify-center relative">
                                {/* Hand holding bitcoin */}
                                <div className="relative flex items-end justify-center w-full h-full p-4">
                                    {/* Floating app icons */}
                                    <div className="absolute top-4 left-6 w-8 h-8 rounded-[8px] bg-blue-500 opacity-80"></div>
                                    <div className="absolute top-4 right-8 w-8 h-8 rounded-[8px] bg-green-500 opacity-80"></div>
                                    <div className="absolute top-14 right-4 w-6 h-6 rounded-[6px] bg-orange-500 opacity-80"></div>
                                    <div className="absolute top-14 left-4 w-6 h-6 rounded-[6px] bg-purple-500 opacity-80"></div>
                                    {/* Bitcoin coin */}
                                    <div className="w-14 h-14 rounded-full bg-yellow-400 border-4 border-yellow-500 flex items-center justify-center shadow-md mb-6 z-10">
                                        <span className="text-[18px] font-bold text-yellow-800">₿</span>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <h3 className="text-[18px] font-bold text-text-main leading-snug mb-2 group-hover:text-primary transition-colors">
                                    When is the best time to invest in crypto?
                                </h3>
                                <p className="text-[14px] text-text-muted leading-relaxed line-clamp-3">
                                    Cryptocurrencies like Bitcoin can experience daily (or even hourly) price volatility. As with any kind of investment, volatility may cause...
                                </p>
                            </div>
                        </Link>

                    </div>
                </div>
            </section>

            {/* Bottom CTA Section */}
            <section className="bg-white px-4 sm:px-6 lg:px-8 py-20 w-full">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">

                    {/* Left: Text + Email + Sign up */}
                    <div className="flex-1 flex flex-col gap-6">
                        <h2 className="text-[48px] md:text-[64px] font-bold text-text-main leading-tight">
                            Take control of your money
                        </h2>
                        <p className="text-[18px] text-text-muted">
                            Start your <span className="text-primary">portfolio</span> today and discover <span className="text-primary">crypto</span>
                        </p>
                        <div className="flex gap-3 max-w-md">
                            <Input
                                type="email"
                                placeholder="satoshi@nakamoto.com"
                            />
                            <Link to="/signup" className="shrink-0">
                                <Button className="w-full">Sign up</Button>
                            </Link>
                        </div>
                    </div>

                    {/* Right: Real crypto coins image */}
                    <div className="flex-1 w-full flex justify-center">
                        <picture>
                            <source
                                srcSet="https://images.ctfassets.net/o10es7wu5gm1/3Ib1lnukt8MvV4bDjH2jm7/00bd55a880ce264f3b77253b837760b2/image.png?fm=avif&h=3200&q=65"
                                type="image/avif"
                            />
                            <source
                                srcSet="https://images.ctfassets.net/o10es7wu5gm1/3Ib1lnukt8MvV4bDjH2jm7/00bd55a880ce264f3b77253b837760b2/image.png?fm=webp&h=3200&q=75"
                                type="image/webp"
                            />
                            <img
                                src="https://images.ctfassets.net/o10es7wu5gm1/3Ib1lnukt8MvV4bDjH2jm7/00bd55a880ce264f3b77253b837760b2/image.png?h=3200&q=75"
                                alt="Crypto coins"
                                className="w-full h-auto max-w-[500px] object-contain"
                                loading="lazy"
                            />
                        </picture>
                    </div>

                </div>
            </section>

        </div>
    );
};

export default Home;
