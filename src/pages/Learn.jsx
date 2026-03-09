import React from 'react';
import Card from '../components/common/Card';
import { learnArticles } from '../data/mockData';

const Learn = () => {
    return (
        <div className="bg-surface min-h-screen py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="text-center md:text-left mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-text-main mb-6">Explore the crypto economy</h1>
                    <p className="text-xl text-text-muted max-w-3xl font-medium">
                        Learn the basics, discover how crypto works, and get updates on the market.
                    </p>
                </div>

                {/* Featured Article */}
                <div className="mb-12 cursor-pointer group">
                    <div className="bg-white rounded-2xl overflow-hidden flex flex-col md:flex-row shadow-elevation1 border border-border group-hover:shadow-lg transition-all">
                        <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                            <span className="text-xs font-bold text-primary tracking-wider uppercase mb-4">Crypto Basics</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-text-main mb-4 group-hover:text-primary transition-colors">A Beginner's Guide to Cryptocurrency</h2>
                            <p className="text-lg text-text-muted mb-6">
                                Understand the foundations of cryptocurrency, how blockchain works, and what it means for the future of finance.
                            </p>
                            <span className="text-sm font-semibold text-text-main uppercase tracking-wider">3 min read</span>
                        </div>
                        <div className="md:w-1/2 bg-blue-50 relative aspect-[4/3] md:aspect-auto">
                            {/* Abstract Illustration Placeholder */}
                            <div className="absolute inset-0 flex items-center justify-center p-12">
                                <div className="w-48 h-48 bg-blue-400 rounded-full mix-blend-multiply filter blur-2xl opacity-50 animate-pulse"></div>
                                <div className="w-48 h-48 bg-purple-400 rounded-full mix-blend-multiply filter blur-2xl opacity-50 animate-pulse absolute ml-20 mt-20"></div>
                                <svg className="w-32 h-32 text-primary z-10" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5v-9c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5v9c0 .83-.67 1.5-1.5 1.5s-1.5-.67-1.5-1.5z" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Guides Section */}
                <div className="mb-8">
                    <h3 className="text-2xl font-bold text-text-main mb-6">Popular Guides</h3>
                    <div className="grid md:grid-cols-3 gap-6">
                        {learnArticles.map((article) => (
                            <Card key={article.id} padding="none" hover={true} className="flex flex-col h-full">
                                <div className={`aspect-video w-full ${article.imageColor} relative overflow-hidden flex items-center justify-center`}>
                                    {/* Abstract shape */}
                                    <div className="w-24 h-24 bg-white/40 rounded-3xl transform rotate-12 backdrop-blur-sm shadow-lg"></div>
                                    <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                                        <div className="h-2 w-8 bg-white/60 rounded-full"></div>
                                        <div className="h-2 w-16 bg-white/40 rounded-full"></div>
                                    </div>
                                </div>
                                <div className="p-6 flex flex-col flex-1">
                                    <span className="text-xs font-bold text-text-muted uppercase tracking-wider mb-2">
                                        {article.category}
                                    </span>
                                    <h4 className="text-xl font-bold text-text-main mb-3 line-clamp-2">
                                        {article.title}
                                    </h4>
                                    <p className="text-text-muted mb-4 line-clamp-3 font-medium">
                                        {article.description}
                                    </p>
                                    <div className="mt-auto">
                                        <span className="text-sm font-semibold text-text-main uppercase tracking-wider">
                                            Read article
                                        </span>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Learn;
