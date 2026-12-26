import { Socials } from "@/data/Contact";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { PiShootingStarFill } from "react-icons/pi";
import { Button } from "../ui/button";
import { motion } from "framer-motion";
import { slideInFromLeft, slideInFromRight, slideInFromTop } from "@/utils";

const Hero = () => {
  return (
    <motion.section
      initial="hidden"
      animate="visible"
      id="hero"
      className="py-44 flex flex-col items-center justify-center z-20"
    >
      {/* Badge */}
      <motion.div
        variants={slideInFromTop}
        className="flex flex-row gap-3 border border-[#fff] px-6 py-3 rounded-xl opacity-[0.9] "
      >
        <PiShootingStarFill size={24} fill="#2196f3" />
        <h1 className="text-white">Fullstack & UI/UX/WEB Developer</h1>
      </motion.div>
      {/* Title */}
      <motion.div
        variants={slideInFromLeft(0.5)}
        className="flex flex-col gap-4 text-3xl lg:text-6xl justify-center mt-5"
      >
        <div className="flex flex-row gap-4">
          <h1 className="text-white font-bold">Exploring</h1>
          <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-500">
            Technology,
          </span>
        </div>
        <div className="flex flex-row gap-4">
          <h1 className="text-white font-bold">Embracing</h1>
          <span className=" font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-500">
            Innovation,
          </span>
        </div>
      </motion.div>
      {/* Description */}
      <motion.div variants={slideInFromLeft(0.8)}>
        <p className="text-lg text-gray-400 my-5 max-w-[600px] text-center mx-2 md:mx-0">
          I design and build responsive web experiences with a focus on clean
          interfaces, thoughtful interactions, and practical solutions. Explore
          my work, skills, and the projects that shape my journey as a
          developer.
        </p>
      </motion.div>
      {/* Social */}
      <div className="flex flex-row items-center gap-2">
        {Socials.map((social, index) => (
          <Link
            key={index}
            href={social.link}
            target="_blank"
            className="z-10 inline-flex h-[51px] w-[51px] items-center justify-center rounded-full hover:bg-slate-100/10 transition-all duration-300 ease-in-out"
          >
            <motion.div variants={slideInFromLeft(index / 2)}>
              <Image
                src={social.Logo}
                alt={social.name}
                width={35}
                height={35}
                className="object-contain"
                style={{
                  width: "35px",
                  height: "35px",
                  transform: `scale(${social.scale ?? 1})`,
                }}
              />
            </motion.div>
          </Link>
        ))}
      </div>
      {/* More Button */}
      <div className="my-5 z-10 flex flex-row gap-5">
        <motion.div variants={slideInFromLeft(0.5)}>
          <Button variant={"outline"} size={"lg"}>
            <Link href={"#about"}>More About</Link>
          </Button>
        </motion.div>
        <motion.div variants={slideInFromRight(0.5)}>
          <Button size={"lg"} className="px-11">
            <Link href={"#portfolio"}>Projects</Link>
          </Button>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Hero;
