"use client";
import Hero from "@/public/assets/commodity/Hero.jpeg";
import Link from "next/link";
import { config } from "@/constants";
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

const dx_trader = () => {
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
          <div className="relative z-10 flex-row flex items-center ps-16 h-full bg-black/70- max-w-7xl mx-auto gap-8">
            <div className=" ">
              <h1 className="text-gray-300 md:text-5xl text-center  sm:text-3xl text-3xl font-extrabold text-">
                {" "}
                Trade in your browser <br />
                with our web trading platform
              </h1>
              <p className="text-base text-center  sm:text-lg text-gray-400  mt-10 mx-2">
                Our proprietary {config.site_name} WebTrader was built from the
                ground up as a simple, easy-to-use online trading platform, with
                all the advanced features you need to succeed.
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
                  className=" bg-hBlue w-full sm:w-auto text-gray-200 font-bold py-3 sm:py-4 px-8 sm:px-14 rounded transition-transform duration-300 ease-in-out transform hover:scale-105- whitespace-nowrap"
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
                  className="hover:bg-hBlue w-full sm:w-auto border-hBlue border text-hBlue hover:text-gray-200 font-bold py-3 sm:py-4 px-8 sm:px-14 rounded transition-transform duration-300 ease-in-out transform hover:scale-105- whitespace-nowrap "
                >
                  Try a Demo{" "}
                </Link>
              </div>
              <p className="text-xs text-gray-600  text-center">
                {" "}
                Trading involves risk past performance of {
                  config.site_name
                }{" "}
                traders is not indicative of future results.
              </p>
            </div>
            <div></div>
          </div>
        </div>

        <div className="px-2 md:px-4">
          <section
            id="market"
            className="w-full mt-5 sm:mt-10 md:mt-20 text-gray-400"
          >
            <div className="w-full  flex justify-between">
              <div className="w-full px-1 md:p-5 py-10 md:py-16 bg-gray-900 rounded-2xl ">
                <div className="w-full">
                  <div className="w-full mx-auto">
                    <h1 className="mt-5 text-2xl text-center md:text-4xl lg:text-5xl font-bold ">
                      A smooth and simple <br />{" "}
                      <span className="text-hBlue">
                        {" "}
                        web trading experience
                      </span>
                    </h1>
                  </div>
                  <div className="flex  gap-4">
                    <p className="font-normal text-xl text-center max-w-3xl mx-auto my-5">
                      Whether you’re a beginner looking for a more user-friendly
                      trading experience, or a pro searching for expert tools,
                      our {config.site_name} WebTrader has you covered.
                    </p>
                  </div>
                </div>

                <div className="grid lg:grid-cols-12">
                  <div className="p-5  flex items-start col-span-5 w-full h-full">
                    <Image
                      width={500}
                      height={1000}
                      className="h-full object-cover rounded-2xl object-right"
                      src="/trading.jpg"
                      alt=""
                    />
                  </div>
                  <div className="col-span-7 text-lg">
                    <div className="space-y-4 md:space-y-8   text-gray-500 font-bold my-4 px-4">
                      <div className="max-w-3xl mx-auto">
                        <h1 className="mt-5 text-2xl md:text-4xl lg:text-5-xl font-bold ">
                          Fully-customisable interface
                        </h1>
                      </div>
                      <div className="flex justify-start items-center gap-4">
                        <p className="font-normal max-w-xl">
                          Customise our web trading platform to suit your needs,
                          with movable chart windows, custom watchlists, and
                          more all available through easy-to-use widgets.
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
                          Create your own custom experience with resizable
                          widgets.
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
                          Get all the information you need, easily accessible
                          via tabs and windows.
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
                          View and manage your open positions quickly, so you
                          can react when needed.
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
                          No download needed
                        </h1>
                      </div>
                      <div className="flex justify-start items-center gap-4">
                        <p className="font-normal max-w-xl">
                          You can access our web trading platform on any
                          web-enabled device, without having to download any
                          software. Just load up the WebTrader and start
                          trading.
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
                          Access the global markets on any of your web-enabled
                          devices.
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
                          Enjoy the freedom of trading from anywhere there’s an
                          internet connection.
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
                          Get a professional trading platform, with no
                          installation required.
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
                  <div className="p-5  flex items-start col-span-5 w-full h-full">
                    <Image
                      width={1000}
                      height={1000}
                      className="h-full object-cover rounded-2xl object-right"
                      src="/Search-Engines.png"
                      alt=""
                    />
                  </div>
                </div>

                <div className="grid lg:grid-cols-12 mt-5 md:mt-10 lg:mt-16">
                  <div className="p-5  flex items-start col-span-5 w-full h-full">
                    <Image
                      width={1000}
                      height={1000}
                      className="h-full object-cover rounded-2xl object-right"
                      src="/trading_view.png"
                      alt="an Image"
                    />
                  </div>
                  <div className="col-span-7 text-lg">
                    <div className="space-y-4 md:space-y-8   text-gray-500 font-bold my-4 px-4">
                      <div className="max-w-3xl mx-auto">
                        <h1 className="mt-5 text-2xl md:text-4xl lg:text-5-xl font-bold ">
                          Advanced charts and tools
                        </h1>
                      </div>
                      <div className="flex justify-start items-center gap-4">
                        <p className="font-normal max-w-xl">
                          Analyse the markets and make more informed trading
                          decisions, with access to advanced charts and expert
                          tools via out TradingView integration.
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
                          Time your market entries and exits with precision,
                          using advanced indicators.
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
                          Analyse the markets with powerful charting, to better
                          identify opportunities.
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
                          Combine various drawing tools to produce more accurate
                          trading signals.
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
                      Why trade <br />
                      with Ebultrading?
                    </h1>
                    <p className="text-sm  text-gray-600- dark:text-gray-200 group-hover:font-semibold lg:text-lg text-foreground/80 my-7 max-w-3xl">
                      With a {config.site_name} CFD trading account, you have
                      access to over 100 global markets, and some of the best
                      trading conditions around.
                    </p>
                    <p className="underline text-lg text-gray-200 font-bold">
                      Terms & Conditions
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
        </div>

        <div className="max-w-5xl mx-auto mt-5 sm:mt-16 px-2">
          <h1 className="my-1 text-2xl md:text-4xl lg:text-5xl font-bold  text-center mb-5">
            Frequently asked
            <span className="text-[#3760FF]"> Question</span>
          </h1>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1" className="border-gray-500 border-0">
              <AccordionTrigger className="text-gray-500 bg-slate-900 rounded-2xl px-4 my-4">
                What is a web trading platform?
              </AccordionTrigger>
              <AccordionContent className="text-gray-500 px-4">
                A web trading platform grants retail traders access to online
                financial markets, allowing them to trade their preferred
                instruments from home or on the go, with any web-enabled device.
                One of the key benefits of web trading platforms over other
                online trading platforms is that there is no software
                installation required before you can access the markets. All you
                have to do is launch the trading platform in your browser
                window, like with our {config.site_name} WebTrader, and you’re
                ready to trade.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" className="border-gray-500 border-0">
              <AccordionTrigger className="text-gray-500 bg-slate-900 rounded-2xl px-4 my-4">
                How does web trading work?
              </AccordionTrigger>
              <AccordionContent className="text-gray-500 px-4">
                Unlike more traditional online trading platforms, where a broker
                would provide a link to download and install the application on
                your computer, web trading platforms can be launched directly in
                your preferred web browser. As a trader, this gives you more
                freedom, as you can access the global financial markets on any
                web-enabled device, from anywhere in the world, as long as there
                is a stable internet connection.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3" className="border-gray-500 border-0">
              <AccordionTrigger className="text-gray-500 bg-slate-900 rounded-2xl px-4 my-4">
                Which other online trading platforms does {config.site_name}{" "}
                offer?
              </AccordionTrigger>
              <AccordionContent className="text-gray-500 px-4">
                Other than the {config.site_name} WebTrader, we offer a range of
                CFD trading platforms to meet your needs, whatever they may be.
                This includes: MetaTrader 5, where you can trade on one of the
                most popular CFD platforms around, on web, desktop, and mobile; and the {config.site_name} App,
                allowing you to trade like a pro, even on the go, with the{" "}
                {config.site_name} App for Android and iOS.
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
                    Start Trading in Minutes{" "}
                  </h1>
                  <p className="text-sm  text-gray-600- dark:text-gray-200 group-hover:font-semibold lg:text-lg text-foreground/80 my-7">
                    Join thousands of traders who love our lightning-fast
                    sign-up process. No delays no hassle just quick access to
                    the markets.{" "}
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

export default dx_trader;
