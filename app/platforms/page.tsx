"use client";
import Hero from "@/public/assets/commodity/Hero.jpeg";
import Link from "next/link";
import { config, fx_CFDs } from "@/constants";
import Image from "next/image";
import Wrapper from "@/components/ui/Wrapper";
import Container from "@/components/ui/container";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/Accordion";
import Started from "@/public/assets/crypto-futures/Get_started.webp";
import { FaCheckCircle } from "react-icons/fa";
import Marquee from "@/components/ui/marquee";
import { cn } from "@/lib/utils";

const platforms = () => {
  return (
    <div>
      <>
        <div className="relative h-[80vh]  overflow-hidden">
          <Image
            width={1920}
            height={1080}
            src={Hero}
            alt="hero image"
            className="w-full absolute h-full object-cover top-0 left-0 "
          />{" "}
          <div className="absolute w-full h-full bg-black/95"></div>
          <div className="relative z-10 flex-row flex items-center ps-16 h-full bg-black/70- max-w-5xl mx-auto gap-8">
            <div className=" ">
              <h1 className="text-gray-300 md:text-5xl text-center  sm:text-3xl text-3xl font-extrabold text-">
                {" "}
                award-winning <br />
                platforms
              </h1>
              <p className="text-base text-center  sm:text-lg text-gray-400  mt-10 mx-2">
                Enjoy a superior CFD trading experience on our award-winning
                platforms, including our proprietary WebTrader and App, as well
                as the popular MetaTrader 5.
              </p>
              <div className="my-10 flex items-center gap-4 justify-center">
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
                  className="hover:bg-hBlue w-full sm:w-auto border-hBlue border text-hBlue hover:text-gray-200 font-bold py-3 sm:py-4 px-8 sm:px-14 rounded text-center transition-transform duration-300 ease-in-out transform hover:scale-105- whitespace-nowrap "
                >
                  Try a Demo{" "}
                </Link>
              </div>
              <p className="text-xs text-gray-600  text-center">
                {" "}
                Trading involves risk past performance of  {config.site_name} traders is
                not indicative of future results.
              </p>
            </div>
            <div></div>
          </div>
        </div>
        <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden py-10">
          <Marquee
            reverse
            pauseOnHover
            className="[--duration:20s] select-none"
          >
            {fx_CFDs.map((item) => (
              <figure
                key={item.title}
                className={cn(
                  "relative w-64 md:w-96 cursor-pointer overflow-hidden rounded-xl border p-4",
                  "border-zinc-50/[.1] bg-background over:bg-zinc-50/[.15]"
                )}
              >
                <a href="#">
                  <div className="flex flex-row items-center gap-2">
                    <div className="flex flex-col justify-center items-start"></div>
                    <div className="flex flex-col text-gray-500">
                      <Image
                        src={item.img}
                        alt="an image"
                        width={300}
                        height={300}
                        className=""
                      />
                      <figcaption className="text-xl mb-4 font-bold">
                        {item.title}
                      </figcaption>
                      <p className="font-medium text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </a>

                <blockquote className="mt-2 text-sm">
                  {/* {item.apply} */}
                </blockquote>
              </figure>
            ))}
          </Marquee>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-background"></div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-background"></div>
        </div>

        <div className="grid md:grid-cols-12">
          <div className="col-span-6 flex justify-center md:justify-end  mt-5">
            <div className="space-y-4 md:space-y-8 lg:space-y-12  text-gray-600 text-xl w-fit bg-white rounded-2xl p-5 md:p-10 font-bold my-4 px-4">
              <div className="flex justify-start items-center gap-4">
                <div className="bg-hBlue text-gray-300 w-6 sm:w-8 h-6 sm:h-8 md:h-10 md:w-10 me-2 rounded font-bold grid place-content-center">
                  <div className="w-6 sm:w-8 h-6 sm:h-8 md:h-10 md:w-10 grid place-content-center">
                    {" "}
                    <h1 className="text-base">1</h1>
                  </div>
                </div>
                <p className="font-normal">Open your trading account.</p>
              </div>
              <div className="flex justify-start items-center gap-4">
                <div className="bg-hBlue text-gray-300 w-6 sm:w-8 h-6 sm:h-8 md:h-10 md:w-10 me-2 rounded font-bold grid place-content-center">
                  <div className="w-6 sm:w-8 h-6 sm:h-8 md:h-10 md:w-10 grid place-content-center">
                    {" "}
                    <h1 className="text-base">2</h1>
                  </div>
                </div>
                <p className="font-normal">
                  Deposit in the currency of your choice.
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-hBlue text-gray-300 w-6 sm:w-8 h-6 sm:h-8 md:h-10 md:w-10 me-2 rounded font-bold grid place-content-center">
                  <div className="w-6 sm:w-8 h-6 sm:h-8 md:h-10 md:w-10 grid place-content-center">
                    {" "}
                    <h1 className="text-base">3</h1>
                  </div>
                </div>
                <p className="font-normal">Start trading 100+ CFD markets.</p>
              </div>

              <div className="mt-7 flex justify-center  items-center gap-6 w-full">
                <a
                  target="_blank"
                  href={config.login_url}
                  className="hover:bg-[#2955FF] w-full shadow-[#191d2e] shadow-xl relative border-[#2955FF] text-center py-3 rounded-xl bg-[#0070f3] font-bold text-white transition duration-200 lg:text-xl md:ease-linear md:w-60"
                >
                  Get Started{" "}
                </a>
              </div>
            </div>
          </div>
          <div className="p-5  flex h-full text-gray-500 justify-center md:justify-start items-center col-span-6 w-full">
            <div className=" text- max-w-3xl mx-auto">
              <h1 className="mt-5 sm:mt-10 md:mt-12 text-2xl text-center md:text-start md:text-4xl lg:text-5xl font-bold ">
                Start trading <br />
                in 3 steps{" "}
              </h1>
              <p className="max-w-lg mt-4 text-center md:text-start">
                No matter which trading platform you prefer, you’ll only need to
                follow a few steps to get set up and start trading.
              </p>
            </div>
          </div>
        </div>

        <section
          id="market"
          className="w-full mt-5 sm:mt-10 md:mt-20 text-gray-400"
        >
          <div className="w-full  flex justify-between">
            <div className="w-full px-1 md:p-5 py-10 md:py-16 bg-gray-900 rounded-2xl ">
              <div className="w-full">
                <div className="w-full mx-auto">
                  <h1 className="mt-5 text-2xl text-center md:text-4xl lg:text-5xl font-bold ">
                    Trading platforms
                    <span className="text-hBlue"> for every need</span>
                  </h1>
                </div>
                <div className="flex  gap-4">
                  <p className="font-normal text-xl text-center max-w-3xl mx-auto my-5">
                    Whether you want to trade from home or on the go, we offer a
                    range of platforms, so you can access the markets no matter
                    the situation.
                  </p>
                </div>
              </div>

              <div className="grid lg:grid-cols-12">
                <div className="p-5  flex items-start col-span-5 h-full max-h-[500px] w-full">
                  <Image
                    width={500}
                    height={1000}
                    className="h-full object-cover rounded-2xl object-right"
                    src="/assets/platfom/one.png"
                    alt=""
                  />
                </div>
                <div className="col-span-7 text-lg">
                  <div className="space-y-4 md:space-y-8   text-gray-500 font-bold my-4 px-4">
                    <div className="max-w-3xl mx-auto">
                      <h1 className="mt-5 text-2xl md:text-4xl lg:text-5-xl font-bold ">
                         {config.site_name} WebTrader
                      </h1>
                    </div>
                    <div className="flex justify-start items-center gap-4">
                      <p className="font-normal max-w-xl">
                        Enjoy a smooth, simple trading experience on our
                        proprietary WebTrader. Customise the trading interface
                        to suit your needs, and plan your trades more precisely
                        with advanced trading tools.
                      </p>
                    </div>
                    <div className="flex justify-start items-center gap-4">
                      <div className=" text-gray-300 w-6 sm:w-8 h-6 sm:h-8 md:h-10 md:w-10 me-2 rounded font-bold grid place-content-center">
                        <div className="w-6 sm:w-8 h-6 sm:h-8 md:h-10 md:w- grid place-content-center">
                          {" "}
                          <h1 className="text-base">
                            <FaCheckCircle className="text-hBlue md:text-2xl" />
                          </h1>
                        </div>
                      </div>
                      <p className="font-normal">
                        Fully-customisable, easy-to-use trading platform.
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className=" text-gray-300 w-6 sm:w-8 h-6 sm:h-8 md:h-10 md:w-10 me-2 rounded font-bold grid place-content-center">
                        <div className="w-6 sm:w-8 h-6 sm:h-8 md:h-10 md:w- grid place-content-center">
                          {" "}
                          <h1 className="text-base">
                            <FaCheckCircle className="text-hBlue md:text-2xl" />
                          </h1>
                        </div>
                      </div>
                      <p className="font-normal">
                        Trade directly in your web browser, no download needed.
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className=" text-gray-300 w-6 sm:w-8 h-6 sm:h-8 md:h-10 md:w-10 me-2 rounded font-bold grid place-content-center">
                        <div className="w-6 sm:w-8 h-6 sm:h-8 md:h-10 md:w- grid place-content-center">
                          {" "}
                          <h1 className="text-base">
                            <FaCheckCircle className="text-hBlue md:text-2xl" />
                          </h1>
                        </div>
                      </div>
                      <p className="font-normal">
                        Make informed trading decisions with advanced charts and
                        expert tools.
                      </p>
                    </div>
                    <div className="mt-7 flex  items-center gap-6 w-full">
                      <a
                        target="_blank"
                        href={config.login_url}
                        className="hover:bg-[#2955FF] w-full shadow-[#191d2e] shadow-xl relative border-[#2955FF] text-center py-3 rounded-xl bg-[#0070f3] font-bold text-white transition duration-200 lg:text-xl md:ease-linear md:w-60"
                      >
                        Get Started{" "}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid lg:grid-cols-12 mt-5 md:mt-10 lg:mt-16">
                <div className="col-span-7 text-lg">
                  <div className="space-y-4 md:space-y-8   text-gray-500 font-bold my-4 px-4">
                    <div className="max-w-3xl mx-auto">
                      <h1 className="mt-5 text-2xl md:text-4xl lg:text-5-xl font-bold ">
                        MetaTrader 5
                      </h1>
                    </div>
                    <div className="flex justify-start items-center gap-4">
                      <p className="font-normal max-w-xl">
                        MetaTrader 5 is the successor to one of the most popular
                        Forex and CFD trading platforms of all time, MetaTrader
                        4. If you enjoy a more traditional trading experience,
                        MT5 may be for you
                      </p>
                    </div>
                    <div className="flex justify-start items-center gap-4">
                      <div className=" text-gray-300 w-6 sm:w-8 h-6 sm:h-8 md:h-10 md:w-10 me-2 rounded font-bold grid place-content-center">
                        <div className="w-6 sm:w-8 h-6 sm:h-8 md:h-10 md:w- grid place-content-center">
                          {" "}
                          <h1 className="text-base">
                            <FaCheckCircle className="text-hBlue md:text-2xl" />
                          </h1>
                        </div>
                      </div>
                      <p className="font-normal">
                        Analyse the markets with advanced indicators and
                        charting tools.
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className=" text-gray-300 w-6 sm:w-8 h-6 sm:h-8 md:h-10 md:w-10 me-2 rounded font-bold grid place-content-center">
                        <div className="w-6 sm:w-8 h-6 sm:h-8 md:h-10 md:w- grid place-content-center">
                          {" "}
                          <h1 className="text-base">
                            <FaCheckCircle className="text-hBlue md:text-2xl" />
                          </h1>
                        </div>
                      </div>
                      <p className="font-normal">
                        Automate your Forex and CFD trading with Expert Advisors
                        (EAs).
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className=" text-gray-300 w-6 sm:w-8 h-6 sm:h-8 md:h-10 md:w-10 me-2 rounded font-bold grid place-content-center">
                        <div className="w-6 sm:w-8 h-6 sm:h-8 md:h-10 md:w- grid place-content-center">
                          {" "}
                          <h1 className="text-base">
                            <FaCheckCircle className="text-hBlue md:text-2xl" />
                          </h1>
                        </div>
                      </div>
                      <p className="font-normal">
                        Trade the markets your way with a wide range of order
                        types.
                      </p>
                    </div>
                    <div className="mt-7 flex  items-center gap-6 w-full">
                      <a
                        target="_blank"
                        href={config.login_url}
                        className="hover:bg-[#2955FF] w-full shadow-[#191d2e] shadow-xl relative border-[#2955FF] text-center py-3 rounded-xl bg-[#0070f3] font-bold text-white transition duration-200 lg:text-xl md:ease-linear md:w-60"
                      >
                        Get Started{" "}
                      </a>
                    </div>
                  </div>
                </div>
                <div className="p-5  flex items-start col-span-5 w-full h-full max-h-[500px]">
                  <Image
                    width={1000}
                    height={1000}
                    className="h-full object-cover rounded-2xl object-right"
                    src="/assets/platfom/meta.jpg"
                    alt=""
                  />
                </div>
              </div>

              <div className="grid lg:grid-cols-12 mt-5 md:mt-10 lg:mt-16">
                <div className="p-5  flex items-start col-span-5 w-full h-full max-h-[500px]">
                  <Image
                    width={1000}
                    height={1000}
                    className="h-full object-cover rounded-2xl object-right"
                    src="/assets/platfom/platforms-app.webp"
                    alt="an Image"
                  />
                </div>
                <div className="col-span-7 text-lg">
                  <div className="space-y-4 md:space-y-8   text-gray-500 font-bold my-4 px-4">
                    <div className="max-w-3xl mx-auto">
                      <h1 className="mt-5 text-2xl md:text-4xl lg:text-5-xl font-bold ">
                      {config.site_name} App
                      </h1>
                    </div>
                    <div className="flex justify-start items-center gap-4">
                      <p className="font-normal max-w-xl">
                        Trade like a pro, even on the go, with the  {config.site_name} App
                        for Android and iOS. Get access to advanced charting and
                        expert tools, wherever, whenever, to make the most of
                        market opportunities.
                      </p>
                    </div>
                    <div className="flex justify-start items-center gap-4">
                      <div className=" text-gray-300 w-6 sm:w-8 h-6 sm:h-8 md:h-10 md:w-10 me-2 rounded font-bold grid place-content-center">
                        <div className="w-6 sm:w-8 h-6 sm:h-8 md:h-10 md:w- grid place-content-center">
                          {" "}
                          <h1 className="text-base">
                            <FaCheckCircle className="text-hBlue md:text-2xl" />
                          </h1>
                        </div>
                      </div>
                      <p className="font-normal">
                        Time your market entries and exits with precision, using
                        advanced tools.
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className=" text-gray-300 w-6 sm:w-8 h-6 sm:h-8 md:h-10 md:w-10 me-2 rounded font-bold grid place-content-center">
                        <div className="w-6 sm:w-8 h-6 sm:h-8 md:h-10 md:w- grid place-content-center">
                          {" "}
                          <h1 className="text-base">
                            <FaCheckCircle className="text-hBlue md:text-2xl" />
                          </h1>
                        </div>
                      </div>
                      <p className="font-normal">
                        Analyse the markets with powerful charting, to make more
                        informed trades.
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className=" text-gray-300 w-6 sm:w-8 h-6 sm:h-8 md:h-10 md:w-10 me-2 rounded font-bold grid place-content-center">
                        <div className="w-6 sm:w-8 h-6 sm:h-8 md:h-10 md:w- grid place-content-center">
                          {" "}
                          <h1 className="text-base">
                            <FaCheckCircle className="text-hBlue md:text-2xl" />
                          </h1>
                        </div>
                      </div>
                      <p className="font-normal">
                        Enjoy the precision of having trades executed in almost
                        an instant.
                      </p>
                    </div>
                    <div className="mt-7 flex  items-center gap-6 w-full">
                      <a
                        target="_blank"
                        href={config.login_url}
                        className="hover:bg-[#2955FF] w-full shadow-[#191d2e] shadow-xl relative border-[#2955FF] text-center py-3 rounded-xl bg-[#0070f3] font-bold text-white transition duration-200 lg:text-xl md:ease-linear md:w-60"
                      >
                        Get Started{" "}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <section>
                <div className="col-span-7  p-5 md:py-20 md:ps-20 ">
                  {" "}
                  <h1 className="my-1 text-gray-200 text-2xl md:text-5xl font-bold ">
                    Why trade with  {config.site_name} ?
                  </h1>
                  <p className="text-sm  text-gray-600- dark:text-gray-200 group-hover:font-semibold lg:text-lg text-foreground/80 my-7 max-w-3xl">
                    With a {config.site_name} CFD trading account, you have
                    access to over 100 global markets, and some of the best
                    trading conditions around.
                  </p>
                  <div className="mt-7 flex  items-center gap-6 w-full">
                    <a
                      target="_blank"
                      href={config.login_url}
                      className="hover:bg-[#2955FF] w-full shadow-[#191d2e] shadow-xl relative border-[#2955FF] text-center py-3 rounded-xl bg-[#0070f3] font-bold text-white transition duration-200 lg:text-xl md:ease-linear md:w-60"
                    >
                      Open account
                    </a>
                  </div>
                  <p className="text-xs mt-4">Trading involves risk</p>
                </div>
                <div>
                  <div className="max-w-7xl mx-auto p-2 sm:p-4 md:p-8 mb-5 sm:mb-10">
                    <div className="grid grid-cols-1 mt-4 gap-4 md:grid-cols-4 group-hover: lg:gap-8 divide-y-2 md:divide-y-0 md:divide-x-2 divide-slate-800">
                      {[
                        {
                          title: "Spreads from 0.1",
                          description: "Low trading costs & 0 fees.",
                          icon: "/assets/forex/spreads.webp",
                        },
                        {
                          title: "1M+ clients",
                          description: "Traders worldwide trust us.",
                          icon: "/assets/forex/clients.webp",
                        },
                        {
                          title: "Rated 4.6",
                          description: "High ratings globally",
                          icon: "/assets/forex/rating.webp",
                        },
                        {
                          title: "24/7 support",
                          description: "Human help when you need it.",
                          icon: "/assets/forex/support.webp",
                        },
                      ].map((offer) => (
                        <div
                          key={offer.title}
                          className="flex w-full overflow-hidden bg-slate-900- px-2 sm:px-4 md:px-8 group hover:bg-slate-800- justify-between relative hover:scale-105 transition-all duration-300 ease-in-ou"
                        >
                          <div className="flex items-center justify-items-center w-full h-full">
                            <div className="text-[#0A0A0A]  mx-auto  gap-y-4">
                              <div className="my-4">
                                <Image
                                  width={500}
                                  height={500}
                                  src={offer.icon} // Changed from offer.img to offer.icon
                                  className="mx-auto max-w-16"
                                  alt={offer.title} // Provide a meaningful alt text
                                />
                              </div>
                              <h1 className="text-lg md:text-2xl text-center group-hover:text-gray-200 my-1 font-bold text-gray-500">
                                {offer.title}
                              </h1>
                              <p className="text-gray-500 group-hover:text-gray-400 dark:text-gray-300 lg:text-base text-center text-foreground/80 sm:mt-4">
                                {offer.description}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </section>

        <div className="max-w-5xl mx-auto mt-5 sm:mt-16 px-2">
          <h1 className="my-1 text-2xl md:text-4xl lg:text-5xl font-bold  text-center mb-5">
            Frequently asked
            <span className="text-[#3760FF]"> Question</span>
          </h1>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1" className="border-gray-500 border-0">
              <AccordionTrigger className="text-gray-500 bg-slate-900 rounded-2xl px-4 my-4">
                What is a trading platform?
              </AccordionTrigger>
              <AccordionContent className="text-gray-500 px-4">
                A trading platform grants retail traders access to online
                financial markets, allowing them to trade their preferred
                instruments from home or on the go. At  {config.site_name}, we offer you a
                range of trading platforms across devices including web and
                mobile, free of charge, with only a small minimum deposit needed
                to start trading.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" className="border-gray-500 border-0">
              <AccordionTrigger className="text-gray-500 bg-slate-900 rounded-2xl px-4 my-4">
                Which trading platforms does  {config.site_name} offer?
              </AccordionTrigger>
              <AccordionContent className="text-gray-500 px-4">
                We offer a range of CFD trading platforms to meet your needs,
                whatever they may be. This includes:  {config.site_name} WebTrader, where
                you can enjoy a smooth, simple trading experience in your
                browser, no download needed; MetaTrader 5, allowing you to trade
                on one of the most popular CFD platforms around, on web,
                desktop, and mobile (provided by our partner, {config.site_name}); and the
                {config.site_name} App, enabling you to trade like a pro, even on the go,
                with the  {config.site_name} App for Android and iOS.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3" className="border-gray-500 border-0">
              <AccordionTrigger className="text-gray-500 bg-slate-900 rounded-2xl px-4 my-4">
                Which trading platform is best?
              </AccordionTrigger>
              <AccordionContent className="text-gray-500 px-4">
                There is no ‘best’ platform for trading, as it totally depends
                on your preferences as a trader. If you’re a beginner looking
                for a simple, easy-to-use platform without compromising on
                advanced features, then the  {config.site_name} WebTrader or the  {config.site_name}
                App might be for you. Or, you may prefer a more traditional
                trading experience on a familiar interface, in which case
                MetaTrader 5 might be the best option. Also, depending on the
                trading strategies you plan to use, the specific features and
                tools available on one of the platforms may be better suited to
                you.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4" className="border-gray-500 border-0">
              <AccordionTrigger className="text-gray-500 bg-slate-900 rounded-2xl px-4 my-4">
                Which trading platform is most suitable for beginners?
              </AccordionTrigger>
              <AccordionContent className="text-gray-500 px-4">
                There is no definitive answer to this question, as it depends on
                your personal preferences and what you’re looking for as a
                beginner trader. However, as a beginner, you may want to focus
                on more modern platforms that are simple to navigate and
                easy-to-use while you get the hang of the markets. In that case,
                our proprietary  {config.site_name} WebTrader or App might be the best
                choice for you, as they offer a streamlined trading experience
                and customisable interfaces.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>

        <Wrapper>
          <Container>
            <section className="bg-slate-900 w-full min-h-64 my-10 rounded-xl">
              <div className="grid lg:grid-cols-12 grid-cols-1 gap-4 p-5 md:p-10">
                <div className="col-span-7 flex flex-col justify-center py-5 max-w-xl">
                  {" "}
                  <h1 className="my-1 text-gray-200 text-2xl md:text-5xl font-bold text-start">
                  Start Trading in Minutes

                </h1>
                  <p className="text-sm  text-gray-600- dark:text-gray-200 group-hover:font-semibold lg:text-lg text-foreground/80 my-7">Join thousands of traders who love our lightning-fast sign-up process. No delays  no hassle just quick access to the markets.    
                  </p>
                  <div className="mt-7 flex  items-center gap-6 w-full">
                    <a
                      target="_blank"
                      href={config.login_url}
                      className="hover:bg-[#2955FF] w-full shadow-[#191d2e] shadow-xl relative border-[#2955FF] text-center py-3 rounded-xl bg-[#0070f3] font-bold text-white transition duration-200 lg:text-xl md:ease-linear md:w-60"
                    >
                      Get Started{" "}
                    </a>
                  </div>
                </div>
                <div className="col-span-5 flex justify-items-center ">
                  <div className="h-full img-fluid object-cover object- w-full">
                    <Image
                      width={300}
                      height={300}
                      src={Started}
                      className="w-full object-cover rounded"
                      alt="Image of a phone with trading signals"
                    />
                  </div>
                </div>
              </div>
            </section>
          </Container>
        </Wrapper>
      </>
    </div>
  );
};

export default platforms;
