import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/common/Card';
import Input from '../components/common/Input';
import CryptoRow from '../components/crypto/CryptoRow';
import { cryptoAssets } from '../data/mockData';
import { SearchIcon } from '../components/common/Icons';
import { cn } from '../utils/cn';

const Explore = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [activeTab, setActiveTab] = useState('All assets');

    const tabs = ['All assets', 'Tradable', 'Gainers', 'Losers'];

    let filteredAssets = cryptoAssets.filter(asset =>
        asset.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        asset.symbol.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // Simple sorting simulation based on tabs
    if (activeTab === 'Gainers') {
        filteredAssets = [...filteredAssets].sort((a, b) => b.change24h - a.change24h).filter(a => a.change24h > 0);
    } else if (activeTab === 'Losers') {
        filteredAssets = [...filteredAssets].sort((a, b) => a.change24h - b.change24h).filter(a => a.change24h < 0);
    }

    return (
        <div className="bg-surface min-h-screen py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">

                {/* Breadcrumb & Header */}
                <div className="mb-8">
                    <div className="flex text-sm text-text-muted mb-4 font-semibold">
                        <Link to="/" className="hover:text-primary transition-colors">Home</Link>
                        <span className="mx-2">&gt;</span>
                        <span className="text-text-main">Explore</span>
                    </div>
                    <h1 className="text-4xl font-bold text-text-main mb-3">Explore the cryptoeconomy</h1>
                    <p className="text-lg text-text-muted">Market tracking, price charts, and news.</p>
                </div>

                {/* Global Market Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                    <Card padding="sm" className="bg-white">
                        <span className="text-sm text-text-muted font-semibold">Global Market Cap</span>
                        <div className="text-xl font-bold mt-1 text-text-main">$2.4T</div>
                        <span className="text-sm text-success font-semibold flex items-center mt-1">
                            <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
                            1.2%
                        </span>
                    </Card>
                    <Card padding="sm" className="bg-white">
                        <span className="text-sm text-text-muted font-semibold">24h Volume</span>
                        <div className="text-xl font-bold mt-1 text-text-main">$98B</div>
                        <span className="text-sm text-error font-semibold flex items-center mt-1">
                            <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
                            0.4%
                        </span>
                    </Card>
                    <Card padding="sm" className="hidden md:block bg-white">
                        <span className="text-sm text-text-muted font-semibold">BTC Dominance</span>
                        <div className="text-xl font-bold mt-1 text-text-main">52.4%</div>
                    </Card>
                    <Card padding="sm" className="hidden md:block bg-white">
                        <span className="text-sm text-text-muted font-semibold">ETH Dominance</span>
                        <div className="text-xl font-bold mt-1 text-text-main">17.2%</div>
                    </Card>
                </div>

                {/* Search & Tabs */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-6">
                    <div className="flex space-x-6 border-b border-border w-full md:w-auto">
                        {tabs.map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={cn(
                                    "pb-3 text-base font-semibold transition-colors relative",
                                    activeTab === tab ? "text-primary" : "text-text-muted hover:text-text-main"
                                )}
                            >
                                {tab}
                                {activeTab === tab && (
                                    <div className="absolute bottom-0 left-0 w-full h-[2px] bg-primary"></div>
                                )}
                            </button>
                        ))}
                    </div>

                    <div className="relative w-full md:w-80 shrink-0">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-muted">
                            <SearchIcon className="w-[18px] h-[18px]" />
                        </div>
                        <Input
                            placeholder="Search for an asset"
                            className="pl-10 rounded-full bg-white font-medium"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>

                {/* Assets Table */}
                <Card padding="none" className="overflow-visible bg-white relative rounded-[12px] border border-border shadow-elevation1">
                    {/* Sticky Header Row */}
                    <div className="sticky top-[68px] z-20 rounded-t-[12px] hidden md:grid grid-cols-12 text-xs uppercase tracking-wider text-text-muted font-bold px-4 py-4 border-b border-border bg-white shadow-sm">
                        <div className="col-span-4 pl-2">Name</div>
                        <div className="col-span-2">Price</div>
                        <div className="col-span-2">Change</div>
                        <div className="col-span-2 text-center">Market Cap</div>
                        <div className="col-span-2 text-right pr-2">Action</div>
                    </div>

                    <div className="flex flex-col pb-2">
                        {filteredAssets.length > 0 ? (
                            filteredAssets.map(asset => (
                                <div key={asset.id} className="relative w-full">
                                    <CryptoRow asset={asset} />
                                </div>
                            ))
                        ) : (
                            <div className="p-12 text-center text-text-muted font-medium flex flex-col items-center">
                                <SearchIcon className="w-12 h-12 text-border mb-4 opacity-50" />
                                <p>No assets found matching "{searchQuery}"</p>
                            </div>
                        )}
                    </div>
                </Card>

            </div>
        </div>
    );
};

export default Explore;
