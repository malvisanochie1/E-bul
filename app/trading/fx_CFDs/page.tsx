"use client";
import Hero from "@/public/assets/commodity/Hero.jpeg";
import Link from "next/link";
import { config } from "@/constants";
import Image from "next/image";
import Wrapper from "@/components/ui/Wrapper";
import Container from "@/components/ui/container";
import { fx_CFDs, forex_data } from "@/constants";
import Started from "@/public/assets/crypto-futures/Get_started.webp";
import Marquee from "@/components/ui/marquee";
import { cn } from "@/lib/utils";
import Phone from "@/public/assets/crypto-futures/phone.webp";
import { Choice } from "@/components/ui/choice";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/Accordion";

const FxCFDsPage = () => {
  return (
    <div>
      <>
        <div className="relative h-[70vh]  overflow-hidden">
          <Image
            width={1920}
            height={1080}
            src={Hero}
            alt="hero image"
            className="w-full absolute h-full object-cover top-0 left-0 "
          />{" "}
          <div className="absolute w-full h-full bg-black/95"></div>
          <div className="relative z-10 flex-col flex items-center justify-center h-full px-4">
            <div className="max-w-2xl">
              <h1 className="text-gray-300 md:text-5xl sm:text-3xl text-2xl font-extrabold text-center">
                {" "}
                Enjoy superior trading with spreads from 0.1
              </h1>
              <p className="text-base sm:text-lg text-gray-400 text-center mt-10 mx-2">
                Diversify your trading with access to 100+ CFD markets including
                Crypto, Forex, Shares, Indices and Commodities, on our
                easy-to-use trading platforms.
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
                  className=" bg-hBlue w-full text-center sm:w-auto text-gray-200 font-bold py-3 sm:py-4 px-8 sm:px-14 rounded transition-transform duration-300 ease-in-out transform hover:scale-105- whitespace-nowrap"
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
                  className="hover:bg-hBlue w-full text-center sm:w-auto border-hBlue border text-hBlue hover:text-gray-200 font-bold py-3 sm:py-4 px-8 sm:px-14 rounded transition-transform duration-300 ease-in-out transform hover:scale-105- whitespace-nowrap "
                >
                  Try a Demo{" "}
                </Link>
              </div>
              <p className="text-xs text-gray-600 text-center">
                Trading involves risk
              </p>
            </div>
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
        <Wrapper>
          <Container>
            <section id="market" className="w-full mt-5 sm:mt-10 md:mt-20">
              <div className="w-full  flex justify-between">
                <div className="w-full px-1 md:p-5 py-10 md:py-16 bg-white rounded-2xl ">
                  <div className="">
                    <div className="text-[#0A0A0A] text-center max-w-3xl mx-auto">
                      <h1 className="my-1 text-2xl md:text-4xl lg:text-5xl font-bold ">
                        Everything you need to
                        <span className="text-[#3760FF]"> succeed</span>{" "}
                      </h1>
                      <p className="text-lg  text-gray-600 dark:text-gray-300 group-hover:font-semibold lg:text-base text-foreground/80 my-6">
                        At {config.site_name}, we’re committed to your success,
                        which is why we offer amazing conditions, advanced
                        tools, and easy-to-use platforms, to help you reach your
                        goals.
                      </p>
                    </div>
                  </div>

                  <section className="bg-slate-900 w-full min-h-64 my-10 rounded-xl">
                    <div className="grid lg:grid-cols-12 grid-cols-1 gap-4">
                      <div className="col-span-7  p-5 md:py-20 md:ps-20 ">
                        {" "}
                        <h1 className="my-1 text-gray-200 text-2xl md:text-4xl font-bold ">
                          Complete simple tasks for exclusive rewards
                        </h1>
                        <p className="text-sm  text-gray-600- dark:text-gray-200 group-hover:font-semibold lg:text-base text-foreground/80 my-7">
                          Earn money to trade with by completing simple tasks.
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
                      </div>
                      <div className="col-span-5 flex justify-items-center items-end">
                        <div>
                          <Image
                            width={400}
                            height={400}
                            src={Phone}
                            alt="Image of a phone with trading signals"
                          />
                        </div>
                      </div>
                    </div>
                  </section>

                  <div className="">
                    <div>
                      <section className="w-full" id="about">
                        <div className="w-full flex justify-between ">
                          <div className="w-full  py  bg-white rounded-2xl ">
                            <div className="">
                              <div className=" mx-auto">
                                {/* Mission and Vision Section */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                  {/* Mission Box */}

                                  {/* Vision Box */}
                                </div>

                                {/* Values Section */}
                                <div className="">
                                  <div className="grid grid-cols-1 md:grid-cols-2 w-full gap-8">
                                    {forex_data.values.map((value, index) => (
                                      <div
                                        key={index}
                                        className="bg-gray-100 rounded-2xl p-4 sm:p-6  text-center"
                                      >
                                        <h3 className="text-xl text-[#3760FF] font-semibold mb-2">
                                          {value.title}
                                        </h3>
                                        <p className="text-gray-600 dark:text-gray-300">
                                          {value.description}
                                        </p>

                                        <div className="py-6">
                                          <Image
                                            className="max-h-[410px] h-full mx-auto rounded-xl object-center object-cover"
                                            alt="hero image"
                                            src={value.image}
                                            width={500}
                                            height={700}
                                          />
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </section>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </Container>
        </Wrapper>

        <section>
          <div className="col-span-7  p-5 md:py-20 md:ps-20 ">
            {" "}
            <h1 className="my-1 text-gray-200 text-2xl md:text-5xl font-bold ">
              Why trade <br />
              Forex CFDs with us?
            </h1>
            <p className="text-sm  text-gray-600- dark:text-gray-200 group-hover:font-semibold lg:text-lg text-foreground/80 my-7 max-w-3xl">
              With a {config.site_name} CFD trading account, you have access to
              over 100 global markets, and some of the best trading conditions
              around.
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

        <Wrapper>
          <Container>
            <section id="market" className="w-full">
              <div className="w-full  flex justify-between">
                <div className="w-full px-1 md:p-5 py-10 md:py-16 bg-white rounded-2xl ">
                  <div className="">
                    <div className="text-[#0A0A0A] text-center max-w-3xl mx-auto pt-5 sm:pt-10">
                      <h1 className="my-1 text-2xl md:text-4xl lg:text-5xl font-bold ">
                        Trade on the platform
                        <br />
                        of
                        <span className="text-[#3760FF]"> your choice </span>
                      </h1>
                      <p className="text-sm sm:text-lg  text-gray-600 dark:text-gray-300 group-hover:font-semibold lg:text-base text-foreground/80 my-6">
                        Experience seamless trading whether you&apos;re at home
                        using our webtrader or on the move with our app. Enjoy
                        the convenience of trading anytime and anywhere with us.
                      </p>
                    </div>
                    <Choice />
                  </div>
                </div>
              </div>
            </section>
          </Container>
        </Wrapper>

        <div className="max-w-5xl mx-auto mt-5 sm:mt-16 px-4">
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1" className="border-gray-500 border-0">
              <AccordionTrigger className="text-gray-500 bg-slate-900 rounded-2xl px-4 my-4">
                What is CFD trading?
              </AccordionTrigger>
              <AccordionContent className="text-gray-500 px-4">
                Contract for Difference or CFD trading allows you to speculate
                on both rising and falling markets, without having to take
                ownership of the underlying assets.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" className="border-gray-500 border-0">
              <AccordionTrigger className="text-gray-500 bg-slate-900 rounded-2xl px-4 my-4">
                How do I open a CFD trading account?
              </AccordionTrigger>
              <AccordionContent className="text-gray-500 px-4">
                You can open a CFD trading account on our webtrader or app by
                simply entering your email address and setting a password.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3" className="border-gray-500 border-0">
              <AccordionTrigger className="text-gray-500 bg-slate-900 rounded-2xl px-4 my-4">
                What CFD markets can I trade with {config.site_name}?
              </AccordionTrigger>
              <AccordionContent className="text-gray-500 px-4">
                With {config.site_name}, you have instant access to 100+ CFD
                markets including Crypto, Forex, Shares, Indices, and
                Commodities.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4" className="border-gray-500 border-0">
              <AccordionTrigger className="text-gray-500 bg-slate-900 rounded-2xl px-4 my-4">
                How does trading CFDs using leverage work?
              </AccordionTrigger>
              <AccordionContent className="text-gray-500 px-4">
                By using leverage, you are able to open much larger positions on
                your favourite markets, with a smaller initial investment.
                Higher exposure can lead to greater returns, however, leverage
                also involves risk, which should be managed with an appropriate
                risk management strategy.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-5" className="border-gray-500 border-0">
              <AccordionTrigger className="text-gray-500 bg-slate-900 rounded-2xl px-4 my-4">
                Is CFD trading profitable?
              </AccordionTrigger>
              <AccordionContent className="text-gray-500 px-4">
                Similar to other forms of investing, trading CFDs can be
                extremely profitable, but also involves risk. Success in the
                markets comes down to having a good strategy, managing your
                emotions, and ensuring you conduct the appropriate risk
                management.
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

export default FxCFDsPage;
