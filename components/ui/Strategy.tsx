import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tab";
import { TbWorld } from "react-icons/tb";
import Image from "next/image";
import Link from "next/link";
import { config } from "@/constants";
import { FaStar } from "react-icons/fa";

export function Strategy() {
  return (
    <div className="mt-10 md:mt-20">
      <Tabs defaultValue="Follower">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger
            value="Follower"
            className="text-gray-700 text-2xl md:text-3xl"
          >
            <FaStar className="text-xl md:text-2xl me-1" />
            Follower
          </TabsTrigger>
          <TabsTrigger
            value="Strategy_Provider"
            className="text-gray-700 text-2xl md:text-3xl"
          >
            <FaStar className="text-xl md:text-2xl me-1" />
            Strategy Provider
          </TabsTrigger>
        </TabsList>
        <TabsContent value="Follower">
          <Card className="border-none shadow-none pt-10">
            <CardContent>
              <div className="rounded-xl w-full">
                <div className=" md:flex gap-4 md:gap-8 ">
                  <div className="w-full space-y-4 md:space-y-8 mt-8">
                    <div className="bg-gray-950 rounded-xl w-full p-4 sm:p-8">
                      <div>
                        <Image
                          width={200}
                          height={200}
                          className="w-24 mb-8 sm:mb-10 md:mb-12"
                          src="/assets/copy_trade/earn-provider.webp"
                          alt=""
                        />
                      </div>
                      <div className="">
                        <h1 className="my-1 text-2xl md:text-3xl font-bold text-gray-500">
                          Copy the pros and earn
                        </h1>
                        <hr className="bg-gray-800 my-4 border-gray-800" />
                        <p className="text-xl text-gray-500">
                          Pick top performers, copy their trades, and earn up to
                          75% profit share.*
                        </p>
                      </div>
                    </div>
                    <div className="bg-gray-950 rounded-xl w-full p-4 sm:p-8">
                      <div>
                        <Image
                          width={200}
                          height={200}
                          className="w-24 mb-8 sm:mb-10 md:mb-12"
                          src="/assets/copy_trade/diversify.webp"
                          alt=""
                        />
                      </div>
                      <div className="">
                        <h1 className="my-1 text-2xl md:text-3xl font-bold text-gray-500">
                          Let others do the work
                        </h1>
                        <hr className="bg-gray-800 my-4 border-gray-800" />
                        <p className="text-xl text-gray-500">
                          Choose from hundreds of expert strategies, to increase
                          your opportunities.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="w-full space-y-4 md:space-y-8 mt-4 md:mt-0">
                    <div className="bg-gray-950 rounded-xl w-full p-4 sm:p-8">
                      <div>
                        <Image
                          width={200}
                          height={200}
                          className="w-24 mb-8 sm:mb-10 md:mb-12"
                          src="/assets/copy_trade/easy-place.png"
                          alt=""
                        />
                      </div>
                      <div className="">
                        <h1 className="my-1 text-2xl md:text-3xl font-bold text-gray-500">
                          Invest smart with one click
                        </h1>
                        <hr className="bg-gray-800 my-4 border-gray-800" />
                        <p className="text-xl text-gray-500">
                          Start investing in seconds with a single click.
                        </p>
                      </div>
                    </div>
                    <div className="bg-gray-950 rounded-xl w-full p-4 sm:p-8">
                      <div>
                        <Image
                          width={200}
                          height={200}
                          className="w-24 mb-8 sm:mb-10 md:mb-12"
                          src="/assets/copy_trade/manage-risk.webp"
                          alt=""
                        />
                      </div>
                      <div className="">
                        <h1 className="my-1 text-2xl md:text-3xl font-bold text-gray-500">
                          Manage your risk easily
                        </h1>
                        <hr className="bg-gray-800 my-4 border-gray-800" />
                        <p className="text-xl text-gray-500">
                          Use advanced risk management tools to limit potential
                          downsides.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div></div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="Strategy_Provider">
          <Card className="border-none shadow-none pt-10">
            <CardContent className="space-y-2">
              <div className="rounded-xl w-full">
                <div className=" md:flex gap-4 md:gap-8 ">
                  <div className="w-full space-y-4 md:space-y-8 mt-8">
                    <div className="bg-gray-950 rounded-xl w-full p-4 sm:p-8">
                      <div>
                        <Image
                          width={200}
                          height={200}
                          className="w-24 mb-8 sm:mb-10 md:mb-12"
                          src="/assets/copy_trade/earn-provider.webp"
                          alt=""
                        />
                      </div>
                      <div className="">
                        <h1 className="my-1 text-2xl md:text-3xl font-bold text-gray-500">
                          Earn up to 20% on follower profits*
                        </h1>
                        <hr className="bg-gray-800 my-4 border-gray-800" />
                        <p className="text-xl text-gray-500">
                          The more strategies you share and followers you have,
                          the more you’ll earn.
                        </p>
                      </div>
                    </div>
                    <div className="bg-gray-950 rounded-xl w-full p-4 sm:p-8">
                      <div>
                        <Image
                          width={200}
                          height={200}
                          className="w-24 mb-8 sm:mb-10 md:mb-12"
                          src="/assets/copy_trade/reputation.webp"
                          alt=""
                        />
                      </div>
                      <div className="">
                        <h1 className="my-1 text-2xl md:text-3xl font-bold text-gray-500">
                          Build your reputation in the community
                        </h1>
                        <hr className="bg-gray-800 my-4 border-gray-800" />
                        <p className="text-xl text-gray-500">
                          Grow your reputation and watch as your followers - and
                          earnings - increase.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="w-full space-y-4 md:space-y-8 mt-4 md:mt-0">
                    <div className="bg-gray-950 rounded-xl w-full p-4 sm:p-8">
                      <div>
                        <Image
                          width={200}
                          height={200}
                          className="w-24 mb-8 sm:mb-10 md:mb-12"
                          src="/assets/copy_trade/community.webp"
                          alt=""
                        />
                      </div>
                      <div className="">
                        <h1 className="my-1 text-2xl md:text-3xl font-bold text-gray-500">
                          Access a global community of traders
                        </h1>
                        <hr className="bg-gray-800 my-4 border-gray-800" />
                        <p className="text-xl text-gray-500">
                          With 1M+ clients, there’s no limit to the potential
                          followers you could have.
                        </p>
                      </div>
                    </div>
                    <div className="bg-gray-950 rounded-xl w-full p-4 sm:p-8">
                      <div>
                        <Image
                          width={200}
                          height={200}
                          className="w-24 mb-8 sm:mb-10 md:mb-12"
                          src="/assets/copy_trade/fees.webp"
                          alt=""
                        />
                      </div>
                      <div className="">
                        <h1 className="my-1 text-2xl md:text-3xl font-bold text-gray-500">
                          Enjoy reduced trading fees
                        </h1>
                        <hr className="bg-gray-800 my-4 border-gray-800" />
                        <p className="text-xl text-gray-500">
                          Save on trading costs with our bonus offers, allowing
                          you to trade more for less.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div></div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <div className="my-10 flex items-center gap-4 justify-center">
          <Link
            href={config.login_url}
            className="bg-hBlue text-gray-200 font-bold py-3 sm:py-4 px-8 sm:px-14 rounded transition-transform duration-300 ease-in-out transform hover:scale-105"
          >
            Open account{" "}
          </Link>
        </div>
      </Tabs>
    </div>
  );
}
