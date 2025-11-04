"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import Hero from "@/public/assets/complaints/bg.webp";
import { config } from "@/constants";
import Wrapper from "@/components/ui/Wrapper";
import Container from "@/components/ui/container";
import { Input } from "@/components/ui/input";
import { TiMessages } from "react-icons/ti";
import { TfiEmail } from "react-icons/tfi";
import { CiCircleQuestion } from "react-icons/ci";

const page = () => {
  return (
    <div className="bg-[#00001D] text-gray-300">
      <div className="relative  max-h-[60vh]  overflow-hidden">
        <Image
          width={1920}
          height={1080}
          src={Hero}
          alt="hero image"
          className="w-full absolute h-full object-cover top-0 left-0"
        />{" "}
        <div className="absolute w-full h-full md:bg-black/50 bg-black/90"></div>
        <div className="relative z-10 flex-col flex items-center- p-4 sm:ps-5 md:ps-20 justify-center h-full bg-black/70-">
          <div className="md:max-w-2xl my-10 md:my-20">
            <h1 className="text-gray-300 md:text-5xl sm:text-4xl text-3xl font-extrabold md:text-start text-center">
              {" "}
              Complaints Handling Procedure
            </h1>
          </div>
        </div>
      </div>
      <section className="px-4 sm:px-8  mt-5 mb-5 sm:mb-10 sm:mt-10 md:mt-20 w-full">
        <div className="rounded-xl bg-slate-900">
          <Wrapper>
            <Container>
              <section className="px-2">
                <div className="grid lg:grid-cols-2 grid-cols-1 ">
                  <div className="py-5">
                    {" "}
                    <h1 className="text-gray-300 md:text-4xl sm:text-3xl text-xl font-extrabold ">
                      {" "}
                      <span className="text-hBlue">
                        {" "}
                        How we handle
                      </span> <br /> complaints
                    </h1>
                    <div>
                      <p className="mt-5 sm:mt-10">
                        At E-bull Trading, your satisfaction is our priority.
                        While we aim to deliver excellence across all services,
                        we understand that issues can arise. That’s why we’ve
                        put in place a clear, fair, and responsive Complaints
                        Handling Procedure.
                      </p>
                      <h1 className="text-gray-300 md:text-4xl mt-5 sm:text-3xl text-xl font-extrabold ">
                        {" "}
                        <span className="text-hBlue"> Contact Our</span> Support
                        Team
                        <br />
                      </h1>
                      <p className="mt-5 mb-3 sm:mt-10">
                        If you’re unhappy with any of our services, please reach
                        out to our Customer Support Team first. They are trained
                        to resolve most concerns quickly and professionally.
                      </p>{" "}
                      <p>
                        <span className="font-extrabold ">Live Chat: </span>
                        Available on our website
                      </p>{" "}
                      <Link href="#" className="text-hBlue">
                        {" "}
                        📧 <span className="font-extrabold"> Email:</span>
                        support@ebulltradingai.com{" "}
                      </Link>
                      <p className="mt-3 sm:mt-10">
                        {" "}
                        We recommend including as much detail as possible when
                        describing your issue so we can assist you effectively.
                      </p>
                      <h1 className="text-gray-300 md:text-4xl my-5 sm:text-3xl text-xl font-extrabold ">
                        {" "}<span className="text-hBlue">
                        Escalate to </span>
                         Compliance
                      </h1>
                      <p>
                        If you feel your complaint wasn’t resolved to your
                        satisfaction by our support team, you can escalate the
                        issue directly to our Compliance Department.
                      </p>
                      <p className="mt-5 mb-3 sm:mt-10">
                        They operate independently from all other departments
                        and are responsible for conducting fair and unbiased
                        reviews.
                      </p>
                      <p>
                        <span className="font-extrabold mt-3"> 📝</span>
                        Submit a Complaint Form:{" "}
                      </p>{" "}
                      <Link
                        href="mailto:support@ebulltradingai.com"
                        className="text-hBlue"
                      >
                        {" "}
                        📧 <span className="font-extrabold mt-3"> Email:</span>
                        support@ebulltradingai.com{" "}
                      </Link>
                      <h1 className="text-gray-300 md:text-4xl my-5 sm:text-3xl text-xl font-extrabold ">
                        {" "}
                       <span className="text-hBlue">  Our </span>
                        Promise
                      </h1>
                      <p className="mt-5 mb-3 sm:mt-10">
                        Every complaint is handled with professionalism,
                        confidentiality, and urgency. We value your feedback it
                        helps us grow, improve, and serve you better.
                      </p>
                    </div>
                  </div>
                  <div>
                    <section className="">
                      <section className=" py-4">
                        <Container className="text-gray-600 max-w-xl mx-auto p-3 bg-[#00001D]  rounded-xl ">
                          <div className="p-2 pb-10 sm:pb-10 mx-auto w-full max-w-screen-2xl px-2 lg:px-4 md:px-10">
                            <section className=" bg-[#D7D4C6]-">
                              <section>
                                <Container className="text-gray-600">
                                  <div className="p-4 pb-10 sm:py-10  mx-auto w-full max-w-screen-2xl px-2 lg:px-4 md:px-0">
                                    <div className="w-full items-center gap-1.5">
                                      <label
                                        htmlFor="firstname"
                                        className="text-xs font-bold"
                                      >
                                        First Name
                                      </label>
                                      <Input
                                        type="text"
                                        id="firstname"
                                        placeholder="Enter Your First Name"
                                        className="py-5 sm:py-7"
                                      />
                                    </div>
                                    <div className="w-full items-center gap-1.5 mt-6">
                                      <label
                                        htmlFor="Lastname"
                                        className="text-xs font-bold"
                                      >
                                        Last Name
                                      </label>
                                      <Input
                                        type="text"
                                        id="Lastname"
                                        placeholder="Enter Your Last Name"
                                        className="py-5 sm:py-7"
                                      />
                                    </div>
                                    <div className="w-full items-center gap-1.5 mt-6">
                                      <label
                                        htmlFor="email"
                                        className="text-xs font-bold"
                                      >
                                        Email
                                      </label>
                                      <Input
                                        type="email"
                                        id="email"
                                        placeholder="Youremail@gamil.com"
                                        className="py-5 sm:py-7"
                                      />
                                    </div>
                                    <div className="w-full items-center gap-1.5 mt-6">
                                      <label
                                        htmlFor="phone"
                                        className="text-xs font-bold"
                                      >
                                        Contact Number
                                      </label>
                                      <Input
                                        type="tel"
                                        id="phone"
                                        placeholder="+1"
                                        className="py-5 sm:py-7"
                                      />
                                    </div>
                                    <div className="mt-4">
                                      <label
                                        htmlFor="phone"
                                        className="text-xs font-bold"
                                      >
                                        message
                                      </label>
                                      <textarea
                                        id="message"
                                        name="message"
                                        required={true}
                                        rows={4}
                                        className="mt-1 w-full border text-gray-500 border-gray-600 rounded-md py-2 px-1 focus:outline-none focus:ring-0 resize-y bg-[#070a13] font-light"
                                        placeholder="Enter your message here..."
                                      ></textarea>
                                    </div>
                                  </div>
                                </Container>
                              </section>
                            </section>

                            <div className="flex justify-end w-full mt-5">
                              <Link
                                href={config.login_url}
                                target="_blank"
                                className="hover:bg-[#2955FF] w-full shadow-[#191d2e] shadow-xl relative border-[#2955FF]  bg-[#0070f3] font-bold rounded-md text-white transition duration-200 lg:text-xl md:ease-linear  text-center align-center py-4 border-radius"
                              >
                                SEND{" "}
                              </Link>
                            </div>
                          </div>
                        </Container>
                      </section>
                    </section>
                  </div>
                </div>
              </section>
            </Container>
          </Wrapper>
        </div>
      </section>

      <section>
        <div>
          <div className="max-w-7xl mx-auto p-4 sm:p-6 md:p-8 mb-5 sm:mb-10">
            <div className="grid grid-cols-1 mt-4 gap-8 md:grid-cols-3 group-hover: lg:gap-12">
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
                  link: "Info@ebulltradingai.com",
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
    </div>
  );
};

export default page;
