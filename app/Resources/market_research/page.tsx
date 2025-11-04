"use client";
import Hero from "@/public/assets/commodity/Hero.jpeg";
import Link from "next/link";
import { config } from "@/constants";
import Image from "next/image";
import { market_research_blog, Choose } from "@/constants";
import Wrapper from "@/components/ui/Wrapper";
import Container from "@/components/ui/container";
import { TESTIMONIALS, reviews } from "@/constants";
import { Research } from "@/components/ui/research";
import Started from "@/public/assets/crypto-futures/Get_started.webp";

const market_research = () => {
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
          <div className="relative z-10 flex-col flex items-center justify-center h-full bg-black/70-">
            <div className="max-w-2xl">
              <h1 className="text-gray-300 md:text-5xl sm:text-3xl text-2xl font-extrabold text-center">
                {" "}
                Market Research
              </h1>
              <p className="text-base sm:text-lg text-gray-400 text-center mt-10 mx-2">
                Plan your trading with the latest market research on Crypto,
                Forex, Stocks, and more, from our team of experts.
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
                  className="hover:bg-hBlue w-full sm:w-auto border-hBlue border text-hBlue hover:text-gray-200 font-bold py-3 sm:py-4 px-8 sm:px-14 rounded transition-transform duration-300 text-center ease-in-out transform hover:scale-105- whitespace-nowrap "
                >
                  Try a Demo{" "}
                </Link>
              </div>
            </div>
          </div>
        </div>

        <Wrapper>
          <Container>
            <section id="market" className="w-full mt-5 sm:mt-10 md:mt-20">
              <div className="w-full  flex justify-between">
                <div className="w-full px-1 md:p-5 py-20 md:py-32 bg-white rounded-2xl ">
                  <div className="">
                    <div className="text-[#0A0A0A] text-center max-w-3xl mx-auto">
                      <h1 className="my-1 text-2xl md:text-4xl lg:text-5xl font-bold ">
                        <span className="text-[#3760FF]">Featured </span>{" "}
                        research
                      </h1>
                      <p className="text-lg  text-gray-600 dark:text-gray-300 group-hover:font-semibold lg:text-base text-foreground/80 my-6">
                        Read our latest and most popular featured research
                        articles.
                      </p>
                    </div>
                  </div>
                  <section>
                    <div>
                      <div className="grid lg:grid-cols-3 grid-cols-1 gap-4 lg:gap-10 max-w-6xl mx-auto p-2 sm:p-4">
                        {market_research_blog.map((item, index) => (
                          <div key={index} className="rounded-xl shadow-xl">
                            <div>
                              <Image
                                width={500}
                                height={500}
                                src={item.img}
                                className="w-full rounded-xl"
                                alt=""
                              />
                            </div>
                            <div className="text-gray-500 p-3">
                              <p>{item.date}</p>
                              <h3 className="font-bold text-lg md:text-start sm:text-xl  w-full mt-4">
                                {item.title}{" "}
                              </h3>
                              <p className="text-sm font-light my-2">
                                {item.excerpt}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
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
                        Create account{" "}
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
                        className="hover:bg-hBlue w-full text-center sm:w-auto border-hBlue border text-hBlue hover:text-gray-200 font-bold py-3 sm:py-4 px-8 sm:px-14 rounded transition-transform duration-300 ease-in-out transform hover:scale-105- whitespace-nowrap"
                      >
                        Try a Demo{" "}
                      </Link>
                    </div>
                  </section>{" "}
                </div>
              </div>
            </section>
          </Container>
        </Wrapper>
        <Wrapper>
          <Container>
            <Research />
          </Container>
        </Wrapper>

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

export default market_research;
