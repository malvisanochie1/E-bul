"use client";
import Hero from "@/public/assets/commodity/Hero.jpeg";
import Link from "next/link";
import { config } from "@/constants";
import Image from "next/image";
import Wrapper from "@/components/ui/Wrapper";
import Container from "@/components/ui/container";
import { fx_CFDs } from "@/constants";
import Started from "@/public/assets/crypto-futures/Get_started.webp";
import Marquee from "@/components/ui/marquee";
import { cn } from "@/lib/utils";
import Phone from "@/public/assets/crypto-futures/phone.webp";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/Accordion";
import { Strategy } from "@/components/ui/Strategy";

const copy = () => {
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
            <div className="max-w-3xl ">
              <h1 className="text-gray-300 md:text-5xl text-center md:text-start sm:text-3xl text-3xl font-extrabold text-">
                {" "}
                Profit from the markets no matter your experience
              </h1>
              <p className="text-base text-center md:text-start sm:text-lg text-gray-400  mt-10 mx-2">
                New to trading or don’t have time? With {config.site_name} Copy
                Trading, just copy the experts to earn passive income. If you’re
                an expert, share your strategies to earn up to 20% from follower
                profits.*
              </p>
              <div className="my-10 flex items-center gap-4 md:justify-start justify-center">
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
              <p className="text-xs text-gray-600  text-center md:text-start">
                {" "}
                Trading involves risk past performance of {
                  config.site_name
                }{" "}
                traders is not indicative of future results.
              </p>
            </div>
            <div className="hidden md:flex w-1/2">
              <Link href={config.login_url}>
                <Image
                  src="/assets/copy_trade/bg.webp"
                  width={1000}
                  height={1000}
                  className="rounded-xl w-96"
                  alt="an Image"
                />
              </Link>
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

        <div className="px-2 md:px-4">
          <section id="market" className="w-full mt-5 sm:mt-10 md:mt-20">
            <div className="w-full  flex justify-between">
              <div className="w-full px-1 md:p-5 py-10 md:py-16 bg-gray-900 rounded-2xl ">
                <div className=""></div>

                <div className="grid lg:grid-cols-12">
                  <div className="p-5  flex items-start col-span-5 w-full h-full">
                    <Image
                      width={500}
                      height={1000}
                      className="h-full object-cover rounded-2xl object-right"
                      src="/assets/copy_trade/get_started.jpg"
                      alt=""
                    />
                  </div>
                  <div className="col-span-7 text-xl">
                    <div className="space-y-4 md:space-y-8 lg:space-y-12  text-gray-600 font-bold my-4 px-4">
                      <div className="max-w-3xl mx-auto">
                        <h1 className="mt-5 text-2xl md:text-4xl lg:text-5-xl font-bold ">
                          How to get started
                        </h1>
                      </div>
                      <div className="flex justify-start items-center gap-4">
                        <p className="font-normal max-w-xl">
                          Getting started with Copy Trading is quick and easy,
                          and only takes a few minutes.
                        </p>
                      </div>
                      <div className="flex justify-start items-center gap-4">
                        <div className="bg-hBlue text-gray-300 w-6 sm:w-8 h-6 sm:h-8 md:h-10 md:w-10 me-2 rounded font-bold grid place-content-center">
                          <div className="w-6 sm:w-8 h-6 sm:h-8 md:h-10 md:w-10 grid place-content-center">
                            {" "}
                            <h1 className="text-base">1</h1>
                          </div>
                        </div>
                        <p className="font-normal">
                          Open a free {config.site_name} account
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="bg-hBlue text-gray-300 w-6 sm:w-8 h-6 sm:h-8 md:h-10 md:w-10 me-2 rounded font-bold grid place-content-center">
                          <div className="w-6 sm:w-8 h-6 sm:h-8 md:h-10 md:w-10 grid place-content-center">
                            {" "}
                            <h1 className="text-base">2</h1>
                          </div>
                        </div>
                        <p className="font-normal">
                          Browse all the expert traders
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="bg-hBlue text-gray-300 w-6 sm:w-8 h-6 sm:h-8 md:h-10 md:w-10 me-2 rounded font-bold grid place-content-center">
                          <div className="w-6 sm:w-8 h-6 sm:h-8 md:h-10 md:w-10 grid place-content-center">
                            {" "}
                            <h1 className="text-base">3</h1>
                          </div>
                        </div>
                        <p className="font-normal">
                          Pick a top performer and copy their trades
                          automatically
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <Strategy />

                <section className="bg-slate-800 w-full min-h-64 my-10 rounded-xl">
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
                                  {/* {Why_buy.values.map((value, index) => (
                                    <div
                                      key={index}
                                      className="bg-gray-100 rounded-2xl p-4 sm:p-6  text-center"
                                    >
                                      <h3 className="text-xl text-[#3760FF] font-semibold mb-2">
                                        {value.title}
                                      </h3>
                                      <p className="text-gray-600 dark:text-gray-300">
                                        {value.details}
                                      </p>

                                      <div className="py-6">
                                        <Image
                                          className="h-full mx-auto rounded-xl object-center object-cover"
                                          alt="hero image"
                                          src={value.icon}
                                          width={500}
                                          height={700}
                                        />
                                      </div>
                                    </div>
                                  ))} */}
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
        </div>

        <div className="max-w-5xl mx-auto mt-5 sm:mt-16 px-2">
          <h1 className="my-1 text-2xl md:text-4xl lg:text-5xl font-bold  text-center mb-5">
            Frequently asked
            <span className="text-[#3760FF]"> Question</span>
          </h1>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1" className="border-gray-500 border-0">
              <AccordionTrigger className="text-gray-500 bg-slate-900 rounded-2xl px-4 my-4">
                What is Copy Trading?
              </AccordionTrigger>
              <AccordionContent className="text-gray-500 px-4">
                Copy Trading allows Strategy Providers to create, manage, and
                share trading strategies, earning a percentage of their
                followers’ profits. As a Follower, you can research and follow
                an unlimited number of strategies from expert traders, copying
                their trades and earning profits when successful.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" className="border-gray-500 border-0">
              <AccordionTrigger className="text-gray-500 bg-slate-900 rounded-2xl px-4 my-4">
                Is Copy Trading good for beginners?
              </AccordionTrigger>
              <AccordionContent className="text-gray-500 px-4">
                Yes, Copy Trading is ideal for beginners. Regardless of
                experience, you can follow expert traders with profitable
                strategies, earn profits, and learn best practices from
                professionals along the way.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3" className="border-gray-500 border-0">
              <AccordionTrigger className="text-gray-500 bg-slate-900 rounded-2xl px-4 my-4">
                Is Copy Trading profitable?
              </AccordionTrigger>
              <AccordionContent className="text-gray-500 px-4">
                Profits in Copy Trading depend on the success of the strategies
                you follow. More successful strategies lead to higher earnings.
                For Strategy Providers, earnings depend on the number of
                followers and strategy performance. However, trading involves
                risks, including following traders whose goals or expertise may
                not align with yours. Past performance is not a reliable
                indicator of future results.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4" className="border-gray-500 border-0">
              <AccordionTrigger className="text-gray-500 bg-slate-900 rounded-2xl px-4 my-4">
                Are there any other benefits to Copy Trading?
              </AccordionTrigger>
              <AccordionContent className="text-gray-500 px-4">
                Yes, our Copy Trading product offers membership plans with
                benefits like increased profit share, reduced trading fees, and
                more.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-5" className="border-gray-500 border-0">
              <AccordionTrigger className="text-gray-500 bg-slate-900 rounded-2xl px-4 my-4">
                How do I manage my risk when Copy Trading?
              </AccordionTrigger>
              <AccordionContent className="text-gray-500 px-4">
                We provide a range of risk management tools for both Followers
                and Strategy Providers, including stop loss and take profit
                orders, to help minimize potential losses and maximize possible
                profits.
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
                    the markets.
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

export default copy;
