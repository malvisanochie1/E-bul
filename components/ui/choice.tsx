import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tab";
import { TbWorld } from "react-icons/tb";
import Web from "@/public/assets/forex/webtrader.webp";
import Meta from "@/public/assets/forex/metatrader.webp";
import Image from "next/image";
import Link from "next/link";
import { config } from "@/constants";
export function Choice() {
  return (
    <Tabs defaultValue="webtrader">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="webtrader" className="text-gray-700 text-3xl">
          <TbWorld className="me-1" />
          WebTrader
        </TabsTrigger>
        <TabsTrigger value="meta" className="text-gray-700 text-3xl">
          MetaTrader 5
        </TabsTrigger>
      </TabsList>
      <TabsContent value="webtrader">
        <Card className="border-none shadow-none">
          <CardHeader>
            <CardTitle>webtrader</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-slate-900 rounded-xl w-full">
              <div className=" pt-10 pb-2">
                <h1 className="text-4xl text-gray-200 text-center">
                  Available on all browsers
                </h1>
              </div>
              <Image
                width={1000}
                height={1000}
                className="w-full h-full"
                src={Web}
                alt=""
              />
            </div>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="meta">
        <Card className="border-none shadow-none">
          <CardHeader>
            <CardTitle>meta</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="bg-slate-900 rounded-xl w-full">
              <div className=" py-10">
                <h1 className="text-4xl text-gray-200 text-center">
                  MT5 on all your devices
                </h1>
              </div>
              <Image
                width={1000}
                height={1000}
                className="w-full h-full"
                src={Meta}
                alt=""
              />
            </div>
          </CardContent>
        </Card>
      </TabsContent>
        <div className="my-10 flex items-center gap-4 justify-center">
                    <Link
                      href={config.login_url}
                      className="bg-hBlue text-gray-200 font-bold py-3 sm:py-4 px-8 sm:px-14 rounded transition-transform duration-300 ease-in-out transform hover:scale-105"
                    >
                      Open CFD account{" "}
                    </Link>
                  </div>
    </Tabs>
  );
}
