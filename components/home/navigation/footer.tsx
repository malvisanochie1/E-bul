"use client";
import Link from "next/link";
import { config } from "@/constants";
import { LuMessagesSquare } from "react-icons/lu";
import Image from "next/image";
import { AnimatedTooltipPreview } from "@/components/ui/socials";
const Footer = () => {
  return (
    <footer className="flex text-gray-400  flex-col relative items-center justify-center border border-border border-gray-800 pt-10 pb-8 px-6 lg:px-8 w-full max-w-7xl rounded-2xl mx-auto x-4">
      <div className="flex flex-col md:flex-row justify-between w-full gap-8 border-b border-gray-800 pb-5 md:pb-10">
        <div>
          <div className="my-5 flex items-center gap-4 md:justify-start justify-center">
            <Link
              href={config.signup_url}
              onClick={(e) => {
                e.preventDefault(); // Prevent internal navigation
                window.open(config.signup_url, "_blank", "noopener,noreferrer");
              }}
              className="hover:bg-hBlue w-full sm:w-auto hover:border-hBlue border border-gray-800 text-gray-400  hover:text-gray-200 font-bold py-3 sm:py-3 px-8  rounded transition-transform duration-300 ease-in-out transform hover:scale-105- whitespace-nowrap flex justify-center items-center gap-2"
            >
              Click her for support <LuMessagesSquare className="w-6 h-6" />
            </Link>
          </div>
          <div>
            <p className="text-xs">
              {" "}
              General information:
              <Link href={config.info} className="underline">
                {" "}
                Info@ebulltradingai.com
              </Link>
            </p>
            <p className="text-xs mt-2">
              {" "}
              Technical support:
              <Link href={config.support} className="underline">
                {" "}
                support@ebulltradingai.com
                </Link>
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="">
            <AnimatedTooltipPreview />
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-7 md:grid-cols-3 grid-cols-1 sm:grid-cols-2 justify-between w-full gap-8 pb-5 md:pb-10 pt-5 md:pt-10 ">
        <div className="min-w-56 lg:col-span-2">
          <div>
            <Link href="/">
              <Image
                width={400}
                height={50}
                src={config.logo}
                alt=""
                className="max-w-40"
              />
            </Link>

            <div className="flex items-center gap-4 mt-7">
              <div className="p-2 rounded border border-gray-800 bg-gray-900 hover:bg-none hover:border-hBlue transition-all duration-300">
                {" "}
                <Link href="#">
                  <Image
                    width={50}
                    height={50}
                    className="w-7"
                    src="/apple-icon.svg"
                    alt=""
                  />
                </Link>
              </div>
              <div className="p-2 rounded border border-gray-800 bg-gray-900 hover:bg-none hover:border-hBlue transition-all duration-300">
                {" "}
                <Link href="#">
                  <Image
                    width={50}
                    height={50}
                    className="w-7"
                    src="/google-play-icon.svg"
                    alt=""
                  />
                </Link>
              </div>

              <div className="p-2 rounded border border-gray-800 bg-gray-900 hover:bg-none hover:border-hBlue transition-all duration-300">
                {" "}
                <Link href="#">
                  <Image
                    width={50}
                    height={50}
                    className="w-7"
                    src="/apk.svg"
                    alt=""
                  />
                </Link>
              </div>
              <div className="p-2 rounded border border-gray-800 bg-gray-900 hover:bg-none hover:border-hBlue transition-all duration-300">
                {" "}
                <Link href="#">
                  <Image
                    width={50}
                    height={50}
                    className="w-7"
                    src="/scan.webp"
                    alt=""
                  />
                </Link>
              </div>
            </div>
            <div>
              <Image
                width={200}
                height={50}
                className="w-32 my-7"
                src="/logo_cryptovalley.svg"
                alt=""
              />
            </div>
            <div className="flex items-center gap-2">
              <Image
                width={200}
                height={50}
                className="w-[110px]"
                src="/stars.webp"
                alt=""
              />
              <Image
                width={200}
                height={50}
                className="w-16"
                src="/trustpilot.svg"
                alt=""
              />
            </div>
          </div>
        </div>
        <div>
          <div>
            <div>
              <h3 className="text-base font-medium text-white">Trading</h3>
              <ul className="mt-4 text-sm text-gray-500">
                <li className="mt-2">
                  <Link
                    href="/market/crypto-futures"
                    className="hover:text-foreground transition-all duration-300"
                  >
                    Crypto Futures
                  </Link>
                </li>
                <li className="mt-2">
                  <Link
                    href="/trading/fx_CFDs"
                    className="hover:text-foreground transition-all duration-300"
                  >
                    FX & CFDs
                  </Link>
                </li>
                <li className="mt-2">
                  <Link
                    href="/trading/buy_crypto"
                    className="hover:text-foreground transition-all duration-300"
                  >
                    Buy Crypto
                  </Link>
                </li>
                <li className="mt-2">
                  <Link
                    href="/trading/copy_trade"
                    className="hover:text-foreground transition-all duration-300"
                  >
                    Copy Trading
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div>
          <div>
            <h3 className="text-base font-medium text-white">Platforms</h3>
            <ul className="mt-4 text-sm text-gray-500">
              <li className="mt-2">
                <Link
                  href="/platforms"
                  className="hover:text-foreground transition-all duration-300"
                >
                  All Platforms{" "}
                </Link>
              </li>
              <li className="mt-2">
                <Link
                  href="/dx_trader"
                  className="hover:text-foreground transition-all duration-300"
                >
                  DX Trader{" "}
                </Link>
              </li>
              <li className="mt-2">
                <Link
                  href="/market/crypto-futures"
                  className="hover:text-foreground transition-all duration-300"
                >
                  Crypto Future{" "}
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div>
          <div>
            <h3 className="text-base font-medium text-white">About</h3>
            <ul className="mt-4 text-sm text-gray-500">
              <li className="mt-2">
                <Link
                  href=""
                  className="hover:text-foreground transition-all duration-300"
                >
                  Our Company{" "}
                </Link>
              </li>
              <li className="mt-2">
                <Link
                  href=""
                  className="hover:text-foreground transition-all duration-300"
                >
                  Contact Us{" "}
                </Link>
              </li>
              <li className="mt-2">
                <Link
                  href=""
                  className="hover:text-foreground transition-all duration-300"
                >
                  Legal Center{" "}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div>
          <div>
            <h3 className="text-base font-medium text-white">Resources </h3>
            <ul className="mt-4 text-sm text-gray-500">
              <li className="mt-2">
                <Link
                  href="/Resources/price_chart"
                  className="hover:text-foreground transition-all duration-300"
                >
                  Private Chat{" "}
                </Link>
              </li>
              <li className="mt-2">
                <Link
                  href="/Resources/market_research"
                  className="hover:text-foreground transition-all duration-300"
                >
                  Market research{" "}
                </Link>
              </li>
            </ul>
          </div>
          <div className="mt-4">
            <h3 className="text-base font-medium text-white">Promotions</h3>
            <ul className="mt-4 text-sm text-gray-500">
              <li className="mt-2">
                <Link
                  href="/Promotions/refer_a_friend"
                  className="hover:text-foreground transition-all duration-300"
                >
                  Refer a friend
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div>
          <div className="mt-2">
            <h3 className="text-base font-medium text-white">Markets</h3>
            <ul className="mt-4 text-sm text-gray-500">
              <li className="mt-2">
                <Link
                  href="/forex"
                  className="hover:text-foreground transition-all duration-300"
                >
                  CFDs on Forex
                </Link>
              </li>
              <li className="mt-2">
                <Link
                  href="/market/CFD_on_Indices"
                  className="hover:text-foreground transition-all duration-300"
                >
                  CFDs on Indices
                </Link>
              </li>
              <li className="mt-2">
                <Link
                  href="/market/CFD_on_Commodities"
                  className="hover:text-foreground transition-all duration-300"
                >
                  CFDs on Commodities
                </Link>
              </li>
              <li className="mt-2">
                <Link
                  href="/crypto"
                  className="hover:text-foreground transition-all duration-300"
                >
                  CFDs on crypto
                </Link>
              </li>
              <li className="mt-2">
                <Link
                  href="/market/crypto-futures"
                  className="hover:text-foreground transition-all duration-300"
                >
                  Crypto Futures
                </Link>
              </li>
              <li className="mt-2">
                <Link
                  href="/shares"
                  className="hover:text-foreground transition-all duration-300"
                >
                  Shares
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border text-gray-500- text-gray-500 mt-14 border-gray-800 rounded-xl p-4 text-sm text-left">
        <p className="text-gray-500">
          Trading through E-bull Trading Inc., including activities such as
          following, copying, or replicating other traders’ strategies, carries
          substantial risk. These risks may include basing investment decisions
          on traders who may lack adequate experience, financial knowledge, or
          whose financial objectives differ from your own. It is important to
          understand that past performance of any E-bull Trading participant is
          not a reliable indicator of future results.
        </p>

        <p className="mt-4 font-bold mb-2">General Risk Warning</p>

        <p>
          Before engaging with this website or any services provided by E-bull
          Trading Inc., you are strongly advised to carefully read and
          understand all Terms & Conditions, privacy policies, risk disclosures,
          and supporting documentation related to our financial products and
          services. Crypto Futures and Contracts for Difference (CFDs) are
          complex and high-risk financial instruments, and due to the leverage
          involved, you may incur losses rapidly and beyond your initial
          investment. These products are not suitable for all investors. Prior
          to trading, consider whether you fully understand how leveraged
          financial products work and whether you can afford to take the high
          risk of losing your capital. Virtual assets are highly volatile; their
          value can rise or fall sharply within short periods, resulting in
          potential gains or significant losses.
        </p>
      </div>

      <div className="mt-8 border-t border-gray-800 border-border/40 pt-4 md:pt-8 md:flex md:items-center md:justify-between w-full">
        <p className="text-sm text-gray-500 mt-8 md:mt-0">
          &copy; {new Date().getFullYear()} {config.site_name}. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
