import React from 'react';
import { LineChart, Line, ResponsiveContainer, YAxis } from 'recharts';
import { cn } from '../../utils/cn';

const PriceChart = ({ data, color, isPositive, className }) => {
    // Determine color based on trend if not explicitly provided
    const strokeColor = color || (isPositive ? '#098551' : '#CF202F');

    // Find min and max for YAxis domain to give the sparkline some padding
    const minPrice = Math.min(...data.map(d => d.price));
    const maxPrice = Math.max(...data.map(d => d.price));
    const padding = (maxPrice - minPrice) * 0.1;

    return (
        <div className={cn("h-[60px] w-[120px]", className)}>
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                    <YAxis
                        domain={[minPrice - padding, maxPrice + padding]}
                        hide={true}
                    />
                    <Line
                        type="monotone"
                        dataKey="price"
                        stroke={strokeColor}
                        strokeWidth={1.5}
                        dot={false}
                        isAnimationActive={false}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};

export default PriceChart;
