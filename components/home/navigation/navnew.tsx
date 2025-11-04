"use client";

import React, { useState } from "react";
import { Menu, X, ChevronDown, ChevronRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation"; // For active link detection
import { FaArrowRightLong } from "react-icons/fa6";
import { config } from "@/constants";
import Image from "next/image";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);
  const pathname = usePathname(); // Get current route

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    if (isMobileMenuOpen) setMobileDropdown(null);
  };

  const toggleMobileDropdown = (dropdown: string) => {
    setMobileDropdown(mobileDropdown === dropdown ? null : dropdown);
  };

  const dropdownMenus = [
    {
      name: "Trading",
      items: [
        {
          href: "/market/crypto-futures",
          title: "Crypto Futures",
          description:
            "Trade Crypto Futures with competitive fees, deep liquidity, and high leverage.",
        },
        {
          href: "/trading/fx_CFDs",
          title: "FX & CFDs",
          description:
            "Trade FX & CFDs with tight spreads, flexible leverage, and diverse markets.",
        },
        {
          href: "/trading/copy_trade",
          title: "Copy Trading",
          description:
            "Start Copy Trading with expert strategies, automated trades, and easy access.",
        },
        {
          href: "/trading/buy_crypto",
          title: "Buy Crypto",
          description:
            "Buy Crypto securely with fast transactions, low fees, and multiple options.",
        },
      ],
    },
    {
      name: "markets",
      items: [
        {
          href: "/market/crypto-futures",
          title: "Crypto Futures",
          description:
            "Trade Crypto Futures Contracts with competitive fees and deep liquidity.",
        },
        {
          href: "/forex",
          title: "CFD's on forex",
          description:
            "Trade Forex CFDs with tight spreads, high leverage, and global access.",
        },
        {
          href: "/crypto",
          title: "CFD's on crypto",
          description:
            "Trade Crypto CFDs with low fees, robust liquidity, and fast execution.",
        },
        {
          href: "/market/CFD_on_Commodities",
          title: "CFD's on commodities",
          description:
            "Trade Commodities CFDs, including oil, gold, silver, and more assets.",
        },
        {
          href: "/market/CFD_on_Indices",
          title: "CFD's on indices",
          description:
            "Trade Indices CFDs with competitive pricing, flexibility, and broad exposure.",
        },
        {
          href: "/shares",
          title: "Shares",
          description:
            "Trade Shares CFDs with fast execution, low costs, and diverse options.",
        },
      ],
    },
    {
      name: "platforms",
      items: [
        {
          href: "/platforms",
          title: "All Platforms",
          description:
            "Access all platforms with seamless trading, advanced tools, and real-time data.",
        },
        {
          href: "/dx_trader",
          title: "DX Trade",
          description:
            "Trade on DX Trade with powerful charting, fast execution, and flexible options.",
        },
        {
          href: "/market/crypto-futures",
          title: "Crypto Futures",
          description:
            "Trade Crypto Futures with competitive fees, deep liquidity, and high leverage.",
        },
      ],
    },
    {
      name: "resources",
      items: [
        {
          href: "/Resources/price_chart",
          title: "Price Chart",
          description:
            "View Price Charts with real-time data, advanced tools, and customizable indicators.",
        },
        {
          href: "/Resources/market_research",
          title: "Market Research",
          description:
            "Access Market Research with in-depth analysis, expert insights, and timely updates.",
        },
      ],
    },
    {
      name: "promotions",
      items: [
        {
          href: "/Promotions/refer_a_friend",
          title: "Refer A Friend",
          description:
            "Refer friends and earn rewards with exclusive bonuses and seamless sharing.",
        },
      ],
    },
    {
      name: "about",
      items: [
        {
          href: "/about_us",
          title: "Our Company",
          description:
            "Discover our company with trusted expertise, innovative solutions, and global reach.",
        },
        {
          href: "/about_us/contact",
          title: "Contact Us",
          description:
            "Reach us easily with prompt support, clear channels, and dedicated assistance.",
        },
        {
          href: "/about_us/legal_centre/complaints",
          title: "Legal Center",
          description:
            "Explore our Legal Center with transparent policies, compliance details, and user protections.",
        },
      ],
    },
  ];

  return (
    <nav className="px-4 h-14 text-gray-300 font-bold md:h-20 sticky top-0 inset-x-0 w-full bg-background/40 backdrop-blur-lg border-b border-gray-800 z-50 flex items-center">
      <div className="w-full mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-4 md:space-x-8 h-full">
          <div className="text-xl font-bold flex items-center h-full pb-1">
            <Link href="/">
              <Image width={150} height={50} src={config.logo} alt="Logo" />
            </Link>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden xl:flex space-x-6 items-center">
          {dropdownMenus.map((menu) => (
            <div
              key={menu.name}
              className="relative"
              onMouseEnter={() => setOpenDropdown(menu.name)}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                className={cn(
                  "flex items-center gap-1 text-gray-400 hover:text-blue-500 transition-colors duration-500 ease-in-out"
                )}
              >
                {menu.name.charAt(0).toUpperCase() + menu.name.slice(1)}
                <ChevronDown size={18} />
              </button>
              <div
                className={cn(
                  "absolute top-full -left-48 transition-all duration-500 ease-in-out",
                  openDropdown === menu.name
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 -translate-y-4 pointer-events-none"
                )}
              >
                <div className="mt-6 bg-slate-900 shadow-md border border-slate-800 rounded-xl p-2 w-96">
                  {menu.items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "block px-4 py-2 mt-3 hover:bg-slate-800 link shadow-lg rounded-xl transition-colors duration-500 ease-in-out",
                        pathname === item.href && "text-hBlue" // Active link for desktop
                      )}
                    >
                      <div className="flex items-center gap-2 group">
                        <div />
                        <div>
                          <h1
                            className={cn(
                              "font-bold text-gray-400 group-hover:text-blue-500 flex items-center transition-colors duration-500 ease-in-out",
                              pathname === item.href && "text-hBlue"
                            )}
                          >
                            {item.title}
                            <FaArrowRightLong
                              className={cn(
                                "hidden group-hover:flex ms-3 text-hBlue transition-opacity duration-500 ease-in-out"
                              )}
                            />
                          </h1>
                          <p className="text-sm">{item.description}</p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Auth Buttons */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href={config.login_url}
            className={cn(
              buttonVariants({ size: "sm", variant: "ghost" }),
              "transition-colors duration-500 ease-in-out"
            )}
          >
            Login
          </a>
          <a
            href={config.signup_url}
            className={cn(
              buttonVariants({
                size: "sm",
                className: "hidden md:flex",
              }),
              "transition-colors duration-500 ease-in-out"
            )}
          >
            Register
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="xl:hidden text-gray-400 focus:outline-none"
          onClick={toggleMobileMenu}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}

      <div
        className={cn(
          "fixed top-0 left-0 w-3/4 max-w-sm h-screen bg-slate-900 border-r border-gray-800 transform transition-transform duration-700 ease-[cubic-bezier(.4,0,.2,1)] z-50 xl:hidden",
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex flex-col h-full overflow-y-auto">
          <div className="w-full h-14 bg-transparent">
            <div>
              <Link href="/">
                <Image
                  width={500}
                  height={700}
                  className="w-40 mx-auto"
                  src={config.logo}
                  alt=""
                />
              </Link>
            </div>
          </div>
          {/* Mobile Menu Items */}
          <div className="flex-1 p-4">
            {dropdownMenus.map((menu) => (
              <div key={menu.name} className="mb-2">
                <button
                  className={cn(
                    "w-full flex items-center justify-between text-gray-400 font-semibold py-2 hover:text-blue-500 transition-colors duration-500 ease-[cubic-bezier(.4,0,.2,1)]"
                  )}
                  onClick={() => toggleMobileDropdown(menu.name)}
                >
                  <span>
                    {menu.name.charAt(0).toUpperCase() + menu.name.slice(1)}
                  </span>
                  <ChevronRight
                    size={18}
                    className={cn(
                      "transition-transform duration-500 ease-[cubic-bezier(.4,0,.2,1)]",
                      mobileDropdown === menu.name && "rotate-90"
                    )}
                  />
                </button>
                <div
                  className={cn(
                    "pl-4 overflow-hidden transition-all duration-700 ease-[cubic-bezier(.4,0,.2,1)]",
                    mobileDropdown === menu.name
                      ? "max-h-96 opacity-100"
                      : "max-h-0 opacity-0"
                  )}
                >
                  {menu.items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "block py-2 text-sm text-gray-300 hover:text-blue-500 transition-colors duration-500 ease-[cubic-bezier(.4,0,.2,1)]",
                        pathname === item.href && "text-hBlue"
                      )}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <div className="flex items-center gap-2">
                        <span>{item.title}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Mobile Auth Buttons */}
          <div className="p-4 border-t border-gray-800">
            <a
              href={config.login_url}
              className={cn(
                buttonVariants({
                  size: "sm",
                  variant: "ghost",
                  className: "w-full mb-2",
                }),
                "transition-colors duration-500 ease-[cubic-bezier(.4,0,.2,1)]"
              )}
            >
              Login
            </a>
            <a
              href={config.signup_url}
              className={cn(
                buttonVariants({
                  size: "sm",
                  className: "w-full",
                }),
                "transition-colors duration-500 ease-[cubic-bezier(.4,0,.2,1)]"
              )}
            >
              Register
            </a>
          </div>
        </div>
      </div>

      {/* Overlay for Mobile Menu */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 xl:hidden"
          onClick={toggleMobileMenu}
        />
      )}
    </nav>
  );
};

export default Navbar;
