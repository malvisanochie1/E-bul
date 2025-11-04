"use client";
import Image from "next/image";
import Link from "next/link";
import Hero from "@/public/assets/commodity/strength.jpg";
import { config } from "@/constants";
import { Accordion } from "@/components/ui/Accordion";
import { AccordionItem } from "@/components/ui/Accordion";
import { AccordionTrigger } from "@/components/ui/Accordion";
import { AccordionContent } from "@/components/ui/Accordion";
import { Products_tab } from "@/components/ui/products_tab";
import Wrapper from "@/components/ui/Wrapper";
import Container from "@/components/ui/container";
import Marquee from "@/components/ui/marquee";
import { reward } from "@/constants";
import { cn } from "@/lib/utils";
import Started from "@/public/assets/crypto-futures/Get_started.webp";

const page = () => {
  return (
    <div>
      <div className="relative h-[60vh]  overflow-hidden">
        <Image
          width={1920}
          height={1080}
          src={Hero}
          alt="hero image"
          className="w-full absolute h-full object-cover top-0 left-0 "
        />{" "}
        <div className="absolute w-full h-full bg-black/85"></div>
        <div className="relative z-10 flex-col flex items-center justify-center h-full px-4">
          <div className="max-w-2xl">
            <h1 className="text-gray-300 md:text-5xl sm:text-3xl text-2xl font-extrabold text-center">
              {" "}
              Refer your friends and earn up to 20% commission
            </h1>
            <p className="text-base sm:text-lg text-gray-400 text-center mt-10 mx-2">
              With our Referral Program, you earn up to 20% commission* on the
              trading activity of those you refer.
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
                className=" bg-hBlue text-center w-full sm:w-auto text-gray-200 font-bold py-3 sm:py-4 px-8 sm:px-14 rounded transition-transform duration-300 ease-in-out transform hover:scale-105- whitespace-nowrap"
              >
                Refer Friends{" "}
              </Link>
            </div>
          </div>
        </div>
      </div>

      <section>
        <div className="col-span-7  p-5 md:py-20 md:ps-20 ">
          {" "}
          <h1 className="my-1 text-gray-200 text-2xl md:text-5xl font-bold ">
            Start earning in <br />3 simple steps{" "}
          </h1>
          <p className="text-sm  text-gray-600- dark:text-gray-200 group-hover:font-semibold lg:text-lg text-foreground/80 my-7 max-w-3xl">
            All you have to do is share your referral link to start earning with
            our Referral Program. It only takes a few minutes to get started.
          </p>
          <div className="mt-7 flex  items-center gap-6 w-full">
            <a
              target="_blank"
              href={config.login_url}
              className="hover:bg-hBlue w-full shadow-[#191d2e] shadow-xl relative border-hBlue text-center py-3 rounded-xl bg-hBlue font-bold text-white transition duration-200 lg:text-xl md:ease-linear md:w-60"
            >
              Get Started{" "}
            </a>
          </div>
        </div>
        <div>
          <div className="max-w-7xl mx-auto p-2 sm:p-4 md:p-8 mb-5 sm:mb-10 mt-5">
            <div className="grid grid-cols-1 mt-4 gap-4 md:grid-cols-3 group-hover: lg:gap-8 divide-y-2 md:divide-y-0 md:divide-x-2 divide-slate-800">
              {[
                {
                  num: "1",
                  title: "Sign up for a free E-Bull trading account",
                },
                {
                  num: "2",
                  title:
                    "Get your unique referral link and start sharing it online",
                },
                {
                  num: "3",
                  title:
                    "Earn up to 20% commission* from direct & indirect referrals",
                },
              ].map((offer) => (
                <div
                  key={offer.title}
                  className="flex w-full overflow-hidden bg-slate-900- px-2 sm:px-4 md:px-8 group hover:bg-slate-800- justify-between relative hover:scale-105 transition-all duration-300 ease-in-ou"
                >
                  <div className="flex items-center justify-items-center w-full h-full">
                    <div className="text-[#0A0A0A]  mx-auto  gap-y-4">
                      <div className="my-4">
                        <div className="bg-hBlue text-xl mx-auto w-10 sm:w-12 h-10 sm:h-12 rounded text-gray-300 font-bold grid place-content-center">
                          {offer.num}
                        </div>
                      </div>
                      <h1 className="text-lg md:text-2xl text-center group-hover:text-gray-200 my-1 font-bold text-gray-500">
                        {offer.title}
                      </h1>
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
          <Products_tab />
        </Container>
      </Wrapper>

      <Container>
        <div className="py-10 md:py-20 w-full">
          <div className="text-[#0A0A0A] text-center max-w-3xl mx-auto">
            <h1 className="my-1 text-gray-200 text-2xl md:text-4xl lg:text-5xl font-bold ">
              Complete simple tasks <br />
              and earn rewards
            </h1>
            <p className="text-sm  text-gray-600 dark:text-gray-300 group-hover:font-semibold lg:text-base text-foreground/80 my-6">
              We’re invested in your success, which is why we give you exclusive
              bonuses and rewards*, just for completing simple tasks, so you can
              make the most of market opportunities.
            </p>
          </div>
          <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden py-10">
            <Marquee
              reverse
              pauseOnHover
              className="[--duration:20s] select-none"
            >
              {reward.map((review) => (
                <figure
                  key={review.title}
                  className={cn(
                    "relative w-64 md:w-96 cursor-pointer overflow-hidden rounded-xl border p-4",
                    "border-zinc-50/[.1] bg-background over:bg-zinc-50/[.15]"
                  )}
                >
                  <a href="#">
                    <div className="flex flex-row items-center gap-2">
                      <div className="flex flex-col">
                        <figcaption className="text-xl font-medium mb-4">
                          {review.title}
                        </figcaption>
                        <p className="font-medium text-muted-foreground">
                          {review.subtitle}
                        </p>
                        <button className="bg-hBlue text-xs text-gray-200 font-bold py-1 px-2 rounded flex items-center w-fit gap-2 my-2">
                          {review.button}
                        </button>
                      </div>
                      <div className="sm:text-3xl ">{review.bonus}</div>
                    </div>
                  </a>

                  <blockquote className="mt-2 text-sm">
                    {review.apply}
                  </blockquote>
                </figure>
              ))}
            </Marquee>
            <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-background"></div>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-background"></div>
          </div>
        </div>
      </Container>
      <div className="max-w-4xl mx-auto px-4">
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="item-1" className="border-gray-500 border-0">
            <AccordionTrigger className="text-gray-500 bg-slate-900 rounded-2xl px-4 my-4">
              Who can take part in the Referral Program?
            </AccordionTrigger>
            <AccordionContent className="text-gray-500 px-4">
             All E-Bull Trading account holders are eligible to participate in the Referral Program. To get started, simply share your unique referral link with friends, family, or your online network.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2" className="border-gray-500 border-0">
            <AccordionTrigger className="text-gray-500 bg-slate-900 rounded-2xl px-4 my-4">
              How does the Referral Program work?
            </AccordionTrigger>
            <AccordionContent className="text-gray-500 px-4">
              It’s easy to join the Referral Program: sign up for a free{" "}
              {config.site_name} account, grab your unique referral link, and
              share it online. You can earn up to 20% commission for every
              successful referral.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3" className="border-gray-500 border-0">
            <AccordionTrigger className="text-gray-500 bg-slate-900 rounded-2xl px-4 my-4">
              How do I keep track of my referrals?
            </AccordionTrigger>
            <AccordionContent className="text-gray-500 px-4">
              You can monitor all your referrals through the Referral Program
              dashboard. It lets you track details like Total Earnings, Earning
              History, and Total Referred Users with ease.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-4" className="border-gray-500 border-0">
            <AccordionTrigger className="text-gray-500 bg-slate-900 rounded-2xl px-4 my-4">
              When are payments for the Referral Program made?
            </AccordionTrigger>
            <AccordionContent className="text-gray-500 px-4">
              Payments are processed daily between 12 PM and 2 PM (UTC). Your
              pending payments are updated every day at 12:01 AM (UTC) for
              transparency.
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
