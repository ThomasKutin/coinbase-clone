import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Card from '../components/common/Card';
import CryptoRow from '../components/crypto/CryptoRow';
import { cryptoAssets } from '../data/mockData';

const Home = () => {
    return (
        <div className="flex flex-col min-h-screen">

            {/* Hero Section */}
            <section className="bg-white px-4 sm:px-6 lg:px-8 py-16 md:py-24 max-w-7xl mx-auto w-full flex flex-col-reverse md:flex-row items-center gap-12">
                <div className="flex-1 space-y-8 text-center md:text-left">
                    <h1 className="text-[40px] md:text-[64px] font-bold leading-tight text-text-main tracking-tight">
                        The future of finance is here
                    </h1>
                    <p className="text-[20px] text-text-muted font-medium max-w-2xl mx-auto md:mx-0">
                        Trade crypto and more on a platform you can trust.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto md:mx-0">
                        <Input
                            type="email"
                            placeholder="Email address"
                            className="h-[56px] text-lg"
                        />
                        <Link to="/signup">
                            <Button size="lg" className="w-full sm:w-auto h-[56px]">
                                Sign up
                            </Button>
                        </Link>
                    </div>
                </div>
                <div className="flex-1 w-full max-w-md md:max-w-full">
                    {/* Mockup Image Placeholder */}
                    <div className="relative aspect-[4/3] bg-surface rounded-2xl overflow-hidden shadow-elevation1 border border-border flex items-center justify-center p-8">
                        <div className="w-full h-full bg-white rounded-xl shadow-sm border border-border flex flex-col p-6 space-y-6 shrink-0">
                            <div className="flex justify-between items-center">
                                <div className="h-6 w-24 bg-surface rounded"></div>
                                <div className="h-8 w-8 bg-primary/10 rounded-full"></div>
                            </div>
                            <div className="h-12 w-48 bg-surface rounded"></div>
                            <div className="space-y-3">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="flex gap-4 items-center">
                                        <div className="h-10 w-10 bg-surface rounded-full shrink-0"></div>
                                        <div className="space-y-2 flex-1">
                                            <div className="h-4 w-full bg-surface rounded"></div>
                                            <div className="h-3 w-2/3 bg-surface rounded"></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Decorative elements */}
                        <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/20 rounded-full blur-3xl"></div>
                        <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
                    </div>
                </div>
            </section>

            {/* Featured Crypto Section */}
            <section className="bg-surface px-4 sm:px-6 lg:px-8 py-16 w-full">
                <div className="max-w-7xl mx-auto">
                    <div className="flex justify-between items-end mb-8">
                        <h2 className="text-3xl font-bold text-text-main">Explore crypto like Bitcoin, Ethereum, and Dogecoin</h2>
                        <Link to="/explore">
                            <Button variant="link" className="hidden sm:inline-flex text-lg font-semibold text-primary">
                                See more assets
                            </Button>
                        </Link>
                    </div>

                    <Card padding="none" className="overflow-hidden">
                        <div className="hidden md:grid grid-cols-12 text-sm text-text-muted font-semibold px-4 py-3 border-b border-border bg-white">
                            <div className="col-span-4">Name</div>
                            <div className="col-span-2">Price</div>
                            <div className="col-span-2">Change</div>
                            <div className="col-span-2 text-center">Chart</div>
                            <div className="col-span-2 text-right">Action</div>
                        </div>
                        <div className="flex flex-col">
                            {cryptoAssets.slice(0, 4).map(asset => (
                                <div key={asset.id} className="relative w-full">
                                    <CryptoRow asset={asset} />
                                </div>
                            ))}
                        </div>
                    </Card>

                    <div className="mt-8 text-center sm:hidden">
                        <Link to="/explore">
                            <Button variant="outline" className="w-full">
                                See all assets
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="bg-white px-4 sm:px-6 lg:px-8 py-24 max-w-7xl mx-auto w-full text-center">
                <h2 className="text-3xl font-bold text-text-main mb-16">Creating the crypto economy</h2>
                <div className="grid md:grid-cols-3 gap-12">
                    <div className="space-y-4">
                        <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-6">
                            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold">Secure storage</h3>
                        <p className="text-text-muted">We store the vast majority of the digital assets in secure offline storage.</p>
                    </div>
                    <div className="space-y-4">
                        <div className="mx-auto w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mb-6">
                            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold">Protected by insurance</h3>
                        <p className="text-text-muted">Coinbase maintains crypto insurance and all USD cash balances are covered by FDIC insurance, up to a maximum of $250,000.</p>
                    </div>
                    <div className="space-y-4">
                        <div className="mx-auto w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-green-600 mb-6">
                            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold">Industry best practices</h3>
                        <p className="text-text-muted">Coinbase supports a variety of the most popular digital currencies.</p>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="bg-primary px-4 py-16 text-center text-white">
                <h2 className="text-3xl font-bold mb-6">Earn up to $14 worth of crypto</h2>
                <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
                    Discover how specific cryptocurrencies work — and get a bit of each crypto to try out for yourself.
                </p>
                <Link to="/signup">
                    <Button variant="secondary" size="lg" className="rounded-full shadow-lg bg-white text-primary hover:bg-surface">
                        Start earning
                    </Button>
                </Link>
            </section>

        </div>
    );
};

export default Home;
