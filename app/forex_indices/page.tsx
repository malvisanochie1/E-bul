"use client";
import Hero from "@/public/assets/forex/hero.webp";
import Strength from "@/public/assets/forex/strength-bg.webp";
import Forex from "@/public/assets/forex/forexImg.webp";
import Image from "next/image";
import Line from "@/public/assets/shares/line.png";

import { FaCircleCheck } from "react-icons/fa6";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Exotic } from "@/constants";
import { Minor } from "@/constants";
import { Major } from "@/constants";
import Link from "next/link";
import { config } from "@/constants";
import { CiSearch } from "react-icons/ci";
import { Shares } from "@/constants";
import { Commodities } from "@/constants";
import Wrapper from "@/components/ui/Wrapper";
import { Choice } from "@/components/ui/choice";
import Container from "@/components/ui/container";

import { TabsDemo } from "@/components/ui/tabDemo";

const forex = () => {
  return (
    <>
      <div className="relative h-[60vh]  overflow-hidden">
        <Image
          width={1920}
          height={1080}
          src={Hero}
          alt="hero image"
          className="w-full absolute h-full object-cover top-0 left-0 "
        />
        <div className="absolute w-full h-full bg-black/75"></div>

        <div className="relative z-10 flex-col flex items-center justify-center h-full bg-black/70-">
          <div className="max-w-2xl">
            <h1 className="text-gray-300 md:text-4xl sm:text-3xl text-2xl font-extrabold text-center">
              Trade CFDs on Forex
              <br /> with spreads as low as 0.1
            </h1>
            <p className="text-xs md:text-xl text-gray-400 text-center mt-10">
              Trade EUR/USD, USD/JPY, GBP/USD, and more Forex CFDs on our
              easy-to-use platform.
            </p>
            <div className="my-10 flex items-center gap-4 justify-center">
              <Link
                href={config.login_url}
                className="bg-hBlue text-gray-200 font-bold py-3 sm:py-4 px-8 sm:px-14 rounded transition-transform duration-300 ease-in-out transform hover:scale-105"
              >
                Open CFD account{" "}
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Wrapper>
        <Container>
          <section id="market" className="w-full">
            <div className="w-full  flex justify-between md:p-8">
              <div className="w-full px-1 md:p-5 py-20 md:py-32 bg-white rounded-2xl ">
                <div className="">
                  <div className="text-[#0A0A0A] text-center max-w-3xl mx-auto">
                    <h1 className="my-1 text-2xl md:text-4xl lg:text-5xl font-bold ">
                      Diversify your trading with
                      <span className="text-[#3760FF]"> Forex CFDs. </span>
                    </h1>
                    <p className="text-sm  text-gray-600 dark:text-gray-300 group-hover:font-semibold lg:text-base text-foreground/80 my-6">
                      Discover a world of trading possibilities, with access to
                      a wide range of Forex CFDs, and enjoy some of the best
                      leveraged trading conditions in the industry.
                    </p>
                  </div>
                  <TabsDemo />

                  <Choice />
                  <section>
                    <div className="text-[#0A0A0A] text-center max-w-3xl mt-5 sm:mt-10 mx-auto">
                      <h1 className="my-1 text-2xl md:text-4xl lg:text-5xl font-bold ">
                        Everything you need to succeed
                        <span className="text-[#3760FF]"> succeed </span>
                      </h1>
                      <p className="sm:text-lg text-gray-500">
                        Want to buy Bitcoin outright or trade CFDs on Gold or
                        EUR/USD? We’ve got you covered with access to 100+
                        global markets on one platform.
                      </p>
                    </div>
                  </section>
                </div>
              </div>
            </div>
          </section>
        </Container>
      </Wrapper>

      <section className="max-w-5xl mx-auto pb-5 md:pb-5">
        <div className="flex flex-col- md:flex-row justify-between items-center mx-2">
          <h3 className="font-bold text-xl text-center- md:text-start sm:text-3xl w-full ">
            Spreads
          </h3>

          <button className="bg-hBlue my-5 flex-shrink-0  py-1.5 text-xs sm:text-base hover:bg-gray-300 px-4 rounded hover:text-hBlue gap-2 text-gray-800 flex items-center w-min font-bold">
            {" "}
            <span>Cryptocurrency </span>
            CFD
          </button>
        </div>
        <div>
          <div className="text-xs text-gray-500 font-light mb-4 px-2 flex items-center justify-between">
            <div className="hidden sm:flex">
              <h4>
                * <span className="font-extrabold">MIN</span> - minimum,{" "}
                <span className="font-extrabold">AVG</span> - average
              </h4>
            </div>
            <div className=" flex items-center gap-2">
              <p className="hidden sm:flex">Search by Symbol</p>{" "}
              <div className="border border-gray-800 rounded-3xl pe-3 ps-1">
                <input
                  type="text"
                  className="py-1 pe-2 focus:outline-none focus:ring-0 max- bg-transparent"
                />{" "}
                <button>
                  <CiSearch />
                </button>
              </div>
            </div>
          </div>
          <div className="hidden md:flex justify-between items-center mx-2 text-gray-500 bg-slate-800  md:bg-black py-2 text-sm sm:text md:py-4 px-4 mt-5 sm:mt-10 rounded-2xl">
            <h1>Product</h1>
            <h1>All Accounts</h1>
          </div>
          <div className="w-full hidden  max- h-[90vh] md:flex px-2 rounded-xl ">
            <Table className="text-gray-500 mb-10">
              <TableHeader className=" rounded-t-lg sticky top-0 w-full bg-slate-900">
                <TableRow className="rounded-full divide-gray-900 border-gray-900 border-none  first:rounded-tl-xl last:rounded-tr-xl bg-slate-900 hover:bg-slate-900">
                  <TableHead className=" rounded-s-xl">SYMBOL</TableHead>
                  <TableHead>DESCRIPTION</TableHead>
                  <TableHead>Sell</TableHead>
                  <TableHead>Buy</TableHead>
                  <TableHead>Spread</TableHead>
                  <TableHead>1D Chg, %</TableHead>

                  <TableHead>ID Charts</TableHead>
                  <TableHead>Buyers</TableHead>
                  <TableHead className="rounded-e-xl text-right">
                    Sellers
                  </TableHead>
                </TableRow>
              </TableHeader>

              <TableBody className=" ">
                {Shares.map((Shr, index) => (
                  <TableRow key={index} className="text-sm border-gray-800">
                    <TableCell className="font-bold">{Shr.ticker}</TableCell>
                    <TableCell>{Shr.name}</TableCell>
                    <TableCell>{Shr.buy}</TableCell>
                    <TableCell className="text-right">{Shr.sell}</TableCell>
                    <TableCell className="text-right">{Shr.spread}</TableCell>
                    <TableCell className="text-right">
                      {Shr.change1DPercent}
                    </TableCell>
                    <TableCell className="text-right">
                      {" "}
                      <Image width={60} height={20} src={Line} alt="" />{" "}
                    </TableCell>
                    <TableCell className="text-right text-red-500">
                      {Shr.sellersPercent}
                    </TableCell>
                    <TableCell className="text-right text-green-500">
                      {Shr.buyersPercent}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <div className="md:hidden px-2 sm:px-4 overflow-x-hidden max-h-screen overflow-y-auto scrollbar-[2px] scrollbar-thumb-gray-700 scrollbar-track-gray-200 scrollbar-thumb-rounded w-full">
            {Commodities.map(
              (
                Dct: {
                  SYMBOL: string;
                  DESCRIPTION: string;
                  MIN: string;
                  AVG: string;
                },
                index: number
              ) => (
                <div
                  key={index}
                  className="text-gray-500 mb-4 p-2 sm:p-6 h-full flex bg-slate-900 px-2 border border-slate-800 py-4 rounded justify-between items-end custom-scrollbar custom-scrollbar custom-scrollbar custom-scrollbar custom-scrollbar"
                >
                  <div className="">
                    <h1 className="font-extrabold text-base">{Dct.SYMBOL}</h1>
                    <p className="text-xs text-gray-700 my-2">
                      {Dct.DESCRIPTION}{" "}
                    </p>
                    <p className="text-[11px] font-bold">
                      <span className="me-1">MIN: </span> {Dct.MIN}
                    </p>
                  </div>
                  <div className="h-full items-end flex">
                    <p className="text-[11px] font-bold ">
                      <span className="me-1">AVG: </span> {Dct.AVG}
                    </p>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      <div className="p-2 sm:p-4 mt-5 sm:mt-16">
        <div className="max-w-5xl mx-auto bg-slate-900 rounded-xl grid gap-4 -lg:gap-8 grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-8">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 100 200"
              width="100"
              height="200"
              className=""
            >
              {/* <!-- Dollar Sign --> */}
              <text
                x="50%"
                y="50%"
                font-size="100"
                text-anchor="middle"
                fill="gold"
                font-family="Arial"
                font-weight="light"
              >
                $
              </text>

              {/* <!-- Decorative Swirls --> */}
              <path
                d="M 40 30 Q 45 60 55 60 Q 45 80 40 120"
                stroke="green"
                stroke-width="4"
                fill="none"
              />
              <path
                d="M 60 30 Q 55 60 45 60 Q 55 80 60 120"
                stroke="green"
                stroke-width="4"
                fill="none"
              />
            </svg>
            <div className="p-6 -mt-20">
              <h6 className="text-gray-600 font-bold">
                Open 24 hours a day 5 days a week, the foreign exchange market
                is the largest and most liquid market in the world with volumes
                of over $4 trillion a day surpassing any exchange based market.
              </h6>

              <p className="text-gray-500 leading-loose mt-5 text-xs">
                Foreign exchange trading involves trading one currency pair
                against another, predicting that one currency will rise or fall
                against another. Currencies are traded in pairs, like the Euro
                versus the US Dollar (EUR/USD).
              </p>
            </div>
          </div>
          <div className="md:col-span-4 p-6 text-gray-500">
            <div className="bg-slate-950 rounded-xl w-full h-full p-4 ">
              <h6 className="text-xs font-bold text-gray">Forex</h6>
              <h3 className="font-semibold text-lg sm:text-3xl">Facts</h3>
              <hr className="border-gray-900 my-3" />
              <div>
                <div className="flex items-center text-[10px] font-bold">
                  <FaCircleCheck className="text-hBlue me-2 text-xs" />
                  Over 61 currency pairs
                </div>
                <hr className="border-gray-900 my-3" />
                <div className="flex items-center text-[10px] font-bold">
                  <FaCircleCheck className="text-hBlue me-2 text-xs" />
                  Tight spreads from 0.0 pips
                </div>
                <hr className="border-gray-900 my-3" />
                <div className="flex items-center text-[10px] font-bold">
                  <FaCircleCheck className="text-hBlue me-2 text-xs" />
                  Up to 1:1000 leverage
                </div>
                <hr className="border-gray-900 my-3" />
                <div className="flex items-center text-[10px] font-bold">
                  <FaCircleCheck className="text-hBlue me-2 text-xs" />
                  Deep liquidity
                </div>
                <hr className="border-gray-900 my-3" />
                <div className="flex items-center text-[10px] font-bold w-full">
                  <FaCircleCheck className="text-hBlue me-2 text-xs" />
                  Trade 24 hours a day, five days a week
                </div>
                <hr className="border-gray-900 my-3" />

                <button className="hover:bg-hBlue bg-hBlue sm:bg-transparent hover:text-gray-900 text-gray-900 sm:text-gray-500 text-sm border border-hBlue w-full rounded py-1 font-bold">
                  Open Account
                </button>
              </div>
              <div></div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-slate-900 my-10 text-gray-500 py-16 px-5">
        <div className="mx-auto max-w-5xl px-10">
          <h3 className="font-bold text-2xl sm:text-3xl leading text-center">
            Forex Spreads{" "}
          </h3>

          <h6 className="text-sm sm:text-base text-gray text-center my-4">
            IC Markets Global offers Forex traders some of the tightest spreads
            out of all Forex exchange brokers globally with our EUR/USD spread
            averaging 0.1 pips. Tight spreads combined with our low latency
            enterprise grade hardware makes IC Markets Global the ideal choice
            for active day traders and those using Expert Advisors. The table at
            the bottom of this page shows our minimum and average spreads across
            all of the major currency pairs.
          </h6>
        </div>
      </div>

      <div>
        <div className="max-w-5xl mx-auto grid gap-4 -lg:gap-8 grid-cols-1 md:grid-cols-12 p-2 sm:p-4">
          <div className="col-span-6 w-full justify-center md:justify-start">
            <Image width={500} height={500} src={Forex} alt="" />
          </div>
          <div className="col-span-6 h-full flex items-center py-20">
            <div className="mx-auto max-w-5xl text-gray-500 flex flex-col items-center">
              <h1 className="font-bold text-center md:!text-start w-full text-4xl sm:text-3xl">
                Forex Spreads{" "}
              </h1>
              <h6 className="text-gray my-4 ">
                IC Markets Global offers Forex traders some of the tightest
                spreads out of all Forex exchange brokers globally with our
                EUR/USD spread averaging 0.1 pips. Tight spreads combined with
                our low latency enterprise grade hardware makes IC Markets
                Global the ideal choice for active day traders and those using
                Expert Advisors. The table at the bottom of this page shows our
                minimum and average spreads across all of the major currency
                pairs.``
              </h6>
            </div>
          </div>
        </div>
      </div>
      <section className="bg-slate-900 py-5 sm:py-20">
        <div className="my-10 text-gray-600 max-w-5xl mx-auto">
          <div className="md:flex justify-between items-center ">
            <h3 className="font-bold text-lg sm:text-3xl w-full ">
              Forex Trading Examples
            </h3>
            <button className="bg-hBlue my-5 py-1.5 hover:bg-gray-300 px-4 rounded hover:text-hBlue text-gray-800 flex items-center w-auto font-bold">
              <span>Selling:</span> <span className="">EUR/USD </span>
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-8 w-full">
            <div className="bg-slate-950 p-4 h-fit rounded-[8px]">
              <h6 className="font-bold">
                The gross profit on your trade is calculated as follows:
              </h6>
              <p className="text-sm font-bold mt-3">opening price</p>
              <p className="text-xs mt-1">€200,000 x 1.33623 = USD $267,246</p>
              <hr className="border-gray-900 my-2" />
              <p className="text-sm font-bold mt-3">Closing Price</p>
              <p className="text-xs mt-1">€200,000 x 1.32129 = USD $264,258</p>
              <hr className="border-gray-900 my-2" />
              <p className="text-sm font-bold mt-3">Gross Profit on Trade</p>
              <p className="text-xs mt-1">$2988</p>
              <hr className="border-gray-900 my-2" />
            </div>
            <div className="bg-slate-950 p-4 h-fit rounded-[8px]">
              <h6 className="font-bold">Opening the Position</h6>
              <p className="text-sm mt-3">
                The price of the Euro against the US Dollar (EUR/USD) is
                1.33623/1.33624 and you decide to sell 2 standard lots (the
                equivalent of €200,000) at 1.33623.
              </p>
            </div>
            <div className="bg-slate-950 p-4 h-fit rounded-[8px]">
              <h6 className="font-bold">Closing the Position</h6>
              <p className="text-sm mt-3">
                One week later the Euro has fallen against the US Dollar to
                1.32128/1.32129 and you decide to take your profit by buying
                back 2 standard lots at 1.32129.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* tabs */}

      <div className="max-w-5xl mx-auto">
        <div role="tablist" className="tabs tabs-bordered">
          <input
            type="radio"
            name="my_tabs_1"
            role="tab"
            className="tab"
            aria-label="Major"
          />
          <div
            role="major"
            className="tab-content py-10 min-w-40 w-full overflow-x-auto "
          >
            <div>
              <div className="w-full bg-slate-800- rounded-xl ">
                <Table className="text-gray-500">
                  <TableHeader className="rounded-3xl sticky top-0 w-full bg-slate-900">
                    <TableRow className="divide-gray-900 border-gray-900 border-none bg-slate-900 hover:bg-slate-900 rounded-2xl">
                      <TableHead>SYMBOL</TableHead>
                      <TableHead>DESCRIPTION</TableHead>
                      <TableHead>MIN</TableHead>
                      <TableHead>AVG</TableHead>
                      <TableHead>MIN</TableHead>
                      <TableHead>AVG</TableHead>
                    </TableRow>
                  </TableHeader>

                  <TableBody className="">
                    {Major.map((Major, index) => (
                      <TableRow key={index} className="text-sm border-gray-800">
                        <TableCell>{Major.SYMBOL}</TableCell>
                        <TableCell>{Major.DESCRIPTION}</TableCell>
                        <TableCell>{Major.MIN}</TableCell>
                        <TableCell>{Major.AVG}</TableCell>
                        <TableCell>{Major.MIN2}</TableCell>
                        <TableCell>{Major.AVG2}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          </div>

          <input
            type="radio"
            name="my_tabs_1"
            role="tab"
            className="tab"
            aria-label="Minor"
            defaultChecked
          />
          <div
            role="Minor"
            className="tab-content py-10 min-w-40 w-full overflow-x-auto "
          >
            <div className="w-full bg-slate-800- rounded-xl ">
              <Table className="text-gray-500">
                <TableHeader className="rounded-3xl sticky top-0 w-full bg-slate-900">
                  <TableRow className="divide-gray-900 border-gray-900 border-none bg-slate-900 hover:bg-slate-900 rounded-2xl">
                    <TableHead>SYMBOL</TableHead>
                    <TableHead>DESCRIPTION</TableHead>
                    <TableHead>MIN</TableHead>
                    <TableHead>AVG</TableHead>
                    <TableHead>MIN</TableHead>
                    <TableHead>AVG</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody className="">
                  {Minor.map((Minor, index) => (
                    <TableRow key={index} className="text-sm border-gray-800">
                      <TableCell>{Minor.SYMBOL}</TableCell>
                      <TableCell>{Minor.DESCRIPTION}</TableCell>
                      <TableCell>{Minor.MIN}</TableCell>
                      <TableCell>{Minor.AVG}</TableCell>
                      <TableCell>{Minor.MAX}</TableCell>
                      <TableCell>{Minor.MAXAVG}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>

          <input
            type="radio"
            name="my_tabs_1"
            role="tab"
            className="tab"
            aria-label="Exotic"
          />
          <div
            role="Exotic"
            className="tab-content py-10 min-w-40 w-full overflow-x-auto "
          >
            <div className="w-full bg-slate-800- rounded-xl ">
              <Table className="text-gray-500">
                <TableHeader className="rounded-3xl sticky top-0 w-full bg-slate-900">
                  <TableRow className="divide-gray-900 border-gray-900 border-none bg-slate-900 hover:bg-slate-900 rounded-2xl">
                    <TableHead>SYMBOL</TableHead>
                    <TableHead>DESCRIPTION</TableHead>
                    <TableHead>MIN</TableHead>
                    <TableHead>AVG</TableHead>
                    <TableHead>MIN</TableHead>
                    <TableHead>AVG</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody className="">
                  {Exotic.map((exotic, index) => (
                    <TableRow key={index} className="text-sm border-gray-800">
                      <TableCell>{exotic.SYMBOL}</TableCell>
                      <TableCell>{exotic.DESCRIPTION}</TableCell>
                      <TableCell>{exotic.MIN}</TableCell>
                      <TableCell>{exotic.AVG}</TableCell>
                      <TableCell>{exotic.MAX}</TableCell>
                      <TableCell>{exotic.MAXAVG}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>{" "}
          </div>
        </div>
      </div>

      <div className="relative h-[70vh] overflow-hidden">
        <Image
          width={1920}
          height={1080}
          src={Strength}
          alt="hero image"
          className="w-full absolute h-full object-cover top-0 left-0 "
        />
        <div className="relative z-10 flex-col flex items-center justify-center h-full bg-black/70-">
          <div className="max-w-2xl">
            <h1 className="text-gray-300 md:text-4xl sm:text-3xl text-2xl font-extrabold text-center">
              Forex{" "}
            </h1>
            <p className="text-xl md:text-2xl font-bol text-gray-400 text-center mt-5">
              global markets today!
            </p>
            <div className="my-10 flex flex-col sm:flex-row w-full items-center gap-4 justify-center">
              <Link
                href={config.login_url}
                onClick={(e) => {
                  e.preventDefault(); // Prevent internal navigation
                  window.open(
                    config.login_url,
                    "_blank",
                    "noopener,noreferrer"
                  );
                }}
                className="hover:bg-hBlue w-full sm:w-auto border-hBlue border text-gray-200 font-bold py-3 sm:py-4 px-8 sm:px-14 rounded hover:transf transition-transform duration-300 ease-in-out transform hover:scale-105- whitespace-nowrap bg-hBlue"
              >
                Open Trading Account
              </Link>
              <Link
                href={config.signup_url}
                onClick={(e) => {
                  e.preventDefault(); // Prevent internal navigation
                  window.open(
                    config.signup_url,
                    "_blank",
                    "noopener,noreferrer"
                  );
                }}
                className=" border border-[#2955FF] hover:bg-hBlue w-full sm:w-auto text-gray-200 font-bold py-3 sm:py-4 px-8 sm:px-14 rounded hover:transf transition-transform duration-300 ease-in-out transform hover:scale-105- whitespace-nowrap"
              >
                Try a Free Demo{" "}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default forex;
