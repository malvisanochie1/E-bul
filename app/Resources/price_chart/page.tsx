"use client";
import Hero from "@/public/assets/commodity/Hero.jpeg";
import Link from "next/link";
import { config } from "@/constants";
import Image from "next/image";
import { reward } from "@/constants";
import Wrapper from "@/components/ui/Wrapper";
import Container from "@/components/ui/container";
import Marquee from "@/components/ui/marquee";
import { cn } from "@/lib/utils";
import Started from "@/public/assets/crypto-futures/Get_started.webp";
import TickerSlider from "@/components/ui/slidder";
import { TabsDemo } from "@/components/ui/tabDemo";
const price_chart = () => {
  return (
    <div className="text-gray-300">
      <>
        <div className="relative h-[60vh]  overflow-hidden">
          <Image
            width={1920}
            height={1080}
            src={Hero}
            alt="hero image"
            className="w-full absolute h-full object-cover top-0 left-0"
          />{" "}
          <div className="absolute w-full h-full bg-black/85"></div>
          <div className="relative z-10 flex-col flex items-center justify-center h-full bg-black/70-">
            <div className="max-w-2xl">
              <h1 className="text-gray-300 md:text-5xl sm:text-3xl text-2xl font-extrabold text-center">
                {" "}
                Live charts for all markets
              </h1>
              <p className="text-base sm:text-lg text-gray-400 text-center mt-10 mx-2">
                Track every price movement across hundreds of markets with our
                live charts. Never miss another trading opportunity.
              </p>
              <div className="my-10 flex items-center gap-4 px-4 justify-center">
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

              <p className="text-center text-xs text-gray-300">
                Trading involves risk past performance of {config.site_name}{" "}
                traders is not indicative of future results.
              </p>
            </div>
          </div>
        </div>

        <TickerSlider />

        <Wrapper>
          <Container>
            <section id="market" className="w-full">
              <div className="w-full  flex justify-between">
                <div className="w-full px-1 md:p-5 py-20 md:py-32 bg-white rounded-2xl ">
                  <div className="">
                    <TabsDemo />
                  </div>
                </div>
              </div>
            </section>
          </Container>
        </Wrapper>

        <Container>
          <div className="py-10 md:py-20 w-full">
            <div className="text-[#0A0A0A] text-center max-w-3xl mx-auto">
              <h1 className="my-1 text-gray-200 text-2xl md:text-4xl lg:text-5xl font-bold ">
                Complete simple tasks <br />
                and earn rewards
              </h1>
              <p className="text-base  text-gray-600 dark:text-gray-300 group-hover:font-semibold lg:text-base text-foreground/80 my-6">
                We’re invested in your success, which is why we give you
                exclusive bonuses and rewards*, just for completing simple
                tasks, so you can make the most of market opportunities.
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
        <div className="my-10 flex items-center gap-4 justify-center px-4">
          <Link
            href={config.signup_url}
            onClick={(e) => {
              e.preventDefault(); // Prevent internal navigation
              window.open(config.signup_url, "_blank", "noopener,noreferrer");
            }}
            className="hover:bg-hBlue w-full sm:w-auto border-hBlue border text-hBlue hover:text-gray-200 font-bold py-3 sm:py-4 px-8 sm:px-14 rounded transition-transform text-center duration-300 ease-in-out transform hover:scale-105- whitespace-nowrap "
          >
            Learn more{" "}
          </Link>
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

export default price_chart;
