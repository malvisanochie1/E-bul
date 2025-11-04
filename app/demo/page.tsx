"use client";
import { Container, Icons, Wrapper } from "@/components";
import { BorderBeam } from "@/components/ui/border-beam";
import { Button } from "@/components/ui/button";
import { FaApple, FaGooglePlay } from "react-icons/fa";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { LampContainer } from "@/components/ui/lamp";
import Marquee from "@/components/ui/marquee";
import SectionBadge from "@/components/ui/section-badge";
import { features, perks, pricingCards, reviews } from "@/constants";
import { cn } from "@/lib/utils";
import { ArrowRight, ChevronRight, UserIcon, Zap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FlipWords } from "@/components/sourceFiles/FlipWords";
import Hero from "@/public/assets/hero.webp";
import UserOne from "@/public/assets/user-1.webp";
import UserTwo from "@/public/assets/user-2.webp";
import UserThree from "@/public/assets/user-3.webp";
import awardImg from "@/public/assets/award.svg";
import CardOne from "@/public/assets/product-cdfsforex.webp";
import CardTwo from "@/public/assets/product-buycrypto.webp";
import CardThree from "@/public/assets/product-cryptofutures.webp";
import CardFour from "@/public/assets/product-copytrading.webp";
import { TabsDemo } from "@/components/ui/tabDemo";
import { config } from "@/constants";
const DemoPage = () => {

  const firstRow = reviews.slice(0, reviews.length / 2);
  const secondRow = reviews.slice(reviews.length / 2);
  const words = [
    "Buying",
    "Crypto",
    "Crypto Future",
    "CFD Trading",
    "Buying Crypto",
  ];

  return (
    <section  className="w-full relative flex items-center justify-center flex-col px-2 md:px-0 py-8 text-[#A8A8A8]">
      {/* hero */}
      <div className="lg:ps-20">
        <div className="absolute inset-0 dark:bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[linear-gradient(to_right,#161616_1px,transparent_1px),linear-gradient(to_bottom,#161616_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)] -z-10 h-[150vh]" />

        <Container className="w-full">
          <div className="flex flex-col items-center justify-center lg:py-20 py-2 h-full">
            <button className="group relative grid overflow-hidden mb-4 rounded-full px-4 py-1 shadow-[0_1000px_0_0_hsl(0_0%_20%)_inset] transition-colors duration-200">
              <span>
                <span className="spark mask-gradient absolute inset-0 h-[100%] w-[100%] animate-flip overflow-hidden rounded-full [mask:linear-gradient(white,_transparent_50%)] before:absolute before:aspect-square before:w-[200%] before:rotate-[-90deg] before:animate-rotate before:bg-[conic-gradient(from_0deg,transparent_0_340deg,white_360deg)] before:content-[''] before:[inset:0_auto_auto_50%] before:[translate:-50%_-15%]" />
              </span>
              <span className="backdrop absolute inset-[1px] rounded-full bg-neutral-950 transition-colors duration-200 group-hover:bg-neutral-900" />
              <span className="h-full w-full blur-md absolute bottom-0 inset-x-0 bg-gradient-to-tr from-primary/40"></span>
              <span className="z-10 py-0.5 text-sm text-neutral-100 flex items-center justify-center gap-1.5">
                <Image
                  src="/icons/sparkles-dark.svg"
                  alt="✨"
                  width={24}
                  height={24}
                  className="w-4 h-4 md:mb-4"
                />
                Introducing {config.site_name} 2.0
                <ChevronRight className="w-4 h-4" />
              </span>
            </button>

            <div className="h-full relative- grid grid-cols-1 gap-8 gap-y-10  lg:grid-cols-12">
              <div className="col-span-6 sm:my-6 md:px-10 sm:px-4 px-2 sm:py-4">
                <div className="text-3xl w-full md:text-6xl lg:text-6xl md:!leading-tight font-extrabold text-start bg-clip-text bg-gradient-to-b from-gray-50 to-gray-50 text-transparent">
                  All-in-one platform for
                  <FlipWords words={words} />
                </div>
                <div className="mt-2 sm:mt-8 w-full">
                  <div className="mt-4 flex  items-center gap-6 w-full">
                    <button className="hover:bg-[#2955FF] w-full shadow-[#191d2e] shadow-xl relative border-[#2955FF] h-[40px] sm:h-[59px] bg-[#0070f3] font-bold rounded-md text-white transition duration-200 lg:text-xl md:ease-linear md:w-60">
                      Open account
                    </button>

                    <button className="hidden sm:inline-flex h-[40px] w-[40px] sm:w-[59px]  sm:h-[59px] animate-shimmer items-center justify-center rounded-md border border-slate-800 bg-[linear-gradient(110deg,#000103,45%,#1e2631,55%,#000103)] bg-[length:200%_100%] font-medium text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50">
                      <FaApple className="md:text-4xl text-3xl text-white" />
                    </button>
                    <button className="hidden sm:inline-flex h-[40px] w-[40px] sm:w-[59px]  sm:h-[59px] animate-shimmer items-center justify-center rounded-md border border-slate-800 bg-[linear-gradient(110deg,#000103,45%,#1e2631,55%,#000103)] bg-[length:200%_100%] font-medium text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50">
                      <FaGooglePlay className="md:text-4xl text-3xl text-white" />
                    </button>
                  </div>
                </div>

                <section className="flex flex-wrap pt-10 lg:pt-40 items-end gap-x-4  sm:my-6 gap-y-4 bg-">
                  <div className="hidden md:flex flex-row items-center">
                    <span className="h-12 w-12 rounded-full">
                      <Image
                        alt="profile image"
                        src={awardImg}
                        width={80}
                        height={80}
                      />
                    </span>
                    <span className="ms-4">
                      <h4 className="text-lg font-bold items-end">
                        2018 <span className="">+</span>
                      </h4>
                      <p className="text-sm text-[#A8A8A8]">Operating since</p>
                    </span>
                  </div>
                  <div className="flex flex-row items-center">
                    <span className="h-12 w-12 rounded-full">
                      <Image
                        alt="profile image"
                        src={UserOne}
                        width={80}
                        height={80}
                      />
                    </span>
                    <span className="h-12 w-12 -ms-4 rounded-full">
                      <Image
                        alt="profile image"
                        src={UserTwo}
                        width={80}
                        height={80}
                      />
                    </span>
                    <span className="h-12 w-12 -ms-4 rounded-full">
                      <Image
                        alt="profile image"
                        src={UserThree}
                        width={80}
                        height={80}
                      />
                    </span>
                    <span className="ms-4">
                      <h4 className="text-lg font-bold items-end">
                        1 Million <span className="">+</span>
                      </h4>
                      <p className="text-sm text-[#A8A8A8]">
                        Active users across the world
                      </p>
                    </span>
                  </div>
                </section>

                <div></div>
              </div>
              <div className="col-span-6 lg:absolute- w-full lg:right-0 rounded-lg">
                <Image
                  className="h-full object-left object-cover"
                  alt="hero image"
                  src={Hero}
                  width={1500}
                  height={1500}
                />
              </div>
            </div>

            <section className="w-full">
              <div className="flex flex-col text-[20px] sm:text-xl lg:text-2xl items-center mt-12 max-w-7xl- md:w-full"></div>
            </section>
          </div>
        </Container>
      </div>

      {/* section 2 */}

      <Wrapper>
        <section className="w-full">
          <div className="flex flex-col text-[20px] sm:text-xl lg:text-2xl items-center mt-12 max-w-7xl- md:w-full ">
            <h1 className="text-[#fff] my-1 font-bold">Select your product</h1>
            <p className="max-w-3xl text-base md:text-lg text-foreground/80 sm:mt-6 text-start sm:text-center">
              Join 1M+ traders who choose {config.site_name} as their go-to trading
              platform. Start buying Crypto or trading Crypto Futures, CFDs, and
              more today.
            </p>
            <div className="w-full">
              <div className="grid grid-cols-1 mt-4 gap-4 md:grid-cols-2 group-hover: lg:gap-8">
                <div className="flex w-full rounded-2xl  overflow-hidden- bg-gray-50 px-2 sm:px-4 group hover:bg-[#212121] justify-between relative">
                  <div className="flex items-center h-full">
                    <a href="#" className="text-[#0A0A0A] md:py-8 gap-y-4">
                      <h1 className="group-hover:text-gray-200 my-1 font-bold">
                        CFDs and Forex
                      </h1>
                      <p className="text-sm  text-gray-600 dark:text-gray-300 group-hover:font-semibold lg:text-base text-foreground/80 sm:mt-6- text-start">
                        Trade 100+ markets like EUR/USD & SP500.
                      </p>
                    </a>
                  </div>
                  <div>
                    <div className="max-w-40 pt-2 md:pt-8">
                      <Image
                        className=" bottom-0 right-0 object-cover h-24 w-24 sm:h-28 sm:w-28 md:h-32 md:w-32 lg:h-36 lg:w-44  group-hover:h-[1] group-hover:sm:h-[131px] group-hover:lg:w-[147px] transition-all duration-300 ease-in-out"
                        src={CardOne}
                        alt="image"
                        height={200}
                        width={200}
                      />
                    </div>
                  </div>
                </div>
                <div className="flex w-full rounded-2xl  overflow-hidden bg-gray-50 px-4 group hover:bg-[#212121] justify-between relative hover:shadow-lg transition-all duration-300 ease-in-out">
                  <div className="flex items-center h-full">
                    <a href="#" className="text-[#0A0A0A] gap-y-4">
                      <h1 className="group-hover:text-gray-200 my-1 font-bold">
                        Buy Crypto
                      </h1>
                      <p className="text-sm text-gray-600 dark:text-gray-300 group-hover:font-semibold md:text-base text-foreground/80 sm:mt-6- text-start">
                        Easily buy Crypto with Visa or Mastercard.
                      </p>
                    </a>
                  </div>
                  <div>
                    <div className="max-w-40 pt-2 md:pt-8">
                      <Image
                        className=" bottom-0 right-0 object-cover h-24 w-24 sm:h-28 sm:w-28 md:h-32 md:w-32 lg:h-36 lg:w-44  group-hover:h-[1] group-hover:sm:h-[131px] group-hover:lg:w-[147px] transition-all duration-300 ease-in-out"
                        src={CardTwo}
                        alt="image"
                        height={200}
                        width={200}
                      />
                    </div>
                  </div>
                </div>
                <div className="flex w-full rounded-2xl  overflow-hidden- bg-gray-50 px-4 group hover:bg-[#212121] justify-between relative">
                  <div className="flex items-center h-full">
                    <a href="#" className="text-[#0A0A0A] gap-y-4">
                      <h1 className="group-hover:text-gray-200 my-1 font-bold">
                        Crypto Futures
                      </h1>
                      <p className="text-sm  text-gray-600 dark:text-gray-300 group-hover:font-semibold lg:text-base text-foreground/80 sm:mt-6- text-start">
                        Trade Crypto Futures Contracts incl. BTC & ETH.
                      </p>
                    </a>
                  </div>
                  <div>
                    <div className="max-w-40  pt-2 md:pt-8">
                      <Image
                        className=" bottom-0 right-0 object-cover h-24 w-24 sm:h-28 sm:w-28 md:h-32 md:w-32 lg:h-36 lg:w-44  group-hover:h-[1] group-hover:sm:h-[131px] group-hover:lg:w-[147px] transition-all duration-300 ease-in-out"
                        src={CardThree}
                        alt="image"
                        height={200}
                        width={200}
                      />
                    </div>
                  </div>
                </div>
                <div className="flex w-full rounded-2xl  overflow-hidden bg-gray-50 px-4 group hover:bg-[#212121] justify-between relative hover:shadow-lg transition-all duration-300 ease-in-out">
                  <div className="flex items-center h-full">
                    <a href="#" className="text-[#0A0A0A] gap-y-4">
                      <h1 className="group-hover:text-gray-200 my-1 font-bold">
                        Copy Trading
                      </h1>
                      <p className="text-sm text-gray-600 dark:text-gray-300 group-hover:font-semibold md:text-base text-foreground/80 sm:mt-6- text-start">
                        Profit from the markets by following the experts.{" "}
                      </p>
                    </a>
                  </div>
                  <div>
                    <div className="max-w-40  pt-2 md:pt-8">
                      <Image
                        className=" bottom-0 right-0 object-cover h-24 w-24 sm:h-28 sm:w-28 md:h-32 md:w-32 lg:h-36 lg:w-44  group-hover:h-[1] group-hover:sm:h-[131px] group-hover:lg:w-[147px] transition-all duration-300 ease-in-out"
                        src={CardFour}
                        alt="image"
                        height={200}
                        width={200}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex justify-center w-full mt-16">
              <button className="hover:bg-[#2955FF] w-full shadow-[#191d2e] shadow-xl relative border-[#2955FF] h-[40px] sm:h-[59px] bg-[#0070f3] font-bold rounded-md text-white transition duration-200 lg:text-xl md:ease-linear md:w-60">
                Get Started
              </button>
            </div>
          </div>
        </section>

        <div className="my-5 sm:my-10 md:my-16 lg:my-28 flex flex-col md:flex-row gap-4 lg:justify-between justify-center lg:gap-8 text-white md:divide-y-0  divide-y md:divide-x divide-[#2e2d2d]">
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

        <div className="hidden md:flex relative items-center justify-center mt-8 md:mt-12 w-full">
          <Link
            href="#"
            className="flex items-center justify-center w-max rounded-full border-t border-foreground/30 bg-white/20 backdrop-blur-lg px-2 py-1 md:py-2 gap-2 md:gap-8 shadow-3xl shadow-background/40 cursor-pointer select-none"
          >
            <p className="text-foreground text-sm text-center md:text-base font-medium pl-4 pr-4 lg:pr-0">
              ✨ {"  "} Start building your dream website now!
            </p>
            <Button
              size="sm"
              className="rounded-full hidden lg:flex border border-foreground/20"
            >
              Get Started
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </div>
        <div className="relative flex items-center py-10 md:py-20 w-full">
          <div className="w-full absolute top-1/2 left-1/2 -z-10 gradient w-3/4- -translate-x-1/2 h-3/4 -translate-y-1/2 inset-0 blur-[10rem]"></div>
          <div className="w-full -m-2 rounded-xl p-2 ring-1 ring-inset ring-foreground/20 lg:-m-4 lg:rounded-2xl bg-opacity-50 backdrop-blur-3xl">
            <Image
              src={Hero}
              alt="banner image"
              width={1200}
              height={1200}
              quality={100}
              className="rounded-md w-full lg:rounded-xl bg-foreground/10 shadow-2xl ring-1 ring-border"
            />

            <BorderBeam size={250} duration={12} delay={9} />
          </div>
        </div>
      </Wrapper>

      <section className="w-full">
        <div className="w-full  flex justify-between md:p-8">
          <div className="w-full px-1 md:p-5 py-20 md:py-32 bg-white rounded-2xl ">
            <div className="">
              <a href="#" className="text-[#0A0A0A] text-center max-w-3xl mx-auto">
                <h1 className="my-1 text-2xl md:text-4xl lg:text-5xl font-bold ">
                  Trade your{" "}
                  <span className="text-[#3760FF]"> favourite markets </span>
                </h1>
                <p className="text-sm  text-gray-600 dark:text-gray-300 group-hover:font-semibold lg:text-base text-foreground/80 my-6">
                  Want to buy Bitcoin outright or trade CFDs on Gold or EUR/USD?
                  We’ve got you covered with access to 100+ global markets on
                  one platform.
                </p>
              </a>
              <TabsDemo />
            </div>
          </div>
        </div>
      </section>

      {/* how it works */}
      <Wrapper className="flex flex-col items-center justify-center py-12 relative">
        <Container>
          <div className="max-w-md mx-auto text-start md:text-center">
            <SectionBadge title="The Process" />
            <h2 className="text-3xl lg:text-4xl font-semibold mt-6">
              Three steps to build your dream website
            </h2>
            <p className="text-muted-foreground mt-6">
              Turn your vision into reality in just 3 simple steps
            </p>
          </div>
        </Container>
        <Container>
          <div className="flex flex-col items-center justify-center py-10 md:py-20 w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-full divide-x-0 md:divide-x divide-y md:divide-y-0 divide-gray-900 first:border-l-2 lg:first:border-none first:border-gray-900">
              {perks.map((perk) => (
                <div
                  key={perk.title}
                  className="flex flex-col items-start px-4 md:px-6 lg:px-8 lg:py-6 py-4"
                >
                  <div className="flex items-center justify-center">
                    <perk.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-medium mt-4">{perk.title}</h3>
                  <p className="text-muted-foreground mt-2 text-start lg:text-start">
                    {perk.info}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Wrapper>

      {/* features */}
      <Wrapper className="flex flex-col items-center justify-center py-12 relative">
        <div className="hidden md:block absolute top-0 -right-1/3 w-72 h-72 bg-primary rounded-full blur-[10rem] -z-10"></div>
        <div className="hidden md:block absolute bottom-0 -left-1/3 w-72 h-72 bg-indigo-600 rounded-full blur-[10rem] -z-10"></div>
        <Container>
          <div className="max-w-md mx-auto text-start md:text-center">
            <SectionBadge title="Features" />
            <h2 className="text-3xl lg:text-4xl font-semibold mt-6">
              Discover our powerful features
            </h2>
            <p className="text-muted-foreground mt-6">
              Astra offers a range of features to help you build a stunning
              website in no time
            </p>
          </div>
        </Container>
        <Container>
          <div className="flex items-center justify-center mx-auto mt-8">
            <Icons.feature className="w-auto h-80" />
          </div>
        </Container>
        <Container>
          <div className="flex flex-col items-center justify-center py-10 md:py-20 w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-full gap-8">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="flex flex-col items-start lg:items-start px-0 md:px-0"
                >
                  <div className="flex items-center justify-center">
                    <feature.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-medium mt-4">{feature.title}</h3>
                  <p className="text-muted-foreground mt-2 text-start lg:text-start">
                    {feature.info}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Wrapper>

      {/* pricing */}
      <Wrapper className="flex flex-col items-center justify-center py-12 relative">
        <div className="hidden md:block absolute top-0 -right-1/3 w-72 h-72 bg-blue-500 rounded-full blur-[10rem] -z-10"></div>
        <Container>
          <div className="max-w-md mx-auto text-start md:text-center">
            <SectionBadge title="Pricing" />
            <h2 className="text-3xl lg:text-4xl font-semibold mt-6">
              Unlock the right plan for your business
            </h2>
            <p className="text-muted-foreground mt-6">
              Choose the best plan for your business and start building your
              dream website today
            </p>
          </div>
        </Container>
        <Container className="flex items-center justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 w-full md:gap-8 py-10 md:py-20 flex-wrap max-w-4xl">
            {pricingCards.map((card) => (
              <Card
                key={card.title}
                className={cn(
                  "flex flex-col w-full border-neutral-700",
                  card.title === "Unlimited Saas" && "border-2 border-primary"
                )}
              >
                <CardHeader className="border-b border-border">
                  <span>{card.title}</span>
                  <CardTitle
                    className={cn(
                      card.title !== "Unlimited Saas" && "text-muted-foreground"
                    )}
                  >
                    {card.price}
                  </CardTitle>
                  <CardDescription>{card.description}</CardDescription>
                </CardHeader>
                <CardContent className="pt-6 space-y-3">
                  {card.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2">
                      <Zap className="w-4 h-4 fill-primary text-primary" />
                      <p>{feature}</p>
                    </div>
                  ))}
                </CardContent>
                <CardFooter className="mt-auto">
                  <Link
                    href="#"
                    className={cn(
                      "w-full text-center text-primary-foreground bg-primary p-2 rounded-md text-sm font-medium",
                      card.title !== "Unlimited Saas" &&
                        "!bg-foreground !text-background"
                    )}
                  >
                    {card.buttonText}
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </Container>
      </Wrapper>

      {/* testimonials */}
      <Wrapper className="flex flex-col items-center justify-center py-12 relative">
        <div className="hidden md:block absolute -top-1/4 -left-1/3 w-72 h-72 bg-indigo-500 rounded-full blur-[10rem] -z-10"></div>
        <Container>
          <div className="max-w-md mx-auto text-start md:text-center">
            <SectionBadge title="Our Customers" />
            <h2 className="text-3xl lg:text-4xl font-semibold mt-6">
              What people are saying
            </h2>
            <p className="text-muted-foreground mt-6">
              See how Astra empowers businesses of all sizes. Here&apos;s what
              real people are saying on Twitter
            </p>
          </div>
        </Container>
        <Container>
          <div className="py-10 md:py-20 w-full">
            <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden py-10">
              <Marquee pauseOnHover className="[--duration:20s] select-none">
                {firstRow.map((review) => (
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
                          {review.username}
                        </p>
                      </div>
                    </div>
                    <blockquote className="mt-2 text-sm">
                      {review.body}
                    </blockquote>
                  </figure>
                ))}
              </Marquee>
              <Marquee
                reverse
                pauseOnHover
                className="[--duration:20s] select-none"
              >
                {secondRow.map((review) => (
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
                          {review.username}
                        </p>
                      </div>
                    </div>
                    <blockquote className="mt-2 text-sm">
                      {review.body}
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

      {/* newsletter */}
      <Wrapper className="flex flex-col items-center justify-center py-12 relative">
        <Container>
          <LampContainer>
            <div className="flex flex-col items-center justify-center relative w-full text-center">
              <h2 className="text-4xl lg:text-5xl xl:text-6xl lg:!leading-snug font-semibold mt-8">
                From Idea to Launch <br /> Faster Than Ever
              </h2>
              <p className="text-muted-foreground mt-6 max-w-md mx-auto">
                Build stunning websites with Astra&apos;s intuitive
                drag-and-drop builder and powerful AI assistant
              </p>
              <Button variant="white" className="mt-6" asChild>
                <Link href="/sign-in">
                  Get started for free
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
          </LampContainer>
        </Container>
        <Container className="relative z-[999999]">
          <div className="flex items-center justify-center w-full -mt-40">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-start md:justify-between w-full px-4 md:px-8 rounded-lg lg:rounded-2xl border border-border/80 py-4 md:py-8">
              <div className="flex flex-col items-start gap-4 w-full">
                <h4 className="text-xl md:text-2xl font-semibold">
                  Join our newsletter
                </h4>
                <p className="text-base text-muted-foreground">
                  Be up to date with everything about AI builder
                </p>
              </div>
              <div className="flex flex-col items-start gap-2 md:min-w-80 mt-5 md:mt-0 w-full md:w-max">
                <form
                  action="#"
                  className="flex flex-col md:flex-row items-center gap-2 w-full md:max-w-xs"
                >
                  <Input
                    required
                    type="email"
                    placeholder="Enter your email"
                    className="focus-visible:ring-0 focus-visible:ring-transparent focus-visible:border-primary duration-300 w-full"
                  />
                  <Button
                    type="submit"
                    size="sm"
                    variant="secondary"
                    className="w-full md:w-max"
                  >
                    Subscribe
                  </Button>
                </form>
                <p className="text-xs text-muted-foreground">
                  By subscribing you agree with our{" "}
                  <Link href="#">Privacy Policy</Link>
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Wrapper>
    </section>
  );
};

export default DemoPage;
