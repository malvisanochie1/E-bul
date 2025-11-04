import Container from "@/components/ui/container";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { config, why_Ebull_trading, Steps } from "@/constants";
import Wrapper from "@/components/ui/Wrapper";
import { TableDemo } from "@/components/ui/TableDemo";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Image from "next/image";
import Link from "next/link";

const Why_Ebull_Trading = () => {
  return (
    <>
      <section className="bg-[#86857C] ">
        <section>
          <Container className="text-gray-800">
            <div className="grid lg:grid-cols-2 grid-cols-1">
              <div className="p-4 pb-10  mx-auto w-full max-w-screen-2xl px-2 sm:px-4 md:px-20">
                <h2 className="text-3xl lg:text-4xl font-semibold mt-6">
                  Join E-bultrader and unleash your full trading potential.{" "}
                </h2>
                <p className="max-w-3xl- text-base text-foreground/80 sm:mt-6 text-start">
                  Built for high-volume traders, our Elite Trader program offers
                  greater rewards the more you trade.
                </p>
                <p className="max-w-3xl- text-base mb-4 text-foreground/80 sm:mt-6 text-start">
                  Register now to enjoy:{" "}
                </p>

                <div className="flex items-center py-3">
                  <div className="w-8">
                    <IoMdCheckmarkCircleOutline className="text-[#0063A6] text-2xl text-left-" />
                  </div>
                  <p className="text-sm  text-gray-800 dark:text-gray-300 group-hover:font-semibold text-foreground/80">
                    Cut your trading costs by up to 34% with cash rebates.
                  </p>
                </div>
                <div className="flex items-center py-3">
                  <div className="w-10">
                    <IoMdCheckmarkCircleOutline className="text-[#0063A6] text-2xl text-left-" />
                  </div>
                  <p className="text-sm  text-gray-800 dark:text-gray-300 group-hover:font-semibold text-foreground/80 px-2">
                    Get a dedicated relationship manager for fast support, plus
                    exclusive discounts on third-party platforms like
                    TradingView.
                  </p>
                </div>
                <div className="flex items-center py-3">
                  <div className="w-8">
                    <IoMdCheckmarkCircleOutline className="text-[#0063A6] text-2xl text-left-" />
                  </div>
                  <p className="text-sm  text-gray-800 dark:text-gray-300 group-hover:font-semibold text-foreground/80">
                    Enjoy access to VIP content and exclusive events.{" "}
                  </p>
                </div>
                <div className="flex items-center py-3">
                  <div className="w-8">
                    <IoMdCheckmarkCircleOutline className="text-[#0063A6] text-2xl text-left-" />
                  </div>
                  <p className="text-sm  text-gray-800 dark:text-gray-300 group-hover:font-semibold text-foreground/80">
                    Receive cash rebates ranging from US$5 to US$17 per million.{" "}
                  </p>
                </div>
                <div className="flex w-full mt-10">
                  <a
                    href={config.login_url}
                    target="_blank"
                    className="hover:bg-[#2955FF] w-full shadow-[#191d2e] shadow-xl relative border-[#2955FF]  bg-[#0070f3] font-bold rounded-md text-white transition duration-200 md:ease-linear md:w-48 text-center align-center py-4 border-radius"
                  >
                    Register Now{" "}
                  </a>
                </div>
              </div>
              <div className="relative">
                <Image
                  width={500}
                  height={500}
                  src={why_Ebull_trading[0].heroImage}
                  className="h-full w-full object-cover"
                  alt="im"
                />
                <div className="bg-black/40 w-full h-full absolute top-0"></div>
              </div>
            </div>
          </Container>
        </section>
      </section>

      <section>
        <Wrapper>
          <Container>
            <section className="w-full">
              <div className="flex flex-col text-[20px] sm:text-xl lg:text-2xl items-center mt-12 max-w-7xl- md:w-full ">
                <h1 className="text-[#fff] my-1 font-bold">
                  Begin {config.site_name} in just three simple steps
                </h1>

                <div className="w-full mt-3">
                  <div className="grid grid-cols-1 mt-4 gap-4 md:grid-cols-3 group-hover: lg:gap-8">
                    {Steps.map((Steps) => {
                      return (
                        <div
                          key={Steps.title}
                          className="flex w-full rounded-2xl  overflow-hidden bg-[#86857C] px-2 sm:px-4 group hover:bg-gray-900 justify-between relative group"
                        >
                          <div className="flex items-center h-full">
                            <div className="text-gray-800 md:pb-16 gap-y-4">
                              <div className="my-4">
                                <Image
                                  width={500}
                                  height={500}
                                  className="w-14 h-14"
                                  src={Steps.img}
                                  alt=""
                                />
                              </div>
                              <h1 className="text-base group-hover:text-gray-200 my-1 font-bold text-gray-800">
                                {Steps.title}
                              </h1>
                              <p
                                className=" text-gray-800 group-hover:text-gray-400 dark:text-gray-300
                                       lg:text-base text-foreground/80 sm:my-6 text-start"
                              >
                                {Steps.description}
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>
          </Container>
        </Wrapper>
      </section>

      <Wrapper>
        <Container>
          <section className="py-10 sm:py-28 w-full">
            <section className="w-full border border-gray-800">
              <TableDemo />
            </section>
          </section>
        </Container>
      </Wrapper>

      <section>
        <div className="max-w-4xl mx-auto text-gray-400">
          <h3 className="text-base font-bold mb-4 text-">
            Rebate Payout Demonstration
          </h3>
          <p className="text-base">
            The combined monthly trading volume across all sub-accounts linked
            to the username is US$150 million.
          </p>

          <p className="text-base my-4">
            You receive US$7 for every US$1 million traded during the month.{" "}
          </p>
          <p className="text-base">
            The rebate credited to your account totals US$1,050 (150 × US$7).
          </p>
        </div>
      </section>

      <section className="bg-[#0c1223e2] w-full py-10 sm:py-16 md:py-32 mt-5 sm:mt-10">
        <div className="max-w-4xl mx-auto text-gray-400 ">
          <h3 className="text-3xl  sm: font-bold mb-4 text-center">
            Earn interest on unused margin{" "}
          </h3>

          <p className="text-base text-center my-4 max-w-3xl mx-auto">
            As an added benefit, account holders can earn interest on unused
            margin exceeding $10,000. With us, your funds keep working for
            you—even when not actively invested—by generating interest. It&apos;s our
            way of ensuring your money is always earning and delivering more
            value for maintaining a balance. *Terms and conditions apply.*
          </p>
          <div className="flex w-full mt-10">
            <a
              href={config.login_url}
              target="_blank"
              className="hover:bg-[#2955FF] mx-auto w-full shadow-[#191d2e] shadow-xl relative border-[#2955FF]  bg-[#0070f3] font-bold rounded-md text-white transition duration-200 lg:text-xl md:ease-linear md:w-48 text-center align-center py-4 border-radius"
            >
              Find out more{" "}
            </a>
          </div>
        </div>
      </section>
      <section>
        <section>
          <Container className="text-gray-600">
            <div className="grid lg:grid-cols-2 grid-cols-1">
              <div className="max-h-fit relative">
                <Image
                  width={500}
                  height={1000}
                  src={why_Ebull_trading[0].benefitsImage}
                  className="h-auto w-full object-cover"
                  alt="im"
                />
                <div className="bg-black/40 w-full h-full absolute top-0"></div>
              </div>
              <div className="p-4 bg-[#939393] pb-10 sm:py-10 md:pt-16 mx-auto w-full max-w-screen-2xl px-2 sm:px-4 md:px-20">
                <h2 className="text-3xl font-semibold">Premium Benefits</h2>

                <div className="flex items-center py-3 mt-4">
                  <div className="w-8">
                    <IoMdCheckmarkCircleOutline className="text-[#0063A6] text-2xl text-left-" />
                  </div>
                  <p className="text-base  text-gray-600 dark:text-gray-300 group-hover:font-semibold text-foreground/80">
                    Trading Cashback{" "}
                  </p>
                </div>
                <p className="text-base mb-4 text-foreground/80 sm:mt-6 text-start">
                  Cut your trading costs by up to 34% and earn up to US$17 for
                  every US$1 million traded.
                </p>
                <div className="flex items-center py-3">
                  <div className="w-8">
                    <IoMdCheckmarkCircleOutline className="text-[#0063A6] text-2xl text-left-" />
                  </div>
                  <p className="text-base  text-gray-600 dark:text-gray-300 group-hover:font-semibold text-foreground/80">
                    Lower your trading costs by up to 34% and get up to US$17
                    back for every US$1 million traded.{" "}
                  </p>
                </div>
                <p className="max-w-3xl- text-base mb-4 text-foreground/80 sm:mt-6 text-start">
                  Exclusive support from a top-tier relationship manager, fully
                  dedicated to your trading account.
                </p>
                <div className="flex items-center py-3">
                  <div className="w-8">
                    <IoMdCheckmarkCircleOutline className="text-[#0063A6] text-2xl text-left-" />
                  </div>
                  <p className="text-sm  text-gray-600 dark:text-gray-300 group-hover:font-semibold lg:text-lg text-foreground/80">
                    Discounts
                  </p>
                </div>
                <p className="max-w-3xl- text-base mb-4 text-foreground/80 sm:mt-6 text-start">
                  Premium support from a top-tier relationship manager, fully
                  committed to your trading account.
                </p>
                <div className="flex items-center py-3">
                  <div className="w-8">
                    <IoMdCheckmarkCircleOutline className="text-[#0063A6] text-2xl text-left-" />
                  </div>
                  <p className="text-sm  text-gray-600 dark:text-gray-300 group-hover:font-semibold lg:text-lg text-foreground/80">
                    Elite VIP privileges and benefits{" "}
                  </p>
                </div>
                <p className="max-w-3xl- text-base mb-4 text-foreground/80 sm:mt-6 text-start">
                  Enjoy exclusive access to premium content and special events
                  tailored for our elite traders.
                </p>
                <div className="flex w-full mt-10">
                  <a
                    href={config.login_url}
                    target="_blank"
                    className="hover:bg-[#2955FF] w-full shadow-[#191d2e] shadow-xl relative border-[#2955FF]  bg-[#0070f3] font-bold rounded-md text-white transition duration-200 lg:text-xl md:ease-linear md:w-60 text-center align-center py-4 border-radius"
                  >
                    Sign up{" "}
                  </a>
                </div>
              </div>
            </div>
          </Container>
        </section>
      </section>

      <section className="bg-[#0c1223e2] w-full py-10 sm:py-16 md:py-32">
        <Wrapper>
          <div className="text-gray-400 ">
            <h3 className="text-3xl md:text-4xl sm: font-bold mb-4">
              {config.site_name} Program Details
            </h3>

            <ul className="list-disc  pl-5">
              <li>
                <p className=" my-4">
                  The {config.site_name} tiers are reviewed monthly, based on
                  the previous month&apos;s total trading volume (in USD) across
                  all accounts linked to a specific username.
                </p>
              </li>
              <li>
                <p className=" my-4">
                  Rebates are usually credited within 15 business days after the
                  close of the subsequent month.
                </p>
              </li>
              <li>
                <p className=" my-4">
                  OANDA clients referred by an introducing broker or receiving
                  benefits from certain third-party OANDA affiliates may be
                  ineligible for this program.
                </p>
              </li>
              <li>
                <p className=" my-4">
                  Clients who are currently benefiting from spread or commission
                  reductions due to previous promotions are not eligible for
                  rebates under this program. If you are receiving a pricing
                  discount from an earlier offer and would like to explore how
                  you can qualify for rebates, please reach out to us at
                  rm@oanda.com for more information and assistance.
                </p>
              </li>
            </ul>
            <p className=" my-4">
              If you&#39;re a high-volume trader and want to learn more about
              the complete details of the {config.site_name} Program,
              <a href="#" className="underline ms-1">
                Kindly click here.
              </a>
            </p>
          </div>
        </Wrapper>
      </section>

      <section className="">
        <section>
          <Container className="text-gray-600">
            <div className="grid xl:grid-cols-2 grid-cols-1">
              <div className="max-h-fit hidden xl:flex">
                <Image
                  width={500}
                  height={500}
                  src={why_Ebull_trading[0].signalImage}
                  className="h-auto w-full object-cover"
                  alt="im"
                />
              </div>
              <div className="p-4 pb-10 sm:py-10 md:pt-16 mx-auto w-full max-w-screen-2xl px-2 sm:px-4 md:px-20">
                <div className="w-full items-center gap-1.5">
                  <label htmlFor="firstname" className="text-xs font-bold">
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
                  <label htmlFor="Lastname" className="text-xs font-bold">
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
                  <label htmlFor="email" className="text-xs font-bold">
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
                  <label htmlFor="phone" className="text-xs font-bold">
                    Contact Number
                  </label>
                  <Input
                    type="tel"
                    id="phone"
                    placeholder="+234"
                    className="py-5 sm:py-7"
                  />
                </div>

                <div className="grid w-full gap-1.5 mt-6">
                  <label htmlFor="comment" className="text-xs font-bold">
                    Additional comments:
                  </label>
                  <Textarea
                    placeholder="Type your comment here."
                    id="comment"
                    className="h-40"
                  />
                  <p className="text-xs text-gr">Optional</p>
                </div>
                <div>
                  <p className="text-sm font-bold mt-4">
                    By clicking &quot;Submit&quot;, I consent to OANDA
                    collecting my contact information and contacting me with
                    details about its products and services.
                  </p>
                </div>
                <div className="flex justify-end w-full mt-10">
                  <a
                    href={config.login_url}
                    target="_blank"
                    className="hover:bg-[#2955FF] w-full shadow-[#191d2e] shadow-xl relative border-[#2955FF]  bg-[#0070f3] font-bold rounded-md text-white transition duration-200 lg:text-xl md:ease-linear md:w-60 text-center align-center py-4 border-radius"
                  >
                    Sign up{" "}
                  </a>
                </div>
              </div>
            </div>
          </Container>
        </section>
      </section>

      <section className="bg-[#909297] ">
        <section>
          <Container className="text-gray-700">
            <div className="grid lg:grid-cols-2 grid-cols-1">
              <div className="p-4 pb-10 sm:py-10 md:py-20 mx-auto w-full max-w-screen-2xl px-2 sm:px-4 md:px-20">
                <h2 className="text-3xl lg:text-4xl font-semibold mt-6">
                  Additional reasons to choose {config.site_name}
                </h2>
                <p className="text-base text-foreground/80 sm:mt-6 text-start">
                  For more than 20 years, we&apos;ve provided a wide range of
                  services and benefits to our clients, fostering strong
                  relationships and consistent customer satisfaction. These
                  offerings include:
                </p>
                <p className="max-w-3xl- text-base mb-4 text-foreground/80 sm:mt-6 text-start">
                  Register today to take advantage of:{" "}
                </p>

                <div className="flex items-center py-3">
                  <div className="w-8">
                    <IoMdCheckmarkCircleOutline className="text-[#0063A6] text-2xl text-left-" />
                  </div>
                  <p className="text-sm  text-gray-700 dark:text-gray-300 group-hover:font-semibold text-foreground/80 px-2">
                    Our award-winning platforms offer cutting-edge solutions
                    that consistently deliver outstanding performance and value
                    to our clients.
                  </p>
                </div>
                <div className="flex items-center py-3">
                  <div className="w-10">
                    <IoMdCheckmarkCircleOutline className="text-[#0063A6] text-2xl text-left-" />
                  </div>
                  <p className="text-sm  text-gray-700 dark:text-gray-300 group-hover:font-semibold text-foreground/80 px-2">
                    We provide highly competitive spreads and margins, giving
                    our clients the best possible trading environment.
                  </p>
                </div>
                <div className="flex items-center py-3">
                  <div className="w-8">
                    <IoMdCheckmarkCircleOutline className="text-[#0063A6] text-2xl" />
                  </div>
                  <p className="text-sm  text-gray-700 dark:text-gray-300 group-hover:font-semibold text-foreground/80 px-2">
                    We deliver innovative trading education, equipping our
                    clients with the knowledge and skills they need to thrive in
                    the markets.
                  </p>
                </div>
                <div className="flex items-center py-3">
                  <div className="w-8">
                    <IoMdCheckmarkCircleOutline className="text-[#0063A6] text-2xl text-left-" />
                  </div>
                  <p className="text-sm  text-gray-700 dark:text-gray-300 group-hover:font-semibold text-foreground/80 px-2">
                    Our transparent pricing guarantees that clients always
                    understand the true cost of their trades—no hidden fees, no
                    surprises.
                  </p>
                </div>
                <div className="flex items-center py-3">
                  <div className="w-8">
                    <IoMdCheckmarkCircleOutline className="text-[#0063A6] text-2xl text-left-" />
                  </div>
                  <p className="text-sm  text-gray-700 dark:text-gray-300 group-hover:font-semibold text-foreground/80 px-2">
                    {" "}
                    Our platform integrates powerful tools from TradingView,
                    providing clients with advanced charting and analysis
                    features to support smarter trading decisions.
                  </p>
                </div>

                <div className="flex w-full mt-10">
                  <a
                    href={config.login_url}
                    target="_blank"
                    className="hover:bg-[#2955FF] w-full shadow-[#191d2e] shadow-xl relative border-[#2955FF]  bg-[#0070f3] font-bold rounded-md text-white transition duration-200 lg:text-xl md:ease-linear md:w-48 text-center align-center py-4 border-radius"
                  >
                    Sign Up{" "}
                  </a>
                </div>
              </div>
              <div className="relative ">
                <Image
                  width={500}
                  height={500}
                  src={why_Ebull_trading[0].reasonImage}
                  className="h-full w-full object-cover"
                  alt="im"
                />
                <div className="bg-black/40 w-full h-full absolute top-0"></div>
              </div>
            </div>
          </Container>
        </section>
      </section>
    </>
  );
};
export default Why_Ebull_Trading;
