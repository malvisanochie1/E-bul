"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { config } from "@/constants";
import { TiMessages } from "react-icons/ti";
import { TfiEmail } from "react-icons/tfi";
import { CiCircleQuestion } from "react-icons/ci";

const page = () => {
  return (
    <div className="bg-[#00001D] text-gray-300">
      <div className="relative md:h-[80vh]  overflow-hidden">
        <Image
          width={1000}
          height={500}
          src="/assets/about/message_bg.jpg"
          alt="hero image"
          className="w-full absolute h-full object-cover top-0 left-0"
        />{" "}
        <div className="absolute w-full h-full bg-black/95"></div>
        <div className="relative z-10 flex-col flex items-center- p-4 sm:ps-5 md:ps-20 justify-center h-full bg-black/70-">
          <div className="grid lg:grid-cols-12">
            <div className="lg:col-span-6 flex items-center">
              <div className="max-w-xl mx-auto">
                <h1 className="text-gray-400 md:text-5xl sm:text-3xl text-2xl font-extrabold text-center lg:text-left">
                  {" "}
                  Need help? Get in touch!
                </h1>

                <p className="sm:text-xl text-gray-400 text-base mt-4 text-center lg:text-left">
                  Whether you have a question about our platforms, or need help
                  with your account, our friendly, multi-lingual support team is
                  available 24/7 via live chat and email.
                </p>
                <div className="my-10 flex items-center gap-4 justify-start">
                  <Link
                    href="#"
                    onClick={(e) => {
                      e.preventDefault(); // Prevent internal navigation
                      window.open(
                        config.login_url,
                        "_blank",
                        "noopener,noreferrer"
                      );
                    }}
                    className=" bg-hBlue sm:w-auto text-gray-200 font-bold py-3 sm:py-4 px-8 sm:px-14 rounded transition-transform duration-300 ease-in-out transform hover:scale-105- whitespace-nowrap justify-self-center text-center mx-auto lg:mx-1"
                  >
                    Get In Touch{" "}
                  </Link>
                </div>
              </div>
            </div>
            <div className="hidden lg:flex col-span-5 relative">
              <Image
                width={500}
                height={500}
                src="/assets/about/contact.png"
                className="max-w-fit w-full object-cover"
                alt=""
              />
            </div>
          </div>
        </div>
      </div>

      <section>
        <div>
          <div className="max-w-7xl mx-auto p-4 sm:p-6 md:p-8 mb-5 sm:mb-10">
            <div className="grid grid-cols-1 mt-4 gap-8 lg:grid-cols-3 md:grid-cols-2 group-hover: lg:gap-12">
              {[
                {
                  title: "Live Chat",
                  link: "Reach out",
                  description: "to us on our official live chat",
                  icon: <TiMessages className="h-6 w-6 text-gray-400" />, // Icon for spreads
                },
                {
                  title: "Help Centre",
                  link: "Visit now",
                  description: "to find the answers you need.",
                  icon: <CiCircleQuestion className="h-6 w-6 text-gray-400" />, // Icon for clients
                },
                {
                  title: "Email",
                  description: "Send an email to",
                  link: "support@ebulltradingai.com",
                  icon: <TfiEmail className="h-6 w-6 text-gray-400" />, // Icon for rating
                },
              ].map((offer) => (
                <div
                  key={offer.title}
                  className="flex bg-slate-900 px-2 sm:px-4 md:px-8 group hover:bg-slate-800- justify-between relative hover:scale-105 transition-all duration-300 ease-in-out w-full mt-5 shadow-lg rounded-xl pb-5"
                >
                  <div className="flex items-center justify-items-center w-full h-full">
                    <div className="text-[#0A0A0A]  mx-auto  gap-y-4">
                      <div className="-translate-y-1/2 text-2xl  flex justify-center bg-hBlue rounded-xl w-fit p-4 mx-auto">
                        {offer.icon}
                      </div>
                      <h1 className="text-lg md:text-2xl text-center group-hover:text-gray-200 my-1 font-bold text-gray-500">
                        {offer.title}
                      </h1>
                      <div className="flex justify-items-center">
                        <Link
                          href="#"
                          className="text-center text-hBlue underline mx-auto text-wrap"
                        >
                          {" "}
                          {offer.link}
                        </Link>
                      </div>
                      <p className="text-gray-500 group-hover:text-gray-400 dark:text-gray-300 lg:text-base text-center text-foreground/80 sm:mt-4">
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

      <section className="px-4 sm:px-8  mt-5 sm:mt-10 w-full max-w-7xl mx-auto p-4 sm:p-6 md:p-8 mb-5 sm:mb-10">
        <div className="rounded-xl bg-slate-900 ">
          <section className="p-4 sm:p-6 md:p-8 mb-5 sm:mb-10">
            <div className="flex justify-center items-center mt-5 mb-5">
              <div className="max-w-2xl text-center mx-auto">
                <h1 className="text-gray-300 md:text-4xl sm:text-3xl text-xl font-extrabold ">
                  {" "}
                  Interested in another
                  <span className="text-hBlue"> department </span> ?
                </h1>
                <p className="text-lg text-stone-500 font-bold mt-4 md:mt-6">
                  Although our support team is on hand to assist you 24/7, our
                  other departments have differing operating hours, which you
                  can find below.
                </p>
              </div>
            </div>
            <div className="grid lg:grid-cols-12  text-gray-500  grid-cols-1  px-4 sm:px-8 md:gap-8 gap-4">
              <div className="rounded-2xl lg:col-span-6 pb-5 bg-[#00001D] p-4 sm:p-6 md:p-8 mp">
                <div className="flex items-center gap-4  border-b pb-4 mb-4 border-gray-900">
                  <div>
                    <Image
                      className="w-10"
                      width={50}
                      height={50}
                      src="/assets/about/support.webp"
                      alt=""
                    />
                  </div>
                  <h1 className="text-gray-300 md:text-3xl sm:text-3xl text-xl font-extrabold ">
                    {" "}
                    Support
                  </h1>
                </div>
                <div>
                  <h2 className="text-lg text-stone-400 font-bold">
                    Operating Hours
                  </h2>
                  <h2 className="text-lg font-semibold sm:text-xl mt-1">
                    24/7
                  </h2>
                </div>
                <div>
                  <h2 className="text-lg text-stone-400 font-bold mt-4 md:mt-6">
                    Email
                  </h2>
                  <Link
                    href="#"
                    className="text-lg text-hBlue font-semibold sm:text-xl mt-1"
                  >
                    support@ebulltradingai.com{" "}
                  </Link>
                </div>
                <div className=""></div>
              </div>
              <div className="rounded-2xl lg:col-span-6 pb-5 bg-[#00001D] p-4 sm:p-6 md:p-8 mp">
                <div className="flex items-center gap-4  border-b pb-4 mb-4 border-gray-900">
                  <div>
                    <Image
                      className="w-10"
                      width={50}
                      height={50}
                      src="/assets/about/IBs_and_Affiliates.png"
                      alt=""
                    />
                  </div>
                  <h1 className="text-gray-300 md:text-3xl sm:text-3xl text-xl font-extrabold ">
                    {" "}
                    IBs and Affiliates
                  </h1>
                </div>
                <div>
                  <h2 className="text-lg text-stone-400 font-bold">
                    Operating Hours
                  </h2>
                  <h2 className="text-lg font-semibold sm:text-xl mt-1">
                    24/7
                  </h2>
                </div>
                <div>
                  <h2 className="text-lg text-stone-400 font-bold mt-4 md:mt-6">
                    Email
                  </h2>
                  <Link
                    href="#"
                    className="text-lg text-hBlue font-semibold sm:text-xl mt-1"
                  >
                    support@ebulltradingai.com{" "}
                  </Link>
                </div>
                <div className=""></div>
              </div>
              <div className="lg:col-span-3"></div>
              <div className="lg:col-span-6 rounded-2xl pb-5 bg-[#00001D] p-4 sm:p-6 md:p-8 mp">
                <div className="flex items-center gap-4  border-b pb-4 mb-4 border-gray-900">
                  <div>
                    <Image
                      className="w-10"
                      width={50}
                      height={50}
                      src="/assets/about/Press_&_Media.webp"
                      alt=""
                    />
                  </div>
                  <h1 className="text-gray-300 md:text-3xl sm:text-3xl text-xl font-extrabold ">
                    {" "}
                    Press & Media
                  </h1>
                </div>

                <div>
                  <h2 className="text-lg text-stone-400 font-bold">
                    Working Days{" "}
                  </h2>
                  <h2 className="text-lg font-semibold sm:text-xl mt-1">
                    Monday to Friday
                  </h2>
                </div>
                <div>
                  <h2 className="text-lg text-stone-400 font-bold mt-4 md:mt-6">
                    Operating Hours
                  </h2>
                  <h2 className="text-lg font-semibold sm:text-xl mt-1">
                    07:00 am to 16:00 pm (UTC)
                  </h2>
                </div>
                <div>
                  <h2 className="text-lg text-stone-400 font-bold mt-4 md:mt-6">
                    Email
                  </h2>
                  <Link
                    href="#"
                    className="text-lg text-hBlue font-semibold sm:text-xl mt-1"
                  >
                    support@ebulltradingai.com{" "}
                  </Link>
                </div>
                <div className=""></div>
              </div>
              <div className="lg:col-span-3"></div>
            </div>
          </section>
        </div>
      </section>

    </div>
  );
};

export default page;
