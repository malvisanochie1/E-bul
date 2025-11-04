import React from 'react';
import { config } from '@/constants';
// Define the type for each ticker item
interface TickerItem {
  label: string;
  value: string;
  change: string;
  icon?: string; // Optional icon (e.g., for currency flags or logos)
  isPositive: boolean;
}

const tickerData: TickerItem[] = [
  { label: 'USD/JPY', value: '146.892', change: '+0.52%', isPositive: true, icon: '🇺🇸' },
  { label: 'Ripple', value: '2.1263', change: '-0.28%', isPositive: false, icon: '💱' },
  { label: 'USD/CAD', value: '1.42197', change: '-0.96%', isPositive: false, icon: '🇨🇦' },
  { label: 'US SPX500', value: '5,064.0', change: '-6.35%', isPositive: false, icon: '🇺🇸' },
  { label: 'Binance Coin', value: '592.38', change: '-1.05%', isPositive: false, icon: '🪙' },
  { label: 'GBP', value: '', change: '+0.12%', isPositive: true, icon: '🇬🇧' },
];

// SVG for upward arrow (positive change)
const UpArrowSVG = () => (
  <svg
    className="w-6 h-6 text-green-500"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M5 15l7-7 7 7"
    />
  </svg>
);

// SVG for downward arrow (negative change)
const DownArrowSVG = () => (
  <svg
    className="w-6 h-6 text-red-500"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M19 9l-7 7-7-7"
    />
  </svg>
);

const TickerSlider: React.FC = () => {
  return (
    <>
    <div className="w-full overflow-hidden bg-gray-900 py-4">
      <div className="flex animate-slide">
        {/* Render the ticker items twice to create a seamless loop */}
        {[...tickerData, ...tickerData].map((item, index) => (
          <div
            key={index}
            className="flex-shrink-0 mx-4 p-4 bg-gray-800 rounded-lg shadow-lg flex items-center space-x-4"
          >
            {/* Icon */}
            {item.icon && <span className="text-2xl">{item.icon}</span>}
            {/* Label and Value */}
            <div>
              <p className="text-white font-semibold">{item.label}</p>
              <p className="text-gray-400 mt-4">{item.value}</p>
            </div>
            {/* Change Indicator with SVG */}
            <div className="flex items-center space-x-2">
              {item.isPositive ? <UpArrowSVG /> : <DownArrowSVG />}
              <p
                className={`${
                  item.isPositive ? 'text-green-500' : 'text-red-500'
                } font-bold`}
              >
                {item.change}
              </p>
            </div>
          </div>
        ))}
      </div>

<div>
   
</div>

    </div>
    <p className='text-sm text-center mt-4 mb-5 sm:mb-10'>View the latest cryptocurrency prices for the hundreds of digital assets listed on {config.site_name}.
</p>
    </>
  );
};

export default TickerSlider;