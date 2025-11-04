import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./researchTab";
import Link from "next/link";
import Image from "next/image";
import { config } from "@/constants";
import {
  market_research_all,
  market_research_Price_Prediction,
  market_research_Fundamental,
  market_research_Technical_Analysis,
} from "@/constants";
export function Research() {
  return (
    <Tabs defaultValue="All" className="w-full mt-5 sm:mt-10">
      <TabsList className=" flex flex-wrap gap-2 items-center justify-start ">
        <TabsTrigger value="All">All</TabsTrigger>
        <TabsTrigger value="Price_Prediction">Price Prediction</TabsTrigger>
        <TabsTrigger value="Fundamental">Fundamental</TabsTrigger>
        <TabsTrigger value="Technical_Analysis">Technical Analysis</TabsTrigger>
      </TabsList>
      <TabsContent value="All">
        <Card className="border-none">
          <CardContent className="space-y-2">
            <div className="space-y-1">
              <section>
                <div>
                  <div className="grid lg:grid-cols-3 grid-cols-1 gap-4 lg:gap-10 pt-4 sm:pt-8">
                    {market_research_all.map((item, index) => (
                      <div
                        key={index}
                        className="rounded-xl shadow-xl bg-gray-900"
                      >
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
                          <div className="flex flex-wrap items-center gap-4">
                            <p className="underline text-hBlue/50">
                              {item.group}
                            </p>
                            <p>{item.date}</p>
                          </div>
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
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="Price_Prediction">
        <Card className="border-none">
          <CardContent className="space-y-2">
            <div>
              <div className="space-y-1">
                <section>
                  <div>
                    <div className="grid lg:grid-cols-3 grid-cols-1 gap-4 lg:gap-10 pt-4 sm:pt-8">
                      {market_research_Price_Prediction.map((item, index) => (
                        <div
                          key={index}
                          className="rounded-xl shadow-xl bg-gray-900"
                        >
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
                            <div className="flex flex-wrap items-center gap-4">
                              <p className="underline text-hBlue/50">
                                {item.group}
                              </p>
                              <p>{item.date}</p>
                            </div>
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
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="Fundamental">
        <Card className="border-none">
          <CardContent className="space-y-2">
            <div className="space-y-1">
              <section>
                <div>
                  <div className="grid lg:grid-cols-3 grid-cols-1 gap-4 lg:gap-10 pt-4 sm:pt-8">
                    {market_research_Fundamental.map((item, index) => (
                      <div
                        key={index}
                        className="rounded-xl shadow-xl bg-gray-900"
                      >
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
                          <div className="flex flex-wrap items-center gap-4">
                            <p className="underline text-hBlue/50">
                              {item.group}
                            </p>
                            <p>{item.date}</p>
                          </div>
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
                    className="hover:bg-hBlue text-center w-full sm:w-auto border-hBlue border text-hBlue hover:text-gray-200 font-bold py-3 sm:py-4 px-8 sm:px-14 rounded transition-transform duration-300 ease-in-out transform hover:scale-105- whitespace-nowrap"
                  >
                    Try a Demo{" "}
                  </Link>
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
              <section>
                <div>
                  <div className="grid lg:grid-cols-3 grid-cols-1 gap-4 lg:gap-10 pt-4 sm:pt-8">
                    {market_research_Technical_Analysis.map((item, index) => (
                      <div
                        key={index}
                        className="rounded-xl shadow-xl bg-gray-900"
                      >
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
                          <div className="flex flex-wrap items-center gap-4">
                            <p className="underline text-hBlue/50">
                              {item.group}
                            </p>
                            <p>{item.date}</p>
                          </div>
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
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
