"use client";

import { useState, useEffect } from "react";
const currencyOptions = ["BTC/ETH", "USDT/BTC", "ETH/USDT", "BTC/USDT"];
const receiveOptions = ["BTC/ETH", "USDT/BTC", "ETH/USDT", "BTC/USDT"];

// Initialize with fallback static rates (base currency per quote currency)
const INITIAL_EXCHANGE_RATES: Record<string, number> = {
  "BTC/ETH": 15.5, // 1 BTC ≈ 15.5 ETH
  "USDT/BTC": 0.000015, // 1 USDT ≈ 0.000015 BTC
  "ETH/USDT": 2500, // 1 ETH ≈ 2500 USDT
  "BTC/USDT": 65000, // 1 BTC ≈ 65000 USDT
};

export default function BuyCurrencyForm() {
  const [amount, setAmount] = useState<number | "">("");
  const [payCurrency, setPayCurrency] = useState("BTC/ETH");
  const [receiveCurrency, setReceiveCurrency] = useState("USDT/BTC");
  const [exchangeRates, setExchangeRates] = useState(INITIAL_EXCHANGE_RATES);

  const [showPayDropdown, setShowPayDropdown] = useState(false);
  const [showReceiveDropdown, setShowReceiveDropdown] = useState(false);

  const [paySearch, setPaySearch] = useState("");
  const [receiveSearch, setReceiveSearch] = useState("");

  // Fetch exchange rates from Coinbase API when component mounts
  useEffect(() => {
    const fetchExchangeRates = async () => {
      try {
        const updatedRates = { ...INITIAL_EXCHANGE_RATES };

        // Fetch rates for each crypto pair
        for (const pair of currencyOptions) {
          const [base, quote] = pair.split("/");
          const apiPair = `${base}-${quote}`;
          const response = await fetch(
            `https://api.coinbase.com/v2/prices/${apiPair}/spot`
          );
          const data = await response.json();
          if (data.data && data.data.amount) {
            updatedRates[pair] = parseFloat(data.data.amount);
          }
        }

        setExchangeRates(updatedRates);
      } catch (error) {
        console.error("Failed to fetch Coinbase exchange rates:", error);
        // Fallback to initial rates if API call fails
        setExchangeRates(INITIAL_EXCHANGE_RATES);
      }
    };

    fetchExchangeRates();
  }, []);

  const filteredPayCurrencies = currencyOptions.filter((cur) =>
    cur.toLowerCase().includes(paySearch.toLowerCase())
  );

  const filteredReceiveCurrencies = receiveOptions.filter((cur) =>
    cur.toLowerCase().includes(receiveSearch.toLowerCase())
  );

  const rate = exchangeRates[receiveCurrency];
  const receiveAmount = typeof amount === "number" ? amount * rate : 0;

  // Extract base and quote currencies for display
  const [receiveBase, receiveQuote] = receiveCurrency.split("/");
  const [payBase, payQuote] = payCurrency.split("/");

  return (
    <div className="max-w-sm mx-auto bg-white rounded-2xl p-6 text-gray-700 shadow-md space-y-4">
      <h2 className="text-2xl font-bold text-center">Buy {receiveCurrency}</h2>

      {/* You'll pay */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          You&apos;ll pay
        </label>
        <div className="flex items-center border rounded px-3 py-2 relative">
          <input
            type="number"
            className="w-full outline-none text-gray-700 bg-transparent"
            value={amount}
            onChange={(e) =>
              setAmount(e.target.value === "" ? "" : parseFloat(e.target.value))
            }
            placeholder="0"
          />
          <div className="ml-2 relative">
            <button
              type="button"
              onClick={() => setShowPayDropdown(!showPayDropdown)}
              className=" text-sm font-medium text-green-600"
            >
              {payCurrency} ▾
            </button>
            {showPayDropdown && (
              <div className="absolute right-0 mt-2 w-32 bg-white border rounded shadow-lg z-10">
                <input
                  type="text"
                  placeholder="Search..."
                  value={paySearch}
                  onChange={(e) => setPaySearch(e.target.value)}
                  className="w-full p-1 border-b text-sm text-gray-500 bg-gray-200 outline-none"
                />
                <ul className="max-h-40 overflow-y-auto text-sm">
                  {filteredPayCurrencies.map((currency) => (
                    <li
                      key={currency}
                      onClick={() => {
                        setPayCurrency(currency);
                        setShowPayDropdown(false);
                        setPaySearch("");
                      }}
                      className="px-3 py-1 hover:bg-gray-100 cursor-pointer"
                    >
                      {currency}
                    </li>
                  ))}
                  {filteredPayCurrencies.length === 0 && (
                    <li className="px-3 py-1 text-gray-400">No results</li>
                  )}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* You'll get */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          You&apos;ll get
        </label>
        <div className="flex items-center border rounded px-3 py-2 bg-gray-50 relative">
          <input
            type="text"
            className="w-full outline-none text-gray-900 bg-gray-50"
            value={receiveAmount.toFixed(8)} // Increased precision for crypto
            disabled
          />
          <div className="ml-2 relative">
            <button
              type="button"
              onClick={() => setShowReceiveDropdown(!showReceiveDropdown)}
              className=" text-sm font-medium text-yellow-600"
            >
              {receiveCurrency} ▾
            </button>
            {showReceiveDropdown && (
              <div className="absolute right-0 mt-2 w-32 bg-white border rounded shadow-lg z-10">
                <input
                  type="text"
                  placeholder="Search..."
                  value={receiveSearch}
                  onChange={(e) => setReceiveSearch(e.target.value)}
                  className="w-full p-1 border-b text-sm text-gray-500 bg-gray-200 outline-none"
                />
                <ul className="max-h-40 overflow-y-auto text-sm">
                  {filteredReceiveCurrencies.map((currency) => (
                    <li
                      key={currency}
                      onClick={() => {
                        setReceiveCurrency(currency);
                        setShowReceiveDropdown(false);
                        setReceiveSearch("");
                      }}
                      className="px-3 py-1 hover:bg-gray-100 cursor-pointer"
                    >
                      {currency}
                    </li>
                  ))}
                  {filteredReceiveCurrencies.length === 0 && (
                    <li className="px-3 py-1 text-gray-400">No results</li>
                  )}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Rate Display */}
      <p className="text-sm text-gray-500 text-center">
        1 {receiveBase} = {rate.toFixed(8)} {receiveQuote}
      </p>

      {/* Continue Button */}
      <button
        className="w-full rounded bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 transition duration-150"
        onClick={() => {
          window.location.href =
            "https://secure.ebulltradingai.com/#/get_started";
        }}
        disabled={!amount}
      >
        Continue
      </button>
    </div>
  );
}
