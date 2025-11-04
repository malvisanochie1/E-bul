import Image from "next/image";
import { config } from "@/constants";
import Link from "next/link";
const About = () => {
  return (
    <div className="relative bg-black">
      <div className="relative h-screen w-full bg-">
        {/* Background video */}
        <video
          className="absolute top-0 left-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
        >
          <source src="/assets/about/hero_bg.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Overlay */}
        <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-75"></div>

        {/* Content */}

        <div className="max-w-7xl p-2 sm:p-5 mx-auto relative z-10 flex flex-col items-start  justify-center h-full text-start text-white">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-[54px] font-bold lg:leading-tight">
              Join The Global Leader Of <br /> Financial Investments.
            </h1>
            <p className="mt-4 sm:mt-6 text-lg md:text-xl">
              Discover endless investment opportunities. <br />
              Get low-cost access to top global stocks, bonds, currencies,
              futures, options, and mutual funds.
            </p>
            <div className="mt-6 sm:mt-8 flex gap-4">
              <Link
                href={config.signup_url}
                className="bg-hBlue px-6 py-2 rounded font-semibold text-white hover:bg-hBlue/70"
              >
                Open Account
              </Link>
              <Link
                href={config.login_url}
                className="border-2 border-hBlue px-6 py-2 rounded font-semibold text-hBlue hover:bg-hBlue hover:text-white"
              >
                Login
              </Link>
            </div>
          </div>
        </div>

        {/* Language Selector */}
        <div className="absolute bottom-4 left-4">
          <div className="flex items-center space-x-2 bg-white p-2 rounded">
            {/* <Image width={1000} height={1000}
              src="https://flagcdn.com/w320/gb.png"
              alt="English"
              className="w-6 h-4"
            /> */}
            <span className="text-black text-sm font-medium">English</span>
          </div>
        </div>
      </div>
      <div className="bg-slate-900 py-10 sm:px-5">
        <div className="max-w-7xl mx-auto px-2 sm:px-5 ">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-start">
            {/* Managed portfolios */}
            <div className="">
              <h3 className="text-hBlue font-bold text-lg">
                Managed portfolios
              </h3>
              <p className="text-gray-200">
                Investment and trading strategies are expertly executed on your
                behalf.
              </p>
            </div>
            {/* Seamless deposits & withdrawals */}
            <div>
              <h3 className="text-hBlue font-bold text-lg">
                Seamless deposits & withdrawals
              </h3>
              <p className="text-gray-200">
                Hassle-free deposit and withdrawal of funds anytime.
              </p>
            </div>
            {/* Free trading tools */}
            <div>
              <h3 className="text-hBlue font-bold text-lg">
                Free trading tools
              </h3>
              <p className="text-gray-200">
                Spot and analyze market opportunities, make clear decisions.
              </p>
            </div>
            {/* Trade insights */}
            <div>
              <h3 className="text-hBlue font-bold text-lg">Trade insights</h3>
              <p className="text-gray-200">
                Deep market research, cutting-edge resources to inform you.
              </p>
            </div>
          </div>
        </div>

        {/**********************************************
                    MANAGED PORTFOLIOS
        **********************************************/}

        <section>
          <div>
            <div className="max-w-7xl mx-auto grid gap-4 lg:gap-10 grid-cols-1 md:grid-cols-12 p-2 sm:p-4">
              <div className="col-span-6 h-full flex items-center py-20 order-2 md:order-1">
                <div className="mx-auto max-w-4xl text-gray-200 flex flex-col md:items-start">
                  <h1 className="font-bold mb-4 text-start w-full text-sm">
                    MANAGED PORTFOLIOS{" "}
                  </h1>
                  <h1 className="font-semibold text-gray-200 text-start w-full text-3xl sm:text-4xl ">
                    You own it, we manage it with expertise.
                  </h1>
                  <p className="text-gray text-lg sm:text-xl my-4 ">
                    Our dedicated portfolio managers make strategic investment
                    decisions tailored to your benefit. Your needs, goals, risk
                    tolerance, and asset size are their top priorities.
                  </p>
                  <div className="md:max-w-sm  ">
                    <h1 className="font-semibold mt-5 text-hBlue text-start w-full text-2xl sm:text-2xl">
                      Stocks ETF’s Bonds Mutual Funds Futures Advanced Products
                    </h1>
                  </div>
                </div>
              </div>
              <div className="col-span-6 w-full flex items-center order-1 md:order-2 justify-center md:justify-start">
                <div>
                  <Image
                    width={1000}
                    height={1000}
                    src="/assets/about/managed_portfolios.png"
                    alt=""
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="flex justify-end px-3 sm:px-10 lg:py-20">
          <div className="grid grid-cols-2 gap-6 lg:gap-12">
            <div className="relative">
              <Image
                width={1000}
                height={1000}
                className="h-full object-cover rounded-2xl"
                src="/assets/guide.jpg"
                alt=""
              />
              <div className="absolute top-0 w-full h-full bg-black/60 rounded-2xl"></div>
            </div>
            <div>
              {" "}
              <div className=" max-w-4xl ">
                <h1 className="font-semibold text-gray-200 text-start w-full text-3xl sm:text-4xl ">
                  Client Fund Safety
                </h1>
                <p className="text-gray text-lg sm:text-xl my-4 text-hBlue">
                  Your trust is our top priority that’s why the funds you
                  deposit with us are protected with the highest standards of
                  security and regulatory compliance. Here’s why thousands of
                  traders around the world choose us:
                </p>
                <div className="ps-4">
                  <ul className="list-disc space-y-3 text-lg sm:text-xl">
                    <li>
                      {" "}
                      Segregated Accounts: Your funds are held in fully
                      segregated client accounts at top-tier, regulated banks
                      completely separate from our own corporate funds.{" "}
                    </li>
                    <li>
                      {" "}
                      No Misuse of Funds: We will never use your money for
                      operational expenses or business activities. Your capital
                      remains exclusively yours, securely safeguarded at all
                      times.
                    </li>
                    <li>
                      Regulatory Protection: In the unlikely event of company
                      insolvency, eligible clients may be entitled to
                      compensation through the Investor Compensation Fund (ICF).
                    </li>
                    <li>
                      {" "}
                      Global Regulation: We are fully licensed and regulated by
                      some of the world’s most respected financial authorities:{" "}
                    </li>
                    <li>
                      {" "}
                      Securities and Commodities Authority (SCA) – United Arab
                      Emirates{" "}
                    </li>
                    <li>Financial Conduct Authority (FCA) – United Kingdom</li>
                    <li> Securities Commission of The Bahamas (SCB)</li>
                    <li>
                      {" "}
                      Australian Securities and Investments Commission (ASIC){" "}
                    </li>
                    <li> Cyprus Securities and Exchange Commission (CySEC)</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/**********************************************
                     DEPOSIT AND WITHDRAWAL
        **********************************************/}

        <section>
          <div>
            <div className="max-w-7xl mx-auto grid gap-4 lg:gap-10 grid-cols-1 md:grid-cols-12 p-2 sm:p-4">
              <div className="col-span-6 w-full flex items-center order-1 md:order-1 justify-center md:justify-start">
                <Image
                  width={1000}
                  height={1000}
                  src="/assets/about/SEAMLESS_DEPOSIT.webp"
                  alt=""
                />
              </div>
              <div className="col-span-6 h-full flex items-center py-20 order-1 md:order-2">
                <div className="mx-auto max-w-4xl text-gray-200 flex flex-col md:items-start">
                  <h1 className="font-bold mb-4 text-start w-full text-sm"></h1>
                  <h1 className="font-semibold text-gray-200 text-start w-full text-3xl sm:text-4xl ">
                    You own it, we expertly manage it
                  </h1>
                  <p className="text-gray text-lg sm:text-xl my-4 ">
                    Our dedicated portfolio managers will expertly make
                    investment decisions that are beneficial to you. Your needs,
                    goals, risk tolerance and asset size have top consideration
                    by the experts.
                  </p>
                  <div className="md:max-w-sm  ">
                    <h1 className="font-semibold mt-5 text-hBlue text-start w-full text-2xl sm:text-2xl">
                      Stocks ETF’s Bonds Mutual Funds Futures Advanced Products
                    </h1>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/**********************************************
                        Tabs
        **********************************************/}
        <section className="px-2 sm:px-5">
          <div>
            <h1 className="font-bold mb-3 sm:mt-10 md:mt-20 text-center w-full text-sm">
              FREE TRADING TOOLS
            </h1>
            <h1 className="font-semibold text-gray-200 text-center w-full text-3xl sm:text-4xl ">
              Free fire-power to dominate the markets.{" "}
            </h1>
            <div className="flex justify-center mt-5 mb-7">
              <Link
                href={config.signup_url}
                className="md:max-w-sm  mx-auto border-2 border-hBlue px-6 py-2 rounded font-semibold text-hBlue hover:bg-hBlue hover:text-white"
              >
                Explore our platform.{" "}
              </Link>
            </div>
          </div>
        </section>

        {/**********************************************
                        TRADE INSIGHTS
        **********************************************/}

        <section>
          <div>
            <div className="max-w-7xl mx-auto grid gap-4 lg:gap-10 grid-cols-1 md:grid-cols-12 p-2 sm:p-4">
              <div className="col-span-6 w-full flex items-center justify-center md:justify-start">
                <Image
                  width={1000}
                  height={1000}
                  src="/assets/about/TRADE_INSIGHTS.gif"
                  alt="Inspiration Animation"
                  className="w-64- h-64- object-cover-"
                />{" "}
              </div>
              <div className="col-span-6 h-full flex items-center py-20">
                <div className="mx-auto max-w-4xl text-gray-200 flex flex-col md:items-start">
                  <h1 className="font-bold mb-4 text-start w-full text-sm">
                    TRADE INSIGHTS
                  </h1>
                  <h1 className="font-semibold text-gray-200 text-start w-full text-3xl sm:text-4xl ">
                    Real-time insights to fuel your trading.{" "}
                  </h1>
                  <p className="text-gray text-lg sm:text-xl my-4 ">
                    Receive timely insights from finance professionals with
                    firsthand experience, right on your screen. Plus, access
                    in-depth articles, videos, and webinars to guide your
                    trading decisions.
                  </p>
                  <div className="md:max-w-sm mt-5">
                    <Link
                      href={config.signup_url}
                      className="border-2 border-hBlue px-6 py-2 rounded font-semibold text-hBlue hover:bg-hBlue hover:text-white"
                    >
                      Start Trading{" "}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/**********************************************
                    PRICING
        **********************************************/}

        <section>
          <div>
            <div className="max-w-7xl mx-auto grid gap-4 lg:gap-10 grid-cols-1 md:grid-cols-12 p-2 sm:p-4">
              <div className="col-span-6 h-full flex items-center py-20 order-2 md:order-1">
                <div className="mx-auto max-w-4xl text-gray-200 flex flex-col md:items-start">
                  <h1 className="font-bold mb-4 text-start w-full text-sm">
                    PRICING{" "}
                  </h1>
                  <h1 className="font-semibold text-gray-200 text-start w-full text-3xl sm:text-4xl ">
                    Our pricing is unmatched.{" "}
                  </h1>
                  <p className="text-gray text-lg sm:text-xl my-4 ">
                    {config.site_name} provides the best spreads and the lowest
                    broker commissions across all asset classes. No inactivity
                    fees—we prioritize your returns.
                  </p>
                  <div className="md:max-w-sm mt-5">
                    <Link
                      href={config.signup_url}
                      className="border-2 border-hBlue px-6 py-2 rounded font-semibold text-hBlue hover:bg-hBlue hover:text-white"
                    >
                      Start Trading{" "}
                    </Link>
                  </div>
                </div>
              </div>
              <div className="col-span-6 w-full flex items-center order-1 md:order-2 justify-center md:justify-start">
                <Image
                  width={1000}
                  height={1000}
                  src="/assets/about/PRICING.webp"
                  alt=""
                />
              </div>
            </div>
          </div>
        </section>

        {/**********************************************
                        ABOUT E-Bull Trader
        **********************************************/}

        <section>
          <div>
            <div className="max-w-7xl mx-auto grid gap-4 lg:gap-10 grid-cols-1 md:grid-cols-12 p-2 sm:p-4">
              <div className="col-span-6 w-full flex items-center justify-center md:justify-start">
                <Image
                  width={1000}
                  height={1000}
                  src="/assets/about/ABOUT_PROWEBTRADER.webp"
                  alt="Inspiration Animation"
                  className="w-64- h-64- object-cover-"
                />{" "}
              </div>
              <div className="col-span-6 h-full flex items-center py-20">
                <div className="mx-auto max-w-4xl text-gray-200 flex flex-col md:items-start">
                  <h1 className="font-bold mb-4 text-start w-full text-sm">
                    ABOUT PROWEBTRADER
                  </h1>
                  <h1 className="font-semibold text-gray-200 text-start w-full text-3xl sm:text-4xl ">
                    Your investment is secure with us.{" "}
                  </h1>
                  <p className="text-gray text-lg sm:text-xl my-4 ">
                    At {config.site_name}, you’ve found a broker you can trust.
                    For 15 years, we’ve leveraged our expertise to help
                    investors make safe and smart investments—that’s our
                    reputation.
                  </p>
                  <div className="md:max-w-sm  mt-5">
                    <Link
                      href={config.signup_url}
                      className="border-2 border-hBlue px-6 py-2 rounded font-semibold text-hBlue hover:bg-hBlue hover:text-white"
                    >
                      Discover
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <section className="">
        <div className="bg-[url('/assets/about/ready.webp')] bg-center bg-cover w-full">
          <div className="flex justify-between items-center py-10 sm:py-20 max-w-7xl mx-auto px-2 sm:px-5">
            <div>
              <h1 className="text-4xl text-gray-300 md:text-[44px] font-bold lg:leading-tight">
                Ready to begin your journey?
              </h1>
            </div>
            <div>
              <Link
                href={config.signup_url}
                className="bg-hBlue px-8 py-2.5 rounded font-semibold text-white hover:bg-hBlue/70"
              >
                Open Account
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
