"use client";
import Strength from "@/public/assets/commodity/strength.jpg";
import Hero from "@/public/assets/commodity/Hero.jpeg";
import { FaCircleCheck } from "react-icons/fa6";
import Forex from "@/public/assets/commodity/forex.jpg";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Commodities } from "@/constants";
import { CiSearch } from "react-icons/ci";
import Link from "next/link";
import { config } from "@/constants";
import { Shares } from "@/constants";
import Image from "next/image";
import { FaArrowRightLong } from "react-icons/fa6";
import { Choose } from "@/constants";
import Wrapper from "@/components/ui/Wrapper";
import Container from "@/components/ui/container";
import { TESTIMONIALS, reviews } from "@/constants";
import SectionBadge from "@/components/ui/section-badge";
import Marquee from "@/components/ui/marquee";
import { UserIcon } from "lucide-react";
import { cn } from "@/lib/utils";

// import Line from "@/components/ui/line";
import Line from "@/public/assets/shares/line.png";
const commodities = () => {
  const firstRow = reviews.slice(0, reviews.length / 2);
  const firstTestimonial = TESTIMONIALS.slice(0, TESTIMONIALS.length / 2);
  const secondTestimonial = TESTIMONIALS.slice(TESTIMONIALS.length / 2);
  const secondRow = reviews.slice(reviews.length / 2);
  const words = ["Crypto Future", "CFD Trading", "Buying Crypto"];

  return (
    <div>
      <>
        <div className="relative h-[60vh]  overflow-hidden">
          <Image
            width={1920}
            height={1080}
            src={Hero}
            alt="hero image"
            className="w-full absolute h-full object-cover top-0 left-0 "
          />{" "}
          <div className="absolute w-full h-full bg-black/85"></div>
          <div className="relative z-10 flex-col  flex items-center justify-center h-full bg-black/70-">
            <div className="max-w-2xl px-4">
              <h1 className="text-gray-300 md:text-4xl sm:text-3xl text-2xl font-extrabold text-center">
                {" "}
                Shares trading: today&#39;s live prices
              </h1>
              <p className="text-base md:text-base text-gray-400 text-center mt-10 mx-2">
                Trade CFDs on thousands of shares from around the globe, giving
                you access to major international markets. This includes
                well-known names like Tesla, Amazon, Apple, and Meta—each
                offering unique opportunities for dynamic trading and portfolio
                diversification.
              </p>
              <div className="my-10 flex px-4 items-center gap-4 justify-center">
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
                  className=" bg-hBlue w-full sm:w-auto text-gray-200 font-bold py-3 sm:py-4 px-8 sm:px-14 rounded transition-transform duration-300 ease-in-out text-center transform hover:scale-105- whitespace-nowrap"
                >
                  Sign up{" "}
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
                  className="hover:bg-hBlue w-full sm:w-auto border-hBlue border text-gray-200 font-bold py-3 sm:py-4 px-8 sm:px-14 rounded transition-transform duration-300 text-center ease-in-out transform hover:scale-105- whitespace-nowrap"
                >
                  Try a Demo{" "}
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="px-2 my-5 sm:mt-10">
          <div className="bg-slate-900 rounded-xl max-w-5xl mx-auto p-2 sm:p-4">
            <div className="grid gap-4 grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-8">
                <div className="-mb-16 ">
                  <Image
                    width={200}
                    height={200}
                    src="/assets/commodity/comodities.png"
                    className="sm:max-h-36 my-4"
                    alt=""
                  />
                </div>
                <div className="sm:p-6 px-2">
                  <h6 className="text-gray-500 font-bold">
                    {config.site_name} provides a convenient and flexible way to
                    access some of the world’s most sought-after Commodity CFDs,
                    including metals and energies—directly through your
                    MetaTrader 4, MetaTrader 5, cTrader, or TradingView
                    platforms.
                  </h6>
                  <p className="text-gray-500 mt-5 ">
                    Commodity markets appeal strongly to speculators due to
                    their high sensitivity to fluctuations in supply and demand,
                    which often leads to significant price movements.
                  </p>
                </div>
              </div>
              <div className="md:col-span-4 p-6 text-gray-500">
                <div className="bg-slate-950 rounded-xl w-full p-4 ">
                  <h6 className="text-xs font-bold text-gray">
                    Commodities CFDs
                  </h6>
                  <h3 className="font-semibold text-lg sm:text-3xl">Facts</h3>
                  <hr className="border-gray-900 my-3" />
                  <div>
                    <div className="flex items-start text-[10px] font-bold">
                      <div>
                        <FaCircleCheck className="text-hBlue me-2 text-xs" />
                      </div>
                      <div>
                        <p className="mb-3">
                          Trade from 25 indices; explore over 22 commodity CFDs.
                        </p>
                        <div className="flex items-center text-[10px] mt-2 font-bold"></div>
                      </div>
                    </div>

                    <hr className="border-gray-900 my-3" />
                    <div className="flex items-center text-[10px] font-bold">
                      <FaCircleCheck className="text-hBlue me-2 text-xs" />
                      Energy, Agriculture and Metals
                    </div>
                    <hr className="border-gray-900 my-3" />
                    <div className="flex items-center text-[10px] font-bold">
                      <FaCircleCheck className="text-hBlue me-2 text-xs" />
                      Spot and Futures CFDs
                    </div>
                    <hr className="border-gray-900 my-3" />
                    <div className="flex items-center text-[10px] font-bold w-full">
                      <FaCircleCheck className="text-hBlue me-2 text-xs" />
                      Leverage up to 1:1000
                    </div>
                    <hr className="border-gray-900 my-3" />
                    <div className="flex items-center text-[10px] font-bold w-full">
                      <FaCircleCheck className="text-hBlue me-2 text-xs" />
                      Spreads as low as 0.0 pips
                    </div>
                    <hr className="border-gray-900 my-3" />
                    <div className="flex items-center text-[10px] font-bold w-full">
                      <FaCircleCheck className="text-hBlue me-2 text-xs" />
                      Deep liquidity
                    </div>

                    <button className="hover:bg-hBlue mt-5 bg-hBlue sm:bg-transparent hover:text-gray-900 text-gray-900 sm:text-gray-500 text-sm border border-hBlue w-full rounded py-1 font-bold">
                      Open Account
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <section className="px-2 my-5 py-5 sm:py-10 md:py-20 sm:my-14 bg-slate-900 text-gray-500">
          <div className="flex flex-col justify-center items-center mx-2">
            <h2 className="text-3xl font-bold text-center mb-5 sm:mb-10 mt-4">
              The essentials of shares trading
            </h2>
            <p className="text-sm">
              Need an insight into the shares market? Here’s some key
              information on the world of buying and selling stocks.
            </p>
          </div>
          <div className="max-w-5xl mx-auto  items-center">
            <h3 className="font-bold text-xl md:text-start sm:text-3xl  w-full mt-4">
              What is shares trading?
            </h3>
            <div className=" my-4">
              <p className="text-sm mt-2">
                Shares trading is the process of buying and selling company
                shares in the hope of benefitting from price fluctuations. You
                can buy and sell shares directly on a stock exchange, or trade
                over-the-counter (OTC) derivatives on their prices.
              </p>
              <p className="text-sm mt-2">
                Traders generally aim to capitalise on short-term market moves.
                They may buy shares they expect to go up, hold them for a short
                period and then sell once the market rises. That differs from
                traditional stock investing, which involves buying and holding
                shares for the long term. As with all trading and investment
                products, there is always the possibility of loss as well as
                gain.
              </p>
            </div>
            <div className="grid md:grid-cols-2 grid-cols-1 gap-4 lg:gap-8">
              <div>
                <h3 className="font-bold text-xl md:text-start sm:text-3xl  w-full mt-4">
                  Why trade shares?
                </h3>
                <div className=" my-4">
                  <p className="text-sm mt-2">
                    Shares are among the most popular markets to trade. They
                    offer a way to gain exposure to a singular company’s
                    performance, and also to global economic health. Trading
                    CFDs on shares gives you the opportunity to go short as well
                    as long, without having to physically buy the underlying.{" "}
                  </p>
                  <p className="text-sm mt-2">
                    You can also access leverage to amplify your exposure. This
                    can magnify your profits but also your losses, as both will
                    be based on the full value of the position.
                  </p>
                </div>
              </div>
              <div>
                <h3 className="font-bold text-xl md:text-start sm:text-3xl  w-full mt-4">
                  Why trade on shares with {config.site_name}
                </h3>
                <div className=" my-4">
                  <p className="text-sm mt-2">
                    {" "}
                    Trade when it matters and sharpen your analysis with our
                    range of smart technical-analysis tools.
                  </p>
                  <p className="text-sm mt-2">
                    We offer CFD trading on over 2,500 shares, giving you
                    exposure to their price movements without having to buy them
                    outright. We also offer extended hours on key US stocks, so
                    you can trade on any price movements around earnings
                    announcements that are typically announced after the market
                    close.
                  </p>
                  <p className="text-sm mt-2">
                    {" "}
                    Identify potential entry and exit points with our smart,
                    intuitive charting tools, and set price alerts to notify you
                    of significant market moves. Protect yourself against
                    adverse market moves with our range of risk-management
                    tools, including trailing stops which lock in positive
                    market moves while protecting against losses.*
                  </p>
                  <p className="text-sm mt-2">
                    {" "}
                    Learn more about shares trading & differences between share
                    trading vs cfd trading.
                  </p>
                  <p className="text-sm mt-2">
                    {" "}
                    Stay up to date with the latest shares market news, insights
                    and analysis.
                  </p>
                  <p className="text-sm mt-2">
                    Learn how to trade IPOs and start trading newly listed
                    companies.
                  </p>
                  <p className="text-sm mt-2">
                    *Stop-losses may not be guaranteed.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section>
          <div>
            <div className="grid lg:grid-cols-3 grid-cols-1 gap-4 lg:gap-10 max-w-6xl mx-auto p-2 sm:p-4">
              {Choose.map((item, index) => (
                <div key={index} className="">
                  <div>
                    <Image
                      width={500}
                      height={500}
                      src={item.Img}
                      className="w-full rounded-xl"
                      alt=""
                    />
                  </div>
                  <div className="text-gray-500">
                    <h3 className="font-bold text-lg md:text-start sm:text-xl  w-full mt-4">
                      {item.Title}{" "}
                    </h3>
                    <p className="text-sm font-light my-2">{item.Details}</p>
                    <Link
                      href="#"
                      className=" group  text-sm  font-bold  flex  items-center transition-all duration-500 ease-in-out "
                    >
                      {item.Link}{" "}
                      <span className="inline-block  transition-margin duration-500 ease-in-out  group-hover:ms-3 ms-2">
                        {" "}
                        <FaArrowRightLong />
                      </span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="my-10 flex px-4  items-center gap-4 justify-center">
            <Link
              href={config.login_url}
              onClick={(e) => {
                e.preventDefault(); // Prevent internal navigation
                window.open(config.login_url, "_blank", "noopener,noreferrer");
              }}
              className=" bg-hBlue w-full sm:w-auto text-gray-200 font-bold py-3 sm:py-4 px-8 sm:px-14 rounded transition-transform duration-300 text-center ease-in-out transform hover:scale-105- whitespace-nowrap"
            >
              Create account{" "}
            </Link>

            <Link
              href={config.signup_url}
              onClick={(e) => {
                e.preventDefault(); // Prevent internal navigation
                window.open(config.signup_url, "_blank", "noopener,noreferrer");
              }}
              className="hover:bg-hBlue w-full sm:w-auto border-hBlue border text-gray-200 font-bold py-3 sm:py-4 px-8 sm:px-14 rounded transition-transform duration-300 text-center ease-in-out transform hover:scale-105- whitespace-nowrap"
            >
              Try a Demo{" "}
            </Link>
          </div>
        </section>
        <Wrapper className="flex flex-col items-center justify-center py-4 relative">
          <div
            id="testimonials"
            className="hidden md:block absolute -top-1/4 -left-1/3 w-72 h-72 bg-indigo-500 rounded-full blur-[10rem] -z-10"
          ></div>
          <Container>
            <div className="max-w-md mx-auto text-start md:text-center">
              <SectionBadge title="Our Customers" />
              <h2 className="text-3xl lg:text-4xl font-semibold mt-6">
                What people are saying
              </h2>
              <p className="text-muted-foreground mt-6">
                Trusted by over 5,000,000 traders
              </p>
            </div>
          </Container>

          <Container>
            <div className="py-10 md:py-20 w-full">
              <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden py-10">
                <Marquee pauseOnHover className="[--duration:20s] select-none">
                  {firstTestimonial.map((review) => (
                    <figure
                      key={review.name}
                      className={cn(
                        "relative w-64 cursor-pointer overflow-hidden rounded-xl border p-4",
                        "border-zinc-50/[.1] bg-background over:bg-zinc-50/[.15]"
                      )}
                    >
                      <div className="flex flex-row items-center gap-2">
                        <UserIcon className="w-6 h-6" />
                        <div className="flex flex-col">
                          <figcaption className="text-sm font-medium">
                            {review.name}
                          </figcaption>
                          <p className="text-xs font-medium text-muted-foreground">
                            {review.title}
                          </p>
                        </div>
                      </div>
                      <blockquote className="mt-2 text-sm">
                        {review.message}
                      </blockquote>
                    </figure>
                  ))}
                </Marquee>
                <Marquee
                  reverse
                  pauseOnHover
                  className="[--duration:20s] select-none"
                >
                  {secondTestimonial.map((review) => (
                    <figure
                      key={review.name}
                      className={cn(
                        "relative w-64 cursor-pointer overflow-hidden rounded-xl border p-4",
                        "border-zinc-50/[.1] bg-background over:bg-zinc-50/[.15]"
                      )}
                    >
                      <div className="flex flex-row items-center gap-2">
                        <UserIcon className="w-6 h-6" />
                        <div className="flex flex-col">
                          <figcaption className="text-sm font-medium">
                            {review.name}
                          </figcaption>
                          <p className="text-xs font-medium text-muted-foreground">
                            {review.title}
                          </p>
                        </div>
                      </div>
                      <blockquote className="mt-2 text-sm">
                        {review.message}
                      </blockquote>
                    </figure>
                  ))}
                </Marquee>
                <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-background"></div>
                <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-background"></div>
              </div>
            </div>
          </Container>
        </Wrapper>

        <Wrapper>
          <Container>
            <div className="mb-5 sm:mb-10 md:mb-16 lg:mb-28 flex flex-col md:flex-row gap-4 lg:justify-between justify-center lg:gap-8 text-white md:divide-y-0  divide-y md:divide-x divide-[#2e2d2d]">
              <div className="mx-auto w-full">
                <h2 className=" text-3xl text-white text-center lg:text-6xl ">
                  {" "}
                  24/7
                </h2>
                <p className="max-w-3xl text-base text-center md:text-lg text-foreground/80 sm:mt-6 sm:text-center">
                  Human support
                </p>
              </div>
              <div className="mx-auto w-full">
                <h2 className=" text-3xl text-white text-center lg:text-6xl ">
                  {" "}
                  0%
                </h2>
                <p className="max-w-3xl text-base text-center md:text-lg text-foreground/80 sm:mt-6 sm:text-center">
                  Fees from{" "}
                </p>
              </div>
              <div className="mx-auto w-full">
                <h2 className=" text-3xl text-white text-center lg:text-6xl ">
                  {" "}
                  $20,000
                </h2>
                <p className="max-w-3xl text-base text-center md:text-lg text-foreground/80 sm:mt-6 sm:text-center">
                  Compensation Fund per user
                </p>
              </div>
              <div className="mx-auto w-full">
                <h2 className=" text-3xl text-white text-center lg:text-6xl ">
                  {" "}
                  100%
                </h2>
                <p className="max-w-3xl text-base text-center md:text-lg text-foreground/80 sm:mt-6 sm:text-center">
                  Human support
                </p>
              </div>
            </div>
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
              {Commodities.map((Dct, index) => (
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
              ))}
            </div>
          </div>
        </section>

        <div>
          <div className="flex justify-center gap-2 items-center my-5 sm:my-10">
            <button className="bg-hBlue text-gray-300 rounded py-1 px-4 font-bold">
              1
            </button>
            <button
              className="
    text-gray-300 
    hover:rounded
    py-1 
    px-4 
    font-bold 
    hover:bg-slate-800 
    transition-colors 
    duration-300 
    ease-in-out"
            >
              2
            </button>
            <button
              className="
    text-gray-300 
    hover:rounded
    py-1 
    px-4 
    font-bold 
    hover:bg-slate-800 
    transition-colors 
    duration-300 
    ease-in-out"
            >
              3
            </button>
            <button
              className="
    text-gray-300 
    hover:rounded
    py-1 
    px-4 
    font-bold 
    hover:bg-slate-800 
    transition-colors 
    duration-300 
    ease-in-out"
            >
              ...
            </button>
            <button
              className="
    text-gray-300 
    hover:rounded
    py-1 
    px-4 
    font-bold 
    hover:bg-slate-800 
    transition-colors 
    duration-300 
    ease-in-out"
            >
              401
            </button>
            <button
              className="
    text-gray-300 
    hover:rounded
    py-1 
    px-4 
    font-bold 
    hover:bg-slate-800 
    transition-colors 
    duration-300 
    ease-in-out"
            >
              402
            </button>
            <button
              className="
    text-gray-300 
    hover:rounded
    py-1 
    px-4 
    font-bold 
    hover:bg-slate-800/80 
    transition-colors 
    duration-300 
    ease-in-out"
            >
              <FaArrowRightLong />
            </button>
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
          <div className="absolute w-full h-full bg-black/85"></div>
          <div className="relative z-10 flex-col flex items-center justify-center h-full bg-black/70-">
            <div className="sm:max-w-2xl w-full px-4">
              <h1 className="text-gray-300 md:text-4xl sm:text-3xl text-2xl font-extrabold text-center">
                Start trading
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
                  className=" bg-hBlue w-full sm:w-auto text-gray-200 font-bold py-3 sm:py-4 px-8 sm:px-14 rounded transition-transform duration-300 text-center ease-in-out transform hover:scale-105- whitespace-nowrap"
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
                  className="hover:bg-hBlue w-full sm:w-auto border-hBlue border text-gray-200 font-bold py-3 sm:py-4 px-8 sm:px-14 rounded transition-transform duration-300 text-center ease-in-out transform hover:scale-105- whitespace-nowrap"
                >
                  Try a Free Demo{" "}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </>
    </div>
  );
};

export default commodities;
