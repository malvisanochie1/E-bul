"use client";
import React from "react";
import { AnimatedTooltip } from "../ui/animated-tooltip";
import { BsTwitterX } from "react-icons/bs";
import { FaSquareInstagram } from "react-icons/fa6";
import { FaLinkedinIn } from "react-icons/fa6";
import { FaFacebookF } from "react-icons/fa";
import { IoLogoYoutube } from "react-icons/io";
import { IoLogoTiktok } from "react-icons/io5";
import { FaTelegramPlane } from "react-icons/fa";
import { PiRedditLogoFill } from "react-icons/pi";
import { BsDiscord } from "react-icons/bs";
const people = [
  {
    id: 1,
    name: "Twitter X",
    icon: <BsTwitterX className="h-4 w-4 text-gray-400" />,
  },
  {
    id: 2,
    name: "Instagram",
    icon: <FaSquareInstagram className="h-4 w-4 text-gray-400" />,
  },
  {
    id: 3,
    name: "Linkedin",
    icon: <FaLinkedinIn className="h-4 w-4 text-gray-400" />,
  },
  {
    id: 4,
    name: "Facebook",
    icon: <FaFacebookF className="h-4 w-4 text-gray-400" />,
  },
  {
    id: 5,
    name: "Youtube",
    icon: <IoLogoYoutube className="h-4 w-4 text-gray-400" />,
  },
  {
    id: 6,
    name: "Tiktok",
    icon: <IoLogoTiktok className="h-4 w-4 text-gray-400" />,
  },
  {
    id: 7,
    name: "Telegram",
    icon: <FaTelegramPlane className="h-4 w-4 text-gray-400" />,
  },
  {
    id: 8,
    name: "Reddit",
    icon: <PiRedditLogoFill className="h-4 w-4 text-gray-400" />,
  },
  {
    id: 9,
    name: "Discord",
    icon: <BsDiscord className="h-4 w-4 text-gray-400" />,
  },
];

export function AnimatedTooltipPreview() {
  return (
    <div className="flex flex-row flex-wrap  items-center justify-center mb w-full">
      <AnimatedTooltip items={people} />
    </div>
  );
}
