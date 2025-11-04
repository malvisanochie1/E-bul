import Hero from "@/public/assets/crypto-futures/hero.jpg";
import Link from "next/link";
import Image from "next/image";
import { config } from "@/constants";
import Wrapper from "@/components/ui/Wrapper";
import Container from "@/components/ui/container";
import { TabsDemo } from "@/components/ui/tabDemo";
import Phone from "@/public/assets/crypto-futures/phone.webp";
import { crypto_futures } from "@/constants";
import { offers } from "@/constants";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/Accordion";

import Started from "@/public/assets/crypto-futures/Get_started.webp";

const page = () => {
  return (
    <div className="px-2">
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
              Trade Crypto Futures with low fees{" "}
            </h1>
            <p className="text-base md:text-base text-gray-400 text-center mt-10">
              Trading fees as low as 0.01%, up to 100x leverage, and a wide
              range of crypto futures products. Join us today and start trading
              with confidence.
            </p>
            <div className="my-10 flex items-center gap-4 justify-center">
              <Link
                href={config.login_url}
                className="bg-hBlue text-gray-200 font-bold py-3 sm:py-4 px-8 sm:px-14 rounded transition-transform duration-300 ease-in-out transform hover:scale-105"
              >
                Create account{" "}
              </Link>
            </div>
          </div>
        </div>
      </div>
      <Wrapper>
        <Container>
          <section id="market" className="w-full">
            <div className="w-full  flex justify-between md:p-8">
              <div className="w-full px-1 md:p-5 pt-10 md:py-32 bg-white rounded-2xl ">
                <div className="">
                  <div className="text-[#0A0A0A] text-center max-w-3xl mx-auto">
                    <h1 className="my-1 text-2xl md:text-4xl lg:text-5xl font-bold ">
                      Explore and trade{" "}
                      <span className="text-[#3760FF]">
                        {" "}
                        <br /> crypto markets efficiently.{" "}
                      </span>
                    </h1>
                    <p className="text-sm  text-gray-600 dark:text-gray-300 group-hover:font-semibold lg:text-base text-foreground/80 my-6">
                      Go long or short on various Crypto Futures like Bitcoin,
                      Ethereum, and Litecoin.
                    </p>
                  </div>
                  <TabsDemo />
                </div>
              </div>
            </div>
          </section>
        </Container>
      </Wrapper>

      <Wrapper>
        <Container>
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
        </Container>
      </Wrapper>

      <Wrapper className="py-12">
        <Container>
          <section className="w-full" id="about">
            <div className="w-full  flex justify-between md:p-8">
              <div className="w-full px-1 md:p-5 py-10 md:py-32 bg-white rounded-2xl ">
                <div className="">
                  <a
                    href="#"
                    className="text-[#0A0A0A] text-center max-w-3xl mx-auto"
                  >
                    <h1 className="my-1 text-2xl md:text-4xl lg:text-5xl font-bold ">
                      About{" "}
                      <span className="text-[#3760FF]">
                        {" "}
                        {config.site_name}{" "}
                      </span>
                    </h1>
                    <p className="text-sm  text-gray-600 dark:text-gray-300 group-hover:font-semibold lg:text-base text-foreground/80 my-6">
                      {config.site_name} is a dynamic and forward-thinking
                      trading platform, designed with a focus on innovation,
                      security, and user experience.
                      <br />
                      We are committed to delivering a world-class trading
                      environment where users can trade a diverse range of
                      financial instruments, including cryptocurrencies, Forex,
                      commodities, and more.
                      <br />
                      Whether you are a seasoned trader or just starting,
                      <br />
                      {config.site_name} is here to support your trading journey
                      every step of the way
                    </p>
                  </a>

                  <div className="container mx-auto p-8">
                    {/* Mission and Vision Section */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {/* Mission Box */}

                      {/* Vision Box */}
                    </div>

                    {/* Values Section */}
                    <div className="mt-12">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {crypto_futures.values.map((value, index) => (
                          <div
                            key={index}
                            className="bg-gray-100 rounded-2xl p-12 text-center"
                          >
                            <h3 className="text-xl text-[#3760FF] font-semibold mb-2">
                              {value.title}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300">
                              {value.description}
                            </p>

                            <div className="py-6">
                              <Image
                                className="h-full  object-center object-cover"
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
        </Container>
      </Wrapper>
      <section>
        <div className="w-full my-10">
          <h1 className="text-xl sm:text-2xl text-center md:text-3xl text-hBlue">
            Why trade Crypto Futures with {config.site_name}?
          </h1>
          <hr className="bg-hBlue border-hBlue h-0.5 w-20 mt-5 mb-8 mx-auto" />
        </div>
        <div>
          <div className="max-w-7xl mx-auto p-2 sm:p-4 md:p-8 mb-5 sm:mb-10">
            <div className="grid grid-cols-1 mt-4 gap-4 md:grid-cols-3 group-hover: lg:gap-8">
              {offers.map((offer) => (
                <div
                  key={offer.title}
                  className="flex w-full rounded-2xl overflow-hidden bg-slate-900 px-2 sm:px-4 md:px-8 group hover:bg-slate-800 justify-between relative hover:scale-105 transition-all duration-300 ease-in-ou"
                >
                  <div className="flex items-center h-full">
                    <div className="text-[#0A0A0A] md:pb-16 gap-y-4">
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
                      <p className="text-gray-500 group-hover:text-gray-400 dark:text-gray-300 lg:text-base text-center text-foreground/80 sm:mt-6">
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

      <div className="p-4 md:pb-20  mx-auto max-w-4xl w-full  px-2 sm:px-4 md:px-8 lg:ps-20">
        <h2 className="text-3xl text-center lg:text-4xl text-gray-400 font-semibold mt-6">
          Frequently asked questions
        </h2>
      </div>
      <div className="max-w-4xl mx-auto">
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="item-1" className="border-gray-500 border-0">
            <AccordionTrigger className="text-gray-500 bg-slate-900 rounded-2xl px-4 my-4">
              What are Crypto Futures?
            </AccordionTrigger>
            <AccordionContent className="text-gray-500 px-4">
              Crypto Futures are a version of Futures derivatives contracts that
              involve speculating on the valuation of Cryptocurrencies or
              digital currencies. Prior to the introduction of Futures trading,
              there were few ways for Cryptocurrency enthusiasts to short the
              market.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2" className="border-gray-500 border-0">
            <AccordionTrigger className="text-gray-500 bg-slate-900 rounded-2xl px-4 my-4">
              How do I open a Futures trading account?
            </AccordionTrigger>
            <AccordionContent className="text-gray-500 px-4">
              You can open a Futures trading account on our webtrader by simply
              entering your email address and setting a password.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3" className="border-gray-500 border-0">
            <AccordionTrigger className="text-gray-500 bg-slate-900 rounded-2xl px-4 my-4">
              What Crypto Futures can I trade with {config.site_name}?
            </AccordionTrigger>
            <AccordionContent className="text-gray-500 px-4">
              With {config.site_name}, you get instant access to a diverse
              selection of crypto futures contracts featuring Bitcoin, Ethereum,
              Litecoin, and more.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-4" className="border-gray-500 border-0">
            <AccordionTrigger className="text-gray-500 bg-slate-900 rounded-2xl px-4 my-4">
              How does trading Crypto Futures using leverage work?
            </AccordionTrigger>
            <AccordionContent className="text-gray-500 px-4">
              By using leverage, you are able to open much larger positions on
              your favourite markets, with a smaller initial investment. Higher
              exposure can lead to greater returns, however, leverage also
              involves risk, which should be managed with an appropriate risk
              management strategy.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-5" className="border-gray-500 border-0">
            <AccordionTrigger className="text-gray-500 bg-slate-900 rounded-2xl px-4 my-4">
              Is Futures trading profitable?
            </AccordionTrigger>
            <AccordionContent className="text-gray-500 px-4">
              Similar to other forms of investing, trading Crypto Futures can be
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
    </div>
  );
};

export default page;
