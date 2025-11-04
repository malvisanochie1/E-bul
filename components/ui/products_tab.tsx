import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./researchTab";
import Link from "next/link";
import Image from "next/image";
import { config } from "@/constants";
import TabOne from "@/public/assets/products_tab/tabOne.jpg";
import TabTwo from "@/public/assets/products_tab/tabTwo.png";
import TabThree from "@/public/assets/products_tab/tabThree.png";
import TabFour from "@/public/assets/products_tab/tabFour.png";
import { FaArrowRightLong } from "react-icons/fa6";

export function Products_tab() {
  return (
    <>
      <Tabs
        defaultValue="All"
        className="w-full mt-5 sm:mt-10 md:mt-20 text-gray-300"
      >
        {" "}
        <div className=" p-5 md:pt-20 ">
          {" "}
          <h1 className="my-1 text-gray-200 text-2xl md:text-5xl font-bold ">
            Access more products
            <br />
            <span className="text-hBlue">from a single account</span>
          </h1>
          <p className="text-sm  text-gray-600- dark:text-gray-200 group-hover:font-semibold lg:text-lg text-foreground/80 my-7 max-w-3xl">
            Get access to a wide range of trading, investing, and Crypto
            services from a single app.
          </p>
        </div>
        <TabsList className=" flex flex-wrap gap-2 items-center justify-start ">
          <TabsTrigger value="All">All</TabsTrigger>
          <TabsTrigger value="Price_Prediction">Price Prediction</TabsTrigger>
          <TabsTrigger value="Fundamental">Fundamental</TabsTrigger>
          <TabsTrigger value="Technical_Analysis">
            Technical Analysis
          </TabsTrigger>
        </TabsList>
        <TabsContent value="All">
          <Card className="border-none">
            <CardContent className="space-y-2">
              <div className="space-y-1">
                <section className="mt-5 sm:mt-10">
                  <div className="grid grid-cols-1 justify-between md:grid-cols-12 gap-4 text-gray-400">
                    <div className="sm:col-span-5">
                      <div className="mt-5">
                        <h2 className="text-2xl font-bold">
                          Many markets to trade
                        </h2>
                        <h2 className=" mt-2">
                          Trade BTC/USD, EUR/USD, SP500, Gold, Oil & more.
                        </h2>
                      </div>
                      <div className="mt-5">
                        <h2 className="text-2xl font-bold">
                          Trade more with less.
                        </h2>
                        <h2 className="mt-2">
                          Open larger positions with a smaller upfront
                          investment.{" "}
                        </h2>
                      </div>
                      <div className="mt-5">
                        <h2 className="text-2xl font-bold">
                          Pick your platform
                        </h2>
                        <h2 className="mt-2">
                          Choose between {config.site_name} Webtrader,{" "}
                          {config.site_name} App or MT5.{" "}
                        </h2>
                      </div>
                      <div>
                        <div className="my-10 flex items-center gap-4 justify-center-">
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
                            Open Account{" "}
                          </Link>
                        </div>
                      </div>
                      <Link
                        href="#"
                        className="text-hBlue font-semibold text-lg flex items-center gap-3"
                      >
                        {" "}
                        Learn More <FaArrowRightLong />
                      </Link>
                    </div>
                    <div className="sm:col-span-7 rounded-xl bg-gray-900 py-4">
                      <Image
                        className="max-w-4xl mx-auto"
                        width={500}
                        height={500}
                        src={TabOne}
                        alt=""
                      />
                    </div>
                  </div>
                </section>{" "}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="Price_Prediction">
          <Card className="border-none">
            <CardContent className="space-y-2">
              <div className="space-y-1">
                <section className="mt-5 sm:mt-10">
                  <div className="grid grid-cols-1 justify-between sm:grid-cols-12 gap-4 text-gray-400">
                    <div className="sm:col-span-5">
                      <div className="mt-5">
                        <h2 className="text-2xl font-bold">Buy in minutes</h2>
                        <h2 className=" mt-2">
                          Easily purchase popular Crypto like BTC and ETH.
                        </h2>
                      </div>
                      <div className="mt-5">
                        <h2 className="text-2xl font-bold">Pay your way</h2>
                        <h2 className="mt-2">
                          Buy Crypto via Bank Transfer, Visa, or Mastercard.
                        </h2>
                      </div>
                      <div className="mt-5">
                        <h2 className="text-2xl font-bold">
                          Get more for less
                        </h2>
                        <h2 className="mt-2">
                          Buy more Crypto with less money, with the lowest fees
                          around.
                        </h2>
                      </div>
                      <div>
                        <div className="my-10 flex items-center gap-4 justify-center-">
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
                            Open Account{" "}
                          </Link>
                        </div>
                      </div>
                      <Link
                        href="#"
                        className="text-hBlue font-semibold text-lg flex items-center gap-3"
                      >
                        {" "}
                        Learn More <FaArrowRightLong />
                      </Link>
                    </div>
                    <div className="sm:col-span-7 rounded-xl bg-gray-900 py-4">
                      <Image
                        className="max-w-4xl mx-auto"
                        width={500}
                        height={500}
                        src={TabTwo}
                        alt=""
                      />
                    </div>
                  </div>
                </section>{" "}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="Fundamental">
          <Card className="border-none">
            <CardContent className="space-y-2">
              <div className="space-y-1">
                <section className="mt-5 sm:mt-10">
                  <div className="grid grid-cols-1 justify-between sm:grid-cols-12 gap-4 text-gray-400">
                    <div className="sm:col-span-5">
                      <div className="mt-5">
                        <h2 className="text-2xl font-bold">Pay less in fees</h2>
                        <h2 className=" mt-2">
                          Keep more of your profits with low trading fees.
                        </h2>
                      </div>
                      <div className="mt-5">
                        <h2 className="text-2xl font-bold">
                          Fund without fear
                        </h2>
                        <h2 className="mt-2">
                          Keep your positions open for longer with cheaper
                          funding rates.
                        </h2>
                      </div>
                      <div className="mt-5">
                        <h2 className="text-2xl font-bold">Trade bigger</h2>
                        <h2 className="mt-2">
                          Use leverage to open larger trades with a smaller
                          initial deposit.
                        </h2>
                      </div>
                      <div>
                        <div className="my-10 flex items-center gap-4 justify-center-">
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
                            Open Account{" "}
                          </Link>
                        </div>
                      </div>
                      <Link
                        href="#"
                        className="text-hBlue font-semibold text-lg flex items-center gap-3"
                      >
                        {" "}
                        Learn More <FaArrowRightLong />
                      </Link>
                    </div>
                    <div className="sm:col-span-7 rounded-xl bg-gray-900 py-4">
                      <Image
                        className="max-w-4xl mx-auto"
                        width={500}
                        height={500}
                        src={TabThree}
                        alt=""
                      />
                    </div>
                  </div>
                </section>{" "}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="Technical_Analysis">
          <Card className="border-none">
            <CardContent className="space-y-2">
              <div className="space-y-1">
                <section className="mt-5 sm:mt-10">
                  <div className="grid grid-cols-1 justify-between sm:grid-cols-12 gap-4 text-gray-400">
                    <div className="sm:col-span-5">
                      <div className="mt-5">
                        <h2 className="text-2xl font-bold">Earn like a pro</h2>
                        <h2 className=" mt-2">
                          Copy the experts and earn 75% on their profits.
                        </h2>
                      </div>
                      <div className="mt-5">
                        <h2 className="text-2xl font-bold">Invest with ease</h2>
                        <h2 className="mt-2">
                          A large community means limitless strategies to copy.
                        </h2>
                      </div>
                      <div className="mt-5">
                        <h2 className="text-2xl font-bold">
                          Share your strategies
                        </h2>
                        <h2 className="mt-2">
                          If you’re an expert, share your trades to earn up to
                          20% profit share.
                        </h2>
                      </div>
                      <div>
                        <div className="my-10 flex items-center gap-4 justify-center-">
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
                            Open Account{" "}
                          </Link>
                        </div>
                      </div>
                      <Link
                        href="#"
                        className="text-hBlue font-semibold text-lg flex items-center gap-3"
                      >
                        {" "}
                        Learn More <FaArrowRightLong />
                      </Link>
                    </div>
                    <div className="sm:col-span-7 rounded-xl bg-gray-900 py-4">
                      <Image
                        className="w-full mx-auto"
                        width={500}
                        height={500}
                        src={TabFour}
                        alt=""
                      />
                    </div>
                  </div>
                </section>{" "}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </>
  );
}
