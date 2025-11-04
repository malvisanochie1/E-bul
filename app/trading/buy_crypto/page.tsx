"use client";
import Hero from "@/public/assets/commodity/Hero.jpeg";
import Link from "next/link";
import { config } from "@/constants";
import Image from "next/image";
import Wrapper from "@/components/ui/Wrapper";
import Container from "@/components/ui/container";
import { fx_CFDs, Why_buy } from "@/constants";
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
import BuyBTCForm from "@/components/ui/crypto";

const buy_crypto = () => {
  return (
    <div>
      <>
        <div className="relative min-h-[80vh]  overflow-hidden">
          <Image
            width={1920}
            height={1080}
            src={Hero}
            alt="hero image"
            className="w-full absolute h-full object-cover top-0 left-0 "
          />{" "}
          <div className="absolute w-full h-full bg-black/95"></div>
          <div className="relative z-10 flex-row py-10 md:py-16 grid md:grid-cols-12 grid-cols-1 items-center md:ps-16 h-full bg-black/70- max-w-7xl mx-auto gap-8">
            <div className="max-w-3xl md:col-span-5">
              <h1 className="text-gray-300 md:text-5xl text-center md:text-start sm:text-3xl text-3xl font-extrabold text-">
                {" "}
                Buy Crypto <br />
                in minutes
              </h1>
              <p className="text-base text-center md:text-start sm:text-lg text-gray-400  mt-10 mx-2">
                Buy your favourite Cryptocurrencies like Bitcoin and Ether in
                minutes, on a secure, easy-to-use platform, with 24/7 support
                from real people.
              </p>
              <div className="my-10 flex justify-center md:justify-start items-center gap-4">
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
                  className=""
                >
                  <Image
                    width={100}
                    height={100}
                    src="/assets/buy_crypto/visa-icon.svg"
                    alt=""
                  />{" "}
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
                  className=""
                >
                  <Image
                    width={70}
                    height={70}
                    src="/assets/buy_crypto/mastercard-icon.svg"
                    alt=""
                  />{" "}
                </Link>
              </div>
              <p className="text-xs text-gray-600  text-center md:text-start">
                {" "}
                Trading involves risk
              </p>
            </div>
            <div className=" md:col-span-7">
            <BuyBTCForm />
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
                  <div className=""></div>

                  <div className="grid lg:grid-cols-12">
                    <div className="p-5  flex items-start col-span-5 w-full">
                      <Image
                        width={500}
                        height={1000}
                        className="w-full"
                        src="/assets/buy_crypto/afr-buyer.webp"
                        alt=""
                      />
                    </div>
                    <div className="col-span-7 text-xl">
                      <div className="space-y-4 md:space-y-8 lg:space-y-12  text-gray-600 font-bold my-4 px-4">
                        <div className="text-[#0A0A0A] text- max-w-3xl mx-auto">
                          <h1 className="mt-5 sm:mt-10 md:mt-12 text-2xl md:text-4xl lg:text-5-xl font-bold ">
                            How to
                            <span className="text-[#3760FF]">
                              {" "}
                              buy crypto
                            </span>{" "}
                          </h1>
                        </div>
                        <div className="flex justify-start items-center gap-4">
                          <div className="bg-hBlue text-gray-300 w-6 sm:w-8 h-6 sm:h-8 md:h-10 md:w-10 me-2 rounded font-bold grid place-content-center">
                            <div className="w-6 sm:w-8 h-6 sm:h-8 md:h-10 md:w-10 grid place-content-center">
                              {" "}
                              <h1 className="text-base">1</h1>
                            </div>
                          </div>
                          <p className="font-normal">
                          Open your Coinbase account, it’ll only take a few
                            minutes
                          </p>
                        </div>
                        <div className="flex justify-start items-center gap-4">
                          <div className="bg-hBlue text-gray-300 w-6 sm:w-8 h-6 sm:h-8 md:h-10 md:w-10 me-2 rounded font-bold grid place-content-center">
                            <div className="w-6 sm:w-8 h-6 sm:h-8 md:h-10 md:w-10 grid place-content-center">
                              {" "}
                              <h1 className="text-base">2</h1>
                            </div>
                          </div>
                          <p className="font-normal">
                            Select the payment method you want to use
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
                            Choose which Crypto you want to buy, and how much
                          </p>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="bg-hBlue text-gray-300 w-6 sm:w-8 h-6 sm:h-8 md:h-10 md:w-10 me-2 rounded font-bold grid place-content-center">
                            <div className="w-6 sm:w-8 h-6 sm:h-8 md:h-10 md:w-10 grid place-content-center">
                              {" "}
                              <h1 className="text-base">4</h1>
                            </div>
                          </div>
                          <p className="font-normal">
                          to Your Coinbase wallet will be credited instantly                          </p>
                        </div>
                      </div>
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
                                    {Why_buy.values.map((value, index) => (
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

        <div className="max-w-5xl mx-auto mt-5 sm:mt-16 flex flex-wrap justify-center items-center gap-8">
          <Link href="#">
            <div className="px-6 py-4 border bg-slate-700 hover:bg-blue-500 border-gray-900 rounded-2xl flex items-center text-2xl font-bold gap-4 transition-all duration-300 ease-out hover:shadow-lg hover:shadow-blue-500/20">
              <Image
                width={100}
                height={100}
                className="w-8 sm:w-10 md:w-14 transition-transform duration-300 ease-out"
                src="/assets/buy_crypto/four.svg"
                alt="BTC icon"
              />
              <h1 className="transition-colors duration-300 ease-out group-hover:text-white">
                BTC
              </h1>
            </div>
          </Link>
          <Link href="#">
            <div className="px-6 py-4 border bg-slate-700 hover:bg-blue-500 border-gray-900 rounded-2xl flex items-center text-2xl font-bold gap-4 transition-all duration-300 ease-out hover:shadow-lg hover:shadow-blue-500/20">
              <Image
                width={100}
                height={100}
                className="w-8 sm:w-10 md:w-14 transition-transform duration-300 ease-out"
                src="/assets/buy_crypto/four2.svg"
                alt="BTC icon"
              />
              <h1 className="transition-colors duration-300 ease-out group-hover:text-white">
                ETH
              </h1>
            </div>
          </Link>

          <Link href="#">
            <div className="px-6 py-4 border bg-slate-700 hover:bg-blue-500 border-gray-900 rounded-2xl flex items-center text-2xl font-bold gap-4 transition-all duration-300 ease-out hover:shadow-lg hover:shadow-blue-500/20">
              <Image
                width={100}
                height={100}
                className="w-8 sm:w-10 md:w-14 transition-transform duration-300 ease-out"
                src="/assets/buy_crypto/four3.svg"
                alt="BTC icon"
              />
              <h1 className="transition-colors duration-300 ease-out group-hover:text-white">
                USDT
              </h1>
            </div>
          </Link>
          <Link href="#">
            <div className="px-6 py-4 border bg-slate-700 hover:bg-blue-500 border-gray-900 rounded-2xl flex items-center text-2xl font-bold gap-4 transition-all duration-300 ease-out hover:shadow-lg hover:shadow-blue-500/20">
              <Image
                width={100}
                height={100}
                className="w-8 sm:w-10 md:w-14 transition-transform duration-300 ease-out"
                src="/assets/buy_crypto/four4.svg"
                alt="BTC icon"
              />
              <h1 className="transition-colors duration-300 ease-out group-hover:text-white">
                USDC
              </h1>
            </div>
          </Link>
        </div>
        <section>
          <div className="col-span-7  p-5  md:ps-20 ">
            {" "}
            <h1 className="my-1 text-gray-200 text-2xl md:text-5xl text-center font-bold ">
              Do more with your Crypto
              <br />
            </h1>
          </div>
          <div>
            <div className="max-w-7xl mx-auto p-2 sm:p-4 md:p-8 mb-5 sm:mb-10">
              <div className="grid grid-cols-1 mt-4 gap-4 md:grid-cols-3 group-hover:  border-slate-800 lg:gap-8  divide-slate-800">
                {[
                  {
                    img: "/assets/buy_crypto/hodl.webp",
                    title: "HODL",
                    details:
                      "Securely store all the Crypto you buy in your Ebultrading Wallet.",
                  },
                  {
                    img: "/assets/buy_crypto/send.webp",
                    title: "Send",
                    details:
                      "Send Crypto to anyone, as long as you know their wallet address.",
                  },
                  {
                    img: "/assets/buy_crypto/swap.webp",
                    title: "Swap",
                    details:
                      "Exchange one Crypto for another via your Ebultrading account.",
                  },
                  {
                    img: "/assets/buy_crypto/sell.webp",
                    title: "Sell",
                    details:
                      "Exchange your Crypto for Fiat currency and withdraw it to your bank account.",
                  },
                  {
                    img: "/assets/buy_crypto/send.webp",
                    title: "Spend",
                    details:
                      "Use the Crypto you buy to purchase goods or services at participating outlets.",
                  },
                  {
                    img: "/assets/buy_crypto/trade.webp",
                    title: "Trade",
                    details:
                      "Make your Crypto work for you by using it to trade 100+ markets on our platform.",
                  },
                ].map((offer) => (
                  <div
                    key={offer.title}
                    className="flex w-full overflow-hidden bg-slate-900- px-2 sm:px-4 md:px-8 group hover:bg-slate-800- justify-between relative hover:scale-105 transition-all duration-300 ease-in-out bg-gray-900 rounded-2xl pt-2 pb-4"
                  >
                    <div className="flex items-center justify-items-center w-full h-full">
                      <div className="text-[#0A0A0A]  mx-auto  gap-y-4">
                        <div className="my-4">
                          <Image
                            width={500}
                            height={500}
                            src={offer.img} // Changed from offer.img to offer.icon
                            className="mx-auto max-w-16"
                            alt={offer.title} // Provide a meaningful alt text
                          />
                        </div>
                        <h1 className="text-lg md:text-2xl text-center group-hover:text-gray-200 my-1 font-bold text-gray-500">
                          {offer.title}
                        </h1>
                        <p className="text-gray-500 group-hover:text-gray-400 dark:text-gray-300 lg:text-base text-center text-foreground/80 sm:mt-4">
                          {offer.details}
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

        <div className="max-w-5xl mx-auto mt-5 sm:mt-16 px-2">
          <h1 className="my-1 text-2xl md:text-4xl lg:text-5xl font-bold  text-center mb-5">
            Frequently asked
            <span className="text-[#3760FF]"> Question</span>
          </h1>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1" className="border-gray-500 border-0">
              <AccordionTrigger className="text-gray-500 bg-slate-900 rounded-2xl px-4 my-4">
                Can I buy Crypto with a bank card?
              </AccordionTrigger>
              <AccordionContent className="text-gray-500 px-4">
                Yes, you can buy any of the Cryptocurrencies we offer using a
                Visa or Mastercard. We also offer bank transfers and other
                third-party payment options.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" className="border-gray-500 border-0">
              <AccordionTrigger className="text-gray-500 bg-slate-900 rounded-2xl px-4 my-4">
                Will I be buying Crypto at the rate stated on your website?
              </AccordionTrigger>
              <AccordionContent className="text-gray-500 px-4">
                The Cryptocurrency market is volatile, and prices are constantly
                changing. As such, the rates provided on our website are only
                indicative. However, the true exchange rate will be displayed
                ahead of your purchase, allowing you to confirm. The current
                price will depend on the market price of the currency at the
                given time.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3" className="border-gray-500 border-0">
              <AccordionTrigger className="text-gray-500 bg-slate-900 rounded-2xl px-4 my-4">
                Why am I redirected when trying to buy Crypto?
              </AccordionTrigger>
              <AccordionContent className="text-gray-500 px-4">
                The services we offer for buying Cryptocurrencies are provided
                by partners of Coinbase. To provide you with the most convenient
                experience possible, you may need to visit our partners’
                websites in separate browser windows to complete certain
                purchases.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4" className="border-gray-500 border-0">
              <AccordionTrigger className="text-gray-500 bg-slate-900 rounded-2xl px-4 my-4">
                Do I have to verify my identity to buy Crypto?
              </AccordionTrigger>
              <AccordionContent className="text-gray-500 px-4">
                The services we offer for buying Cryptocurrencies are provided
                by partners of  {config.site_name}, who may require you to complete a
                document verification process. Simply follow the steps on screen
                to complete your purchase.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-5" className="border-gray-500 border-0">
              <AccordionTrigger className="text-gray-500 bg-slate-900 rounded-2xl px-4 my-4">
                Which wallet will my Crypto be credited to?
              </AccordionTrigger>
              <AccordionContent className="text-gray-500 px-4">
                Your Cryptocurrency will be credited to your personal wallet
                with  {config.site_name}.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-6" className="border-gray-500 border-0">
              <AccordionTrigger className="text-gray-500 bg-slate-900 rounded-2xl px-4 my-4">
                How long will it take for my Crypto to be credited to my wallet?
              </AccordionTrigger>
              <AccordionContent className="text-gray-500 px-4">
                Any time you buy Cryptocurrency with us, the process shouldn’t
                take more than a few hours. After you’ve completed your payment,
                our partners will confirm the transaction, and your Crypto
                wallet will be credited instantly.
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
Join thousands of traders who love our lightning-fast sign-up process. No delays  no hassle just quick access to the markets.   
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

export default buy_crypto;
