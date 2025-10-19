import { useEffect, useRef } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, ArcElement, Filler } from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import { Lock, Zap, TrendingUp, BarChart3, Droplet, Settings, Check, X } from 'lucide-react';
import logoImage from '@assets/8AzerIAQ_400x400_1760893028875.jpg';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, ArcElement, Filler);

export default function Home() {
  const tvlChartData = {
    labels: ['2020', '2021', '2022', '2023', '2024'],
    datasets: [
      {
        label: 'Bitcoin Market Cap ($T)',
        data: [0.5, 1.2, 0.8, 0.9, 1.3],
        borderColor: '#ffff00',
        backgroundColor: 'rgba(255, 255, 0, 0.1)',
        tension: 0.4,
      },
      {
        label: 'DeFi TVL ($B)',
        data: [15, 180, 50, 45, 100],
        borderColor: '#4caf50',
        backgroundColor: 'rgba(76, 175, 80, 0.1)',
        tension: 0.4,
      },
    ],
  };

  const utilizationChartData = {
    labels: ['Active Trading', 'Idle/HODLing'],
    datasets: [
      {
        data: [15, 85],
        backgroundColor: ['#ffff00', '#333333'],
        borderColor: ['#ffff00', '#555555'],
        borderWidth: 2,
      },
    ],
  };

  const feeChartData = {
    labels: ['GOATUP', 'Uniswap', 'dYdX', 'CEX Average'],
    datasets: [
      {
        label: 'Trading Fees (%)',
        data: [0.05, 0.3, 0.15, 0.1],
        backgroundColor: ['#ffff00', '#666666', '#888888', '#aaaaaa'],
        borderColor: '#ffff00',
        borderWidth: 2,
      },
    ],
  };

  const leverageChartData = {
    labels: ['5x', '10x', '20x', '30x', '40x', '50x'],
    datasets: [
      {
        label: 'Liquidation Threshold (%)',
        data: [80, 70, 60, 55, 52, 50],
        borderColor: '#ffff00',
        backgroundColor: 'rgba(255, 255, 0, 0.2)',
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const projectionChartData = {
    labels: ['2024 Q4', '2025 Q1', '2025 Q2', '2025 Q3', '2025 Q4', '2026', '2027'],
    datasets: [
      {
        label: 'Bitcoin in DeFi ($B)',
        data: [13, 25, 50, 85, 130, 200, 300],
        borderColor: '#ffff00',
        backgroundColor: 'rgba(255, 255, 0, 0.1)',
        tension: 0.4,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        labels: {
          color: '#ffffff',
        },
      },
    },
    scales: {
      y: {
        ticks: { color: '#cccccc' },
        grid: { color: '#333333' },
      },
      x: {
        ticks: { color: '#cccccc' },
        grid: { color: '#333333' },
      },
    },
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        labels: {
          color: '#ffffff',
        },
      },
    },
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <div className="hero bg-gradient-to-br from-black to-[#1a1a1a] py-20 px-5 text-center border-b-[3px] border-[#ffff00]">
        <div className="hero-logo w-[120px] h-[120px] mx-auto mb-8 bg-[#ffff00] rounded-[20px] flex items-center justify-center shadow-[0_10px_40px_rgba(255,255,0,0.3)]">
          <img 
            src={logoImage} 
            alt="GOATUP Logo" 
            className="w-full h-full object-cover rounded-[20px]"
            data-testid="img-logo"
          />
        </div>
        <h1 className="text-5xl md:text-6xl font-black mb-5 text-[#ffff00] tracking-[2px] uppercase" data-testid="text-title">
          GOATUP
        </h1>
        <div className="text-2xl text-[#cccccc] mb-8" data-testid="text-subtitle">
          Unleashing Bitcoin's True Potential in DeFi
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <span className="data-point inline-block bg-[#ffff00] text-black px-4 py-1 rounded-[20px] font-bold" data-testid="badge-hero-marketcap">
            $1.3T+ Bitcoin Market Cap
          </span>
          <span className="data-point inline-block bg-[#ffff00] text-black px-4 py-1 rounded-[20px] font-bold" data-testid="badge-hero-pairs">
            50+ Trading Pairs
          </span>
          <span className="data-point inline-block bg-[#ffff00] text-black px-4 py-1 rounded-[20px] font-bold" data-testid="badge-hero-leverage">
            Up to 50x Leverage
          </span>
        </div>
      </div>

      <div className="container max-w-[1200px] mx-auto px-5 py-16">
        {/* Key Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 my-16">
          {[
            { number: '$1.3T', label: 'Bitcoin Market Cap' },
            { number: '85%', label: 'BTC Held Idle' },
            { number: '50+', label: 'Supported Assets' },
            { number: '50x', label: 'Max Leverage' },
          ].map((stat, index) => (
            <div
              key={index}
              className="bg-[#1a1a1a] border-2 border-[#ffff00] rounded-[15px] p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_40px_rgba(255,255,0,0.4)] hover:bg-[#222222]"
              data-testid={`card-stat-${index}`}
            >
              <div className="text-5xl font-bold text-[#ffff00] mb-3" data-testid={`text-stat-number-${index}`}>
                {stat.number}
              </div>
              <div className="text-lg text-[#cccccc] uppercase tracking-wider" data-testid={`text-stat-label-${index}`}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* The Bitcoin Paradox */}
        <div className="my-20">
          <h2 className="text-4xl mb-8 text-[#ffff00] border-l-[5px] border-[#ffff00] pl-5" data-testid="text-section-title-paradox">
            The Bitcoin Paradox: A $1.3 Trillion Sleeping Giant
          </h2>
          <p className="my-5 text-lg text-[#cccccc]">
            For over a decade, Bitcoin has reigned as digital gold—a store of value that commands respect and drives markets. Yet beneath this gleaming success lies a profound irony: the world's most valuable cryptocurrency sits largely dormant, with{' '}
            <span className="inline-block bg-[#ffff00] text-black px-4 py-1 rounded-[20px] font-bold" data-testid="badge-btc-idle">
              approximately 85%
            </span>{' '}
            locked away in wallets, generating nothing while the DeFi revolution surges forward.
          </p>

          <div className="bg-[#1a1a1a] rounded-[15px] p-8 my-10 border-2 border-[#ffff00]">
            <div className="text-2xl mb-5 text-[#ffff00] text-center">
              Bitcoin vs DeFi Total Value Locked (2020-2024)
            </div>
            <Line data={tvlChartData} options={chartOptions} />
          </div>

          <p className="my-5 text-lg text-[#cccccc]">
            Bitcoin holders face an impossible choice—keep their BTC secure but idle, or venture into risky wrapped token solutions that compromise the very principles of decentralization and trustlessness. This paradox has haunted the ecosystem while{' '}
            <span className="inline-block bg-[#ffff00] text-black px-4 py-1 rounded-[20px] font-bold" data-testid="badge-defi-tvl">
              $100B+ in DeFi TVL
            </span>{' '}
            flows through Ethereum and other chains.
          </p>
        </div>

        {/* Market Opportunity */}
        <div className="my-20">
          <h2 className="text-4xl mb-8 text-[#ffff00] border-l-[5px] border-[#ffff00] pl-5" data-testid="text-section-title-opportunity">
            The Untapped Opportunity
          </h2>

          <div className="bg-[#1a1a1a] rounded-[15px] p-8 my-10 border-2 border-[#ffff00]">
            <div className="text-2xl mb-5 text-[#ffff00] text-center">
              Bitcoin Capital Utilization Analysis
            </div>
            <div className="max-w-md mx-auto">
              <Doughnut data={utilizationChartData} options={doughnutOptions} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 my-16">
            {[
              { number: '19.6M', label: 'BTC in Circulation' },
              { number: '~3M', label: 'BTC Actively Traded' },
              { number: '$1.1T+', label: 'Idle BTC Value' },
              { number: '<1%', label: 'BTC in DeFi' },
            ].map((stat, index) => (
              <div
                key={index}
                className="bg-[#1a1a1a] border-2 border-[#ffff00] rounded-[15px] p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_40px_rgba(255,255,0,0.4)] hover:bg-[#222222]"
                data-testid={`card-opportunity-${index}`}
              >
                <div className="text-5xl font-bold text-[#ffff00] mb-3">{stat.number}</div>
                <div className="text-lg text-[#cccccc] uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* GOATUP Solution */}
        <div className="my-20">
          <h2 className="text-4xl mb-8 text-[#ffff00] border-l-[5px] border-[#ffff00] pl-5" data-testid="text-section-title-solution">
            Enter GOATUP: Where Bitcoin Becomes Productive Capital
          </h2>
          <p className="my-5 text-lg text-[#cccccc]">
            GOATUP represents a fundamental shift in how we think about Bitcoin in the DeFi landscape. Built as the first native perpetual decentralized exchange on GOAT Network, GOATUP solves Bitcoin's productivity problem through an elegant innovation: <strong>lossless collateral</strong>.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 my-10">
            {[
              { Icon: Lock, title: 'Native BTC Collateral', desc: 'No wrapping, no intermediaries. Your Bitcoin remains your Bitcoin while working as productive capital.' },
              { Icon: Zap, title: 'ZK Rollup Technology', desc: 'Bitcoin-native Layer 2 scalability with zero-knowledge proofs for security and privacy.' },
              { Icon: TrendingUp, title: 'Full Price Exposure', desc: 'Maintain 100% exposure to Bitcoin price movements while accessing DeFi opportunities.' },
              { Icon: BarChart3, title: '50+ Asset Trading', desc: 'Trade BTC, ETH, SOL, BNB, and dozens more with up to 50x leverage.' },
              { Icon: Droplet, title: 'Zero Impermanent Loss', desc: 'Single-asset liquidity provision eliminates the notorious impermanent loss problem.' },
              { Icon: Settings, title: 'Ultra-Low Fees', desc: 'Minimal swap fees and price impact even on larger trades.' },
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-[#1a1a1a] border-2 border-[#333333] rounded-[15px] p-8 transition-all duration-300 hover:border-[#ffff00] hover:shadow-[0_0_30px_rgba(255,255,0,0.3)] hover:bg-[#222222]"
                data-testid={`card-feature-${index}`}
              >
                <feature.Icon className="w-12 h-12 text-[#ffff00] mb-4" />
                <div className="text-2xl text-[#ffff00] mb-4">{feature.title}</div>
                <p className="text-[#cccccc]">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Comparison Table */}
        <div className="my-20">
          <h2 className="text-4xl mb-8 text-[#ffff00] border-l-[5px] border-[#ffff00] pl-5" data-testid="text-section-title-comparison">
            GOATUP vs Traditional Solutions
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full bg-[#1a1a1a] rounded-[15px] overflow-hidden border-2 border-[#ffff00]">
              <thead>
                <tr>
                  <th className="bg-[#ffff00] p-5 text-left text-black text-xl font-bold">Feature</th>
                  <th className="bg-[#ffff00] p-5 text-left text-black text-xl font-bold">GOATUP</th>
                  <th className="bg-[#ffff00] p-5 text-left text-black text-xl font-bold">Wrapped BTC</th>
                  <th className="bg-[#ffff00] p-5 text-left text-black text-xl font-bold">Custodial Solutions</th>
                  <th className="bg-[#ffff00] p-5 text-left text-black text-xl font-bold">Traditional Exchanges</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: 'Native BTC', goatup: true, wrapped: false, custodial: false, traditional: false },
                  { feature: 'Trustless', goatup: true, wrapped: false, custodial: false, traditional: false },
                  { feature: 'No Wrapping Required', goatup: true, wrapped: false, custodial: true, traditional: true },
                  { feature: 'Full Price Exposure', goatup: true, wrapped: false, custodial: true, traditional: true },
                  { feature: 'DeFi Integration', goatup: true, wrapped: true, custodial: false, traditional: false },
                  { feature: 'Leverage Up to 50x', goatup: true, wrapped: false, custodial: false, traditional: true },
                  { feature: 'Zero Impermanent Loss', goatup: true, wrapped: false, custodial: null, traditional: null },
                  { feature: 'Self-Custody', goatup: true, wrapped: true, custodial: false, traditional: false },
                ].map((row, index) => (
                  <tr key={index} className="hover:bg-[#222222]" data-testid={`row-comparison-${index}`}>
                    <td className="p-5 border-b border-[#333333] text-white">{row.feature}</td>
                    <td className="p-5 border-b border-[#333333]">
                      {row.goatup === true ? <Check className="w-6 h-6 text-[#4caf50]" /> : row.goatup === false ? <X className="w-6 h-6 text-[#f44336]" /> : 'N/A'}
                    </td>
                    <td className="p-5 border-b border-[#333333]">
                      {row.wrapped === true ? <Check className="w-6 h-6 text-[#4caf50]" /> : row.wrapped === false ? <X className="w-6 h-6 text-[#f44336]" /> : 'N/A'}
                    </td>
                    <td className="p-5 border-b border-[#333333]">
                      {row.custodial === true ? <Check className="w-6 h-6 text-[#4caf50]" /> : row.custodial === false ? <X className="w-6 h-6 text-[#f44336]" /> : 'N/A'}
                    </td>
                    <td className="p-5 border-b border-[#333333]">
                      {row.traditional === true ? <Check className="w-6 h-6 text-[#4caf50]" /> : row.traditional === false ? <X className="w-6 h-6 text-[#f44336]" /> : 'N/A'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="my-20">
          <h2 className="text-4xl mb-8 text-[#ffff00] border-l-[5px] border-[#ffff00] pl-5" data-testid="text-section-title-performance">
            Platform Performance & Efficiency
          </h2>

          <div className="bg-[#1a1a1a] rounded-[15px] p-8 my-10 border-2 border-[#ffff00]">
            <div className="text-2xl mb-5 text-[#ffff00] text-center">
              Fee Comparison: GOATUP vs Competitors
            </div>
            <Bar data={feeChartData} options={chartOptions} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 my-16">
            {[
              { number: '0.05%', label: 'Trading Fee' },
              { number: '<1s', label: 'Transaction Speed' },
              { number: '99.9%', label: 'Uptime' },
              { number: '$0.01', label: 'Avg Gas Cost' },
            ].map((stat, index) => (
              <div
                key={index}
                className="bg-[#1a1a1a] border-2 border-[#ffff00] rounded-[15px] p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_40px_rgba(255,255,0,0.4)] hover:bg-[#222222]"
                data-testid={`card-performance-${index}`}
              >
                <div className="text-5xl font-bold text-[#ffff00] mb-3">{stat.number}</div>
                <div className="text-lg text-[#cccccc] uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Leverage & Risk Management */}
        <div className="my-20">
          <h2 className="text-4xl mb-8 text-[#ffff00] border-l-[5px] border-[#ffff00] pl-5" data-testid="text-section-title-leverage">
            Sophisticated Risk Management
          </h2>

          <div className="bg-[#1a1a1a] rounded-[15px] p-8 my-10 border-2 border-[#ffff00]">
            <div className="text-2xl mb-5 text-[#ffff00] text-center">
              Leverage Options & Liquidation Thresholds
            </div>
            <Line data={leverageChartData} options={chartOptions} />
          </div>

          <p className="my-5 text-lg text-[#cccccc]">
            GOATUP offers leverage up to{' '}
            <span className="inline-block bg-[#ffff00] text-black px-4 py-1 rounded-[20px] font-bold" data-testid="badge-leverage-50x">50x</span>{' '}
            with intelligent risk management systems. Cross-margin trading support allows experienced traders to optimize capital efficiency while automated liquidation protection safeguards all participants.
          </p>
        </div>

        {/* Ecosystem Growth */}
        <div className="my-20">
          <h2 className="text-4xl mb-8 text-[#ffff00] border-l-[5px] border-[#ffff00] pl-5" data-testid="text-section-title-ecosystem">
            The GOAT Network Ecosystem Growth
          </h2>

          <div className="py-10">
            {[
              {
                year: 'Phase 1: Foundation (Q4 2024)',
                desc: 'Launch of GOAT Network with ZK Rollup infrastructure. Initial GOATUP deployment with core trading features and Bitcoin bridge integration.',
                tags: ['Target: 10,000+ Users', '$100M+ TVL'],
              },
              {
                year: 'Phase 2: Expansion (Q1-Q2 2025)',
                desc: 'GTP token launch and airdrop distribution. Enhanced liquidity mining programs and integration of additional DeFi protocols.',
                tags: ['Target: 50,000+ Users', '$500M+ TVL'],
              },
              {
                year: 'Phase 3: Maturation (Q3-Q4 2025)',
                desc: 'Advanced financial products including options and structured products. Cross-chain expansion and institutional partnerships.',
                tags: ['Target: 200,000+ Users', '$2B+ TVL'],
              },
            ].map((phase, index) => (
              <div
                key={index}
                className="p-8 bg-[#1a1a1a] border-l-[3px] border-[#ffff00] mb-8 rounded-[10px]"
                data-testid={`card-timeline-${index}`}
              >
                <div className="text-[#ffff00] text-2xl font-bold mb-3">{phase.year}</div>
                <p className="text-[#cccccc] mb-4">{phase.desc}</p>
                {phase.tags.map((tag, tagIndex) => (
                  <span
                    key={tagIndex}
                    className="inline-block bg-[#ffff00] text-black px-4 py-1 rounded-[20px] font-bold mr-2 mb-2"
                    data-testid={`badge-timeline-${index}-${tagIndex}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Market Impact Projection */}
        <div className="my-20">
          <h2 className="text-4xl mb-8 text-[#ffff00] border-l-[5px] border-[#ffff00] pl-5" data-testid="text-section-title-projection">
            Projected Market Impact
          </h2>

          <div className="bg-[#1a1a1a] rounded-[15px] p-8 my-10 border-2 border-[#ffff00]">
            <div className="text-2xl mb-5 text-[#ffff00] text-center">
              Bitcoin DeFi Growth Projection (2025-2027)
            </div>
            <Line data={projectionChartData} options={chartOptions} />
          </div>

          <p className="my-5 text-lg text-[#cccccc]">
            If just{' '}
            <span className="inline-block bg-[#ffff00] text-black px-4 py-1 rounded-[20px] font-bold" data-testid="badge-btc-percentage">5%</span>{' '}
            of idle Bitcoin enters DeFi through platforms like GOATUP, it would represent{' '}
            <span className="inline-block bg-[#ffff00] text-black px-4 py-1 rounded-[20px] font-bold" data-testid="badge-btc-capital">
              $55+ billion
            </span>{' '}
            in new capital—more than doubling current DeFi TVL across all chains.
          </p>
        </div>

        {/* GTP Airdrop */}
        <div className="my-20">
          <h2 className="text-4xl mb-8 text-[#ffff00] border-l-[5px] border-[#ffff00] pl-5" data-testid="text-section-title-airdrop">
            The GTP Airdrop: Rewarding the Pioneers
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 my-16">
            {[
              { number: '1B', label: 'Total GTP Supply' },
              { number: '15%', label: 'Airdrop Allocation' },
              { number: '150M', label: 'GTP for Early Users' },
              { number: 'Points', label: 'Based on Activity' },
            ].map((stat, index) => (
              <div
                key={index}
                className="bg-[#1a1a1a] border-2 border-[#ffff00] rounded-[15px] p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_40px_rgba(255,255,0,0.4)] hover:bg-[#222222]"
                data-testid={`card-airdrop-${index}`}
              >
                <div className="text-5xl font-bold text-[#ffff00] mb-3">{stat.number}</div>
                <div className="text-lg text-[#cccccc] uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>

          <p className="my-5 text-lg text-[#cccccc]">
            Early users who trade, provide liquidity, and engage with the platform accumulate points that translate directly into GTP token allocation. These pioneers aren't just beta testers—they're establishing the foundations of what Bitcoin DeFi can become.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 my-10">
            {[
              { title: 'Trading Volume', desc: 'Earn 1 point per $100 in trading volume. Higher leverage multiplies your points.' },
              { title: 'Liquidity Provision', desc: 'Earn 2 points per $100 TVL per day. Sustained liquidity earns bonus multipliers.' },
              { title: 'Referral Rewards', desc: 'Earn 10% of referred users\' points. Build your network, multiply your rewards.' },
            ].map((reward, index) => (
              <div
                key={index}
                className="bg-[#1a1a1a] border-2 border-[#333333] rounded-[15px] p-8 transition-all duration-300 hover:border-[#ffff00] hover:shadow-[0_0_30px_rgba(255,255,0,0.3)] hover:bg-[#222222]"
                data-testid={`card-reward-${index}`}
              >
                <div className="text-2xl text-[#ffff00] mb-4">{reward.title}</div>
                <p className="text-[#cccccc]">{reward.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-br from-[#ffff00] to-[#ffed4e] p-16 rounded-[20px] text-center my-20 border-[3px] border-[#ffff00]">
          <h2 className="text-4xl font-bold text-black mb-5" data-testid="text-cta-title">
            Join the Bitcoin DeFi Revolution
          </h2>
          <p className="text-xl text-black mb-8">
            Don't let your Bitcoin sit idle. Start earning with GOATUP today and claim your share of the GTP airdrop.
          </p>
          <a
            href="https://goatup.io"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-black text-[#ffff00] px-12 py-5 text-xl border-[3px] border-[#ffff00] rounded-[50px] font-bold transition-all duration-300 hover:scale-110 hover:shadow-[0_10px_40px_rgba(255,255,0,0.5)] hover:bg-[#ffff00] hover:text-black"
            data-testid="button-cta"
          >
            Launch App
          </a>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <span className="inline-block bg-black/20 text-black px-4 py-1 rounded-[20px] font-bold" data-testid="badge-cta-mainnet">
              Mainnet Live
            </span>
            <span className="inline-block bg-black/20 text-black px-4 py-1 rounded-[20px] font-bold" data-testid="badge-cta-airdrop">
              GTP Airdrop Active
            </span>
            <span className="inline-block bg-black/20 text-black px-4 py-1 rounded-[20px] font-bold" data-testid="badge-cta-kyc">
              No KYC Required
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
