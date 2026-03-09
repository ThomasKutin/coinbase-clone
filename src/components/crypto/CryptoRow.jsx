import React from 'react';
import { Link } from 'react-router-dom';
import PriceChart from './PriceChart';
import Button from '../common/Button';
import { BitcoinIcon, EthereumIcon, SolanaIcon } from '../common/Icons';

const CryptoRow = ({ asset }) => {
    const isPositive = asset.change24h >= 0;

    return (
        <Link
            to={`/explore/${asset.id}`}
            className="grid grid-cols-12 items-center border-t border-border py-4 px-4 hover:bg-surface transition-colors cursor-pointer group"
        >
            {/* Name & Logo (Col 1-4) */}
            <div className="col-span-6 md:col-span-4 flex items-center gap-4">
                <div className="h-8 w-8 flex items-center justify-center flex-shrink-0 relative">
                    {asset.id === 'bitcoin' && <BitcoinIcon className="w-8 h-8 absolute inset-0 rounded-full" />}
                    {asset.id === 'ethereum' && <EthereumIcon className="w-8 h-8 absolute inset-0 rounded-full" />}
                    {asset.id === 'solana' && <SolanaIcon className="w-8 h-8 absolute inset-0 rounded-full" />}
                    {asset.id !== 'bitcoin' && asset.id !== 'ethereum' && asset.id !== 'solana' && (
                        <div
                            className="w-full h-full rounded-full flex items-center justify-center text-white font-bold text-[10px]"
                            style={{ backgroundColor: asset.color }}
                        >
                            {asset.symbol[0]}
                        </div>
                    )}
                </div>
                <div>
                    <h4 className="font-semibold text-text-main group-hover:text-primary transition-colors">
                        {asset.name}
                    </h4>
                    <span className="text-sm text-text-muted hidden sm:inline">{asset.symbol}</span>
                </div>
            </div>

            {/* Price (Col 5-6) */}
            <div className="col-span-3 md:col-span-2 text-right md:text-left font-semibold text-text-main">
                ${asset.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>

            {/* 24h Change (Col 7-8) */}
            <div className={`col-span-3 md:col-span-2 text-right md:text-left font-semibold ${isPositive ? 'text-success' : 'text-error'}`}>
                {isPositive ? '+' : ''}{asset.change24h}%
            </div>

            {/* Chart (Col 9-10) - Hidden on mobile */}
            <div className="hidden md:block col-span-2">
                <PriceChart data={asset.chartData} isPositive={isPositive} />
            </div>

            {/* Action Button (Col 11-12) - Hidden on mobile */}
            <div className="hidden md:flex col-span-2 justify-end">
                <Button variant="secondary" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                    Buy
                </Button>
            </div>
        </Link>
    );
};

export default CryptoRow;
