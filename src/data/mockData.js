// Helper function to generate dummy chart data
const generateChartData = (startPrice, volatility, trend) => {
    let currentPrice = startPrice;
    const data = [];
    for (let i = 0; i < 24; i++) {
        data.push({ time: i, price: currentPrice });
        currentPrice += (Math.random() - 0.5) * volatility + trend;
    }
    return data;
};

export const cryptoAssets = [
    {
        id: 'bitcoin',
        name: 'Bitcoin',
        symbol: 'BTC',
        price: 64230.50,
        change24h: 2.34,
        marketCap: '1.2T',
        volume24h: '32B',
        chartData: generateChartData(62000, 1000, 100),
        color: '#F7931A',
    },
    {
        id: 'ethereum',
        name: 'Ethereum',
        symbol: 'ETH',
        price: 3450.20,
        change24h: -1.20,
        marketCap: '415B',
        volume24h: '15B',
        chartData: generateChartData(3500, 50, -2),
        color: '#627EEA',
    },
    {
        id: 'solana',
        name: 'Solana',
        symbol: 'SOL',
        price: 145.80,
        change24h: 8.50,
        marketCap: '65B',
        volume24h: '4B',
        chartData: generateChartData(135, 5, 0.5),
        color: '#14F195',
    },
    {
        id: 'cardano',
        name: 'Cardano',
        symbol: 'ADA',
        price: 0.58,
        change24h: 0.45,
        marketCap: '20B',
        volume24h: '800M',
        chartData: generateChartData(0.57, 0.02, 0.001),
        color: '#0033AD',
    },
    {
        id: 'xrp',
        name: 'XRP',
        symbol: 'XRP',
        price: 0.62,
        change24h: -0.80,
        marketCap: '34B',
        volume24h: '1.2B',
        chartData: generateChartData(0.63, 0.01, -0.001),
        color: '#23292F',
    }
];

export const learnArticles = [
    {
        id: 1,
        title: 'What is Bitcoin?',
        description: 'Learn the basics of the first cryptocurrency and how it works.',
        category: 'CRYPTO BASICS',
        imageColor: 'bg-orange-100',
    },
    {
        id: 2,
        title: 'How to set up a crypto wallet',
        description: 'A step-by-step guide to securing your digital assets.',
        category: 'TUTORIAL',
        imageColor: 'bg-blue-100',
    },
    {
        id: 3,
        title: 'What is DeFi?',
        description: 'An introduction to Decentralized Finance and its use cases.',
        category: 'TUTORIAL',
        imageColor: 'bg-green-100',
    }
];
